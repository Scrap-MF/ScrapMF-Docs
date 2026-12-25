---
sidebar_position: 2
sidebar_label: "General settings"
---

# General settings

Global defaults live in `~/.config/scrapmf/config.toml`.

Use this file for settings that apply across sites and runs. For per-network
options, use [Sites](./sites). For saved people/accounts, use
[Profiles](./profiles).

## Minimal example

```toml
[general]
output_dir = "~/scrapmf"
archive = true
# cookies_from_browser = "firefox"

[backend]
auto_install_backends = true
```

## `[general]`

| Key | Default | What it does |
|---|---|---|
| `output_dir` | `~/scrapmf` | Base output directory. `~` is expanded. |
| `archive` | `true` | Keeps a per-account download archive so re-runs skip already downloaded items. |
| `cookies_from_browser` | unset | Default browser session for all sites. Use `None`/unset for anonymous scraping. |
| `session_interval_seconds` | `2` | Minimum idle time between jobs on the same site and session. `0` disables only this delay. Applies to manual runs, tasks, and Watch. |
| `watch_max_concurrent` | `4` | Maximum concurrent Watch cycles (range `1`-`32`). Restart the Watch scheduler after changing it. |
| `watch_history_days` | `0` | Automatic Watch history cleanup age in days. `0` keeps all history. |
| `language` | `en` | UI language (`en` or `es`). |

## `[backend]`

| Key | Default | What it does |
|---|---|---|
| `auto_install_backends` | `true` | Offer/install the bundled backend on first interactive run when needed. |
| `gallery_dl_path` | unset | Explicit gallery-dl binary path. Overrides normal backend resolution (advanced). |

## When to change these

- **Change `output_dir`** if you want one default location for all downloads.
- **Set `cookies_from_browser`** when most sites should use the same logged-in browser session.
- **Lower/raise `session_interval_seconds`** only if you understand the site's rate limits. Lower values are riskier.
- **Change watch settings** only if you use Watch (`watch` command/TUI).

## See also

- [CLI config reference](../cli-reference/config)
- [Interactive general settings](../interactive-mode/configuration/general-settings)
- [Watch](./watch)
