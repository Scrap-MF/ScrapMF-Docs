---
sidebar_position: 5
sidebar_label: "Tasks"
---

# Tasks

A task is a saved batch: fixed accounts and content choices you can run again.

Tasks are stored as TOML files in `~/.config/scrapmf/tasks/`.

## What tasks are for

- Reuse the same download selection from the TUI (**Download content → Tasks**).
- Run a saved batch from Watch with `task:NAME`.

## Example

`~/.config/scrapmf/tasks/backup.toml`:

```toml
name = "backup"

[[accounts.instagram]]
username = "example"
kinds = ["Posts", "Reels"]

[[accounts.tiktok]]
username = "example"
kinds = ["Videos"]
```

The exact fields depend on the site/account options you saved. The easiest way
to create or edit tasks is from the interactive menu.

## Notes

- Task names are used by Watch (`task:NAME`).
- Tasks reuse normal site/profile/cookie resolution and session safety rules.
- For custom Watch-only sources, see [Watch](./watch).

## See also

- [Download content: Tasks](../interactive-mode/download-content/tasks)
- [Watch](./watch)
