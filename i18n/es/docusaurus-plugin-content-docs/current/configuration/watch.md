---
sidebar_position: 6
sidebar_label: "Watch"
---

# Watch

Watch ejecuta descargas recurrentes en un horario. Reutiliza el motor normal de scrape, el archive y las reglas de safety de sesión.

Configúralo. Déjalo trabajar. Ve a hacer algo que sí necesite tu cerebro.

## Configúralo

La mayoría solo necesita una fuente (`task:NAME`, `profile:NAME` o `custom:NAME`), un intervalo (`--every`, mínimo 60 segundos) y notificaciones opcionales.

- Referencia completa de comandos: [CLI de Watch](../cli-reference/watch)
- TUI: **Watch → Add monitor**

## Ajustes globales relacionados

En `config.toml` `[general]`:

- `watch_max_concurrent` — máximo de ciclos Watch concurrentes (por defecto `4`, rango `1`-`32`). Reinicia el scheduler después de cambiarlo.
- `watch_history_days` — limpieza automática de historial (`0` conserva todo).
- `session_interval_seconds` — tiempo mínimo inactivo entre jobs del mismo sitio/sesión.

Ver [Ajustes generales](./general-settings).

## Archivos de estado

Watch guarda su horario/historial en `~/.config/scrapmf/watch/watch.sqlite`. Se gestiona automáticamente; normalmente no lo editas.

Las fuentes watch custom viven en `~/.config/scrapmf/watch/NAME.toml` y usan el formato de tarea. Ver [CLI de Watch](../cli-reference/watch#fuentes) para el formato de fuente.

## Ver también

- [CLI de Watch](../cli-reference/watch)
- [Safety](../cli-reference/safety)
- [Tareas](./tasks)
