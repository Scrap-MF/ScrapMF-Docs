# scrapmf doctor & scrapmf setup

## doctor

Chequeo de salud de backends y sistema.

```bash
scrapmf doctor
scrapmf doctor --json
```

Doctor reporta:

- el binario de gallery-dl resuelto y su etiqueta de origen:
  `bundled (pinned)` · `explicit override` · `system (NOT pinned)` · faltante;
- plugins: si Threads/TikTok/Termux scan están habilitados y su estado;
- navegadores con bases de datos de cookies detectables;
- disponibilidad de `secret-tool` (GNOME/libsecret) y KWallet;
- alcance de la sesión D-Bus;
- estado del archivo de descargas (archive);
- capacidad de escritura del directorio temporal;
- configs de sitios: parsea cada `sites/*.toml` y nombra el archivo si está roto
  o no tiene identidad;
- si hay cookies configuradas.

`doctor` sale con código distinto de cero si falla algún chequeo requerido.

`--json` está soportado por `doctor` y `scrape`.

## setup

Instala la **copia fijada de gallery-dl** de scrapmf en
`$XDG_DATA_HOME/scrapmf/bin/` (normalmente `~/.local/share/scrapmf/bin/`).

```bash
scrapmf setup          # pide confirmación en un TTY
scrapmf setup --yes    # omite el prompt (requerido para scripts)
```

`setup` está oculto en `--help`. En la primera ejecución interactiva, scrapmf
ofrece instalar el backend incluido automáticamente (controlado por
`backend.auto_install_backends`).

La descarga se verifica contra los `SHA256SUMS` oficiales de la versión fijada
de gallery-dl antes de moverla a su lugar. Nunca se autoactualiza; los nuevos
pins llegan con releases de scrapmf.

## Siguiente

[El backend gallery-dl fijado](../backend/pinned-gallery-dl) · [scrapmf safety](./safety)
