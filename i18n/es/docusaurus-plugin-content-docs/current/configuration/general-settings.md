---
sidebar_position: 2
sidebar_label: "Ajustes generales"
---

# Ajustes generales

Los defaults globales viven en `~/.config/scrapmf/config.toml`.

Usa este archivo para settings que aplican a todos los sitios y corridas. Para opciones por red, usa [Sitios](./sites). Para personas/cuentas guardadas, usa [Perfiles](./profiles).

## Ejemplo mínimo

```toml
[general]
output_dir = "~/scrapmf"
archive = true
# cookies_from_browser = "firefox"

[backend]
auto_install_backends = true
```

## `[general]`

| Clave | Por defecto | Qué hace |
|---|---|---|
| `output_dir` | `~/scrapmf` | Directorio base de salida. Se expande `~`. |
| `archive` | `true` | Mantiene un archivo de descargas por cuenta para que las re-ejecuciones salten lo ya descargado. |
| `cookies_from_browser` | sin definir | Sesión de navegador por defecto para todos los sitios. Usa `None`/sin definir para scrapeo anónimo. |
| `session_interval_seconds` | `2` | Tiempo mínimo inactivo entre jobs del mismo sitio y sesión. `0` desactiva solo este delay. Aplica a corridas manuales, tareas y Watch. |
| `watch_max_concurrent` | `4` | Máximo de ciclos Watch concurrentes (rango `1`-`32`). Reinicia el scheduler de Watch después de cambiarlo. |
| `watch_history_days` | `0` | Edad de limpieza automática del historial de Watch en días. `0` conserva todo el historial. |
| `language` | `en` | Idioma de UI (`en` o `es`). |

## `[backend]`

| Clave | Por defecto | Qué hace |
|---|---|---|
| `auto_install_backends` | `true` | Ofrece/instala el backend incluido en la primera ejecución interactiva cuando hace falta. |
| `gallery_dl_path` | sin definir | Ruta explícita al binario de gallery-dl. Sobrescribe la resolución normal (avanzado). |

## Cuándo cambiar esto

- **Cambia `output_dir`** si quieres una ubicación por defecto para todas las descargas.
- **Define `cookies_from_browser`** cuando la mayoría de sitios deban usar la misma sesión de navegador logueada.
- **Baja/sube `session_interval_seconds`** solo si entiendes los rate limits del sitio. Valores más bajos son más riesgosos. Velocidad está bien. Que te bloqueen es estúpido.
- **Cambia settings de watch** solo si usas Watch (`watch` comando/TUI).

## Ver también

- [Referencia CLI de config](../cli-reference/config)
- [Watch](./watch)
