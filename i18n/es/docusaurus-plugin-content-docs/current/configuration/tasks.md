---
sidebar_position: 5
sidebar_label: "Tareas"
---

# Tareas

Una tarea es un lote guardado: cuentas y tipos de contenido fijos que puedes
ejecutar de nuevo.

Las tareas se guardan como archivos TOML en `~/.config/scrapmf/tasks/`.

## Para qué sirven

- Reusar la misma selección desde la TUI (**Descargar contenido → Tareas**).
- Ejecutar un lote guardado desde Watch con `task:NAME`.

## Ejemplo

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

Los campos exactos dependen de las opciones guardadas por sitio/cuenta. La forma
más fácil de crear o editar tareas es desde el menú interactivo.

## Notas

- Los nombres de tareas se usan en Watch (`task:NAME`).
- Las tareas reutilizan la resolución normal de sitio/perfil/cookies y las reglas de seguridad de sesión.
- Para fuentes custom solo de Watch, ver [Watch](./watch).

## Ver también

- [Descargar contenido: Tareas](../interactive-mode/download-content/tasks)
- [Watch](./watch)
