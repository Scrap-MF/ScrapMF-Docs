---
sidebar_position: 9
---

# FAQ

## ¿Es legal?

Solo descarga contenido al que tengas derecho de acceso, y respeta los Términos de Servicio y rate limits de cada sitio. scrapmf regula las peticiones por defecto (`sleep 3-6`, `sleep-request 8-15`) para que los archivos masivos se mantengan educados.

Y no — "pero lo vi en Instagram" no es un pase de permiso. Solo cuentas a las que tengas acceso y permiso. ¿Cómo consigues permiso para scrapear la cuenta de alguien? No puedes. No preguntes. No les digas.

## ¿Dónde están mis archivos?

Por defecto, `~/scrapmf`. El directorio exacto es `general.output_dir` en `~/.config/scrapmf/config.toml`, sobreescribible por sitio, perfil o cuenta.

## ¿Cómo actualizo?

Los nuevos pins del backend llegan con releases de scrapmf: actualiza scrapmf y luego vuelve a ejecutar `scrapmf setup`.

## ¿Funciona en Windows / macOS?

Sí. El binario es cross-platform. En macOS compila desde fuente con `cargo install --path .`. En Windows, prefiere captura de cookies de Firefox o importa un `cookies.txt` (ver [Perfiles de cookies](./cookies/profiles)).

## Algo se rompió — ¿y ahora?

Empieza por [Problemas comunes](./troubleshooting/common-issues) y ejecuta `scrapmf doctor`. Para sesiones pausadas, ver [scrapmf safety](./cli-reference/safety).
