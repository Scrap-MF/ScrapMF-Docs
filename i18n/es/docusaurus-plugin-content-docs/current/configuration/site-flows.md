---
sidebar_position: 7
sidebar_label: "Flujos por sitio"
---

import useBaseUrl from '@docusaurus/useBaseUrl';

# Flujos por sitio

Algunas redes necesitan más de una pasada o un manejo especial. scrapmf las
ejecuta automáticamente.

## <img src={useBaseUrl('/img/networks/x.svg')} alt="X" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Twitter / X

Ejecuta dos pasadas — **fotos** y luego **videos** — para que cada una quede en
su propia carpeta en lugar de un árbol de medios mezclado.

## <img src={useBaseUrl('/img/networks/instagram.svg')} alt="Instagram" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Instagram

Separa **posts** y **reels** para que los reels se descarguen exactamente una
vez en lugar de ser obtenidos dos veces por extractores superpuestos. También
soporta:

- **Highlights** e **Historias** como tipos de contenido distintos.
- **Instagram_id**, que resuelve el id numérico de la cuenta vía la vista
  `/info/` (no se escriben archivos de medios).

## <img src={useBaseUrl('/img/networks/threads.svg')} alt="Threads" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Threads

Servido por el plugin opcional **Threadstractor** en lugar de gallery-dl.
Actívalo primero desde el menú **Plugins**; de lo contrario, las URLs de threads
fallan con un mensaje accionable.

Tipos de contenido: `All · Fotos · Videos · Perfil`. Cuando seleccionas **All**,
ScrapMF ejecuta un solo job nativo de Threads (sin flags de selección de
contenido). Las selecciones parciales ejecutan jobs explícitos por tipo.

## <img src={useBaseUrl('/img/networks/facebook.svg')} alt="Facebook" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> Facebook

Distingue **Posts**, **Álbumes** y **Videos**; maneja URLs de perfil y formas
`profile.php?id=`.

## <img src={useBaseUrl('/img/networks/tiktok.svg')} alt="TikTok" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> TikTok

TikTok es servido por el plugin **Tikstractormf** en lugar de gallery-dl.
Actívalo desde **Plugins → Tikstractormf**; sin él, las superficies de TikTok
permanecen ocultas.

Tipos de contenido: `All · Videos · Fotos · Historias · Perfil`. Cuando
seleccionas **All**, ScrapMF ejecuta un solo job nativo de TikTok (sin flags de
selección de contenido). Las selecciones parciales ejecutan jobs explícitos por
tipo (por ejemplo `--videos-only`, `--photos-only`, `--stories-only` o modo
foto de perfil).

TikTok reporta publicaciones perdidas por desafíos de JavaScript para que sepas
cuándo refrescar la sesión del navegador.

## <img src={useBaseUrl('/img/networks/vsco.svg')} alt="VSCO" width="24" style={{verticalAlign:"middle",marginRight:"8px"}} /> VSCO

Scrape estándar de una sola pasada.

## Dashboard y logs

Cada lote se ejecuta dentro de un dashboard a pantalla completa en un TTY. Los
jobs se agrupan por ruta (`raíz → sitio → cuenta`) y muestran una hoja por
selección, con contadores de archivos en vivo y progreso por pasos cuando
aplica. Pulsa Ctrl+C para abortar (código de salida `130`).

Como los terminales no pueden copiar desde la pantalla alterna, la salida de
gallery-dl también se duplica en un log persistente:

```
~/.local/state/scrapmf/logs/<timestamp>-<site>-<user>.log
```

Se conservan los 20 logs más nuevos; los antiguos se eliminan.
