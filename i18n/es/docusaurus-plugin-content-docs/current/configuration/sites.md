---
sidebar_position: 3
sidebar_label: "Sitios"
---

# Sitios (`sites/*.toml`)

Un archivo por red. El nombre del archivo es la clave del sitio usada por presets, perfiles y auto-match de URLs.

## Ejemplo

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

## Claves

| Clave | Significado |
|---|---|
| `site` | Nombre lógico, normalmente el nombre del archivo. |
| `pattern` / `patterns` | Substrings de URL que auto-matchean este sitio. Gana el match más largo. |
| `output_dir` | Directorio de salida por sitio. |
| `extra_args` | Argumentos extra de gallery-dl, validados contra una allow-list. |
| `cookies` / `cookies_from_browser` / `cookie_profile` | Fuentes de cookies para este sitio. |
| `rate_limit` | Throttling: `sleep`, `sleep_request`, `sleep_429`, `limit_rate`. |
| `archive` | Override explícito de archive. |
| `extractor` | Opciones del extractor de gallery-dl, pasadas como `-o extractor.<site>.<key>=<value>`. |
| `filename_template` | Patrón de nombre de archivo. |
| `directory_template` | Layout de directorios, ej. `["{scrapmf_root}", "{category}", "{username}"]`. |

## Personaliza nombres y layout

Puedes cambiar cómo se nombran los archivos y dónde se guardan.

### `filename_template` (nombre de archivo)

Controla el nombre final del archivo. Se pasa a gallery-dl como template de filename.

Cambios seguros comunes:

```toml
# Estilo por defecto (fecha primero + ID único + número de carrusel)
filename_template = "{date:%Y-%m-%d}_{post_id}_{num:02d}.{extension}"

# Formato de fecha distinto (mismo ID único)
filename_template = "{date:%Y%m%d}_{post_id}_{num:02d}.{extension}"

# Post ID primero (mantén el ID)
filename_template = "{post_id}_{date:%Y-%m-%d}_{num:02d}.{extension}"
```

Campos útiles (depende del sitio/extractor):

- `{date:%Y-%m-%d}`: formato de fecha (puedes cambiar el formato).
- `{post_id}` / `{media_id}` / otro campo ID: identificador único del contenido.
- `{num:02d}`: número de ítem en carrusel/set (`01`, `02`, ...).
- `{extension}`: extensión del archivo.

Usa el `sites/<site>.toml` generado para ese sitio como base; contiene el template real y los campos disponibles para esa red.

### `directory_template` (layout de carpetas)

Controla la disposición de carpetas. Es una lista de segmentos de ruta:

```toml
# Layout por defecto
directory_template = ["{scrapmf_root}", "{category}", "{username}", "{subcategory}"]

# Layout más plano
directory_template = ["{scrapmf_root}", "{username}", "{subcategory}"]
```

Cambiar `directory_template` afecta descargas nuevas. Los archivos existentes no se mueven automáticamente.

## Advertencia: evita sobrescrituras (mantén un ID único)

El nombre de archivo debe mantenerse **único** para cada ítem descargado.

Mantén siempre:

- un ID único de contenido (`post_id`, `media_id`, o el campo ID que use ese sitio);
- `{num:02d}` cuando un post puede contener varios archivos (carrusel);
- `{extension}`.

Si dos archivos distintos resuelven al mismo nombre/ruta final, pueden colisionar o sobrescribirse. Archive/dedup ayuda a rastrear descargas, pero **no** hace seguros los nombres no únicos.

### Ejemplos malos vs buenos

| Template | Resultado |
|---|---|
| `"{date:%Y-%m-%d}.{extension}"` | **Malo**: dos posts el mismo día pueden quedar con el mismo nombre. |
| `"{username}.{extension}"` | **Malo**: todo colisiona. |
| `"image.{extension}"` | **Malo**: nombre fijo, sobrescribe. |
| `"{post_id}.{extension}"` (contenido carrusel) | **Riesgoso**: ítems del mismo post pueden colisionar sin `{num}`. |
| `"{date:%Y-%m-%d}_{post_id}_{num:02d}.{extension}"` | **Bueno**: fecha + ID único + número de carrusel. |
| `"{post_id}_{num:02d}.{extension}"` | **Bueno** cuando ese ID es único para el set. |

## Sobre el "ID" en config

Hay dos IDs distintos:

- `site = "instagram"` identifica la **config del sitio**.
- `{post_id}` / `{media_id}` (o equivalente) identifica el **ítem de contenido**.

Para nombrado seguro, el importante es el **ID de contenido** dentro de `filename_template`. No lo quites cuando cambies fecha/nombre/layout.

## Flujo seguro

1. Copia/cambia el template desde el `sites/<site>.toml` generado del sitio.
2. Mantén un ID único (y `{num}` para carruseles).
3. Prueba con `--dry-run` antes de una descarga real.
4. Si cambiaste el layout, recuerda que los archivos viejos se quedan en la estructura anterior.

## Auto-matching

Cuando scrapeas una URL, scrapmf elige el sitio cuyo patrón sea el match de substring más largo. Entradas adicionales en `patterns` se matchean junto con `pattern`.

## Siguiente

[Perfiles](./profiles) · [Tareas](./tasks)
