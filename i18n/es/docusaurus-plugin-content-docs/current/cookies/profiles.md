# Perfiles de cookies

Archivos de credenciales con nombre en formato Netscape en `~/.config/scrapmf/cookies/<name>.txt`. Los archivos se escriben con `0600` y su directorio con `0700` — son sesiones de cuenta en vivo. Trátalos como llaves, porque eso son.

## Capturar desde un navegador

Interactivo: **Configuration → Cookie profiles → Capture from browser**.

- **Firefox**: lee el `cookies.sqlite` más nuevo (desde una copia — los locks del navegador no importan). Necesita la CLI `sqlite3` o `python3`. En Windows este es el único navegador que captura automáticamente, porque Firefox guarda cookies en texto plano.
- **Familia Chromium** (Brave/Chrome/Chromium/Edge/Vivaldi/Opera): descifra la base de cookies usando el keyring de escritorio (`secret-tool`), con fallback a la contraseña legacy `"peanuts"` y KWallet. En Windows esto funciona para Chrome/Brave anteriores a 127; la versión 127 y siguientes usan cifrado app-bound que scrapmf no puede desbloquear. Usa Firefox o importación manual para esos.

Cada perfil incrusta su origen como línea de comentario, así **Refresh** puede volver a capturarlo después con un clic.

## Importación manual

Pega un `cookies.txt` Netscape que exportaste desde un navegador (por ejemplo con la extensión *Get cookies.txt LOCALLY*, o la extensión compañera **ElDevoraCucas** en Android) y scrapmf lo valida y lo guarda. Esta es la ruta confiable en Windows para Chrome y Brave 127+, cuyo cifrado app-bound bloquea la captura automática.

En Android/Termux, usa la extensión de Firefox **ElDevoraCucas** para exportar `cookies.txt` y sigue la guía de [extensión de Firefox](./firefox-extension).

## Android / Termux

`--cookies-from-browser` no puede funcionar en Termux: las bases de cookies del navegador viven en almacenamiento privado de la app que Termux no puede leer sin root. Eso es un muro de Android, no un bug de scrapmf. Exporta un `cookies.txt` Netscape y pásalo con `--cookies`.

La extensión compañera de Firefox **ElDevoraCucas** ([Scrap-MF/ElDevoraCucasMF](https://github.com/Scrap-MF/ElDevoraCucasMF)) exporta un `cookies.txt` para Instagram, TikTok, Twitter/X, VSCO, Threads y Facebook directo desde una sesión logueada de Firefox:

1. Instálala en **Firefox for Android** (Firefox Nightly con `xpinstall.signatures.required` en `false`, o desde AMO cuando esté listada).
2. Inicia sesión en los sitios que quieres dentro de Firefox.
3. Abre el popup de la extensión, marca las redes y descarga `cookies.txt`.
4. Copia el archivo al directorio de config de Termux:

   ```bash
   termux-setup-storage   # una vez por instalación fresca
   cp ~/storage/downloads/cookies.txt ~/.config/scrapmf/cookies/android.txt
   scrapmf scrape "https://www.instagram.com/sbtn_mf/" \
     --cookies ~/.config/scrapmf/cookies/android.txt
   ```

Firefox escribe descargas en `~/storage/downloads`, al que Termux llega por el symlink que crea `termux-setup-storage`. scrapmf lee el archivo que le das y no lo refresca — vuelve a exportar cuando la sesión expire.

> Los archivos de cookies son credenciales de cuenta. Nunca los comitees ni los compartas.

Y una cosa más, porque aparentemente hay que decirlo: usa solo sesiones de cuentas/contenido a los que tengas acceso y permiso. Nada de rarezas.

## Precedencia

`cookie_profile` gana sobre `cookies_from_browser`, y un flag CLI explícito gana sobre ambos. Un perfil guardado solo se usa donde lo apuntas, y nunca se reemplaza en silencio.

## Expiración

El menú muestra cuántos días le quedan a una sesión capturada, para que sepas cuándo refrescarla antes de que un scrape falle por error de autenticación.

## Siguiente

[Resumen de configuración](../configuration/overview)
