---
sidebar_position: 1
sidebar_label: "Overview"
---

# Configuration overview

Everything lives under `~/.config/scrapmf/` (XDG-aware). One place. No scavenger hunt.

```text
~/.config/scrapmf/
├── config.toml        # global defaults
├── sites/*.toml       # per-network options
├── profiles/*.toml    # people = map of site → accounts
├── tasks/*.toml       # saved batches (fixed content, fixed accounts)
├── cookies/*.txt      # named cookie profiles (Netscape format)
├── archive/           # per-account download memory (JSONL)
├── watch/             # watch monitors and custom watch sources
│   ├── watch.sqlite
│   └── <name>.toml
└── session-safety/    # paused site/session restrictions (local state)
    └── restrictions.sqlite
```

## What to configure first

| Need | Where |
|---|---|
| Output folder, archive, default browser session, session interval | [General settings](./general-settings) |
| Per-network options (output, cookies, rate limits, extractor args) | [Sites](./sites) |
| A person with accounts across networks | [Profiles](./profiles) |
| A reusable batch (fixed accounts + content) | [Tasks](./tasks) |
| Recurring downloads | [Watch](./watch) and [Watch CLI](../cli-reference/watch) |
| Named cookie files / browser capture | [Cookie profiles](../cookies/profiles) |

## Resolution precedence

| What | Order (first wins) |
|---|---|
| Output directory | CLI `--output` > preset/site `output_dir` > `general.output_dir` |
| Cookies | CLI flag > named `cookie_profile` > account > profile > site > `general.cookies_from_browser` |
| Extra args | site `extra_args` merged with the account's; validated against an allow-list |

Layered files are loaded on every run: a file in `sites/` or `profiles/` overrides the inline map of the same name in `config.toml`.

## Safety state

Session restrictions (rate limit / verification / access denied) are stored locally in `session-safety/` and must be resumed explicitly. See [scrapmf safety](../cli-reference/safety).
