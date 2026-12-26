# Instalación

scrapmf se distribuye como un único binario estático en Rust. El backend pineado de gallery-dl (~23 MB) se descarga por separado en la primera ejecución con `scrapmf setup`. Una herramienta, un trabajo, bien hecho.

## One-liner (Linux / macOS)

```bash
curl -fsSL https://raw.githubusercontent.com/Scrap-MF/ScrapMF-Rust-CLI/main/install.sh | sh
```

Descarga la última build para tu arquitectura, verifica su checksum SHA-256 contra el `.sha256` adyacente e instala en `~/.local/bin`. También puedes pasar un tag de versión como primer argumento:

```bash
install.sh v1.0.0
```

Usa `--gnu` para elegir la build enlazada dinámicamente en lugar de la musl estática por defecto.

## Desde código fuente

Requiere Rust 1.88+:

```bash
git clone https://github.com/Scrap-MF/ScrapMF-Rust-CLI.git
cd ScrapMF-Rust-CLI
cargo install --path .
```

El binario queda en `~/.cargo/bin`.

## Con Cargo

Requiere Rust 1.88+ (y un compilador de C para el SQLite incluido):

```bash
cargo install scrapmf                  # desde crates.io (compila desde fuente)
cargo binstall scrapmf                 # binario precompilado
cargo install --git https://github.com/Scrap-MF/ScrapMF-Rust-CLI  # último main
cargo install --path .                 # desde este repo
```

En Debian/Ubuntu instala `build-essential`, en Fedora `gcc`, en macOS `xcode-select --install`.

## Windows

scrapmf publica una build nativa de Windows (MSVC, CRT estática). Descarga el `.zip` del último release, o ejecuta:

```powershell
cargo install scrapmf
cargo binstall scrapmf
```

WSL también funciona si prefieres la build de Linux. En Windows, las cookies de Firefox se leen directamente; Chrome y Brave 127+ necesitan importación manual (ver [Perfiles de cookies](../cookies/profiles)).

## Requisitos

scrapmf en sí no necesita nada más allá del binario. El backend y la captura de cookies del navegador tienen sus propios requisitos:

| Necesidad | Cuándo |
|---|---|
| `curl` o `wget` | `scrapmf setup` descarga el backend pineado |
| CLI `sqlite3` **o** `python3` | leer la base de cookies de Firefox |
| Un keyring de escritorio (`secret-tool` / KWallet) | descifrar cookies de la familia Chromium |

En Termux, `--cookies-from-browser` no puede funcionar — exporta `cookies.txt` con la extensión compañera de Firefox **ElDevoraCucas** (https://github.com/Scrap-MF/ElDevoraCucasMF) y usa `--cookies` en su lugar.

Los plugins de MFApplications (como `threadstractor`/`tikstractor`) se instalan en el entorno manejado propio de scrapmf — nunca en el Python de tu sistema. No contaminamos tu máquina. Operación limpia.

## Verificar

```bash
scrapmf --version
scrapmf doctor
```

`doctor` revisa la resolución del backend, las bases de cookies del navegador y que tu directorio temporal sea escribible. Empieza ahí antes de culpar al universo.

## Siguiente

[Inicio rápido](./quickstart)
