# scrapmf scrape

Descarga una galería desde una URL usando el backend configurado.

## Sinopsis

```bash
scrapmf scrape <URL> [OPTIONS]
```

## Opciones

| Flag | Descripción |
|---|---|
| `-o, --output <PATH>` | Directorio de salida. `~` se expande. |
| `--preset <NAME>` | Preset de tu configuración. |
| `--cookies <FILE>` | Archivo de cookies (formato Netscape `cookies.txt`). |
| `--cookies-from-browser <BROWSER>` | Lee cookies desde un navegador en lugar de un archivo. |
| `--dry-run` | Imprime lo que se descargaría; no descarga nada. |
| `--no-archive` | Ignora la memoria de ya descargado para esta ejecución. |
| `--profile-pic-only` | Solo Threads: descarga la foto de perfil en lugar de publicaciones. |
| `--json` | Escribe un reporte JSON en stdout (soportado por `scrape` y `doctor`). |
| `-v`, `-vv` | Aumenta verbosidad (`-vv` para debug). |

### Valores de `--cookies-from-browser`

`firefox`, `brave`, `brave-origin`, `brave-beta`, `brave-nightly`,
`brave-origin-beta`, `brave-origin-nightly`, `chrome`, `chromium`, `edge`,
`vivaldi`, `opera`.

### `--dry-run`

Construye la solicitud y resuelve la salida sin descargar medios. Un dry run
igual contacta sitios y respeta sesiones pausadas.

### `--json`

`scrape --json` escribe un documento JSON en stdout, incluso en fallo de
validación, fallo del backend o cancelación. El progreso y diagnósticos van a
stderr.

El documento incluye `schema_version` (`1`), `status`, `exit_code`,
`success_count`, `failed`, `skipped`, `challenge_failures`, `files`,
`integrity`, `diagnostics` y `error`. Estados: `success` (salida `0`),
`partial` o `failed` (salida `1`), y `cancelled` (salida `130`).

`--json` solo está soportado por `scrape` y `doctor`. Otros comandos lo
rechazan con código de salida `2`.

## Qué se valida antes de ejecutar

- **URL**: debe ser `http` o `https` y de máximo 2048 caracteres.
- **Salida**: no debe estar vacía, no debe resolver dentro de un directorio
  protegido del sistema (`/`, `/etc`, `/var`, …) y no debe contener `..`.
- **Args extra** de un preset: validados contra una lista permitida.
- **Seguridad de sesión**: si la sesión/sitio seleccionado está pausada por una
  restricción del sitio, la ejecución se rechaza hasta revisarla y reanudarla con
  [`scrapmf safety`](./safety).

## Dónde va la salida

El directorio de salida se resuelve en este orden (el primero gana):

1. `--output` en la línea de comandos
2. `output_dir` de un preset o de `sites/<site>.toml`
3. `general.output_dir` en `config.toml` (por defecto `~/scrapmf`)

## Después de una ejecución

scrapmf escanea lo que quedó en disco y reporta:

- archivos `.part` huérfanos (la descarga se interrumpió);
- archivos MP4 sin átomo `moov` (truncados, no reproducibles);
- un resumen de calidad (resolución × codec).

Si un archivo está incompleto, bórralo y vuelve a ejecutar: los nombres
deterministas hacen que solo se vuelvan a bajar las piezas faltantes.

## Códigos de salida

| Código | Significado |
|---|---|
| `0` | éxito |
| `1` | error (ver el mensaje) |
| `2` | no se dio subcomando fuera de una terminal, o uso CLI inválido |
| `130` | abortado con Ctrl+C |

## Siguiente

[scrapmf config](./config) · [scrapmf safety](./safety) · [scrapmf doctor & setup](./doctor-setup)
