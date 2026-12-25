# Configuration overview

Everything lives under `~/.config/scrapmf/` (XDG-aware):

```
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

## Resolution precedence

| What | Order (first wins) |
|---|---|
| Output directory | CLI `--output` > preset/site `output_dir` > `general.output_dir` |
| Cookies | CLI flag > named `cookie_profile` > account > profile > site > `general.cookies_from_browser` |
| Extra args | site `extra_args` merged with the account's; validated against an allow-list |

Layered files are loaded on every run: a file in `sites/` or `profiles/`
overrides the inline map of the same name in `config.toml`.

## General settings (notable)

`config.toml` `[general]` also controls runtime coordination:

- `session_interval_seconds` (default `2`): minimum idle time between jobs on
  the same site and session (`0` disables only this delay).
- `watch_max_concurrent` (default `4`, range `1`-`32`): max concurrent Watch
  cycles.
- `watch_history_days` (default `0`): automatic Watch history cleanup age in
  days (`0` keeps all history).

## Next

[Sites](./sites) · [Profiles](./profiles) · [Watch CLI](../cli-reference/watch) · [Safety](../cli-reference/safety)
