---
sidebar_position: 2
sidebar_label: "Ajustes generales"
---

# Ajustes generales

Los valores globales por defecto viven en `~/.config/scrapmf/config.toml`.

Usa este archivo para ajustes que aplican a todos los sitios y ejecuciones.
Para opciones por red usa [Sitios](./sites). Para personas/cuentas guardadas usa
[Perfiles](./profiles).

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
| `output_dir` | `~/scrapmf` | Directorio base de salida. `~` se expande. |
| `archive` | `true` | Mantiene un archivo por cuenta para que las re-ejecuciones salten lo ya descargado. |
| `cookies_from_browser` | sin definir | Sesión de navegador por defecto para todos los sitios. Sin definir = anónimo. |
| `session_interval_seconds` | `2` | Espera mínima entre jobs del mismo sitio y sesión. `0` desactiva solo este delay. Aplica a ejecuciones manuales, tareas y Watch. |
| `watch_max_concurrent` | `4` | Máximo de ciclos Watch concurrentes (rango `1`-`32`). Reinicia el scheduler de Watch después de cambiarlo. |
| `watch_history_days` | `0` | Limpieza automática del historial Watch en días. `0` conserva todo. |
| `language` | `en` | Idioma de UI (`en` o `es`). |

## `[backend]`

| Clave | Por defecto | Qué hace |
|---|---|---|
| `auto_install_backends` | `true` | Ofrece/instala el backend incluido en la primera ejecución interactiva cuando hace falta. |
| `gallery_dl_path` | sin definir | Ruta explícita al binario de gallery-dl. Sobrescribe la resolución normal (avanzado). |

## Cuándo cambiar esto

- **Cambia `output_dir`** si quieres una ubicación por defecto para todas las descargas.
- **Define `cookies_from_browser`** cuando la mayoría de sitios debe usar la misma sesión logueada del navegador.
- **Ajusta `session_interval_seconds`** solo si entiendes los rate limits del sitio. Valores más bajos son más riesgosos.
- **Cambia ajustes de watch** solo si usas Watch (`watch` CLI/TUI).

## Ver también

- [Referencia CLI de config](../cli-reference/config)
- [Ajustes generales en TUI](../interactive-mode/configuration/general-settings)
- [Watch](./watch)
