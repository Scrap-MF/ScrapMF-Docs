---
sidebar_position: 1
sidebar_label: "Resumen"
---

# Resumen de configuración

Todo vive bajo `~/.config/scrapmf/` (consciente de XDG):

```
~/.config/scrapmf/
├── config.toml        # valores globales por defecto
├── sites/*.toml       # opciones por red
├── profiles/*.toml    # personas = mapa de sitio → cuentas
├── tasks/*.toml       # lotes guardados (contenido fijo, cuentas fijas)
├── cookies/*.txt      # perfiles de cookies con nombre (formato Netscape)
├── archive/           # memoria de descargas por cuenta (JSONL)
├── watch/             # monitores watch y fuentes custom
│   ├── watch.sqlite
│   └── <name>.toml
└── session-safety/    # restricciones pausadas de sitio/sesión (estado local)
    └── restrictions.sqlite
```

## Qué configurar primero

| Necesidad | Dónde |
|---|---|
| Carpeta de salida, archive, sesión de navegador por defecto, intervalo de sesión | [Ajustes generales](./general-settings) |
| Opciones por red (salida, cookies, rate limits, args del extractor) | [Sitios](./sites) |
| Una persona con cuentas en varias redes | [Perfiles](./profiles) |
| Un lote reutilizable (cuentas + contenido fijo) | [Tareas](./tasks) |
| Descargas recurrentes | [Watch](./watch) y [CLI de Watch](../cli-reference/watch) |
| Archivos de cookies con nombre / captura desde navegador | [Perfiles de cookies](../cookies/profiles) |

## Precedencia de resolución

| Qué | Orden (gana el primero) |
|---|---|
| Directorio de salida | CLI `--output` > preset/sitio `output_dir` > `general.output_dir` |
| Cookies | flag CLI > `cookie_profile` nombrado > cuenta > perfil > sitio > `general.cookies_from_browser` |
| Args extra | `extra_args` del sitio fusionados con los de la cuenta; validados contra lista permitida |

Los archivos en capas se cargan en cada ejecución: un archivo en `sites/` o
`profiles/` reemplaza el mapa inline del mismo nombre en `config.toml`.

## Estado de seguridad

Las restricciones de sesión (rate limit / verificación / acceso denegado) se
guardan localmente en `session-safety/` y deben reanudarse explícitamente. Ver
[scrapmf safety](../cli-reference/safety).
