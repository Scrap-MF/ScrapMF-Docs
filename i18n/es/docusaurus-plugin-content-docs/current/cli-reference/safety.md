# scrapmf safety

Inspecciona y reanuda sesiones pausadas después de una restricción del sitio.

## Sinopsis

```bash
scrapmf safety list
scrapmf safety resume <ID>
```

## Por qué se pausa una sesión

Si un sitio reporta rate limit, denegación de acceso o requerimiento de
verificación de cuenta, ScrapMF detiene esa ejecución y pausa la sesión/sitio
afectado. La pausa se comparte entre ejecuciones CLI, tareas, perfiles y Watch.

ScrapMF no reintenta automáticamente, no cambia de backend ni continúa en
silencio con otra sesión.

## Comandos

| Comando | Descripción |
|---|---|
| `scrapmf safety list` | Lista sesiones pausadas (ID, sitio, razón, timestamp). |
| `scrapmf safety resume <ID>` | Reanuda una sesión pausada después de resolver la restricción en el sitio. |

`safety list` no muestra valores de cookies ni rutas del navegador.

## Retry-After

Cuando el proveedor reporta `Retry-After`, ScrapMF registra la fecha límite y
rechaza la reanudación manual temprana. Después de ese plazo, la pausa igual
requiere revisión explícita y `scrapmf safety resume <ID>`.

## Notas

- `--dry-run` también contacta sitios y respeta sesiones pausadas.
- El estado se guarda en `~/.config/scrapmf/session-safety/`.
- Reanudar no verifica que la restricción haya terminado; solo limpia la pausa local.

## Siguiente

[scrapmf scrape](./scrape) · [Problemas comunes](../troubleshooting/common-issues)
