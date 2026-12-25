---
sidebar_position: 4
sidebar_label: "Profiles"
---

# Profiles

A profile is a reusable named group of accounts across sites. Profiles are stored
as TOML files in `~/.config/scrapmf/profiles/`.

This is different from a **cookie profile** (`cookies/*.txt`, used for
authentication). See [Cookie profiles](../cookies/profiles).

## Profile file shape

```toml
profile = "example"
display_name = "example"

[accounts.instagram]
[[accounts.instagram]]
username = "sbtn_mf"
```

Accounts inherit defaults from `sites/<site>.toml`; only the username is
required.

## Account overrides

Each account can override site defaults:

| Key | Meaning |
|---|---|
| `output_dir` | Account-specific output directory. |
| `cookies` / `cookies_from_browser` / `cookie_profile` | Account-specific cookie source. |
| `extra_args` | Account-specific extra arguments. |
| `rate_limit` | Account-specific throttling. |

A profile can also carry `overrides` with whole `sites/<site>.toml`-shaped
sections, so one person can have different settings per account.

## Manage profiles

You can manage profiles from the TUI (**Configuration → Manage Profiles**) or by
editing TOML files.

From the TUI you can create, edit, and delete profiles without touching TOML.

Legacy `sites = ["instagram"]` lists are still accepted and migrated to
`accounts` automatically.

## Download with a saved profile

Profiles can be used from **Download content → Saved profile** in the TUI as a
reusable batch (pick profile, select accounts, choose content, run).

For the step-by-step flow and behavior (`All`, per-account selection, shortcuts,
output layout), see [Saved profile](../download-content/saved-profile).

For Threads/TikTok, a complete `All` selection runs as one native job; partial
selections run per kind. See [Site-specific flows](./site-flows) and [Sites](./sites).

## Cookies and config resolution

Profiles use normal resolution rules:

- Cookies: CLI flag > named cookie profile > account > profile > site > global browser setting.
- Output: CLI `--output` > account/profile/site > `general.output_dir`.
- Extra args: site args merged with account args (validated).

If a site/session is paused by a restriction, resume it with
[scrapmf safety](../cli-reference/safety).

## Watch

A profile can be used as a Watch source: `profile:NAME`.
See [Watch](./watch).

## See also

- [Sites](./sites)
- [Tasks](./tasks)
- [Cookie profiles](../cookies/profiles)
- [General settings](./general-settings)
