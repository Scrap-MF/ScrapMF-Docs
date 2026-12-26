---
sidebar_position: 7
sidebar_label: "Site-specific flows"
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Site-specific flows

Some networks need more than one pass or special handling. scrapmf runs these automatically. You don't micromanage it. The machine knows the drill.

## <img src={useBaseUrl('/img/networks/x.svg')} alt="X" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Twitter / X

Runs two passes — **photos**, then **videos** — so each lands in its own folder instead of a single mixed media tree.

## <img src={useBaseUrl('/img/networks/instagram.svg')} alt="Instagram" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Instagram

Separates **posts** and **reels** so reels are downloaded exactly once instead of being fetched twice by overlapping extractors. Also supports:

- **Highlights** and **Stories** as distinct content kinds.
- **Instagram_id**, which resolves the numeric account id via the `/info/` view (no media files are written).

## <img src={useBaseUrl('/img/networks/threads.svg')} alt="Threads" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Threads

Served by the optional **Threadstractor** plugin (MFApplications tech), not gallery-dl. Enable it from the **Plugins** menu first; otherwise Threads URLs fail with an actionable message.

Content kinds: `All · Photos · Videos · Profile`. When you select **All**, ScrapMF runs one native Threads job (no content-selection flags). Partial selections run explicit per-kind jobs.

## <img src={useBaseUrl('/img/networks/facebook.svg')} alt="Facebook" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Facebook

Distinguishes **Posts**, **Albums**, and **Videos**; handles profile URLs and `profile.php?id=` forms.

## <img src={useBaseUrl('/img/networks/tiktok.svg')} alt="TikTok" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> TikTok

Served by the **Tikstractormf** plugin (MFApplications tech), not gallery-dl. `tikstractor` is ours. Enable it from **Plugins → Tikstractormf**; without it TikTok surfaces stay hidden.

Content kinds: `All · Videos · Photos · Stories · Profile`. When you select **All**, ScrapMF runs one native TikTok job (no content-selection flags). Partial selections run explicit per-kind jobs (for example `--videos-only`, `--photos-only`, `--stories-only`, or profile-picture mode).

TikTok reports posts lost to JavaScript challenges so you know when to refresh the browser session.

## <img src={useBaseUrl('/img/networks/vsco.svg')} alt="VSCO" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> VSCO

Standard single-pass scrape.

## Dashboard and logs

Every batch runs inside a full-screen dashboard on a TTY. Jobs are grouped by path (`root → site → account`) and show one leaf per selection, with live file counters and per-step progress when applicable. Press Ctrl+C to abort (exit code `130`).

Because terminals cannot copy from the alternate screen, gallery-dl output is also mirrored to a persistent log:

```text
~/.local/state/scrapmf/logs/<timestamp>-<site>-<user>.log
```

The 20 newest logs are kept; older ones are pruned.
