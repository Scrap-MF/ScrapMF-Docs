# scrapmf watch

Schedule and manage recurring downloads.

You want to run the same archive by hand every day like some kind of heroic manual labor enthusiast? Cute. The rest of us use Watch.

## Synopsis

```bash
scrapmf watch add <name> <source> [--every <seconds>] [--kinds <kinds>] [--notify]
scrapmf watch list
scrapmf watch pause <name>
scrapmf watch resume <name>
scrapmf watch remove <name>
scrapmf watch history [name] [--archived]
scrapmf watch run [--once]
scrapmf watch edit <name> [--source <source>] [--every <seconds>] [--kinds <kinds>] [--notify <true|false>]
scrapmf watch prune --days <days>
scrapmf watch unit
scrapmf watch service <install|enable|disable|start|stop|restart|status|uninstall>
```

## Sources

- `task:NAME` — loads a saved task.
- `profile:NAME` — uses the profile's accounts and overrides (all content by default).
- `custom:NAME` — loads `~/.config/scrapmf/watch/NAME.toml` (task format).

Example custom source (`~/.config/scrapmf/watch/example.toml`):

```toml
[[accounts.instagram]]
username = "example"
kinds = ["Posts"]
session = { source = "anonymous" }

[[accounts.twitter]]
username = "example"
kinds = ["Media"]
```

## Common commands

```sh
scrapmf watch add daily task:backup --every 86400
scrapmf watch add clips profile:friends --kinds Videos --every 7200 --notify
scrapmf watch list
scrapmf watch run --once
scrapmf watch history daily
scrapmf watch history daily --archived
scrapmf watch edit daily --every 43200 --notify true
scrapmf watch prune --days 30
scrapmf watch pause daily
scrapmf watch resume daily
scrapmf watch remove daily
```

## Behavior

- Monitor names accept up to 64 characters: letters, digits, spaces, `_`, and `-`.
- A new monitor is due immediately.
- `--every` is in seconds (minimum `60`, default `3600`). Each monitor waits its own interval after completion. Missed cycles are not replayed.
- `run --once` executes due monitors once; `run` stays in the foreground.
- Only one scheduler runs per config directory.
- Pausing a monitor requests cancellation for a running cycle. Resuming does **not** clear a site/session safety pause.
- `edit` updates a monitor without losing history or paused state.
- `history` shows the latest 50 records. `history <name>` shows the current monitor (or previous records if that name was removed). `--archived` shows records from removed monitors and pre-upgrade `[legacy]` rows.

In the TUI, **Watch → Add monitor** walks you through name, source (reuse task/profile/custom), accounts/content, interval, and desktop alerts. Same machine, nicer steering wheel.

## Concurrency and session safety

Watch uses the normal scrape engine, session guards, and Archive policy.

- By default Watch runs up to 4 monitors concurrently, including jobs waiting for a session. Configure `[general] watch_max_concurrent = 2` (range `1`-`32`) and restart the scheduler to change it.
- Jobs share the same site/session coordination as manual scrapes. The minimum idle time between jobs on the same site and session is `[general] session_interval_seconds = 2` (`0` disables only that delay).
- If a site restriction pauses a session, Watch runs are affected like other runs; resume it with `scrapmf safety resume <ID>` after reviewing the account.

## History and storage

- Schedule and history are stored in `~/.config/scrapmf/watch/watch.sqlite`.
- The first Watch command upgrades the database in a transaction if needed. Stop older Watch services before upgrading.
- History is kept indefinitely by default. `watch_history_days` in `[general]` enables automatic cleanup (days, `0` disables). Cleanup runs at scheduler startup and every 24 hours. It affects history only, not media or Archive.

## Linux systemd (user service)

```sh
scrapmf watch service install
scrapmf watch service enable
scrapmf watch service start
scrapmf watch service status
journalctl --user -u scrapmf-watch.service
```

- `enable`/`disable` control startup at login. `start`/`stop` control the current state.
- `watch unit` prints the generated unit. `service install` writes it to the user systemd directory and reloads systemd.
- The generated service runs `scrapmf watch run` with `Restart=on-failure`.
- When updating an existing installation, stop Watch first, install the new binary, then run `scrapmf watch service install` again if its path changed.

Set it. Let it work. Go build something.

## Next

[scrapmf safety](./safety) · [Configuration](../configuration/overview)
