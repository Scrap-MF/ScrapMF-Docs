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

## Descargar con un perfil guardado

Los perfiles se pueden usar desde **Descargar contenido → Perfil guardado** en
la TUI como un lote reutilizable (elegir perfil, seleccionar cuentas, elegir
contenido, ejecutar).

Para el flujo paso a paso y comportamiento (`All`, selección por cuenta,
atajos, layout de salida), ver [Perfil guardado](../download-content/saved-profile).

En Threads/TikTok, una selección completa `All` se ejecuta como un job nativo;
las selecciones parciales se ejecutan por tipo. Ver [Flujos por sitio](./site-flows) y [Sitios](./sites).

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
