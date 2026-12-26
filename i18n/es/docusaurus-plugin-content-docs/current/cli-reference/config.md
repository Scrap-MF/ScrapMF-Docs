# scrapmf config

Gestiona la configuración TOML.

Sin settings misteriosos. Un archivo, reglas claras, escrituras atómicas.

## Subcomandos

| Comando | Descripción |
|---|---|
| `scrapmf config list` | Imprime el `config.toml` actual. |
| `scrapmf config path` | Imprime la ubicación del archivo de configuración. |
| `scrapmf config edit` | Abre `$EDITOR` (o `$VISUAL`, por defecto `vi`) y valida el resultado. |
| `scrapmf config` | Menú interactivo. |

## El archivo

La config vive en `~/.config/scrapmf/config.toml` (modo `0600`, directorio `0700`). Las escrituras son atómicas: el contenido nuevo se escribe en un archivo temporal y se renombra sobre el original, para que un crash no te deje con un archivo a medio escribir.

```toml
[general]
output_dir = "~/scrapmf"
archive = true
# cookies_from_browser = "brave-origin"
# session_interval_seconds = 2
# watch_max_concurrent = 4
# watch_history_days = 0

[backend]
# gallery_dl_path = "/custom/path"
# auto_install_backends = true
```

### `[general]`

| Clave | Por defecto | Significado |
|---|---|---|
| `output_dir` | `~/scrapmf` | Directorio base de salida. Se expande `~`. |
| `archive` | `true` | Mantiene un archivo de descargas por cuenta (dedup). |
| `cookies_from_browser` | sin definir | Navegador desde el cual leer cookies de sesión, para todos los sitios. |
| `session_interval_seconds` | `2` | Tiempo mínimo inactivo entre jobs del mismo sitio y sesión. `0` desactiva solo este delay. Aplica a corridas manuales, tareas y watch (incluyendo lookups/dry runs). |
| `watch_max_concurrent` | `4` | Máximo de ciclos Watch concurrentes, incluyendo jobs en cola por una sesión. Rango válido: `1`-`32`. Reinicia el scheduler después de cambiarlo. |
| `watch_history_days` | `0` | Borra historial de Watch más viejo que esta cantidad de días. `0` conserva todo el historial. La limpieza corre al iniciar el scheduler y cada 24 horas. |
| `language` | `en` | Idioma de UI (`en` o `es`). |

### `[backend]`

| Clave | Por defecto | Significado |
|---|---|---|
| `gallery_dl_path` | sin definir | Ruta explícita a un binario de gallery-dl, sobrescribe incluso el incluido. |
| `auto_install_backends` | `true` | Ofrece instalar el backend incluido en la primera ejecución interactiva. |

## Siguiente

[Resumen de configuración](../configuration/overview) · [Watch](./watch)
