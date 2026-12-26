---
sidebar_position: 4
sidebar_label: "Perfiles"
---

# Perfiles

Un perfil es un grupo reutilizable de cuentas en varios sitios. Los perfiles se guardan como archivos TOML en `~/.config/scrapmf/profiles/`.

Esto es distinto de un **perfil de cookies** (`cookies/*.txt`, usado para autenticación). Ver [Perfiles de cookies](../cookies/profiles).

## Forma del archivo de perfil

```toml
profile = "example"
display_name = "example"

[accounts.instagram]
[[accounts.instagram]]
username = "sbtn_mf"
```

Las cuentas heredan defaults de `sites/<site>.toml`; solo el username es obligatorio.

## Overrides por cuenta

Cada cuenta puede sobrescribir defaults del sitio:

| Clave | Significado |
|---|---|
| `output_dir` | Directorio de salida específico de la cuenta. |
| `cookies` / `cookies_from_browser` / `cookie_profile` | Fuente de cookies específica de la cuenta. |
| `extra_args` | Argumentos extra específicos de la cuenta. |
| `rate_limit` | Throttling específico de la cuenta. |

Un perfil también puede llevar `overrides` con secciones con forma de `sites/<site>.toml`, para que una misma persona tenga settings distintos por cuenta.

## Gestionar perfiles

Puedes gestionar perfiles desde el TUI (**Configuration → Manage Profiles**) o editando archivos TOML.

Desde el TUI puedes crear, editar y borrar perfiles sin tocar TOML.

Las listas legacy `sites = ["instagram"]` todavía se aceptan y se migran a `accounts` automáticamente.

## Descargar con un perfil guardado

Los perfiles se pueden usar desde **Download content → Saved profile** en el TUI como lote reutilizable (elegir perfil, seleccionar cuentas, elegir contenido, ejecutar).

Para el flujo paso a paso y comportamiento (`All`, selección por cuenta, atajos, layout de salida), ver [Perfil guardado](../download-content/saved-profile).

Para Threads/TikTok, una selección completa **All** corre como un solo job nativo; selecciones parciales corren por tipo. Ver [Flujos por sitio](./site-flows) y [Sitios](./sites).

## Cookies y resolución de config

Los perfiles usan reglas normales de resolución:

- Cookies: flag CLI > perfil de cookies con nombre > cuenta > perfil > sitio > setting global de navegador.
- Salida: CLI `--output` > cuenta/perfil/sitio > `general.output_dir`.
- Args extra: args del sitio mezclados con args de la cuenta (validados).

Si una sesión/sitio está pausada por una restricción, reanúdala con [scrapmf safety](../cli-reference/safety).

## Watch

Un perfil puede usarse como fuente de Watch: `profile:NAME`. Ver [Watch](./watch).

## Ver también

- [Sitios](./sites)
- [Tareas](./tasks)
- [Perfiles de cookies](../cookies/profiles)
- [Ajustes generales](./general-settings)
