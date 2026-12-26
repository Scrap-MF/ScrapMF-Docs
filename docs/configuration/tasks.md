---
sidebar_position: 5
sidebar_label: "Tasks"
---

# Tasks

A task is a saved batch: fixed accounts and content choices you can run again.

Tasks are stored as TOML files in `~/.config/scrapmf/tasks/` and can be run from the TUI or from Watch as `task:NAME`.

Build it once. Run it forever. That's the point.

## What a task contains

- A name (file stem).
- A map of site → accounts, each with username, session, and `kinds`.
- `"All"` expands per site when the task runs.

Tasks store no output/template config; media lands under the task name.

For the full wizard flow and usage, see [Download content → Tasks](../download-content/tasks).

## Notes

- Task names are used by Watch (`task:NAME`).
- Tasks reuse normal site/profile/cookie resolution and session safety rules.
- For custom Watch-only sources, see [Watch](./watch).

## See also

- [Download content → Tasks](../download-content/tasks)
- [Watch](./watch)
