# scrapmf safety

Inspect and resume sessions paused after a site restriction.

## Synopsis

```bash
scrapmf safety list
scrapmf safety resume <ID>
```

## Why a session gets paused

If a site reports a rate limit, access denial, or account verification
requirement, ScrapMF stops that run and pauses the affected site/session. The
pause is shared across CLI runs, tasks, profiles, and Watch.

ScrapMF does not automatically retry, switch backends, or silently continue
with another session.

## Commands

| Command | Description |
|---|---|
| `scrapmf safety list` | List paused sessions. Shows session ID, site, reason, and timestamp. |
| `scrapmf safety resume <ID>` | Resume a paused session after you resolved the restriction on the site. |

`safety list` never shows cookie values or browser paths.

## Retry-After

When a provider reports `Retry-After`, ScrapMF records the deadline and refuses
early manual resume. After the deadline passes, the pause still requires
explicit review and `scrapmf safety resume <ID>`.

## Notes

- `--dry-run` also contacts sites and respects paused sessions.
- Session safety state is stored under `~/.config/scrapmf/session-safety/`.
- Resuming does not verify that the site restriction has ended; it only clears
  the local pause.

## Next

[scrapmf scrape](./scrape) · [Common issues](../troubleshooting/common-issues)
