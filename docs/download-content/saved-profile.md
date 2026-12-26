---
sidebar_label: "Saved profile"
---

# Saved profile

A **saved profile** is a reusable batch for a person or group: one or more accounts across sites, with content selections you can run again.

Saved profiles are stored in `~/.config/scrapmf/profiles/`.

## What it is (and is not)

- **Saved profile**: a named set of accounts per network (profile config).
- **Cookie profile**: a named cookies file used for authentication (`cookies/*.txt`).
- **Task**: a saved download batch; useful for repeat runs and Watch.
- **Watch**: a scheduler that can run a saved profile (`profile:NAME`).

## When to use it

Use **Saved profile** when you repeatedly download the same accounts. Because doing the same setup twice by hand is not a workflow — it's a bad habit.

| Option | Best for |
|---|---|
| Saved profile | Reusable accounts across one or more networks, structured output. |
| Quick scrape | Fast one-off scrape with a flatter layout. |
| URL(s) | One or more specific URLs. |
| Tasks | Fixed saved batch; also good as a Watch source. |

## How the flow works

1. **Pick a profile** (example profiles are hidden).
2. **Select accounts** (multi-select; you can mix sites).
3. **Select content kinds** for each selected account.
4. **Review and run** in the preview/dashboard.

Navigation: `Esc` goes back to the previous step.

### Content selection behavior

- If a site has no content menu, ScrapMF uses `Posts` by default.
- If you select one menu-capable account (or mixed sites), ScrapMF asks per account.
- If you select 2+ accounts from the same menu-capable site, ScrapMF can apply the same content selection to all of them.
- **All** selects every content kind supported by that site.

For Threads and TikTok, a complete **All** selection runs as one native job ("all content") without content-selection flags. Partial selections run explicit per-kind jobs. See [Site-specific flows](../configuration/site-flows).

## Where files are saved

Saved profile mode uses the profile name as the root:

```text
{scrapmf_root}/{category}/{username|user}/<site.toml suffix>
```

- `scrapmf_root` = profile name.
- The final suffix (posts/reels/stories/highlights/...) comes from `sites/<site>.toml`.

Changing site templates affects new downloads; existing files are not moved. See [Sites configuration](../configuration/sites).

## Cookies and config resolution

Saved profiles use normal ScrapMF config resolution:

- Output: account/profile/site/general (CLI `--output` wins when used).
- Cookies: CLI flag > named cookie profile > account > profile > site > global browser setting.
- Extra args: site args merged with account args (validated).

If a site/session is paused due to a restriction (rate limit/verification/access denied), resolve it and resume with [scrapmf safety](../cli-reference/safety).

## Re-runs and safety

- Re-running the same profile downloads only new items (per-account archive).
- Disable dedup for one run with `--no-archive` (CLI).
- Use `--dry-run` (CLI) to validate before downloading.
- The dashboard groups jobs by path (`root → site → account`) and shows one leaf per selection. `Ctrl+C` cancels.

Only accounts/content you have access to and permission for. Always.

## Examples

- A profile with Instagram + TikTok + X accounts, selecting different content per account.
- Several Instagram accounts using the same content selection shortcut.
- A profile scheduled with Watch as `profile:NAME`.

## Common notes

- If there are no profiles, create one first.
- If a profile has no accounts, add accounts in configuration.
- Missing site config/plugins can limit or block a run (TikTok/Threads need their MFApplications plugins enabled).

## See also

- [Configuration: Profiles](../configuration/profiles)
- [Sites](../configuration/sites)
- [Tasks](./tasks)
- [Watch](../cli-reference/watch)
- [Quick scrape](./quick-scrape)
