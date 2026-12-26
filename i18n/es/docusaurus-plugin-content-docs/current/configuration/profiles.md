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

Las listas legacy `sites = ["instagram"]` todavía se aceptan y se migran a `accounts` automáticamente.

## Usar perfiles

- Flujo de descarga en TUI: [Perfil guardado](../download-content/saved-profile)
- Fuente de Watch: `profile:NAME` (ver [Watch](./watch))

Los perfiles siguen las reglas normales de resolución de ScrapMF (flags CLI > cuenta/perfil/sitio/global). Si una sesión está pausada por una restricción, reanúdala con [scrapmf safety](../cli-reference/safety).

## Ver también

- [Perfil guardado](../download-content/saved-profile)
- [Sitios](./sites)
- [Tareas](./tasks)
- [Perfiles de cookies](../cookies/profiles)
