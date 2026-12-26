# scrapmf scrape

Descarga una galería desde una URL usando el backend configurado.

Una URL entra. Archivos archivados salen. Sin drama.

## Sinopsis

```bash
scrapmf scrape <URL> [OPTIONS]
```

## Opciones

| Flag | Descripción |
|---|---|
| `-o, --output <PATH>` | Directorio de salida. Se expande `~`. |
| `--preset <NAME>` | Preset de tu configuración. |
| `--cookies <FILE>` | Archivo de cookies (formato Netscape `cookies.txt`). |
| `--cookies-from-browser <BROWSER>` | Leer cookies desde un navegador en vez de un archivo. |
| `--dry-run` | Imprime lo que se descargaría; no descarga nada. |
| `--no-archive` | Ignora la memoria de "ya descargado" para esta ejecución. |
| `--profile-pic-only` | Solo Threads: descarga la foto de perfil en lugar de posts. |
| `--json` | Escribe un reporte JSON a stdout (soportado para `scrape` y `doctor`). |
| `-v`, `-vv` | Aumenta verbosidad (`-vv` para debug). |

### Valores de `--cookies-from-browser`

`firefox`, `brave`, `brave-origin`, `brave-beta`, `brave-nightly`, `brave-origin-beta`, `brave-origin-nightly`, `chrome`, `chromium`, `edge`, `vivaldi`, `opera`.

### `--dry-run`

Construye la petición y resuelve la salida sin descargar media. Un dry run igual contacta sitios y respeta sesiones pausadas. "Dry run" no significa "corrida invisible".

### `--json`

`scrape --json` escribe un documento JSON a stdout, incluso en fallo de validación, fallo de backend o cancelación. El progreso y diagnósticos van a stderr.

El documento incluye `schema_version` (`1`), `status`, `exit_code`, `success_count`, `failed`, `skipped`, `challenge_failures`, `files`, `integrity`, `diagnostics` y `error`. Los valores de status son `success` (exit `0`), `partial` o `failed` (exit `1`) y `cancelled` (exit `130`).

`integrity` contiene un conteo de archivos revisados y issues con ruta, tipo y remedio recomendado. Archivos incompletos o media ilegible hacen la corrida parcial; una advertencia de compatibilidad HEVC por sí sola no.

`--json` solo está soportado por `scrape` y `doctor`. Otros comandos lo rechazan con exit code `2`.

## Qué se valida antes de ejecutar

- **URL**: debe ser `http` o `https` y de máximo 2048 caracteres.
- **Salida**: no debe estar vacía, no debe resolver dentro de un directorio de sistema protegido (`/`, `/etc`, `/var`, …) y no debe contener `..`.
- **Args extra** de un preset: validados contra una allow-list.
- **Safety de sesión**: si la sesión/sitio seleccionado está pausado por una restricción, la corrida se rechaza hasta que la revises y reanudes con [`scrapmf safety`](./safety).

## Dónde va la salida

El directorio de salida se resuelve en este orden (gana el primero):

1. `--output` en la línea de comandos
2. `output_dir` de un preset o de `sites/<site>.toml`
3. `general.output_dir` en `config.toml` (por defecto `~/scrapmf`)

## Después de una corrida

scrapmf escanea lo que aterrizó en disco y reporta:

- archivos `.part` huérfanos (la descarga se interrumpió);
- archivos tipo MP4 sin átomo `moov` (truncados, no reproducibles);
- un resumen de calidad (resolución × codec).

Si un archivo está incompleto, bórralo y vuelve a ejecutar: los nombres determinísticos significan que solo se descargan de nuevo las piezas faltantes.

## Códigos de salida

| Código | Significado |
|---|---|
| `0` | éxito |
| `1` | error (ver el mensaje) |
| `2` | no se dio subcomando fuera de una terminal, o uso CLI inválido |
| `130` | abortado con Ctrl+C |

## Siguiente

[scrapmf config](./config) · [scrapmf safety](./safety) · [scrapmf doctor & setup](./doctor-setup)
