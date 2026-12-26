# Cookie profiles

Named, shareable Netscape-format credential files at `~/.config/scrapmf/cookies/<name>.txt`. Files are written `0600` and their directory `0700` — they are live account sessions. Treat them like keys, because that's what they are.

## Capture from a browser

Interactive: **Configuration → Cookie profiles → Capture from browser**.

- **Firefox**: reads the newest `cookies.sqlite` (from a copy — browser locks don't matter). Needs the `sqlite3` CLI or `python3`. On Windows this is the only browser that captures automatically, because Firefox stores cookies in plain text.
- **Chromium family** (Brave/Chrome/Chromium/Edge/Vivaldi/Opera): decrypts the cookie database using the desktop keyring (`secret-tool`), falling back to the legacy `"peanuts"` password and KWallet. On Windows this works for Chrome/Brave older than 127; version 127 and newer use app-bound encryption that scrapmf cannot unlock. Use Firefox or manual import for those.

Each profile embeds its origin as a comment line, so **Refresh** can re-capture it later with one click.

## Manual import

Paste a Netscape `cookies.txt` you exported from a browser (for example with the *Get cookies.txt LOCALLY* extension, or the companion **ElDevoraCucas** extension on Android) and scrapmf validates and stores it for you. This is the reliable path on Windows for Chrome and Brave 127+, whose app-bound encryption blocks automatic capture.

On Android/Termux, use the **ElDevoraCucas** Firefox extension to export `cookies.txt` and follow the [Firefox extension](./firefox-extension) guide.

## Android / Termux

`--cookies-from-browser` cannot work in Termux: browser cookie databases live in app-private storage that Termux cannot read without root. That's an Android wall, not a scrapmf bug.

Use the MFApplications companion extension **ElDevoraCucas** to export a Netscape `cookies.txt`, then pass it with `--cookies`. Full workflow: [Firefox extension: ElDevoraCucas](./firefox-extension).

> Cookie files are account credentials. Never commit or share them. Only use sessions for accounts/content you have access to and permission for.

## Precedence

`cookie_profile` beats `cookies_from_browser`, and an explicit CLI flag beats both. A stored profile is only used where you point it, and it is never silently replaced.

## Expiry

The menu shows how many days a captured session has left, so you know when to refresh it before a scrape fails with an authentication error.

## Next

[Configuration overview](../configuration/overview)
