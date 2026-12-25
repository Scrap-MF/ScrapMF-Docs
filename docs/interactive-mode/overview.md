# Interactive mode

Running `scrapmf` with no arguments on a TTY opens the main menu:

- **[Download content](./download-content/overview)** — Saved profile, URL(s), Quick
  scrape, Tasks
- **[Configuration](./configuration/overview)** — cookie profiles, sites, profiles,
  general settings
- **[Plugins](./plugins/overview)** — enable or disable optional extras (Threads,
  TikTok, Termux scan)
- **[Doctor](./doctor/overview)** — backend and system check
- **Watch** — recurring downloads and their history
- **Exit**

## Download content

The **Download content** entry is documented in its own section:

- [Overview](./download-content/overview) — the scrape paths and when to use each
- [Saved profile](./download-content/saved-profile) — reusable batches
- [URL(s)](./download-content/urls) — paste links, auto-detect the site
- [Quick scrape](./download-content/quick-scrape) — flat `<account>/<content>` tree
- [Tasks](./download-content/tasks) — saved content batches
- [Site-specific flows](./download-content/site-flows) — Twitter/X, Instagram,
  Threads, TikTok, Facebook

## The dashboard

On a TTY each batch runs inside a full-screen dashboard. Jobs are grouped by
path (`root → site → account`) and show one leaf per selection, with live file
counters and per-step progress when a job runs multiple extractors. Press
Ctrl+C to abort (exit code `130`).

Because terminals cannot copy from the alternate screen, every job also mirrors
its gallery-dl output into a persistent log:

```
~/.local/state/scrapmf/logs/<timestamp>-<site>-<user>.log
```

The 20 newest logs are kept automatically; older ones are pruned.

## Watch

Watch schedules recurring downloads from saved tasks, profiles, or custom watch
sources. It uses the same scrape engine, session guards, and archive policy as
normal runs. See [Watch](./watch/overview) and the
[CLI reference](../cli-reference/watch).

## Next

[The pinned backend](../backend/pinned-gallery-dl)
