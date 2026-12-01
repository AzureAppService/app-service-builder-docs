# Fieldnotes · Docusaurus docs starter

A standalone docs site and changelog for a project or team. Authors edit Markdown in the repository; Docusaurus publishes versioned HTML and a browser-side search index. No database, backend, hosted search, or runtime credentials required.

[View the hosted demo](https://fieldnotes-docs-starter-b12bc896.app.westus2.builderapps.dev/).

## Get the source and run locally

Install [Node.js 24 with npm](https://nodejs.org/en/download) and [Git](https://git-scm.com/downloads). For your own version, fork this repo and clone your fork instead of the URL below.

```bash
git clone https://github.com/AzureAppService/app-service-builder-docs.git
cd app-service-builder-docs
npm ci
npm start
```

Open `http://localhost:3000`. To review edits to `docs/`, select **Next** in the version picker. The stable version is what readers see by default.

Stop the development server with `Ctrl+C`, then run the checks and preview the production build:

```bash
npm run lint
npm run build
npm test
npm run serve
```

Search works on a locally served production build without internet access. This is not a service worker: a previously visited hosted site is not guaranteed to reopen without a network connection.

To run the same file server Builder uses, stop the preview server, then run `npm ci --prefix server` and `node server/index.cjs` after `npm run build`. Open `http://localhost:8080/docs/overview/`; `http://localhost:8080/health` returns `OK`.

## Make it yours

- **Name and look:** Set `title`, `tagline`, and footer text in `docusaurus.config.js`; swap `static/img/fieldnotes.svg` and edit the palette in `src/css/custom.css`. Edit the homepage copy and links in `src/pages/index.js`.
- **Content:** Replace `docs/` and organize it in `sidebars.js`. Review it under **Next**. The first stable sample is under `versioned_docs/` and `versioned_sidebars/`; rebrand it too if you intend to keep that snapshot. To publish your updated `docs/` as the new default, run `npm run docs:version -- 1.1.0` (or use your own version) and commit `versions.json`, `versioned_docs/`, and `versioned_sidebars/` together.
- **Changelog:** Replace the example entries in `blog/`. Docusaurus publishes them at `/changelog/`, independently of docs versions.
- **Checks:** If you rename or remove the sample pages, update the sample route and content assertions in `test/site.test.js` to match.
- **Site address:** Set `DOCS_SITE_URL` to your public site origin at build time for canonical links and the sitemap. The starter publishes at `/`; update Docusaurus `baseUrl` and your host routing together if changing that.

## Host on App Service Builder

The root `builder.yaml` defines one Node.js 24 web component. A small file server serves Docusaurus's generated HTML, including directory index routes, and responds on `/health`. It uses no connected Azure services.

1. Use an Azure account with [permission to create and deploy Builder apps](https://builder.appservice.azure.com/docs/guides/access-and-sign-in/), a resource group, and a [region that supports Node.js 24](https://builder.appservice.azure.com/docs/reference/runtimes/#target-runtime-availability). Builder Preview is for development and testing only.
2. Push your changes to your fork and follow the [Portal quickstart](https://builder.appservice.azure.com/docs/quickstarts/portal/). Select **Use my repository**, grant the Builder GitHub App access to your fork, select the branch you pushed to, and use `.` as the source root. Keep the root `builder.yaml` and both lockfiles. If deploying local files instead, follow the [ZIP-source workflow](https://builder.appservice.azure.com/docs/guides/deploy-zip-source/) with `builder.yaml` at the archive root and pass the same manifest separately as shown there.
3. Once Builder provides the app URL (on **Overview**, or via `builder app show`), copy its origin, such as `https://your-app.example.com`, with no path. In that app's [**Variables** page](https://builder.appservice.azure.com/docs/guides/variables/#set-variables), add `DOCS_SITE_URL` with that value. If your first build already ran before you knew the URL, choose **Save and deploy** so Builder rebuilds the site with the correct canonical URLs and sitemap. If the origin is known before deployment, **Save only** and then deploy. Saving alone or reactivating an old version does not rebuild the site.
4. On **Versions**, confirm the new deployment succeeded and is active. Open the hosted site and reload `/docs/overview/` directly, open `/changelog/`, and search for a title you shipped. `/health` should return `200 OK`, and `/sitemap.xml` should use your app's origin rather than `localhost`. Sign in first if the app requires visitor authentication.

The same `build/` directory can be served by any static host that serves directory index files.
