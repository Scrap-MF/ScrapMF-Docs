# scrapmf config

Administra la configuración TOML.

## Subcomandos

| Comando | Descripción |
|---|---|
| `scrapmf config list` | Imprime el `config.toml` actual. |
| `scrapmf config path` | Imprime la ubicación del archivo de configuración. |
| `scrapmf config edit` | Abre `$EDITOR` (o `$VISUAL`, por defecto `vi`) y valida el resultado. |
| `scrapmf config` | Menú interactivo. |

## El archivo

La configuración vive en `~/.config/scrapmf/config.toml` (modo `0600`,
directorio `0700`). Las escrituras son atómicas.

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
| `output_dir` | `~/scrapmf` | Directorio base de salida. `~` se expande. |
| `archive` | `true` | Mantiene un archivo de descarga por cuenta (dedup). |
| `cookies_from_browser` | sin definir | Navegador desde el que leer cookies de sesión para todos los sitios. |
| `session_interval_seconds` | `2` | Tiempo mínimo de espera entre jobs del mismo sitio y sesión. `0` desactiva solo este delay. Aplica a ejecuciones manuales, tareas y watch (incluyendo lookups/dry runs). |
| `watch_max_concurrent` | `4` | Máximo de ciclos Watch concurrentes, incluyendo jobs en cola por sesión. Rango válido: `1`-`32`. Reinicia el scheduler después de cambiarlo. |
| `watch_history_days` | `0` | Borra historial de Watch más antiguo que esta cantidad de días. `0` conserva todo el historial. La limpieza corre al iniciar el scheduler y cada 24 horas. |
| `language` | `en` | Idioma de UI (`en` o `es`). |

### `[backend]`

| Clave | Por defecto | Significado |
|---|---|---|
| `gallery_dl_path` | sin definir | Ruta explícita a un binario de gallery-dl, que reemplaza incluso al incluido. |
| `auto_install_backends` | `true` | Ofrece instalar el backend incluido en la primera ejecución interactiva. |

## Siguiente

[Resumen de configuración](../configuration/overview) · [Watch](./watch)
