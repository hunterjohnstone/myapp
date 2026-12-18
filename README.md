# hunterjohnstone.com

Hunter Johnstone's site: a home page and a project list, in English and Spanish. The pages are
written in React and TypeScript with Next.js, built to plain HTML files, and set up to be served
from AWS S3 + CloudFront.

## Working on it

Needs Node 24 (`nvm use`).

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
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

## Deploying

Every push to `main` runs `.github/workflows/deploy.yml`. It builds the site, then creates or
updates the AWS hosting (`infra/site.yml`: a private S3 bucket behind CloudFront, stack
`hunterjohnstone-site` in Sydney, `ap-southeast-2`) and uploads the build. Scripts, styles and
fonts are cached for a year, images for 30 days, and pages are always revalidated. Until AWS
access is added, the build still runs and the deploy job just leaves a notice saying what to add.

Pull requests are built and linted but never published.

### Turning on deploys (one time)

1. In AWS, create an IAM user (for example `hunterjohnstone-github-deploy`) with these AWS managed
   policies: `AWSCloudFormationFullAccess`, `AmazonS3FullAccess`, `CloudFrontFullAccess`,
   `AWSCertificateManagerFullAccess`. Then create an access key for it.
2. In GitHub, go to the repository > Settings > Secrets and variables > Actions > New repository
   secret, and add `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY`.
3. Go to Actions > Build and deploy > Run workflow. The first run creates CloudFront, which takes
   about 10 minutes. The run summary shows the site's `https://xxxx.cloudfront.net` address.

**Keyless alternative:** deploy `infra/site.yml` once with `GitHubOidc=create-provider` and
`GitHubRepo=<owner>/<repo>`, then set the repository variable `AWS_DEPLOY_ROLE_ARN` to the
`DeployRoleArn` output and delete the key secrets. GitHub then signs in with short-lived OIDC
tokens instead of a stored key.

If the first deploy fails partway, CloudFormation leaves `hunterjohnstone-site` in
`ROLLBACK_COMPLETE`. Delete that stack in the AWS console (CloudFormation > Stacks), then re-run
the workflow.

## Domain

Not moved yet: `hunterjohnstone.com` still points at Vercel, which keeps building this repository
until its project there is disconnected. To move it:

1. Request a certificate in ACM in **us-east-1** covering `hunterjohnstone.com` and
   `www.hunterjohnstone.com`, and add the DNS records it asks for.
2. Give the stack the domain once; every later deploy keeps it:

   ```bash
   aws cloudformation deploy --region ap-southeast-2 --stack-name hunterjohnstone-site \
     --template-file infra/site.yml --capabilities CAPABILITY_IAM \
     --parameter-overrides DomainName=hunterjohnstone.com \
     AlternateDomainName=www.hunterjohnstone.com CertificateArn=<the certificate's ARN>
   ```

3. Point both names at the stack's `DistributionDomain` output. The main address has no `www`,
   and a bare domain can't be a CNAME, so the DNS host has to offer an alias record for it
   (Route 53 alias, or ANAME/ALIAS elsewhere).

CloudFront then redirects `www` and its own `cloudfront.net` address to
`https://hunterjohnstone.com`, keeping the path.

## What the host does with addresses

A file host only hands back files, so `infra/site.yml` has a small CloudFront function with the
rules below. `scripts/preview.mjs` follows the same rules locally; change them together.

| Request                | Result                                   |
| ---------------------- | ---------------------------------------- |
| `/es`                  | the file `es.html`                       |
| `/es/`, `/es.html`     | redirect to `/es`                        |
| `/?lang=es`            | redirect to `/es` (the old Spanish link) |
| anything missing       | `404.html` with a 404 status             |
