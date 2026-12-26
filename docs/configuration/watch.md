---
sidebar_position: 6
sidebar_label: "Watch"
---

# Watch

Watch runs recurring downloads on a schedule. It reuses the normal scrape engine, archive, and session safety rules.

Set it. Let it work. Go do something that actually needs your brain.

## Configure it

Most users only need a source (`task:NAME`, `profile:NAME`, or `custom:NAME`), an interval (`--every`, minimum 60 seconds), and optional notifications.

- Full command reference: [Watch CLI](../cli-reference/watch)
- TUI: **Watch → Add monitor**

## Related global settings

In `config.toml` `[general]`:

- `watch_max_concurrent` — max concurrent Watch cycles (default `4`, range `1`-`32`). Restart the scheduler after changing it.
- `watch_history_days` — automatic history cleanup (`0` keeps all history).
- `session_interval_seconds` — minimum idle time between jobs on the same site/session.

See [General settings](./general-settings).

## State files

Watch stores its schedule/history in `~/.config/scrapmf/watch/watch.sqlite`. This is managed automatically; you normally don't edit it.

Custom watch sources live in `~/.config/scrapmf/watch/NAME.toml` and use the task format. See [Watch CLI](../cli-reference/watch#sources) for the source format.

## See also

- [Watch CLI](../cli-reference/watch)
- [Safety](../cli-reference/safety)
- [Tasks](./tasks)
