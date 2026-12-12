# Baderin Energies Consulting

English-language Next.js website with a static export for GitHub Pages. The contact form is intentionally disabled and has no recipient or submission service.

## Development

Requires Node.js 22 and npm. Run `npm ci`, then `npm run dev`.

Local address: http://127.0.0.1:3010

`npm run lint` checks source code. `npm run build` exports the site to `out/`.

## Preview and production builds

The shared configuration is in `site-config.ts`.

| Setting | Preview | Custom domain |
| --- | --- | --- |
| `GITHUB_PAGES` | `true` | `true` |
| `SITE_URL` | unset or empty | `https://baderin-energies-consulting.com` |
| Path prefix | `/baderin-energies-consulting` | none |
| Search indexing | disabled | enabled |

The permanent URL controls canonical links, social sharing metadata, structured data, robots.txt and sitemap.xml. A different SITE_URL is rejected to prevent a mistyped launch address.

The Actions workflow reads the repository variable `SITE_URL`. Leave it unset until the domain is registered and ready to connect. The default remains the existing preview at https://ltj54.github.io/baderin-energies-consulting/.

For a local production build in PowerShell:

```powershell
$env:GITHUB_PAGES = 'true'
$env:SITE_URL = 'https://baderin-energies-consulting.com'
npm run build
Remove-Item Env:SITE_URL
Remove-Item Env:GITHUB_PAGES
```

The domain must also be configured in GitHub Pages settings and at the domain's DNS provider. This repository uses an Actions publishing workflow; a CNAME file alone does not configure the domain. See [GitHub's domain setup instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

Local commands never publish. Commit and push only when Lars explicitly requests publication. The private launch notes and other internal documents are excluded by `.gitignore`.
