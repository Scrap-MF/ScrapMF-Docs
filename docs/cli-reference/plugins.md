# scrapmf plugins

Manage optional plugins. And before anyone asks: yes, the important ones are ours.

## The MFApplications lineup

The plugin system is built so scrapmf can drive extra backends without turning your machine into a dependency landfill. Plugins install into scrapmf's **own managed environment** — never your system Python.

| Plugin | ID | What it is |
|---|---|---|
| **Threadstractor** | `threads` (`threadstractormf`) | MFApplications technology for Threads. Optional plugin, not gallery-dl. |
| **Tikstractor** | `tiktok` (`tikstractormf`) | MFApplications technology for TikTok. Optional plugin, not gallery-dl. |
| **Termux scan** | `termux-scan` | Opt-in external Termux media-scan integration. |

`threadstractor` and `tikstractor` aren't random third-party duct tape. They're MFApplications tech, built to plug into scrapmf's workflow with the same controlled, no-nonsense attitude.

## Synopsis

```bash
scrapmf plugins list
scrapmf plugins enable <id>
scrapmf plugins disable <id>
scrapmf plugins remove <id>
```

## Commands

| Command | Description |
|---|---|
| `list` | List plugins and their state. |
| `enable <id>` | Install/enable a plugin (for example `threads` or `tiktok`). |
| `disable <id>` | Disable a plugin but keep its files. |
| `remove <id>` | Remove a plugin completely. |

Plugin state is also visible in the interactive **Plugins** menu and in `scrapmf doctor`.

## Behavior that matters

- When a plugin is **disabled**, its UI surfaces stay hidden. No clutter. No fake options.
- When a plugin is missing/disabled and you hit a direct URL that needs it, scrapmf fails with an actionable message instead of pretending.
- TikTok and Threads runs that require restriction-aware handling depend on plugin support (including `--stop-on-restriction` where required by the flow). Old/broken setups get refused loudly — not silently retried into oblivion.

## See also

- [scrapmf doctor & setup](./doctor-setup)
- [Configuration overview](../configuration/overview)
