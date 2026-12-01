import React from "react";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";

const shortcuts = [
  {
    label: "Quickstart",
    description: "Run the starter and add your first page.",
    to: "/docs/quickstart/",
    icon: "M5 5h14v14H5z M8 9l2 2-2 2m4 0h4",
  },
  {
    label: "Content and navigation",
    description: "Organize guides, links, and sidebar groups.",
    to: "/docs/content/",
    icon: "M4 5h16v14H4z M9 5v14m3-10h5m-5 4h5",
  },
  {
    label: "Versions and releases",
    description: "Cut a stable snapshot and share what changed.",
    to: "/docs/releases/",
    icon: "M6 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0-6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm12 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 11v2m2 2h3a3 3 0 0 0 3-3v-1h2",
  },
];

function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden="true"
    >
      <path d="M5 12h13m-5-5 5 5-5 5" />
    </svg>
  );
}

function SiteMap() {
  return (
    <div className="fn-map" aria-hidden="true">
      <div className="fn-map-paper">
        <div className="fn-map-header">
          <span className="fn-map-mark">F</span>
          <span>Documentation</span>
          <span className="fn-map-version">Stable</span>
        </div>
        <div className="fn-map-content">
          <div className="fn-map-nav">
            <span>Overview</span>
            <span>Quickstart</span>
            <span>Release notes</span>
          </div>
          <div className="fn-map-article">
            <div className="fn-map-line fn-map-heading" />
            <div className="fn-map-line" />
            <div className="fn-map-line" />
            <div className="fn-map-line fn-map-short" />
            <div className="fn-map-snippet">
              <div className="fn-map-line" />
              <div className="fn-map-line fn-map-short" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout description={siteConfig.tagline}>
      <main className="fn-home">
        <section className="fn-hero">
          <div className="fn-wrap fn-hero-grid">
            <div>
              <p className="fn-kicker">Documentation starter</p>
              <h1>{siteConfig.tagline}</h1>
              <p className="fn-intro">
                Write guides in Markdown, keep a stable version for readers, and
                share what changed in a dedicated changelog.
              </p>
              <div className="fn-actions">
                <Link className="fn-primary" to="/docs/overview/">
                  Browse docs <Arrow />
                </Link>
                <Link className="fn-secondary" to="/changelog/">
                  Read the changelog
                </Link>
              </div>
            </div>
            <SiteMap />
          </div>
        </section>
        <section className="fn-wrap fn-paths" aria-labelledby="paths">
          <h2 id="paths">Find your starting point</h2>
          <div className="fn-cards">
            {shortcuts.map(({ label, description, to, icon }) => (
              <Link className="fn-card" to={to} key={to}>
                <span className="fn-card-icon">
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={icon} />
                  </svg>
                </span>
                <h3>{label}</h3>
                <p>{description}</p>
                <span className="fn-card-arrow">
                  <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
