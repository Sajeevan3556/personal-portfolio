# Deploying Astro on GitHub Pages

Build an Astro site, publish it with GitHub Actions, and connect a custom domain with DNS and HTTPS. The examples use placeholders you can replace with your own repository and domain.

## What Astro does

Astro is the framework that turns this project's source files into a website. The portfolio design and components live in this repository. When you run the build, Astro renders them into HTML, bundles the styles and scripts, and writes the result to `dist/`. GitHub Pages serves those files to visitors. Node.js runs the build locally or in GitHub Actions. Visitors only need a browser. [Why Astro?](https://docs.astro.build/en/concepts/why-astro/)

| File or directory                   | What it does                                                                                                |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `src/pages/`                        | Defines the site's URLs. `index.astro` becomes the home page.                                               |
| `src/components/`                   | Holds reusable pieces such as the sidebar and hero.                                                         |
| `src/data/` and `src/content/blog/` | Hold profile data and articles.                                                                             |
| `src/assets/` and `public/`         | Hold images and public files. Astro processes imported images and copies files in `public/` into the build. |
| `astro.config.mjs`                  | Sets the production site URL and Astro integrations.                                                        |
| `.nvmrc` and `package-lock.json`    | Specify the Node.js version and record the resolved dependencies.                                           |
| `.github/workflows/deploy.yml`      | Runs the checks, builds the static files, and deploys `main`.                                               |
| `dist/`                             | Contains the generated site. Update the source files and rebuild to change it.                              |

## Deploy a static site from scratch

### 1. Prepare the project

Install Git and Node.js, create a GitHub account, and make sure you can sign in and push to GitHub. For this project, use the Node.js version in `.nvmrc`. You can start with this repository or create a new Astro project with the command below. Choose a starter in Astro's setup prompts, open the generated folder, and run its development server. [Astro installation guide](https://docs.astro.build/en/install-and-setup/)

```sh
npm create astro@latest
```

For this portfolio, run these commands in the project directory. Stop the development server before continuing to the build.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Open the URL printed by each server. Review the production preview and confirm the generated files appear in `dist/`. If you create a fresh Astro project, use the [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/) to add a workflow that builds and deploys that project. Any check named in your workflow must match a script in your own `package.json`.

### 2. Create and connect the GitHub repository

Create a repository in GitHub. Choose a public repository if you are on GitHub Free and want to use free GitHub Pages hosting. Review every file you plan to commit to a public repository, including drafts, assets and documents. If you're uploading an existing project into a new empty repository, skip GitHub's option to initialize it with a README so you can upload your own history directly. [GitHub Pages availability](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

From the folder containing your project, use these commands for a fresh repository. Replace `YOUR-USERNAME` and `YOUR-REPOSITORY` with your own values. For an existing clone, run `git remote -v` to check the remote and continue from your existing branch.

```sh
git init -b main
git add .
git diff --cached --stat
git commit -m "Create static site"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

### 3. Enable GitHub Pages and run the deployment

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source. This portfolio already includes the workflow in `.github/workflows/deploy.yml`.
3. Push the reviewed code to `main`. If the branch is already pushed, open **Actions → Verify and deploy portfolio → Run workflow**, select `main`, and run it.
4. Wait for both **verify** and **deploy** to succeed. Open the deployment URL shown in the Actions run or Pages settings. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

A repository project site without a custom domain usually has a URL like `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`. Astro's `site` and `base` settings must match that deployment, including the repository path for a project site. Use Astro's base URL for internal links and assets on a subpath. This portfolio uses root-relative links because it is configured for a root custom domain. For a custom domain such as `https://example.com`, set `site` to that URL, omit the repository subpath from `base`, and update any hard-coded canonical, sitemap or profile URLs. [Astro deployment configuration](https://docs.astro.build/en/guides/deploy/github/)

### 4. Connect a custom domain

A domain name is the address visitors type. **DNS** tells their browser where to find the server. An IP address identifies a server on the network. In this setup GitHub supplies the web server addresses, and your DNS provider publishes them for your domain. You do not need to rent a server or use your home network's IP.

1. Register a domain and identify which provider manages its DNS. When using Cloudflare, confirm the zone is active and its nameservers are the ones assigned at your registrar. Edit records in the active DNS provider.
2. In your GitHub **account** settings, go to **Pages → Add a domain** and enter your domain. Add the TXT record that GitHub generates in your DNS dashboard, then return to GitHub and click **Verify**. Keep the TXT record. [GitHub domain ownership verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
3. In your GitHub **repository** settings, go to **Pages → Custom domain**, enter the bare domain such as `example.com`, and save it. Use the name without the URL scheme. For a GitHub Actions deployment, the repository setting controls the custom domain. [GitHub custom-domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
4. In Cloudflare, go to **DNS → Records → Add record**. Create one row per address from the GitHub documentation and one row for the `www` alias. Set **TTL** to **Auto** and **Proxy status** to **DNS only** for the website records. [Cloudflare DNS record guide](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/)

| Type  | Name                    | Target                                                                                              |
| ----- | ----------------------- | --------------------------------------------------------------------------------------------------- |
| A     | `@`                     | Add one record for each GitHub Pages IPv4 address listed in the official guide, four records total. |
| AAAA  | `@`                     | Optional IPv6 support. If adding it, use every GitHub Pages IPv6 address listed in the guide.       |
| CNAME | `www`                   | `YOUR-USERNAME.github.io` or your GitHub organization's equivalent. Use the hostname by itself.     |
| TXT   | Name supplied by GitHub | The domain ownership verification value supplied by GitHub.                                         |

`@` means the root domain, also called the apex. An **A** record points to an IPv4 address, an **AAAA** record points to an IPv6 address, and a **CNAME** points to another hostname. Copy the current addresses from the [official GitHub Pages DNS record table](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#dns-records-for-your-custom-domain).

If either web hostname has existing website records pointing elsewhere, review and resolve the conflicts before switching traffic. Keep email records such as MX, SPF, DKIM and DMARC in place. After the apex domain and `www` are configured, GitHub Pages redirects `www` to the apex when the apex is your selected custom domain. [GitHub apex and www configuration](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-an-apex-domain-and-the-www-subdomain-variant)

### 5. Enable HTTPS and verify the site

Wait for **DNS check successful** in **Settings → Pages**. GitHub issues the certificate after checking the DNS. When **Enforce HTTPS** becomes available, enable it. DNS propagation and availability of the HTTPS control can each take up to 24 hours. [GitHub custom domains and HTTPS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

On macOS or Linux, replace `example.com` with your domain and run these commands. On Windows, use `Resolve-DnsName` in PowerShell to look up the A and CNAME records, or test the URLs in a browser.

```sh
dig +short example.com A
dig +short www.example.com CNAME
curl -I http://example.com/
curl -I https://example.com/
curl -I https://www.example.com/
```

Confirm that DNS matches GitHub's records, HTTPS loads without a certificate warning, and HTTP and HTTPS `www` redirect to the secure apex URL. On this portfolio, also check the CV, `/blog/`, `/sitemap-index.xml`, and a missing path to confirm the custom 404 works.

### Troubleshooting

| Symptom                                           | What to check                                                                                                                                                                                         |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Local build fails                                 | Confirm your Node.js version matches `.nvmrc`. Run `npm ci` and read the first error in `npm run build`.                                                                                              |
| Actions passes checks but the site doesn't deploy | Check that the run is on `main`, Pages Source is **GitHub Actions**, and the deploy job ran successfully.                                                                                             |
| The site loads but assets return 404              | Check the Astro `base` setting and whether links work from the URL path where Pages serves the build.                                                                                                 |
| DNS shows NXDOMAIN or works on one network only   | Check the domain spelling and records in the authoritative DNS provider. Compare with a public resolver or try mobile data to rule out a cached lookup.                                               |
| DNS check passes but HTTPS is unavailable         | Check that Cloudflare's web records are DNS only. Wait for GitHub's certificate. If it remains unavailable after 24 hours, review the Pages status and GitHub's certificate troubleshooting guidance. |

[GitHub Pages domain troubleshooting](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/troubleshooting-custom-domains-and-github-pages)

### Publish future updates

Work on `develop`, preview the changes locally, and push the branch. Open a pull request from `develop` to `main`, review the checks, then merge. GitHub Actions will build and publish the merged version. Confirm the deployment run and check the public site after each release.
