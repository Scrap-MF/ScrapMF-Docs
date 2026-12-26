# scrapmf doctor & scrapmf setup

## doctor

Health check for backends and system. Run it first. Seriously. Before you invent a conspiracy theory, run `doctor`.

```bash
scrapmf doctor
scrapmf doctor --json
```

Doctor reports:

- the resolved gallery-dl binary and its source label: `bundled (pinned)` · `explicit override` · `system (NOT pinned)` · missing;
- plugins: whether Threads/TikTok/Termux scan are enabled, and plugin state;
- browsers with detectable cookie databases;
- `secret-tool` (GNOME/libsecret) and KWallet availability;
- D-Bus session reachability;
- download archive state;
- temp directory writability;
- site configs: parses every `sites/*.toml` and names the file if it is broken or has no identity;
- whether cookies are configured, so you know if sites are scraped anonymously.

`doctor` exits non-zero if any required check fails.

`--json` is supported by `doctor` and `scrape`.

## setup

Install scrapmf's **own pinned gallery-dl build** into `$XDG_DATA_HOME/scrapmf/bin/` (typically `~/.local/share/scrapmf/bin/`).

```bash
scrapmf setup          # asks for confirmation on a TTY
scrapmf setup --yes    # skip the prompt (required for scripts)
```

`setup` is hidden from `--help`. On the first interactive run, scrapmf offers to install the bundled backend automatically (controlled by `backend.auto_install_backends`).

The download (~23 MB) is verified against the official `SHA256SUMS` of the pinned gallery-dl release before it is moved into place. It never auto-updates; new pins ship with scrapmf releases.

On non-x86_64 architectures there is no standalone upstream build; `setup` prints a pinned `pipx install gallery-dl==<version>` fallback instead.

## Next

[The pinned backend](../backend/pinned-gallery-dl) · [scrapmf safety](./safety)
