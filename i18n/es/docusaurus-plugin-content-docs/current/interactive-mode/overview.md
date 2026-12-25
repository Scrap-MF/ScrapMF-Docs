# Modo interactivo

Ejecutar `scrapmf` sin argumentos en un TTY abre el menú principal:

- **[Descargar contenido](./download-content/overview)** — Perfil guardado, URL(s), Scrape rápido, Tareas
- **[Configuración](./configuration/overview)** — perfiles de cookies, sitios, perfiles, ajustes generales
- **[Plugins](./plugins/overview)** — activar o desactivar extras opcionales (Threads, TikTok, Termux scan)
- **[Doctor](./doctor/overview)** — comprobación del backend y del sistema
- **Watch** — descargas recurrentes y su historial
- **Salir**

## Descargar contenido

La entrada **Descargar contenido** está documentada en su propia sección:

- [Resumen](./download-content/overview) — las rutas de scrape y cuándo usar cada una
- [Perfil guardado](./download-content/saved-profile) — lotes reutilizables
- [URL(s)](./download-content/urls) — pega enlaces y detecta el sitio automáticamente
- [Scrape rápido](./download-content/quick-scrape) — árbol plano `<cuenta>/<contenido>`
- [Tareas](./download-content/tasks) — lotes de contenido guardados
- [Flujos por sitio](./download-content/site-flows) — Twitter/X, Instagram,
  Threads, TikTok, Facebook

## El dashboard

En un TTY cada lote se ejecuta dentro de un dashboard a pantalla completa. Los
jobs se agrupan por ruta (`raíz → sitio → cuenta`) y muestran una hoja por
selección, con contadores de archivos en vivo y progreso por pasos cuando un job
ejecuta varios extractores. Pulsa Ctrl+C para abortar (código de salida `130`).

Como los terminales no pueden copiar desde la pantalla alterna, cada job también
duplica la salida de gallery-dl en un log persistente:

```
~/.local/state/scrapmf/logs/<timestamp>-<site>-<user>.log
```

Se conservan automáticamente los 20 logs más nuevos; los antiguos se eliminan.

## Watch

Watch programa descargas recurrentes desde tareas guardadas, perfiles o fuentes
personalizadas de watch. Usa el mismo motor de scrape, guardas de sesión y
política de Archive que las ejecuciones normales. Ver [Watch](./watch/overview)
y la [referencia CLI](../cli-reference/watch).

## Siguiente

[El backend gallery-dl fijado](../backend/pinned-gallery-dl)
