---
sidebar_position: 9
---

# FAQ

## ¿Es legal?

Solo descarga contenido al que tengas derecho de acceso, y respeta los Términos de Servicio y rate limits de cada sitio. scrapmf regula las peticiones por defecto (`sleep 3-6`, `sleep-request 8-15`) para que los archivos masivos se mantengan educados.

Y no — "pero lo vi en Instagram" no es un pase de permiso. Solo cuentas a las que tengas acceso y permiso. ¿Cómo consigues permiso para scrapear la cuenta de alguien? No puedes. No preguntes. No les digas.

## ¿Dónde están mis archivos?

Por defecto, `~/scrapmf`. El directorio exacto es `general.output_dir` en `~/.config/scrapmf/config.toml`, sobreescribible por sitio, perfil o cuenta.

## ¿Se saltan las re-descargas?

Sí. Cada ítem descargado se registra en un archivo por cuenta (`~/.config/scrapmf/archive/<site>/<account>.jsonl`), así que las re-ejecuciones solo traen lo nuevo. Desactívalo con `--no-archive`.

## ¿Cómo actualizo?

Los nuevos pins del backend llegan con releases de scrapmf: actualiza scrapmf y luego vuelve a ejecutar `scrapmf setup`. Revisa el último release en GitHub.

## ¿Funciona en Windows / macOS?

El binario es cross-platform. En macOS compila desde fuente con `cargo install --path .`. La captura de cookies de navegador Chromium está documentada para Linux; en Windows usa `--cookies` con un `cookies.txt` exportado.

## ¿Dónde están los logs?

`~/.local/state/scrapmf/logs/`. Se conservan las 20 ejecuciones más nuevas; las viejas se podan automáticamente.

## ¿Qué es Watch?

Watch ejecuta descargas recurrentes en un horario (`scrapmf watch ...`). Reutiliza tareas/perfiles/fuentes custom normales de ScrapMF, respeta guards de sesión y guarda historial en `~/.config/scrapmf/watch/watch.sqlite`. Lo configuras una vez, lo dejas trabajar.

## ¿Qué significa "session paused"?

ScrapMF pausó una sesión/sitio después de una señal de rate limit, acceso denegado o verificación de cuenta. Revisa `scrapmf safety list`, arregla la restricción de la cuenta y luego ejecuta `scrapmf safety resume <ID>`.
