---
sidebar_label: "Tareas"
---

# Tareas

Una **tarea** es un lote de contenido guardado: un nombre, las cuentas sobre las que correrla y el contenido que cada cuenta quiere. Las tareas viven en `~/.config/scrapmf/tasks/`.

Las tareas responden *qué y para quién*; un **perfil** responde *cómo* (elecciones de contenido por corrida, overrides de sitio, cookies). Están separadas a propósito — distinto directorio, struct, menús y flujos — pero ambas hablan `Account`, así que una sesión de cookies se comporta igual en ambas.

## Cuándo usar una tarea

- Scrapeas las mismas cuentas con los mismos tipos de contenido cada vez.
- Quieres la media en su propio árbol, nombrado por la tarea (`{scrapmf_root}` toma el nombre de la tarea).
- Quieres una entrada tipo comando en el menú en lugar de volver a elegir tipos.

## Qué guarda una tarea

- Un nombre (tomado del nombre del archivo).
- Un mapa de sitio → cuentas. Cada cuenta lleva su propio username, sesión de cookies y los tipos de contenido que quiere (`kinds`).
- Los kinds son etiquetas del registro de sitios (`Posts`, `Reels`, `Highlights`, `Stories`, `Media`, …). `"All"` se expande por sitio cuando la tarea corre, así que una tarea que abarca redes sigue lo que cada una realmente soporta.

Una tarea **no** guarda configuración de directorio de salida ni templates: la media cae bajo el nombre de la tarea automáticamente.

## Usar una tarea

Desde **Download content → Tasks**:

1. **Create new task** — recorre el wizard: sitio → cuenta → contenido, hasta guardar. Cada cuenta obtiene su propio contenido y sesión de cookies.
2. Elige una tarea guardada para **Run**, **Edit** o **Delete**.
3. **Run** escribe media bajo el nombre de la tarea; el dashboard y el reporte de integridad se comportan como cualquier otro scrape.

`Edit` recorre el wizard otra vez con las cuentas de hoy. `Delete` elimina el archivo guardado.

## Archivos en disco

```text
~/.config/scrapmf/tasks/<name>.toml
```

Los campos de cuenta se aplanan, así que `output_dir` y `extra_args` escritos ahí se respetan (precedencia de `output_dir`: cuenta → sitio → global).

## Ver también

- [Perfil guardado](./saved-profile)
- [Scrape rápido](./quick-scrape)
- [URL(s)](./urls)
- [Configuración → Perfiles](../configuration/profiles)
