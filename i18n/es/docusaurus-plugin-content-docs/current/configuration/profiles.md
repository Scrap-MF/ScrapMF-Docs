---
sidebar_position: 4
sidebar_label: "Perfiles"
---

# Perfiles

Un perfil es un grupo reutilizable con nombre de cuentas en distintos sitios.
Los perfiles se guardan como TOML en `~/.config/scrapmf/profiles/`.

No es lo mismo que un **perfil de cookies** (`cookies/*.txt`, usado para
autenticación). Ver [Perfiles de cookies](../cookies/profiles).

## Forma del archivo

```toml
profile = "example"
display_name = "example"

[accounts.instagram]
[[accounts.instagram]]
username = "sbtn_mf"
```

Las cuentas heredan los valores por defecto de `sites/<site>.toml`; solo el
username es obligatorio.

## Overrides por cuenta

Cada cuenta puede sobrescribir valores del sitio:

| Clave | Significado |
|---|---|
| `output_dir` | Directorio de salida por cuenta. |
| `cookies` / `cookies_from_browser` / `cookie_profile` | Fuente de cookies por cuenta. |
| `extra_args` | Argumentos extra por cuenta. |
| `rate_limit` | Limitación por cuenta. |

Un perfil también puede llevar `overrides` con secciones completas tipo
`sites/<site>.toml`, para que una misma persona tenga ajustes distintos por cuenta.

## Administrar perfiles

Puedes administrar perfiles desde la TUI (**Configuración → Manage Profiles**) o
editando archivos TOML.

Desde la TUI puedes crear, editar y borrar perfiles sin tocar TOML.

Las listas legacy `sites = ["instagram"]` todavía se aceptan y se migran a
`accounts` automáticamente.

## Usar un perfil guardado para descargar

En la TUI, **Descargar contenido → Perfil guardado** ejecuta un perfil como lote
reutilizable.

Flujo:
1. Elegir perfil (los perfiles de ejemplo se ocultan).
2. Seleccionar cuentas (multiselección; se pueden mezclar sitios).
3. Seleccionar tipos de contenido por cuenta.
4. Revisar y ejecutar.

Comportamiento:
- Si un sitio no tiene menú de contenido, ScrapMF usa `Posts` por defecto.
- Si seleccionas 1 cuenta con menú (o sitios mixtos), ScrapMF pregunta por cuenta.
- Si seleccionas 2+ cuentas del mismo sitio con menú, ScrapMF puede aplicar la misma selección a todas.
- `All` selecciona todos los tipos soportados por ese sitio.
- `Esc` vuelve al paso anterior.

En Threads/TikTok, una selección completa `All` se ejecuta como un job nativo;
las selecciones parciales se ejecutan por tipo. Ver
[Personalizar nombres y disposición](./sites#personalizar-nombres-y-disposición).

## Layout de salida

Las ejecuciones de perfil guardado usan el nombre del perfil como raíz:

```text
{scrapmf_root}/{category}/{username|user}/<sufijo de sites/<site>.toml>
```

- `scrapmf_root` = nombre del perfil.
- El sufijo final viene de `sites/<site>.toml`.

## Cookies y resolución de configuración

Los perfiles usan las reglas normales de resolución:

- Cookies: flag CLI > perfil de cookies nombrado > cuenta > perfil > sitio > navegador global.
- Salida: CLI `--output` > cuenta/perfil/sitio > `general.output_dir`.
- Args extra: args del sitio fusionados con los de la cuenta (validados).

Si una sesión/sitio queda pausada por una restricción, reanúdala con
[scrapmf safety](../cli-reference/safety).

## Watch

Un perfil puede usarse como fuente de Watch: `profile:NAME`.
Ver [Watch](./watch).

## Ver también

- [Sitios](./sites)
- [Tareas](./tasks)
- [Perfiles de cookies](../cookies/profiles)
- [Ajustes generales](./general-settings)
