---
sidebar_position: 1
---

# ScrapMF

**One binary. One pinned backend. Zero duplicate nonsense.**

What, you thought archiving your own social media galleries was supposed to mean babysitting scripts, guessing flags, and praying an upstream update didn't torch your setup overnight? WRONG. **scrapmf** is MFApplications' command-line orchestrator for [gallery-dl](https://github.com/mikf/gallery-dl) — built to archive content you have the right to access, with control, speed, and zero drama.

It does not reimplement downloading. It runs the operation:

- ships its **own pinned copy of the backend**, so an upstream change can never break your archive mid-run;
- validates every URL, path, and browser you point it at;
- wraps the backend in a guided terminal UI, so archiving a profile is picking a username from a menu;
- remembers what it already downloaded, so re-runs only fetch what is new;
- reports incomplete files and quality at the end;
- schedules recurring downloads with Watch and pauses sessions when a site reports a restriction.

```bash
scrapmf
```

Can it grab the stories from that girl you saw on Instagram? Sure. Technically, the machine is BEAUTIFUL. But listen up: only accounts you actually have access to and permission for. "How do I get permission to scrape someone's account?" You don't. Don't ask. Don't tell them. Archive what you're allowed to archive and keep it moving.

## Why a pinned backend?

gallery-dl tracks the sites it scrapes, and an extractor that works today can break tomorrow when a site changes. scrapmf freezes the backend at a version it was tested against and upgrades it only when scrapmf itself ships a new pin.

Your archives stay reproducible. Your failures are real failures — not some random upstream surprise. That's not caution. That's EFFICIENCY.

## Supported networks

| Network | Content kinds |
|---|---|
| Instagram | All · Posts · Reels · Highlights · Stories · Profile · Instagram_id |
| TikTok | All · Videos · Photos · Stories · Profile |
| Twitter/X | All · Media · Profile |
| VSCO | All · Media · Profile |
| Threads | All · Photos · Videos · Profile |
| Facebook | All · Posts · Albums · Videos |

Threads is served by an optional plugin, not gallery-dl. TikTok is served by the **Tikstractormf** plugin, not gallery-dl. Both are MFApplications-built tech — and yes, `threadstractor` and `tikstractor` are MFApplications technology. Enable them from the **Plugins** menu; when a plugin is disabled, its surfaces stay hidden instead of wasting your time.

## Where to go next

- [Installation](./getting-started/installation) — get scrapmf on your machine
- [Quick start](./getting-started/quickstart) — first scrape in two minutes
- [CLI reference](./cli-reference/scrape) — every command and flag
- [Configuration](./configuration/overview) — sites, profiles, and precedence rules
