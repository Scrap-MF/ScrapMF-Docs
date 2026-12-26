# Problemas comunes

¿Algo se rompió? Bien. Diagnostica, arregla, sigue.

Síntomas, causas y arreglos para los fallos más frecuentes de scrapmf.

## "gallery-dl backend is not installed"

Ejecuta `scrapmf setup` para instalar el backend pineado. Si ya está instalado, revisa `doctor` — te dice el binario resuelto y su origen.

## "Login required" / errores de autenticación

La sesión expiró. Vuelve a capturar cookies: **Configuration → Cookie profiles → Refresh**, luego re-ejecuta. Para una cuenta privada, asegúrate de que la sesión que capturaste realmente la sigue.

En Android/Termux, `--cookies-from-browser` no puede leer bases de cookies del navegador: re-exporta `cookies.txt` con la extensión de Firefox ElDevoraCucas, cópialo a `~/.config/scrapmf/cookies/` y pásalo con `--cookies`. Ver [Perfiles de cookies](../cookies/profiles).

## Windows: "no cookies could be decrypted" para Chrome o Brave

Chrome y Brave 127 y siguientes cifran cookies con cifrado app-bound. scrapmf no puede desbloquear esa llave desde fuera del navegador, así que la captura automática falla con "AES-256-GCM authentication failed". Usa Firefox (captura automático en Windows) o importa un `cookies.txt` Netscape exportado con *Get cookies.txt LOCALLY*.

## "Failed to retrieve rehydration data" (TikTok)

Un desafío de JavaScript de TikTok. Refresca tu sesión del navegador y re-ejecuta; si persiste, el token CDN expiró — espera unos minutos y prueba otra vez.

## Archivos incompletos (`.part`, sin átomo `moov`)

La descarga se interrumpió. Borra el archivo y re-ejecuta: los nombres determinísticos significan que solo se descargan de nuevo las piezas faltantes.

## El video HEVC no se reproduce

El archivo está bien; el reproductor no tiene decodificador HEVC. Las variantes de máxima resolución son cada vez más HEVC/H.265.

## La config se ignora en silencio

Revisa la sintaxis TOML de `sites/*.toml`. `doctor` parsea cada archivo de sitio y nombra el que está roto o no tiene identidad.

## El menú interactivo se renderiza mal

Usa una terminal con soporte de color verdadero.

## Instagram: `NotFoundError: Requested user could not be found` (reels/stories)

Los posts funcionan pero reels o stories fallan al instante con `KeyError: 'data'` / `NotFoundError: Requested user could not be found`. Normalmente es una **sesión vieja**: los endpoints de stories/reels requieren una cookie más fresca que los posts.

- Ejecuta `scrapmf doctor` — si advierte que la sesión capturada es más vieja que la base de cookies del navegador, refréscala: **Configuration → Cookie profiles → Refresh**.
- Asegúrate de que el navegador tenga sesión en Instagram y siga la cuenta (stories privadas requieren follow).
- Workaround: usa el id de cuenta en lugar del username: `https://www.instagram.com/id:<ds_user_id>/reels/`.
- Si persiste, exporta cookies frescas con la extensión de Firefox **ElDevoraCucas** y pásalas con `--cookies <file>`.
- Si *aún* persiste, el build pineado de gallery-dl puede tener un bug upstream arreglado solo en dev. Instala un build dev más nuevo y apunta scrapmf a él:

  ```bash
  python3 -m venv ~/.local/share/scrapmf/gdl-dev
  ~/.local/share/scrapmf/gdl-dev/bin/pip install git+https://codeberg.org/mikf/gallery-dl.git
  export SCRAPMF_GALLERY_DL="$HOME/.local/share/scrapmf/gdl-dev/bin/gallery-dl"
  ```

  (o define `backend.gallery_dl_path` en `config.toml`).

## "Session paused" / rate limit / verificación requerida

ScrapMF detiene una corrida cuando un sitio reporta rate limit, acceso denegado o requisito de verificación de cuenta. Pausa esa sesión/sitio para que otras corridas no sigan pegándole a la misma restricción.

- Revisa sesiones pausadas: `scrapmf safety list`
- Resuelve la restricción en la cuenta/navegador primero.
- Reanuda manualmente: `scrapmf safety resume <ID>`

Si el sitio mandó `Retry-After`, ScrapMF rechaza el resume temprano hasta que pase ese plazo. Ver [scrapmf safety](../cli-reference/safety).

## "Session busy" o jobs esperando

Las corridas manuales, tareas y Watch comparten guards por sitio/sesión. Un `scrapmf scrape` directo avisa cuando la sesión está ocupada. Los lotes hacen cola en orden y esperan el intervalo de sesión configurado (`general.session_interval_seconds`, por defecto `2`).

## Watch dice que ya está corriendo

Solo corre un scheduler de Watch por directorio de configuración. Revisa si hay un proceso `scrapmf watch run` existente o el servicio systemd de usuario:

```sh
scrapmf watch service status
systemctl --user status scrapmf-watch.service
```

## La base de Watch necesita upgrade

Después de actualizar ScrapMF, detén procesos/servicios viejos de Watch primero, luego ejecuta un comando Watch (por ejemplo `scrapmf watch list`) para actualizar `watch.sqlite` de forma segura antes de iniciar el scheduler otra vez.

## Nada funciona

Ejecuta `scrapmf doctor` y lee toda la pantalla — reporta backend, plugins, cookies, archive y estado del sistema en un solo lugar. Luego actúa sobre lo que dice. Ese es todo el juego.
