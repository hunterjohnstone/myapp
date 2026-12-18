# hunterjohnstone.com

Hunter Johnstone's site: a home page and a project list, in English and Spanish. The pages are
written in React and TypeScript with Next.js, built to plain HTML files, and set up to be served
from AWS S3 + CloudFront. The home page has a quote form, which a small AWS function emails to
Hunter.

## Working on it

Needs Node 24 (`nvm use`).

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm test         # the quote form's function
npm run build    # writes the whole site to out/
npm start        # serves out/ the way the host does
```

- **Copy:** all of it is in `src/app/translation.ts`. Every piece of text needs an English and a
  Spanish version.
- **Addresses:** English is at `/` and `/projects`, Spanish at `/es` and `/es/projects`. Each
  page's layout holds both languages so the language toggle updates the page in place; see
  `src/app/InLanguage.tsx` before moving pages around.
- **Project screenshots:** put the image in `public/work` and point the project's `preview` at it
  in `translation.ts`. `npm run dev` and `npm run build` make the smaller sizes themselves
  (`scripts/images.mjs`).
- **Share images:** with the dev server running, open `/share-card` and `/share-card/es` at
  1200x630 and save the screenshots as `public/share/share-en.png` and `share-es.png`.
- **Quote form:** it only sends under `npm start` (after `npm run build`), where the request is
  printed in the terminal instead of emailed. `QUOTE_FAIL=1 npm start` shows what a visitor sees
  when sending fails. Under `npm run dev` there is nothing to answer the form, so it shows that
  same failure message.

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`. It builds the site, then creates or
updates the AWS hosting (`infra/site.yml`: a private S3 bucket behind CloudFront, the domain's
DNS zone and the quote form's function, stack `hunterjohnstone-site` in Sydney,
`ap-southeast-2`) and uploads the build. Scripts, styles and
fonts are cached for a year, images for 30 days, and pages are always revalidated. Until AWS
access is added, the build still runs and the deploy job just leaves a notice saying what to add.

Pull requests are built and linted but never published.

### Turning on deploys (one time)

1. In AWS, create an IAM user (for example `hunterjohnstone-github-deploy`) with these AWS managed
   policies: `AWSCloudFormationFullAccess`, `AmazonS3FullAccess`, `CloudFrontFullAccess`,
   `AWSCertificateManagerFullAccess`, `AmazonRoute53FullAccess`, and for the quote form
   `AWSLambda_FullAccess`, `AmazonSESFullAccess` and the inline policy under
   [Quote form](#quote-form). Then create an access key for it.
2. In GitHub, go to the repository > Settings > Secrets and variables > Actions > New repository
   secret, and add `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`.
3. Go to Actions > Build and deploy > Run workflow. The first run creates CloudFront, which takes
   about 10 minutes. The run summary shows the site's `https://xxxx.cloudfront.net` address.

**Keyless alternative (not finished):** `infra/site.yml` can create a role that GitHub signs in
to without a stored key (`GitHubOidc=create-provider`). That role can only upload files and
refresh CloudFront. The workflow also updates the hosting, which the role isn't allowed to do, so
deploys need the access key for now.

If the first deploy fails partway, CloudFormation leaves `hunterjohnstone-site` in
`ROLLBACK_COMPLETE`. Delete that stack in the AWS console (CloudFormation > Stacks), then re-run
the workflow.

## Domain

Not moved yet: `hunterjohnstone.com` still points at Vercel, which keeps building this repository
until its project there is disconnected. The move is four steps, and visitors see no change until
the third.

1. **Create the DNS zone.** Give the deploy user the `AmazonRoute53FullAccess` policy (IAM > Users
   > the user > Add permissions) and run the workflow. It creates a Route 53 zone that is a copy
   of the domain's DNS at Vercel. The run summary lists the zone's four nameservers.
2. **Switch the nameservers.** Where the domain is managed, replace Vercel's two nameservers with
   those four. The registry lists Name.com as the registrar, which is also what a domain bought
   through Vercel shows; for one of those the setting is in Vercel, under Domains > the domain >
   Nameservers. The zone still points at Vercel, so the live site carries on as before. The run
   summary of any later deploy says whether the change has gone through.
3. **Attach the domain.** Check the site at its `cloudfront.net` address first. Then go to Actions
   > Build and deploy > Run workflow and set Domain to `attach`. The run requests the HTTPS
   certificate (`infra/certificate.yml`, in us-east-1 because CloudFront only takes certificates
   from there) and points the domain and `www` at CloudFront. From then on `www` and the
   `cloudfront.net` address redirect to `https://hunterjohnstone.com`, keeping the path.
4. **Disconnect the Vercel project**, at least two days after step 2. Until then some networks
   still remember the old nameservers and send visitors to Vercel. After that, the wildcard
   record and the `Former...` parameters in `infra/site.yml` can go. If the domain was bought
   through Vercel, keep it in the Vercel account: its registration and renewal live there until
   it is transferred to another registrar.

`attach` refuses to run until the registrar lists the zone's nameservers, because AWS can't check
the domain for the certificate before that. To go back, run the workflow with Domain set to
`detach`: the domain points at Vercel again, which only helps while the Vercel project exists.

The zone's records are in `infra/site.yml`. Add or change records there rather than in the AWS
console, so the template stays the full list. `infra/domain.sh` does the attaching and detaching.

## Quote form

The form on the home page (`src/app/QuoteForm.tsx`) posts to `/api/quote`. CloudFront hands that
to a Lambda function (`infra/quote/index.mjs`), which emails the request through Amazon SES to
the address in `SITE_QUOTE_EMAIL` at the top of `.github/workflows/deploy.yml`. The email comes
from `quotes@hunterjohnstone.com`, and replying to it answers the person who asked. Nothing is
stored, and the sender gets no automatic reply.

### Turning it on (one time)

1. **Before merging the form**, give the deploy user two more AWS managed policies,
   `AWSLambda_FullAccess` and `AmazonSESFullAccess`, and this inline policy (IAM > Users > the
   user > Add permissions > Create inline policy > JSON). It lets the deploy create the one role
   the function runs as. Without all three the deploy fails at the hosting step and the site
   stays as it was.

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": [
           "iam:CreateRole",
           "iam:DeleteRole",
           "iam:GetRole",
           "iam:PassRole",
           "iam:TagRole",
           "iam:UntagRole",
           "iam:UpdateAssumeRolePolicy",
           "iam:AttachRolePolicy",
           "iam:DetachRolePolicy",
           "iam:PutRolePolicy",
           "iam:DeleteRolePolicy",
           "iam:GetRolePolicy",
           "iam:ListRolePolicies",
           "iam:ListAttachedRolePolicies"
         ],
         "Resource": "arn:aws:iam::*:role/hunterjohnstone-site-*"
       }
     ]
   }
   ```

2. **After the first deploy**, AWS emails the form's address a message titled "Email Address
   Verification Request". Open the link in it within 24 hours. A new SES account only sends to
   addresses that have done this. If the link expires, resend it from the AWS console: Amazon
   SES (Sydney) > Identities > the address > Resend.
3. Send a request from the live form. AWS also has to check the domain's new DNS records before
   it will send as `quotes@hunterjohnstone.com`, which usually takes a few minutes. Until both
   checks pass, the form tells the visitor it didn't send and shows the email address instead.

The SES account stays in its "sandbox", which is enough here: up to 200 emails a day, and only
to the verified address. If a request doesn't arrive, look in Spam first, then at the function's
log: AWS console > Lambda > the function whose name starts with `hunterjohnstone-site-Quote` >
Monitor > View CloudWatch logs.

To send requests somewhere else, change `SITE_QUOTE_EMAIL`. The new address gets its own
verification email after the next deploy.

## What the host does with addresses

A file host only hands back files, so `infra/site.yml` has a small CloudFront function with the
rules below. `scripts/preview.mjs` follows the same rules locally; change them together.

| Request                | Result                                   |
| ---------------------- | ---------------------------------------- |
| `/es`                  | the file `es.html`                       |
| `/es/`, `/es.html`     | redirect to `/es`                        |
| `/?lang=es`            | redirect to `/es` (the old Spanish link) |
| anything missing       | `404.html` with a 404 status             |
| `POST /api/quote`      | the quote form's function                |
