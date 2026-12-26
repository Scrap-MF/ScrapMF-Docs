---
sidebar_position: 5
sidebar_label: "Tareas"
---

# Tareas

Una tarea es un lote guardado: cuentas fijas y elecciones de contenido que puedes volver a ejecutar.

Las tareas se guardan como archivos TOML en `~/.config/scrapmf/tasks/` y se pueden ejecutar desde el TUI o desde Watch como `task:NAME`.

Lo armas una vez. Lo corres para siempre. Ese es el punto.

## Qué contiene una tarea

- Un nombre (nombre del archivo).
- Un mapa de sitio → cuentas, cada una con username, sesión y `kinds`.
- `"All"` se expande por sitio cuando la tarea corre.

Las tareas no guardan config de salida/templates; la media cae bajo el nombre de la tarea.

Para el flujo completo del wizard y uso, ver [Descargar contenido → Tareas](../download-content/tasks).

## Notas

- Los nombres de tareas los usa Watch (`task:NAME`).
- Las tareas reutilizan la resolución normal de sitio/perfil/cookies y las reglas de safety de sesión.
- Para fuentes custom solo de Watch, ver [Watch](./watch).

## Ver también

- [Descargar contenido → Tareas](../download-content/tasks)
- [Watch](./watch)
