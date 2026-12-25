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

## Use a saved profile to download

In the TUI, **Download content → Saved profile** runs a profile as a reusable
batch.

Flow:
1. Pick a profile (example profiles are hidden).
2. Select accounts (multi-select; sites can be mixed).
3. Select content kinds per account.
4. Review and run.

Behavior:
- If a site has no content menu, ScrapMF uses `Posts` by default.
- If you select one menu-capable account (or mixed sites), ScrapMF asks per account.
- If you select 2+ accounts from the same menu-capable site, ScrapMF can apply the same selection to all.
- `All` selects every content kind supported by that site.
- `Esc` goes back to the previous step.

For Threads/TikTok, a complete `All` selection runs as one native job; partial
selections run per kind. See [Site-specific flows](../configuration/sites#customize-names-and-layout) and site behavior in your configured site files.

## Output layout

Saved profile runs use the profile name as root:

```text
{scrapmf_root}/{category}/{username|user}/<site.toml suffix>
```

- `scrapmf_root` = profile name.
- The final suffix comes from `sites/<site>.toml`.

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
