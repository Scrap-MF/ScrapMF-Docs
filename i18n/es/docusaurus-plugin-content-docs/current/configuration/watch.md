---
sidebar_position: 6
sidebar_label: "Watch"
---

# Watch

Watch ejecuta descargas recurrentes en un horario. Reusa el motor normal de
scrape, el archive y las reglas de seguridad de sesión.

## Qué necesitas configurar

La mayoría de usuarios solo necesita:

- una fuente a ejecutar (`task:NAME`, `profile:NAME` o `custom:NAME`);
- un intervalo (`--every`, mínimo 60 segundos);
- notificaciones opcionales.

Usa la [CLI de Watch](../cli-reference/watch) o el menú **Watch** en la TUI.

## Fuentes

| Fuente | Significado |
|---|---|
| `task:NAME` | Ejecuta una tarea guardada de `tasks/`. |
| `profile:NAME` | Ejecuta las cuentas/overrides de un perfil. |
| `custom:NAME` | Ejecuta un archivo de fuente watch custom. |

## Fuente watch custom

Las fuentes custom viven en `~/.config/scrapmf/watch/NAME.toml` y usan el
formato de tarea:

```toml
[[accounts.instagram]]
username = "example"
kinds = ["Posts"]
session = { source = "anonymous" }
```

Puedes crear/editar fuentes custom desde el wizard de Watch en la TUI.

## Ajustes globales relacionados

En `[general]` de `config.toml`:

- `watch_max_concurrent` — máximo de ciclos Watch concurrentes (por defecto `4`).
- `watch_history_days` — limpieza automática del historial (`0` conserva todo).
- `session_interval_seconds` — espera mínima entre jobs del mismo sitio/sesión.

Ver [Ajustes generales](./general-settings).

## Archivos de estado

Watch guarda horario/historial en `~/.config/scrapmf/watch/watch.sqlite`.
Se administra automáticamente; normalmente no hace falta editarlo.

## Ver también

- [CLI de Watch](../cli-reference/watch)
- [Watch interactivo](../interactive-mode/watch/overview)
- [Safety](../cli-reference/safety)
