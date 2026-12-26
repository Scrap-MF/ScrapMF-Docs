# Quick start

Zero to a downloaded profile in two minutes. No ritual. No committee. Move.

## 1. Install the backend

```bash
scrapmf setup
```

This downloads the pinned gallery-dl build into `~/.local/share/scrapmf/bin/` and verifies its SHA-256 against the official checksums. It never updates on its own — new pins ship with scrapmf releases. You control the upgrade. As it should be.

Want proof? Run `scrapmf doctor` and look at the backend line.

## 2. Scrape

Run the interactive menu:

```bash
scrapmf
```

Pick **Download content** → **Quick scrape**, then choose a network, an account, and the content kinds you want. You can also paste a direct link — the site is detected from the URL:

```bash
scrapmf scrape "https://www.instagram.com/sbtn_mf/" --dry-run
```

`--dry-run` prints what would be downloaded and downloads nothing. Smart move before you go loud.

## 3. Read the report

At the end of every run you get a short summary:

```text
✔ 31 files · quality: 1080x1920 avc1 ×28, 720x1280 hvc1 ×3
```

It flags incomplete downloads and stray `.part` files. If a site's anti-bot system swallowed some posts, it tells you how many and how to fix it. No mystery. No shrugging.

## 4. Re-run without duplicating

Every downloaded item is recorded in a per-account archive, so running the same command again next month only fetches the new posts. Downloading the same file twice is not "being safe" — it's waste. Disable the archive for a single run with `--no-archive`.

## Where things live

| What | Path |
|---|---|
| Output (default) | `~/scrapmf` |
| Config | `~/.config/scrapmf/config.toml` |
| Per-run logs | `~/.local/state/scrapmf/logs/` (20 newest) |

## Next

[CLI reference](../cli-reference/scrape) · [Configuration](../configuration/overview)
