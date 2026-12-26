---
sidebar_position: 7
sidebar_label: "Flujos por sitio"
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Flujos por sitio

Algunas redes necesitan más de una pasada o manejo especial. scrapmf lo hace automáticamente. No lo microgestiones. La máquina sabe lo que hace.

## <img src={useBaseUrl('/img/networks/x.svg')} alt="X" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Twitter / X

Ejecuta dos pasadas — **fotos** y luego **videos** — para que cada una caiga en su propia carpeta en lugar de un árbol de media mezclado.

## <img src={useBaseUrl('/img/networks/instagram.svg')} alt="Instagram" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Instagram

Separa **posts** y **reels** para que los reels se descarguen exactamente una vez en lugar de traerse dos veces por extractores solapados. También soporta:

- **Highlights** y **Stories** como tipos de contenido distintos.
- **Instagram_id**, que resuelve el id numérico de la cuenta vía la vista `/info/` (no se escriben archivos de media).

## <img src={useBaseUrl('/img/networks/threads.svg')} alt="Threads" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Threads

Lo sirve el plugin opcional **Threadstractor** (tecnología de MFApplications), no gallery-dl. Actívalo desde el menú **Plugins** primero; si no, las URLs de Threads fallan con un mensaje accionable.

Tipos de contenido: `All · Photos · Videos · Profile`. Cuando seleccionas **All**, ScrapMF ejecuta un solo job nativo de Threads (sin flags de selección de contenido). Las selecciones parciales ejecutan jobs explícitos por tipo.

## <img src={useBaseUrl('/img/networks/facebook.svg')} alt="Facebook" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Facebook

Distingue **Posts**, **Albums** y **Videos**; maneja URLs de perfil y formas `profile.php?id=`.

## <img src={useBaseUrl('/img/networks/tiktok.svg')} alt="TikTok" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> TikTok

Lo sirve el plugin **Tikstractormf** (tecnología de MFApplications), no gallery-dl. `tikstractor` es nuestro. Actívalo desde **Plugins → Tikstractormf**; sin él, las superficies de TikTok se esconden.

Tipos de contenido: `All · Videos · Photos · Stories · Profile`. Cuando seleccionas **All**, ScrapMF ejecuta un solo job nativo de TikTok (sin flags de selección de contenido). Las selecciones parciales ejecutan jobs explícitos por tipo (por ejemplo `--videos-only`, `--photos-only`, `--stories-only`, o modo foto de perfil).

TikTok reporta posts perdidos por desafíos de JavaScript para que sepas cuándo refrescar la sesión del navegador.

## <img src={useBaseUrl('/img/networks/vsco.svg')} alt="VSCO" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> VSCO

Scrape estándar de una sola pasada.

## Dashboard y logs

Cada lote corre dentro de un dashboard a pantalla completa en un TTY. Los jobs se agrupan por ruta (`root → site → account`) y muestran una hoja por selección, con contadores de archivos en vivo y progreso por paso cuando aplica. Presiona Ctrl+C para abortar (exit code `130`).

Como las terminales no pueden copiar desde la pantalla alterna, la salida de gallery-dl también se espeja a un log persistente:

```text
~/.local/state/scrapmf/logs/<timestamp>-<site>-<user>.log
```

Se conservan los 20 logs más nuevos; los viejos se podan.
