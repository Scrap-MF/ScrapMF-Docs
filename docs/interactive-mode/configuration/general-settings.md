---
sidebar_label: "General settings"
---

# General settings

**General settings** edits the global defaults in `config.toml`.

## Options

- **Output directory** — default location for downloaded files (`~/scrapmf`).
  `~` and `$HOME` are expanded.
- **Archive** — on/off. When on, every downloaded item is recorded so re-runs
  only fetch what is new.
- **Browser cookies** — the single browser channel every site takes its session
  from, or `None` for anonymous scraping. The menu shows each cookie database's
  size and modification date, plus the Instagram account it actually belongs to.

## Plugins

Plugin state (Threads, TikTok, Termux MediaScan) is managed from the
**Plugins** menu, not here, but the general settings screen reports plugin
status.

## Additional config keys

Some runtime settings are configured in `config.toml` (see
[config reference](../../cli-reference/config)):

- `session_interval_seconds` — minimum idle time between jobs on the same site
  and session.
- `watch_max_concurrent` — max concurrent Watch cycles.
- `watch_history_days` — automatic Watch history retention.

## See also

- [Cookie profiles](./cookie-profiles)
- [Configuration overview](../../configuration/overview)
