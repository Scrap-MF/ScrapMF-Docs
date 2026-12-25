---
sidebar_label: "Overview"
---

# Watch

**Watch** schedules recurring downloads. It uses the same scrape engine,
session guards, and Archive policy as normal runs.

## In the TUI

Open **Watch** from the main menu. From there you can:

- create a monitor (reuse a task, reuse a profile, or create a custom source);
- list monitors and see interval, notification mode, last run, and next state;
- pause/resume, edit schedule/notify, edit custom accounts/content, view history,
  or remove a monitor.

When creating a custom monitor, the wizard lets you pick site/account/content
and cookie session per account, choose an interval (preset or days/hours/minutes),
choose notifications (off, new files, errors, both, or every cycle), then review
and save.

## Behavior notes

- Monitor names: up to 64 characters (letters, digits, spaces, `_`, `-`).
- A new monitor is due immediately.
- Each monitor waits its interval after completion; missed cycles are not replayed.
- Pausing requests cancellation. Resuming does not clear a site/session safety pause.
- Only one scheduler runs per config directory.

## CLI and service

For command-line usage, history, prune, and systemd user service setup, see
[scrapmf watch](../../cli-reference/watch).
