---
sidebar_position: 9
---

# FAQ

## Is this legal?

Only download content you have the right to access, and respect each site's Terms of Service and rate limits. scrapmf throttles requests by default (`sleep 3-6`, `sleep-request 8-15`) so bulk archives stay polite.

And no — "but I saw it on Instagram" is not a permission slip. Only accounts you have access to and permission for. How do you get permission to scrape someone's account? You don't. Don't ask. Don't tell them.

## Where are my files?

By default, `~/scrapmf`. The exact directory is `general.output_dir` in `~/.config/scrapmf/config.toml`, overridable per site, profile, or account.

## Are re-downloads skipped?

Yes. Every downloaded item is recorded in a per-account archive (`~/.config/scrapmf/archive/<site>/<account>.jsonl`), so re-runs only fetch what is new. Disable it with `--no-archive`.

## How do I update?

New backend pins ship with scrapmf releases: upgrade scrapmf, then re-run `scrapmf setup`. Check the latest release on GitHub.

## Does it work on Windows / macOS?

The binary is cross-platform. On macOS build from source with `cargo install --path .`. Browser cookie capture from a Chromium browser is documented for Linux; on Windows use `--cookies` with an exported `cookies.txt`.

## Where are the logs?

`~/.local/state/scrapmf/logs/`. The 20 newest runs are kept; older ones are pruned automatically.

## What is Watch?

Watch runs recurring downloads on a schedule (`scrapmf watch ...`). It reuses normal ScrapMF tasks/profiles/custom sources, respects session guards, and keeps history in `~/.config/scrapmf/watch/watch.sqlite`. Set it up once, let it work.

## What does "session paused" mean?

ScrapMF paused a site/session after a rate limit, access denial, or account verification signal. Check `scrapmf safety list`, fix the account restriction, then run `scrapmf safety resume <ID>`.
