# Installation

scrapmf is distributed as a single static Rust binary. The bundled gallery-dl backend (~23 MB) is downloaded separately on first run via `scrapmf setup`. One tool, one job, done right.

## One-liner (Linux / macOS)

```bash
curl -fsSL https://raw.githubusercontent.com/Scrap-MF/ScrapMF-Rust-CLI/main/install.sh | sh
```

Downloads the latest build for your architecture, verifies its SHA-256 checksum against the adjacent `.sha256`, and installs to `~/.local/bin`. You can also pass a version tag as the first argument:

```bash
install.sh v1.0.0
```

Use `--gnu` to pick the dynamically-linked build instead of the default static musl one.

## From source

Requires Rust 1.88+:

```bash
git clone https://github.com/Scrap-MF/ScrapMF-Rust-CLI.git
cd ScrapMF-Rust-CLI
cargo install --path .
```

The binary lands in `~/.cargo/bin`.

## With Cargo

Requires Rust 1.88+ (and a C compiler for the bundled SQLite):

```bash
cargo install scrapmf                  # from crates.io (builds from source)
cargo binstall scrapmf                 # prebuilt binary
cargo install --git https://github.com/Scrap-MF/ScrapMF-Rust-CLI  # latest main
cargo install --path .                 # from this repo
```

On Debian/Ubuntu install `build-essential`, on Fedora `gcc`, on macOS `xcode-select --install`.

## Windows

scrapmf ships a native Windows build (MSVC, static CRT). Download the `.zip` from the latest release, or run:

```powershell
cargo install scrapmf
cargo binstall scrapmf
```

WSL still works if you prefer the Linux build. On Windows, Firefox cookies read directly; Chrome and Brave 127+ need manual import (see [Cookie profiles](../cookies/profiles)).

## Requirements

scrapmf itself needs nothing beyond the binary. The backend and browser cookie capture have their own needs:

| Need | When |
|---|---|
| `curl` or `wget` | `scrapmf setup` downloads the pinned backend |
| `sqlite3` CLI **or** `python3` | reading a Firefox cookie database |
| A desktop keyring (`secret-tool` / KWallet) | decrypting Chromium-family cookies |

On Termux, `--cookies-from-browser` cannot work — export `cookies.txt` with the companion Firefox extension **ElDevoraCucas** (https://github.com/Scrap-MF/ElDevoraCucasMF) and use `--cookies` instead.

MFApplications plugins (like `threadstractor`/`tikstractor`) install into scrapmf's own managed environment — never your system Python. We don't pollute your machine. We run a clean operation.

## Verify

```bash
scrapmf --version
scrapmf doctor
```

`doctor` checks the backend resolution, browser cookie databases, and that your temp directory is writable. Start there before you blame the universe.

## Next

[Quick start](./quickstart)
