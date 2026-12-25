---
sidebar_label: "Perfil guardado"
---

# Perfil guardado

Un **perfil guardado** es un lote reutilizable para una persona o grupo: una o
más cuentas en distintas redes, con selecciones de contenido que puedes volver a
ejecutar.

Los perfiles guardados se guardan en `~/.config/scrapmf/profiles/`.

## Qué es (y qué no es)

- **Perfil guardado**: un conjunto con nombre de cuentas por red (config de perfil).
- **Perfil de cookies**: un archivo de cookies con nombre usado para autenticación (`cookies/*.txt`).
- **Tarea**: un lote de descarga guardado; útil para repetir ejecuciones y Watch.
- **Watch**: un programador que puede ejecutar un perfil guardado (`profile:NAME`).

## Cuándo usarlo

Usa **Perfil guardado** cuando descargas repetidamente las mismas cuentas.

| Opción | Mejor para |
|---|---|
| Perfil guardado | Cuentas reutilizables en una o más redes, salida estructurada. |
| Scrape rápido | Descarga rápida puntual con layout más plano. |
| URL(s) | Una o más URLs específicas. |
| Tareas | Lote fijo guardado; también sirve como fuente de Watch. |

## Cómo funciona el flujo

1. **Elige un perfil** (los perfiles de ejemplo se ocultan).
2. **Selecciona cuentas** (multiselección; puedes mezclar sitios).
3. **Selecciona tipos de contenido** para cada cuenta seleccionada.
4. **Revisa y ejecuta** en la vista previa/dashboard.

Navegación: `Esc` vuelve al paso anterior.

### Comportamiento de selección de contenido

- Si un sitio no tiene menú de contenido, ScrapMF usa `Posts` por defecto.
- Si seleccionas 1 cuenta con menú (o sitios mixtos), ScrapMF pregunta por cuenta.
- Si seleccionas 2+ cuentas del mismo sitio con menú, ScrapMF puede aplicar la misma selección a todas.
- **All** selecciona todos los tipos de contenido soportados por ese sitio.

En Threads y TikTok, una selección completa **All** se ejecuta como un solo job
nativo ("all content") sin flags de selección. Las selecciones parciales usan
jobs explícitos por tipo. Ver [Flujos por sitio](./site-flows).

## Dónde se guardan los archivos

El modo perfil guardado usa el nombre del perfil como raíz:

```text
{scrapmf_root}/{category}/{username|user}/<sufijo de sites/<site>.toml>
```

- `scrapmf_root` = nombre del perfil.
- El sufijo final (posts/reels/stories/highlights/...) viene de `sites/<site>.toml`.

Cambiar plantillas del sitio afecta descargas nuevas; los archivos existentes no
se mueven. Ver [Configuración de sitios](../../configuration/sites).

## Cookies y resolución de configuración

Los perfiles guardados usan la resolución normal de configuración de ScrapMF:

- Salida: cuenta/perfil/sitio/general (CLI `--output` gana cuando se usa).
- Cookies: flag CLI > perfil de cookies nombrado > cuenta > perfil > sitio > navegador global.
- Args extra: args del sitio fusionados con los de la cuenta (validados).

Si una sesión/sitio queda pausada por una restricción (rate limit/verificación/acceso
denegado), resuélvelo y reanuda con [scrapmf safety](../../cli-reference/safety).

## Re-ejecuciones y seguridad

- Re-ejecutar el mismo perfil descarga solo lo nuevo (archive por cuenta).
- Desactiva dedup en una ejecución con `--no-archive` (CLI).
- Usa `--dry-run` (CLI) para validar antes de descargar.
- El dashboard agrupa jobs por ruta (`raíz → sitio → cuenta`) y muestra una hoja por selección. `Ctrl+C` cancela.

## Ejemplos

- Un perfil con cuentas de Instagram + TikTok + X, seleccionando contenido distinto por cuenta.
- Varias cuentas de Instagram usando el atajo de misma selección.
- Un perfil programado con Watch como `profile:NAME`.

## Notas comunes

- Si no hay perfiles, crea uno primero.
- Si un perfil no tiene cuentas, agrégalas en configuración.
- Falta de config de sitio/plugins puede limitar o bloquear una ejecución (TikTok/Threads requieren sus plugins habilitados).

## Ver también

- [Configuración: Perfiles](../../configuration/profiles)
- [Sitios](../../configuration/sites)
- [Tareas](./tasks)
- [Watch](../../cli-reference/watch)
- [Scrape rápido](./quick-scrape)
