# scrapmf plugins

Administra plugins opcionales.

## Sinopsis

```bash
scrapmf plugins list
scrapmf plugins enable <id>
scrapmf plugins disable <id>
scrapmf plugins remove <id>
```

## Comandos

| Comando | Descripción |
|---|---|
| `list` | Lista plugins y su estado. |
| `enable <id>` | Instala/habilita un plugin (por ejemplo `threads` o `tiktok`). |
| `disable <id>` | Deshabilita un plugin pero conserva sus archivos. |
| `remove <id>` | Elimina un plugin completamente. |

El estado también se ve en el menú interactivo **Plugins** y en `scrapmf doctor`.

## Siguiente

[Plugins (interactivo)](../interactive-mode/plugins/overview)
