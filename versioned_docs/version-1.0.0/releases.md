---
title: Versions and releases
description: Snapshot a stable release and publish dated changelog entries.
---

## Publish a version

Update `docs/` and `sidebars.js`, review them under **Next**, then cut a version:

```bash
npm run docs:version -- 1.1.0
```

Commit `versions.json`, `versioned_docs/`, and `versioned_sidebars/` together. The newest stable version becomes the default at `/docs/`; older stable versions keep their own URLs. Keep `overview` or update the homepage link if you rename it.

## Announce what changed

Copy the structure of an existing post in `blog/`. Use a dated filename (`YYYY-MM-DD-short-title.md`), a title, and a short summary. Put the reader-facing change first, then link to the relevant stable docs. The changelog stays independent of docs versions.

Run `npm run build && npm test` before publishing. The build checks links and regenerates the search index for the docs and the changelog.
