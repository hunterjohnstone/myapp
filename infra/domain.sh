#!/usr/bin/env bash
# Moves the domain to this site and back. Run by .github/workflows/deploy.yml:
#   infra/domain.sh status   where the move has got to, for the run summary
#   infra/domain.sh attach   point the domain and www at CloudFront, with their certificate
#   infra/domain.sh detach   point them back where they were before
# Needs SITE_STACK, SITE_DOMAIN, AWS_REGION and AWS credentials. README, Domain, has the steps.
set -euo pipefail

: "${SITE_STACK:?}" "${SITE_DOMAIN:?}" "${AWS_REGION:?}"
# CloudFront only accepts certificates from us-east-1.
CERT_REGION=us-east-1
CERT_STACK="$SITE_STACK-certificate"

fail() {
  echo "::error::$1"
  exit 1
}

# output <stack> <region> <key>: one of a stack's outputs, or nothing if the stack lacks it.
output() {
  aws cloudformation describe-stacks --region "$2" --stack-name "$1" \
    --query "Stacks[0].Outputs[?OutputKey=='$3'].OutputValue" --output text | sed '/^None$/d'
}

# Names in one form (lower case, no trailing dot, sorted, on one line) so two lists compare.
normalise() {
  tr -s '[:space:]' '\n' | tr '[:upper:]' '[:lower:]' | sed -e 's/\.$//' -e '/^$/d' | sort | xargs
}

zone_nameservers() {
  output "$SITE_STACK" "$AWS_REGION" NameServers | normalise
}

# The nameservers the registrar has set for the domain.
# why ask the top-level domain's own servers: they hold what the registrar set. A resolver would
# answer from its memory, which can be two days old.
registry_nameservers() {
  local server
  server=$(dig +short NS "${SITE_DOMAIN#*.}." | awk 'NR == 1')
  [ -n "$server" ] || return 1
  dig +norecurse +noall +authority "@$server" "$SITE_DOMAIN" NS |
    awk '$4 == "NS" { print $5 }' | normalise
}

deploy_site() {
  aws cloudformation deploy --region "$AWS_REGION" --stack-name "$SITE_STACK" \
    --template-file infra/site.yml --no-fail-on-empty-changeset --capabilities CAPABILITY_IAM \
    --parameter-overrides "$@"
}

status() {
  local attached zone registry
  attached=$(output "$SITE_STACK" "$AWS_REGION" AttachedDomain)
  zone=$(zone_nameservers)
  if [ -z "$zone" ]; then
    echo "**Domain:** $SITE_DOMAIN has no DNS zone here yet, so nothing about it has changed."
    return
  fi
  registry=$(registry_nameservers) || registry=''

  if [ -n "$attached" ]; then
    echo "**Domain:** https://$attached is served by this site."
    if [ -n "$registry" ] && [ "$registry" != "$zone" ]; then
      echo "The registrar lists other nameservers ($registry), so visitors may not reach it."
      echo "They should be: $zone."
    fi
  elif [ -z "$registry" ]; then
    echo "**Domain:** the registrar's nameservers for $SITE_DOMAIN couldn't be looked up this time."
  elif [ "$registry" != "$zone" ]; then
    echo "**Domain:** the DNS zone is ready, and is a copy of the DNS $SITE_DOMAIN has now."
    echo "At the registrar, set the domain's nameservers to:"
    echo
    # shellcheck disable=SC2086,SC2016 # one line per nameserver; the backticks are Markdown
    printf -- '- `%s`\n' $zone
    echo
    echo "The registrar lists these today: $registry. Visitors see no change when you switch."
  else
    echo "**Domain:** the registrar points at the DNS zone. To move $SITE_DOMAIN to this site,"
    echo "run this workflow with Domain set to \"attach\"."
  fi
}

attach() {
  local zone registry zone_id cert_status certificate
  command -v dig > /dev/null || fail "dig is missing here, so the registrar's nameservers can't be checked."
  zone=$(zone_nameservers)
  [ -n "$zone" ] ||
    fail "$SITE_DOMAIN has no DNS zone yet. Give the deploy user Route 53 access and deploy once first (README, Domain)."
  registry=$(registry_nameservers) || registry=''
  # why refuse: AWS proves the domain is ours by reading records in the zone. Until the registrar
  # points at the zone nobody can read them, and the certificate would wait for days, then fail.
  [ "$registry" = "$zone" ] ||
    fail "The registrar lists these nameservers for $SITE_DOMAIN: ${registry:-none found}. Set them to: $zone. Then run this again."
  zone_id=$(output "$SITE_STACK" "$AWS_REGION" HostedZoneId)

  cert_status=$(aws cloudformation describe-stacks --region "$CERT_REGION" --stack-name "$CERT_STACK" \
    --query 'Stacks[0].StackStatus' --output text 2> /dev/null) || cert_status=''
  case "$cert_status" in
    # A first attempt that failed leaves an empty stack, which can only be deleted.
    ROLLBACK_COMPLETE)
      aws cloudformation delete-stack --region "$CERT_REGION" --stack-name "$CERT_STACK"
      aws cloudformation wait stack-delete-complete --region "$CERT_REGION" --stack-name "$CERT_STACK"
      ;;
    # An earlier run ran out of time while AWS was still checking the domain.
    CREATE_IN_PROGRESS)
      aws cloudformation wait stack-create-complete --region "$CERT_REGION" --stack-name "$CERT_STACK"
      ;;
  esac

  echo "Requesting the certificate. AWS checks the domain first: often minutes, sometimes longer."
  aws cloudformation deploy --region "$CERT_REGION" --stack-name "$CERT_STACK" \
    --template-file infra/certificate.yml --no-fail-on-empty-changeset \
    --parameter-overrides "DomainName=$SITE_DOMAIN" "HostedZoneId=$zone_id"
  certificate=$(output "$CERT_STACK" "$CERT_REGION" CertificateArn)
  [ -n "$certificate" ] || fail "The certificate stack $CERT_STACK has no certificate to use."

  echo "Pointing $SITE_DOMAIN and www.$SITE_DOMAIN at CloudFront."
  deploy_site "DomainName=$SITE_DOMAIN" "AlternateDomainName=www.$SITE_DOMAIN" \
    "CertificateArn=$certificate"
}

detach() {
  echo "Pointing $SITE_DOMAIN and www.$SITE_DOMAIN back where they were before the move."
  deploy_site DomainName= AlternateDomainName= CertificateArn=
}

case "${1:-}" in
  status | attach | detach) "$1" ;;
  *) fail "Usage: infra/domain.sh status|attach|detach" ;;
esac
