---
sidebar_label: "Perfil guardado"
---

# Perfil guardado

Un **perfil guardado** es un lote reutilizable para una persona o grupo: una o más cuentas en varios sitios, con selecciones de contenido que puedes volver a ejecutar.

Los perfiles guardados se guardan en `~/.config/scrapmf/profiles/`.

## Qué es (y qué no es)

- **Perfil guardado**: un set nombrado de cuentas por red (config de perfil).
- **Perfil de cookies**: un archivo de cookies con nombre usado para autenticación (`cookies/*.txt`).
- **Tarea**: un lote de descarga guardado; útil para corridas repetidas y Watch.
- **Watch**: un scheduler que puede ejecutar un perfil guardado (`profile:NAME`).

## Cuándo usarlo

Usa **Perfil guardado** cuando descargas repetidamente las mismas cuentas. Porque hacer el mismo setup dos veces a mano no es un flujo de trabajo — es un mal hábito.

| Opción | Mejor para |
|---|---|
| Perfil guardado | Cuentas reutilizables en una o más redes, salida estructurada. |
| Scrape rápido | Scrape rápido de una vez con layout más plano. |
| URL(s) | Una o más URLs específicas. |
| Tareas | Lote guardado fijo; también bueno como fuente de Watch. |

## Cómo funciona el flujo

1. **Elige un perfil** (los perfiles de ejemplo se ocultan).
2. **Selecciona cuentas** (multi-selección; puedes mezclar sitios).
3. **Selecciona tipos de contenido** para cada cuenta seleccionada.
4. **Revisa y ejecuta** en el preview/dashboard.

Navegación: `Esc` vuelve al paso anterior.

### Comportamiento de selección de contenido

- Si un sitio no tiene menú de contenido, ScrapMF usa `Posts` por defecto.
- Si seleccionas una cuenta con menú (o sitios mezclados), ScrapMF pregunta por cuenta.
- Si seleccionas 2+ cuentas del mismo sitio con menú, ScrapMF puede aplicar la misma selección de contenido a todas.
- **All** selecciona todos los tipos de contenido soportados por ese sitio.

Para Threads y TikTok, una selección completa **All** corre como un solo job nativo ("all content") sin flags de selección de contenido. Las selecciones parciales corren como jobs explícitos por tipo. Ver [Flujos por sitio](../configuration/site-flows).

## Dónde se guardan los archivos

El modo Perfil guardado usa el nombre del perfil como raíz:

```text
{scrapmf_root}/{category}/{username|user}/<site.toml suffix>
```

- `scrapmf_root` = nombre del perfil.
- El sufijo final (posts/reels/stories/highlights/...) viene de `sites/<site>.toml`.

Cambiar templates de sitio afecta descargas nuevas; los archivos existentes no se mueven. Ver [Configuración de sitios](../configuration/sites).

## Cookies y resolución de config

Los perfiles guardados usan la resolución normal de config de ScrapMF:

- Salida: cuenta/perfil/sitio/general (CLI `--output` gana cuando se usa).
- Cookies: flag CLI > perfil de cookies con nombre > cuenta > perfil > sitio > setting global de navegador.
- Args extra: args del sitio mezclados con args de la cuenta (validados).

Si una sesión/sitio está pausada por una restricción (rate limit/verificación/acceso denegado), resuélvelo y reanuda con [scrapmf safety](../cli-reference/safety).

## Re-ejecuciones y seguridad

- Re-ejecutar el mismo perfil descarga solo ítems nuevos (archive por cuenta).
- Desactiva dedup para una corrida con `--no-archive` (CLI).
- Usa `--dry-run` (CLI) para validar antes de descargar.
- El dashboard agrupa jobs por ruta (`root → site → account`) y muestra una hoja por selección. `Ctrl+C` cancela.

Solo cuentas/contenido a los que tengas acceso y permiso. Siempre.

## Ejemplos

- Un perfil con cuentas de Instagram + TikTok + X, seleccionando contenido distinto por cuenta.
- Varias cuentas de Instagram usando el mismo atajo de selección de contenido.
- Un perfil programado con Watch como `profile:NAME`.

## Notas comunes

- Si no hay perfiles, crea uno primero.
- Si un perfil no tiene cuentas, agrega cuentas en configuración.
- Faltan config/plugins de sitio puede limitar o bloquear una corrida (TikTok/Threads necesitan sus plugins de MFApplications habilitados).

## Ver también

- [Configuración: Perfiles](../configuration/profiles)
- [Sitios](../configuration/sites)
- [Tareas](./tasks)
- [Watch](../cli-reference/watch)
- [Scrape rápido](./quick-scrape)
