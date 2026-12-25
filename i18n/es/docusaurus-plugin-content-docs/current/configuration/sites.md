---
sidebar_position: 3
sidebar_label: "Sitios"
---

# Sitios (`sites/*.toml`)

Un archivo por red. El nombre del archivo es la clave del sitio usada por
presets, perfiles y auto-detección de URL.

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
| `pattern` / `patterns` | Subcadenas de URL que auto-detectan este sitio. Gana la coincidencia más larga. |
| `output_dir` | Directorio de salida por sitio. |
| `extra_args` | Argumentos extra de gallery-dl, validados contra una lista permitida. |
| `cookies` / `cookies_from_browser` / `cookie_profile` | Fuentes de cookies para este sitio. |
| `rate_limit` | Limitación: `sleep`, `sleep_request`, `sleep_429`, `limit_rate`. |
| `archive` | Override explícito del archive. |
| `extractor` | Opciones del extractor de gallery-dl, pasadas como `-o extractor.<site>.<key>=<value>`. |
| `filename_template` | Plantilla de nombre de archivo. |
| `directory_template` | Disposición de carpetas, ej. `["{scrapmf_root}", "{category}", "{username}"]`. |

## Personalizar nombres y disposición

Puedes cambiar cómo se nombran los archivos y dónde se guardan.

### `filename_template` (nombre de archivo)

Controla el nombre final del archivo. Se pasa a gallery-dl como plantilla de
nombre.

Cambios comunes y seguros:

```toml
# Estilo por defecto (fecha primero + ID único + número de carrusel)
filename_template = "{date:%Y-%m-%d}_{post_id}_{num:02d}.{extension}"

# Otro formato de fecha (manteniendo el ID único)
filename_template = "{date:%Y%m%d}_{post_id}_{num:02d}.{extension}"

# ID del post primero (manteniendo el ID)
filename_template = "{post_id}_{date:%Y-%m-%d}_{num:02d}.{extension}"
```

Campos útiles (dependen del sitio/extractor):

- `{date:%Y-%m-%d}`: formato de fecha (puedes cambiar el formato).
- `{post_id}` / `{media_id}` / otro campo ID: identificador único del contenido.
- `{num:02d}`: número del ítem en carrusel/set (`01`, `02`, ...).
- `{extension}`: extensión del archivo.

Usa el `sites/<site>.toml` generado para ese sitio como base; ahí está la
plantilla real y los campos disponibles para esa red.

### `directory_template` (disposición de carpetas)

Controla la estructura de carpetas. Es una lista de segmentos:

```toml
# Disposición por defecto
directory_template = ["{scrapmf_root}", "{category}", "{username}", "{subcategory}"]

# Disposición más plana
directory_template = ["{scrapmf_root}", "{username}", "{subcategory}"]
```

Cambiar `directory_template` afecta descargas nuevas. Los archivos existentes no
se mueven automáticamente.

## Advertencia: evita sobrescrituras (mantén un ID único)

El nombre de archivo debe ser **único** para cada ítem descargado.

Mantén siempre:

- un ID único del contenido (`post_id`, `media_id`, o el campo ID que use ese sitio);
- `{num:02d}` cuando un post puede traer varios archivos (carrusel);
- `{extension}`.

Si dos archivos distintos terminan con el mismo nombre/ruta final, pueden
colisionar o sobrescribirse. El archive/dedup ayuda a registrar descargas, pero
**no** hace seguros los nombres no únicos.

### Ejemplos mal vs bien

| Plantilla | Resultado |
|---|---|
| `"{date:%Y-%m-%d}.{extension}"` | **Mal**: dos posts del mismo día pueden quedar con el mismo nombre. |
| `"{username}.{extension}"` | **Mal**: todo colisiona. |
| `"imagen.{extension}"` | **Mal**: nombre fijo, se sobrescribe. |
| `"{post_id}.{extension}"` (contenido tipo carrusel) | **Riesgoso**: items del mismo post pueden chocar sin `{num}`. |
| `"{date:%Y-%m-%d}_{post_id}_{num:02d}.{extension}"` | **Bien**: fecha + ID único + número de carrusel. |
| `"{post_id}_{num:02d}.{extension}"` | **Bien** cuando ese ID es único para el set. |

## Sobre el "ID" en la configuración

Hay dos IDs diferentes:

- `site = "instagram"` identifica la **configuración del sitio**.
- `{post_id}` / `{media_id}` (o equivalente) identifica el **ítem de contenido**.

Para nombrar archivos de forma segura, el importante es el **ID del contenido**
dentro de `filename_template`. No lo quites cuando cambies fecha/nombre/disposición.

## Flujo seguro

1. Copia/cambia la plantilla desde el `sites/<site>.toml` generado para ese sitio.
2. Conserva un ID único (y `{num}` para carruseles).
3. Prueba con `--dry-run` antes de una descarga real.
4. Si cambiaste la disposición, recuerda que los archivos viejos quedan en la estructura anterior.

## Auto-detección

Cuando haces scrape de una URL, scrapmf elige el sitio cuyo patrón sea la
coincidencia de subcadena más larga. Las entradas adicionales en `patterns` se
evalúan junto con `pattern`.

## Siguiente

[Perfiles](./profiles) · [Tareas](./tasks)
