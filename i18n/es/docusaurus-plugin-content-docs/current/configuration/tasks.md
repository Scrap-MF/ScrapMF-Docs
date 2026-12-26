---
sidebar_position: 5
sidebar_label: "Tareas"
---

# Tareas

Una tarea es un lote guardado: cuentas fijas y elecciones de contenido que puedes volver a ejecutar.

Las tareas se guardan como archivos TOML en `~/.config/scrapmf/tasks/`.

## Para qué sirven las tareas

- Reusar la misma selección de descarga desde el TUI (**Download content → Tasks**).
- Ejecutar un lote guardado desde Watch con `task:NAME`.

Lo armas una vez. Lo corres para siempre. Ese es el punto.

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

Los campos exactos dependen de las opciones de sitio/cuenta que guardaste. La forma más fácil de crear o editar tareas es desde el menú interactivo.

## Notas

- Los nombres de tareas los usa Watch (`task:NAME`).
- Las tareas reutilizan la resolución normal de sitio/perfil/cookies y las reglas de safety de sesión.
- Para fuentes custom solo de Watch, ver [Watch](./watch).

## Ver también

- [Watch](./watch)
