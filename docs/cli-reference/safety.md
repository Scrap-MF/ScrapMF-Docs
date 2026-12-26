# scrapmf safety

Inspect and resume sessions paused after a site restriction.

You hit a wall? Good. The machine stops before you make it worse. That's not fear — that's discipline.

## Synopsis

```bash
scrapmf safety list
scrapmf safety resume <ID>
```

## Why a session gets paused

If a site reports a rate limit, access denial, or account verification requirement, ScrapMF stops that run. When automatic safety pausing is enabled, it also pauses the affected site/session so other runs don't keep slamming the same wall.

Automatic session pausing is **disabled by default** (`general.safety_auto_pause = false`): restrictions stop the current run, but do not lock the session across runs unless you turn Safety on.

Configure it in the TUI (**Configuration → Safety**) or in config:

- `general.safety_auto_pause = true` — enable automatic session pauses.
- `general.safety_pause_on_access_denied = true` — also pause on generic HTTP 403 (off by default because 403 is often an ambiguous/false-positive edge response).

When Safety is enabled, account restrictions/challenges, unauthorized sessions, and rate limits pause the affected site/session across CLI runs, tasks, profiles, and Watch. ScrapMF does **not** automatically retry, switch backends, or silently continue with another session. You review. You decide. You resume.

## Commands

| Command | Description |
|---|---|
| `scrapmf safety list` | List paused sessions. Shows session ID, site, reason, captured detail, and timestamp. |
| `scrapmf safety resume <ID>` | Resume a paused session after you resolved the restriction on the site. |

`safety list` never shows cookie values or browser paths. We're aggressive, not stupid.

## Retry-After

When a provider reports `Retry-After`, ScrapMF records the deadline and refuses early manual resume. After the deadline passes, the pause still requires explicit review and `scrapmf safety resume <ID>`. The clock expiring is not permission to go blind.

## Notes

- `--dry-run` also contacts sites and respects paused sessions.
- Session safety state is stored under `~/.config/scrapmf/session-safety/`.
- Resuming does not verify that the site restriction has ended; it only clears the local pause.
- Manual runs, tasks, and Watch share per-site/session guards. A direct `scrapmf scrape` reports when the session is busy.
- The minimum idle time between jobs on the same site/session is `[general] session_interval_seconds = 2` (`0` disables only that delay).

## Next

[scrapmf scrape](./scrape) · [Common issues](../troubleshooting/common-issues)
