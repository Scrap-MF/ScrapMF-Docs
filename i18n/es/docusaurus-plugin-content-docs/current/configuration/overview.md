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

## Precedencia de resolución

| Qué | Orden (gana el primero) |
|---|---|
| Directorio de salida | CLI `--output` > preset/sitio `output_dir` > `general.output_dir` |
| Cookies | flag CLI > `cookie_profile` nombrado > cuenta > perfil > sitio > `general.cookies_from_browser` |
| Args extra | `extra_args` del sitio fusionados con los de la cuenta; validados contra lista permitida |

Los archivos en capas se cargan en cada ejecución: un archivo en `sites/` o
`profiles/` reemplaza el mapa inline del mismo nombre en `config.toml`.

## Ajustes generales (notables)

`[general]` en `config.toml` también controla coordinación en runtime:

- `session_interval_seconds` (por defecto `2`): tiempo mínimo de espera entre jobs del mismo sitio y sesión (`0` desactiva solo este delay).
- `watch_max_concurrent` (por defecto `4`, rango `1`-`32`): máximo de ciclos Watch concurrentes.
- `watch_history_days` (por defecto `0`): limpieza automática del historial Watch en días (`0` conserva todo).

## Siguiente

[Sitios](./sites) · [Perfiles](./profiles) · [Watch CLI](../cli-reference/watch) · [Safety](../cli-reference/safety)
