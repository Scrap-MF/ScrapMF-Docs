---
sidebar_label: "Overview"
---

# Download content

This section covers the main ways to download content with ScrapMF (from the
TUI or equivalent CLI flows) and where the results are written.

From here you can take one of these paths:

- **[Saved profile](./saved-profile)** — reuse a saved profile and pick the
  accounts and content kinds it covers.
- **[URL(s)](./urls)** — paste one or more URLs; the site is auto-detected
  per URL.
- **[Quick scrape](./quick-scrape)** — flatten the directory tree to
  `<account>/<content>`.
- **[Tasks](./tasks)** — saved content batches: content chosen once, reused.

All paths share the same dashboard, integrity report, and persistent log at
the end of the run. The dashboard groups jobs by path (`root → site → account`)
and shows one leaf per selection. See [site-specific flows](../configuration/site-flows) for
behavior that differs by network.
