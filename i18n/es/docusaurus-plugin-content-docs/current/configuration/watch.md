---
sidebar_position: 6
sidebar_label: "Watch"
---

# Watch

Watch ejecuta descargas recurrentes en un horario. Reutiliza el motor normal de scrape, el archive y las reglas de safety de sesión.

Configúralo. Déjalo trabajar. Ve a hacer algo que sí necesite tu cerebro.

## Qué necesitas configurar

La mayoría solo necesita:

- una fuente a ejecutar (`task:NAME`, `profile:NAME` o `custom:NAME`);
- un intervalo (`--every`, mínimo 60 segundos);
- notificaciones opcionales.

Usa la [CLI de Watch](../cli-reference/watch) o el menú **Watch** del TUI.

## Fuentes

| Fuente | Significado |
|---|---|
| `task:NAME` | Ejecuta una tarea guardada de `tasks/`. |
| `profile:NAME` | Ejecuta cuentas/overrides de un perfil. |
| `custom:NAME` | Ejecuta un archivo de fuente watch custom. |

## Fuente watch custom

Las fuentes custom viven en `~/.config/scrapmf/watch/NAME.toml` y usan el formato de tarea:

```toml
[[accounts.instagram]]
username = "example"
kinds = ["Posts"]
session = { source = "anonymous" }
```

Puedes crear/editar fuentes custom desde el wizard de Watch en el TUI.

## Ajustes globales relacionados

En `config.toml` `[general]`:

- `watch_max_concurrent` — máximo de ciclos Watch concurrentes (por defecto `4`).
- `watch_history_days` — limpieza automática de historial (`0` conserva todo).
- `session_interval_seconds` — tiempo mínimo inactivo entre jobs del mismo sitio/sesión.

Ver [Ajustes generales](./general-settings).

## Archivos de estado

Watch guarda su horario/historial en `~/.config/scrapmf/watch/watch.sqlite`. Se gestiona automáticamente; normalmente no lo editas.

## Ver también

- [CLI de Watch](../cli-reference/watch)
- [Safety](../cli-reference/safety)
