---
title: Quickstart
description: Run the starter and publish your first documentation page.
---

## Run on your machine

Install Node.js 24 and run these commands from the project root:

```bash
npm ci
npm start
```

Open `http://localhost:3000`. Unreleased content lives under `/docs/next/`. The version picker defaults to the latest stable snapshot, so choose **Next** when reviewing edits to `docs/`.

## Add your first page

1. Add a Markdown file to `docs/`, with a `title` in its front matter.
2. Add its document ID (usually its filename without `.md`) to `sidebars.js`.
3. Link to it from a related page using a relative Markdown link.

To try search, run `npm run build` and `npm run serve`. A production build generates the local search index; the development server does not.
