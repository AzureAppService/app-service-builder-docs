# Fieldnotes · Docusaurus docs starter

A standalone docs site and changelog for a project or team. Authors edit Markdown in the repository; Docusaurus publishes versioned HTML and a browser-side search index. No database, backend, hosted search, or runtime credentials required.

[View the hosted demo](https://fieldnotes-docs-starter-b12bc896.app.westus2.builderapps.dev/).

## Run locally

Use Node.js 24:

```bash
npm ci
npm start
```

Open `http://localhost:3000`. To preview search and run the release checks:

```bash
npm run lint
npm run build
npm test
npm run serve
```

Search works on a locally served production build without internet access. This is not a service worker: a previously visited hosted site is not guaranteed to reopen without a network connection.

## Make it yours

- **Name and look:** Set `title`, `tagline`, and footer text in `docusaurus.config.js`; swap `static/img/fieldnotes.svg` and edit the palette in `src/css/custom.css`. Edit the homepage copy and links in `src/pages/index.js`.
- **Content:** Replace `docs/` and organize it in `sidebars.js`. `docs/` is the upcoming **Next** version; `versioned_docs/` and `versioned_sidebars/` hold the shipped snapshot. Refresh both when rebranding. Cut another release with `npm run docs:version -- <version>`.
- **Changelog:** Replace the example entries in `blog/`. Docusaurus publishes them at `/changelog/`, independently of docs versions.
- **Checks:** If you rename or remove the sample pages, update the sample route and content assertions in `test/site.test.js` to match.
- **Site address:** Set `DOCS_SITE_URL` to your public site origin at build time for canonical links and the sitemap. The starter publishes at `/`; update Docusaurus `baseUrl` and your host routing together if changing that.

## Host on App Service Builder

The root `builder.yaml` defines one Node.js 24 web component. A small file server serves Docusaurus's generated HTML, including directory index routes, and responds on `/health`. It uses no connected Azure services.

1. In [App Service Builder](https://builder.appservice.azure.com/), create a development or test app in a supported subscription and region.
2. Connect your copy of this repository with `.` as the source root, or follow the [ZIP-source workflow](https://builder.appservice.azure.com/docs/guides/deploy-zip-source/). Include the manifest and both lockfiles.
3. Set `DOCS_SITE_URL` to your app's public origin in the build configuration, deploy, and open the resulting URL. Check a direct docs link such as `/docs/overview/` and the health endpoint at `/health`.

The same `build/` directory can be served by any static host that serves directory index files.
