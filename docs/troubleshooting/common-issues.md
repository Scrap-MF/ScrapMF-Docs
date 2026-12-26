# Common issues

Something broke? Fine. Diagnose it, fix it, move on.

Symptoms, causes, and fixes for the most frequent scrapmf failures.

## "gallery-dl backend is not installed"

Run `scrapmf setup` to install the pinned backend. If it is already installed, check `doctor` — it names the resolved binary and its source.

## "Login required" / authentication errors

The session has expired. Re-capture cookies: **Configuration → Cookie profiles → Refresh**, then re-run. For a private account, make sure the session you captured actually follows it.

On Android/Termux, `--cookies-from-browser` cannot read browser databases: re-export `cookies.txt` with the ElDevoraCucas Firefox extension, copy it to `~/.config/scrapmf/cookies/`, and pass it with `--cookies`. See [Cookie profiles](../cookies/profiles).

## Windows: "no cookies could be decrypted" for Chrome or Brave

Chrome and Brave 127 and newer encrypt cookies with app-bound encryption. scrapmf cannot unlock that key from outside the browser, so automatic capture fails with "AES-256-GCM authentication failed". Use Firefox (captures automatically on Windows) or import a Netscape `cookies.txt` exported with *Get cookies.txt LOCALLY*.

## "Failed to retrieve rehydration data" (TikTok)

A JavaScript challenge from TikTok. Refresh your browser session and re-run; if it persists, the CDN token has expired — wait a few minutes and try again.

## Incomplete files (`.part`, no `moov` atom)

The download was interrupted. Delete the file and re-run: deterministic filenames mean only the missing pieces are fetched again.

## HEVC video does not play

The file is fine; the player has no HEVC decoder. Top-resolution variants are increasingly HEVC/H.265.

## Config is ignored silently

Check the TOML syntax of `sites/*.toml`. `doctor` parses every site file and names the one that is broken or has no identity.

## The interactive menu renders incorrectly

Use a terminal with true-colour support.

## Instagram: `NotFoundError: Requested user could not be found` (reels/stories)

Posts work but reels or stories fail instantly with `KeyError: 'data'` / `NotFoundError: Requested user could not be found`. This is usually a **stale session**: the stories/reels endpoints require a fresher cookie than posts.

- Run `scrapmf doctor` — if it warns that the captured session is older than the browser's cookie database, refresh it: **Configuration → Cookie profiles → Refresh**.
- Make sure the browser is logged in to Instagram and follows the account (private stories require a follow).
- Workaround: use the account id instead of the username: `https://www.instagram.com/id:<ds_user_id>/reels/`.
- If it persists, export fresh cookies with the **ElDevoraCucas** Firefox extension and pass them with `--cookies <file>`.
- If it *still* persists, the pinned gallery-dl build may have an upstream bug fixed only in dev. Install a newer dev build and point scrapmf at it:

  ```bash
  python3 -m venv ~/.local/share/scrapmf/gdl-dev
  ~/.local/share/scrapmf/gdl-dev/bin/pip install git+https://codeberg.org/mikf/gallery-dl.git
  export SCRAPMF_GALLERY_DL="$HOME/.local/share/scrapmf/gdl-dev/bin/gallery-dl"
  ```

  (or set `backend.gallery_dl_path` in `config.toml`).

## "Session paused" / rate limit / verification required

ScrapMF stops a run when a site reports a rate limit, access denial, or account verification requirement. It pauses that site/session so other runs do not keep hitting the same restriction.

- Check paused sessions: `scrapmf safety list`
- Resolve the restriction in the account/browser first.
- Resume manually: `scrapmf safety resume <ID>`

If the site sent `Retry-After`, ScrapMF refuses early resume until that deadline passes. See [scrapmf safety](../cli-reference/safety).

## "Session busy" or jobs waiting

Manual runs, tasks, and Watch share per-site/session guards. A direct `scrapmf scrape` reports when the session is busy. Batches queue in order and wait for the configured session interval (`general.session_interval_seconds`, default `2`).

## Watch says it is already running

Only one Watch scheduler runs per config directory. Check for an existing `scrapmf watch run` process or the user systemd service:

```sh
scrapmf watch service status
systemctl --user status scrapmf-watch.service
```

## Watch database needs upgrade

After upgrading ScrapMF, stop old Watch processes/services first, then run a Watch command (for example `scrapmf watch list`) to upgrade `watch.sqlite` safely before starting the scheduler again.

## Nothing helps

Run `scrapmf doctor` and read the whole screen — it reports the backend, plugins, cookies, archive, and system state in one place. Then act on what it says. That's the whole game.
