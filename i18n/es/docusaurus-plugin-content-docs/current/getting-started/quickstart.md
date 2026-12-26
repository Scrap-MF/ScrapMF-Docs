# Inicio rápido

De cero a un perfil descargado en dos minutos. Sin rituales. Sin comité. Muévete.

## 1. Instala el backend

```bash
scrapmf setup
```

Esto descarga el build pineado de gallery-dl en `~/.local/share/scrapmf/bin/` y verifica su SHA-256 contra los checksums oficiales. Nunca se actualiza solo — los nuevos pins llegan con releases de scrapmf. Tú controlas la actualización. Como debe ser.

¿Quieres prueba? Ejecuta `scrapmf doctor` y mira la línea del backend.

## 2. Scrapea

Ejecuta el menú interactivo:

```bash
scrapmf
```

Elige **Descargar contenido** → **Scrape rápido**, luego elige una red, una cuenta y los tipos de contenido que quieres. También puedes pegar un enlace directo — el sitio se detecta desde la URL:

```bash
scrapmf scrape "https://www.instagram.com/sbtn_mf/" --dry-run
```

`--dry-run` imprime lo que se descargaría y no descarga nada. Movimiento inteligente antes de salir en serio.

## 3. Lee el reporte

Al final de cada ejecución obtienes un resumen corto:

```text
✔ 31 archivos · calidad: 1080x1920 avc1 ×28, 720x1280 hvc1 ×3
```

Marca descargas incompletas y archivos `.part` sueltos. Si el sistema anti-bot de un sitio se tragó algunos posts, te dice cuántos y cómo arreglarlo. Sin misterio. Sin encogerse de hombros.

## 4. Re-ejecuta sin duplicar

Cada ítem descargado se registra en un archivo por cuenta, así que ejecutar el mismo comando el mes siguiente solo trae los posts nuevos. Descargar el mismo archivo dos veces no es "ser cuidadoso" — es desperdicio. Desactívalo para una sola ejecución con `--no-archive`.

## Dónde vive todo

| Qué | Ruta |
|---|---|
| Salida (por defecto) | `~/scrapmf` |
| Config | `~/.config/scrapmf/config.toml` |
| Logs por ejecución | `~/.local/state/scrapmf/logs/` (los 20 más recientes) |

## Siguiente

[Referencia CLI](../cli-reference/scrape) · [Configuración](../configuration/overview)
