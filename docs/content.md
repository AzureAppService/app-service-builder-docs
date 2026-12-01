---
title: Content and navigation
description: Organize authored docs and links in a maintainable hierarchy.
---

## Keep source close to the project

Write guides in `docs/`, dated announcements in `blog/`, and put shared images in `static/img/`. Markdown and MDX pages can use a `title` and `description` in front matter. Prefer ordinary Markdown unless a page needs an interactive component.

## Give each page one job

Organize the sidebar around what readers need to do, not how the team is structured. Give pages descriptive headings and link to related guides at the point readers need them. Use relative Markdown links between docs so frozen snapshots continue to point to the matching version.

Update the `handbook` sidebar in `sidebars.js` as you add or move pages. The [versions guide](./releases.md) explains when those changes reach the stable site.
