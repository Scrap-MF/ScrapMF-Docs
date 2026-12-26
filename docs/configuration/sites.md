---
sidebar_position: 3
sidebar_label: "Sites"
---

# Sites (`sites/*.toml`)

One file per network. The file stem is the site key used by presets, profiles, and URL auto-matching.

## Example

`~/.config/scrapmf/sites/instagram.toml`:

```toml
site = "instagram"
pattern = "instagram.com"

output_dir = "~/Pictures/instagram"
extra_args = ["--restrict-filenames", "auto"]

filename_template = "{date:%Y-%m-%d}_{post_id}_{num:02d}.{extension}"
directory_template = ["{scrapmf_root}", "{category}", "{username}", "{subcategory}"]

[rate_limit]
sleep = "3-6"
sleep_request = "8-15"
sleep_429 = 120

[extractor.instagram.highlights]
include = ["highlights"]
```

## Keys

| Key | Meaning |
|---|---|
| `site` | Logical name, usually the file stem. |
| `pattern` / `patterns` | URL substrings that auto-match this site. Longest match wins. |
| `output_dir` | Per-site output directory. |
| `extra_args` | Extra gallery-dl arguments, validated against an allow-list. |
| `cookies` / `cookies_from_browser` / `cookie_profile` | Cookie sources for this site. |
| `rate_limit` | Throttling: `sleep`, `sleep_request`, `sleep_429`, `limit_rate`. |
| `archive` | Explicit archive override. |
| `extractor` | gallery-dl extractor options, passed as `-o extractor.<site>.<key>=<value>`. |
| `filename_template` | Filename pattern. |
| `directory_template` | Directory layout, e.g. `["{scrapmf_root}", "{category}", "{username}"]`. |

## Customize names and layout

You can change how files are named and where they are placed.

### `filename_template` (file name)

Controls the final file name. This is passed to gallery-dl as the filename template.

Common safe changes:

```toml
# Default style (date first + unique ID + carousel number)
filename_template = "{date:%Y-%m-%d}_{post_id}_{num:02d}.{extension}"

# Different date format (same unique ID)
filename_template = "{date:%Y%m%d}_{post_id}_{num:02d}.{extension}"

# Post ID first (keep the ID)
filename_template = "{post_id}_{date:%Y-%m-%d}_{num:02d}.{extension}"
```

Useful fields (depends on site/extractor):

- `{date:%Y-%m-%d}`: date format (you can change the format).
- `{post_id}` / `{media_id}` / other ID field: unique content identifier.
- `{num:02d}`: item number in a carousel/set (`01`, `02`, ...).
- `{extension}`: file extension.

Use the generated `sites/<site>.toml` for that site as the base; it contains the real template and available fields for that network.

### `directory_template` (folder layout)

Controls folder disposition. It is a list of path segments:

```toml
# Default layout
directory_template = ["{scrapmf_root}", "{category}", "{username}", "{subcategory}"]

# Flatter layout
directory_template = ["{scrapmf_root}", "{username}", "{subcategory}"]
```

Changing `directory_template` affects new downloads. Existing files are not moved automatically.

## Warning: avoid overwrites (keep a unique ID)

The filename must stay **unique** for each downloaded item.

Always keep:

- a unique content ID (`post_id`, `media_id`, or the ID field used by that site);
- `{num:02d}` when one post can contain multiple files (carousel);
- `{extension}`.

If two different files resolve to the same final name/path, they can collide or overwrite each other. Archive/dedup helps track downloads, but it does **not** make non-unique names safe.

### Bad vs good examples

| Template | Result |
|---|---|
| `"{date:%Y-%m-%d}.{extension}"` | **Bad**: two posts on the same day can get the same name. |
| `"{username}.{extension}"` | **Bad**: everything collides. |
| `"image.{extension}"` | **Bad**: fixed name, overwrites. |
| `"{post_id}.{extension}"` (carousel content) | **Risky**: items from the same post can collide without `{num}`. |
| `"{date:%Y-%m-%d}_{post_id}_{num:02d}.{extension}"` | **Good**: date + unique ID + carousel number. |
| `"{post_id}_{num:02d}.{extension}"` | **Good** when that ID is unique for the item set. |

## About the "ID" in config

There are two different IDs:

- `site = "instagram"` identifies the **site config**.
- `{post_id}` / `{media_id}` (or equivalent) identifies the **content item**.

For safe naming, the important one is the **content ID** inside `filename_template`. Do not remove it when changing date/name/layout.

## Safe workflow

1. Copy/change the template from the site's generated `sites/<site>.toml`.
2. Keep a unique ID (and `{num}` for carousels).
3. Test with `--dry-run` before a real download.
4. If you changed layout, remember old files stay in the old folder structure.

## Auto-matching

When you scrape a URL, scrapmf picks the site whose pattern is the longest substring match. Additional `patterns` entries are matched alongside `pattern`.

## Next

[Profiles](./profiles) · [Tasks](./tasks)
