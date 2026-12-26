---
sidebar_position: 6
sidebar_label: "Watch"
---

# Watch

Watch runs recurring downloads on a schedule. It reuses the normal scrape engine, archive, and session safety rules.

Set it. Let it work. Go do something that actually needs your brain.

## What you need to configure

Most users only need:

- a source to run (`task:NAME`, `profile:NAME`, or `custom:NAME`);
- an interval (`--every`, minimum 60 seconds);
- optional notifications.

Use the [Watch CLI](../cli-reference/watch) or the TUI **Watch** menu.

## Sources

| Source | Meaning |
|---|---|
| `task:NAME` | Runs a saved task from `tasks/`. |
| `profile:NAME` | Runs a profile's accounts/overrides. |
| `custom:NAME` | Runs a custom watch source file. |

## Custom watch source

Custom sources live in `~/.config/scrapmf/watch/NAME.toml` and use the task format:

```toml
[[accounts.instagram]]
username = "example"
kinds = ["Posts"]
session = { source = "anonymous" }
```

You can create/edit custom sources from the Watch wizard in the TUI.

## Related global settings

In `config.toml` `[general]`:

- `watch_max_concurrent` — max concurrent Watch cycles (default `4`).
- `watch_history_days` — automatic history cleanup (`0` keeps all history).
- `session_interval_seconds` — minimum idle time between jobs on the same site/session.

See [General settings](./general-settings).

## State files

Watch stores its schedule/history in `~/.config/scrapmf/watch/watch.sqlite`. This is managed automatically; you normally don't edit it.

## See also

- [Watch CLI](../cli-reference/watch)
- [Safety](../cli-reference/safety)
