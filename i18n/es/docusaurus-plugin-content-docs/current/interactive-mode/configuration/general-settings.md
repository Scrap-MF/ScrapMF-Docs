---
sidebar_label: "Ajustes generales"
---

# Ajustes generales

**Ajustes generales** edita los valores globales por defecto en `config.toml`.

## Opciones

- **Directorio de salida** — ubicación por defecto para archivos descargados (`~/scrapmf`).
  `~` y `$HOME` se expanden.
- **Archive** — on/off. Cuando está activo, cada elemento descargado se registra para que
  las re-ejecuciones solo bajen lo nuevo.
- **Cookies del navegador** — el canal de navegador único del que cada sitio toma su sesión,
  o `None` para scraping anónimo.

## Plugins

El estado de plugins (Threads, TikTok, Termux MediaScan) se gestiona desde el
menú **Plugins**, no aquí.

## Claves adicionales de config

Algunos ajustes de runtime se configuran en `config.toml` (ver
[referencia de config](../../cli-reference/config)):

- `session_interval_seconds` — espera mínima entre jobs del mismo sitio y sesión.
- `watch_max_concurrent` — máximo de ciclos Watch concurrentes.
- `watch_history_days` — retención automática del historial Watch.

## Ver también

- [Perfiles de cookies](./cookie-profiles)
- [Resumen de configuración](../../configuration/overview)
