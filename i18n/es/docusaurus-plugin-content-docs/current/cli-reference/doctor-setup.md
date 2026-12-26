# scrapmf doctor & scrapmf setup

## doctor

Chequeo de salud para backends y sistema. Ejecútalo primero. En serio. Antes de inventarte una teoría conspirativa, corre `doctor`.

```bash
scrapmf doctor
scrapmf doctor --json
```

Doctor reporta:

- el binario de gallery-dl resuelto y su etiqueta de origen: `bundled (pinned)` · `explicit override` · `system (NOT pinned)` · faltante;
- plugins: si Threads/TikTok/Termux scan están habilitados, y el estado del plugin;
- navegadores con bases de cookies detectables;
- disponibilidad de `secret-tool` (GNOME/libsecret) y KWallet;
- alcanzabilidad de la sesión D-Bus;
- estado del archivo de descargas;
- si el directorio temporal es escribible;
- configs de sitios: parsea cada `sites/*.toml` y nombra el archivo si está roto o no tiene identidad;
- si hay cookies configuradas, para que sepas si estás scrapeando de forma anónima.

`doctor` sale con código distinto de cero si falla algún chequeo requerido.

`--json` está soportado por `doctor` y `scrape`.

## setup

Instala el **build pineado propio de gallery-dl** de scrapmf en `$XDG_DATA_HOME/scrapmf/bin/` (normalmente `~/.local/share/scrapmf/bin/`).

```bash
scrapmf setup          # pide confirmación en un TTY
scrapmf setup --yes    # omite el prompt (requerido para scripts)
```

`setup` está oculto de `--help`. En la primera ejecución interactiva, scrapmf ofrece instalar el backend incluido automáticamente (controlado por `backend.auto_install_backends`).

La descarga (~23 MB) se verifica contra los `SHA256SUMS` oficiales del release pineado de gallery-dl antes de moverla a su lugar. Nunca se auto-actualiza; los nuevos pins llegan con releases de scrapmf.

En arquitecturas no x86_64 no hay build standalone upstream; `setup` imprime un fallback pineado con `pipx install gallery-dl==<version>`.

## Siguiente

[El backend pineado](../backend/pinned-gallery-dl) · [scrapmf safety](./safety)
