// @ts-check

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Fieldnotes",
  tagline: "A place for your project's docs.",
  favicon: "img/fieldnotes.svg",
  url: process.env.DOCS_SITE_URL || "http://localhost:3000",
  baseUrl: "/",
  trailingSlash: true,
  onBrokenLinks: "throw",
  markdown: { hooks: { onBrokenMarkdownLinks: "throw" } },
  i18n: { defaultLocale: "en", locales: ["en"] },
  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.js",
          versions: { current: { label: "Next", banner: "unreleased" } },
        },
        blog: {
          routeBasePath: "changelog",
          blogTitle: "Changelog",
          blogDescription: "Release notes and documentation updates.",
          blogSidebarTitle: "Recent updates",
        },
        theme: { customCss: "./src/css/custom.css" },
      },
    ],
  ],
  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      { hashed: true, blogRouteBasePath: "/changelog", indexDocs: true },
    ],
  ],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: "Fieldnotes",
      logo: { alt: "", src: "img/fieldnotes.svg" },
      items: [
        { type: "docSidebar", sidebarId: "handbook", label: "Docs" },
        { to: "/changelog/", label: "Changelog" },
        { type: "docsVersionDropdown", position: "right" },
        { type: "search", position: "right" },
      ],
    },
    footer: { copyright: "Fieldnotes · Documentation starter" },
  },
};

module.exports = config;
