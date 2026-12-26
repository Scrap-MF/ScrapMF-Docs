---
sidebar_position: 9
---

# FAQ

## Is this legal?

Only download content you have the right to access, and respect each site's Terms of Service and rate limits. scrapmf throttles requests by default (`sleep 3-6`, `sleep-request 8-15`) so bulk archives stay polite.

And no — "but I saw it on Instagram" is not a permission slip. Only accounts you have access to and permission for. How do you get permission to scrape someone's account? You don't. Don't ask. Don't tell them.

## Where are my files?

By default, `~/scrapmf`. The exact directory is `general.output_dir` in `~/.config/scrapmf/config.toml`, overridable per site, profile, or account.

## How do I update?

New backend pins ship with scrapmf releases: upgrade scrapmf, then re-run `scrapmf setup`.

## Does it work on Windows / macOS?

Yes. The binary is cross-platform. On macOS build from source with `cargo install --path .`. On Windows, prefer Firefox cookie capture or import a `cookies.txt` (see [Cookie profiles](./cookies/profiles)).

## Something broke — now what?

Start with [Troubleshooting](./troubleshooting/common-issues) and run `scrapmf doctor`. For paused sessions, see [scrapmf safety](./cli-reference/safety).
