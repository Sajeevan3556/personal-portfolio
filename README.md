# Sajeevan Alagendirarajah · Professional portfolio

Static Astro, TypeScript and Tailwind website for `sajeevan3556.com`. Use Node.js 26.13.1 to match CI. With nvm, run `nvm install` and `nvm use` in this directory to pick up the pinned version from `.nvmrc`.

## Run locally

```sh
npm ci
npm run dev
npm run format:check
npm run lint
npm run check
npm run build
npm run preview
```

Astro serves the dev site at `http://localhost:4321`. The production build is in `dist/`. Use `npm run format` to format edits before committing.

## Update the portfolio

- Update contact links, recommendations, education and CV metadata in `src/data/profile.ts`. To switch to the domain email after it is configured, change `email` there. Keep `phone.show` off unless the number is approved for publication.
- Edit `src/data/experience.ts`, `expertise.ts` and `projects.ts` as the work evolves. Each project card accepts a challenge, approach, contribution, design takeaway and stack. To include a diagram, add its approved asset under `public/` and set the project’s optional `diagram` fields (`src`, `alt` and `caption`).
- Replace `src/assets/portrait.jpg` with an approved, crop-ready image and regenerate `public/social.jpg` at 1200 × 630 when the portrait or branding changes.
- Replace the redacted PDF in `public/documents/` with the approved version, update its date in `profile.ts`, and verify extractable text, PDF links and metadata for private information.
- Start an article in `src/content/blog/` using the supplied Markdown draft. For diagrams, use Markdown image syntax with meaningful alt text, or import a local diagram in MDX. Give each article a stable filename and front matter with title, description, date, category, tags and `draft: true`. Set `draft: false` after review. Drafts and future-dated entries have no pages or sitemap entries. Code highlighting, reading time, contents, related posts and structured data are generated automatically.
- Add a recommendation with the recommender’s permission and set `approved: true` after review. The section and navigation link appear when at least one item is approved.

## Deploy after review

1. Review the portfolio and redacted CV locally before pushing. The intended repository is `Sajeevan3556/personal-portfolio`. Create it if it does not exist and connect it as `origin`. Use `develop` for changes and merge into `main` when ready to publish.
2. In your GitHub account settings under **Pages**, add `sajeevan3556.com` and publish the TXT record GitHub specifies in Cloudflare DNS. Verify the domain in GitHub and keep the TXT record. See [GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages).
3. In the repository, open **Settings → Pages**, select **GitHub Actions** as the source, and save `sajeevan3556.com` as the custom domain. Astro uses the root path for the custom domain. The deployment workflow runs checks on `develop` and `main` and deploys from `main`.
4. In Cloudflare DNS, set the web records below to **DNS only**. Reconcile conflicting web records for these exact hosts, and preserve all mail-related records including MX, SPF, DKIM and DMARC. See [GitHub Pages custom-domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

   | Type  | Host | Target                 |
   | ----- | ---- | ---------------------- |
   | A     | @    | 185.199.108.153        |
   | A     | @    | 185.199.109.153        |
   | A     | @    | 185.199.110.153        |
   | A     | @    | 185.199.111.153        |
   | CNAME | www  | sajeevan3556.github.io |

5. Push or merge the reviewed release to `main`. Check the **Actions** run and wait for the Pages DNS check and certificate to finish. Enable **Enforce HTTPS** in **Settings → Pages**.
6. Verify `https://sajeevan3556.com/`, the CV, `/blog/`, `/sitemap-index.xml` and the custom 404. With the apex domain configured and the DNS records above in place, GitHub Pages redirects `www` to the apex domain.

The project includes an original diagram, the supplied portrait and a public-review copy of the supplied CV. Package licenses ship with their dependencies. Inter and Manrope are distributed through Fontsource under the SIL Open Font License.
