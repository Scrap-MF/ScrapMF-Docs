# scrapmf plugins

Manage optional plugins.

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

Plugin state is also visible in the interactive **Plugins** menu and in
`scrapmf doctor`.

## See also

- [scrapmf doctor & setup](./doctor-setup)
- [Configuration overview](../configuration/overview)
