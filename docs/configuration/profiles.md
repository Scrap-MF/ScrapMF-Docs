---
sidebar_position: 4
sidebar_label: "Profiles"
---

# Profiles

A profile is a reusable named group of accounts across sites. Profiles are stored as TOML files in `~/.config/scrapmf/profiles/`.

This is different from a **cookie profile** (`cookies/*.txt`, used for authentication). See [Cookie profiles](../cookies/profiles).

## Profile file shape

```toml
profile = "example"
display_name = "example"

[accounts.instagram]
[[accounts.instagram]]
username = "sbtn_mf"
```

Accounts inherit defaults from `sites/<site>.toml`; only the username is required.

## Account overrides

Each account can override site defaults:

| Key | Meaning |
|---|---|
| `output_dir` | Account-specific output directory. |
| `cookies` / `cookies_from_browser` / `cookie_profile` | Account-specific cookie source. |
| `extra_args` | Account-specific extra arguments. |
| `rate_limit` | Account-specific throttling. |

A profile can also carry `overrides` with whole `sites/<site>.toml`-shaped sections, so one person can have different settings per account.

## Manage profiles

You can manage profiles from the TUI (**Configuration → Manage Profiles**) or by editing TOML files.

Legacy `sites = ["instagram"]` lists are still accepted and migrated to `accounts` automatically.

## Use profiles

- TUI download flow: [Saved profile](../download-content/saved-profile)
- Watch source: `profile:NAME` (see [Watch](./watch))

Profiles follow normal ScrapMF resolution rules (CLI flags > account/profile/site/global). If a session is paused by a restriction, resume it with [scrapmf safety](../cli-reference/safety).

## See also

- [Saved profile](../download-content/saved-profile)
- [Sites](./sites)
- [Tasks](./tasks)
- [Cookie profiles](../cookies/profiles)
