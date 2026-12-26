# scrapmf safety

Inspecciona y reanuda sesiones pausadas después de una restricción del sitio.

¿Pegaste contra un muro? Bien. La máquina se detiene antes de que lo empeores. Eso no es miedo — es disciplina.

## Sinopsis

```bash
scrapmf safety list
scrapmf safety resume <ID>
```

## Por qué se pausa una sesión

Si un sitio reporta rate limit, denegación de acceso o un requisito de verificación de cuenta, ScrapMF detiene esa ejecución. Cuando la pausa automática de safety está activada, también pausa la sesión/sitio afectado para que otras corridas no sigan golpeando la misma pared.

La pausa automática de sesiones está **desactivada por defecto** (`general.safety_auto_pause = false`): las restricciones detienen la ejecución actual, pero no bloquean la sesión entre ejecuciones a menos que actives Safety.

Configúralo en el TUI (**Configuration → Safety**) o en config:

- `general.safety_auto_pause = true` — activa pausas automáticas de sesión.
- `general.safety_pause_on_access_denied = true` — también pausa ante HTTP 403 genérico (apagado por defecto porque 403 suele ser una respuesta ambigua/falso positivo).

Cuando Safety está activado, restricciones/desafíos de cuenta, sesiones no autorizadas y rate limits pausan la sesión/sitio afectado en corridas CLI, tareas, perfiles y Watch. ScrapMF **no** reintenta automáticamente, no cambia de backend ni continúa en silencio con otra sesión. Revisas. Decides. Reanudas.

## Comandos

| Comando | Descripción |
|---|---|
| `scrapmf safety list` | Lista sesiones pausadas. Muestra ID de sesión, sitio, razón, detalle capturado y timestamp. |
| `scrapmf safety resume <ID>` | Reanuda una sesión pausada después de resolver la restricción en el sitio. |

`safety list` nunca muestra valores de cookies ni rutas del navegador. Somos agresivos, no estúpidos.

## Retry-After

Cuando un proveedor reporta `Retry-After`, ScrapMF registra la fecha límite y rechaza un resume manual temprano. Después de que pase ese plazo, la pausa igual requiere revisión explícita y `scrapmf safety resume <ID>`. Que se acabe el reloj no es permiso para ir a ciegas.

## Notas

- `--dry-run` también contacta sitios y respeta sesiones pausadas.
- El estado de safety de sesión se guarda en `~/.config/scrapmf/session-safety/`.
- Reanudar no verifica que la restricción del sitio haya terminado; solo limpia la pausa local.
- Las corridas manuales, tareas y Watch comparten guards por sitio/sesión. Un `scrapmf scrape` directo avisa cuando la sesión está ocupada.
- El tiempo mínimo inactivo entre jobs del mismo sitio y sesión es `[general] session_interval_seconds = 2` (`0` desactiva solo ese delay).

## Siguiente

[scrapmf scrape](./scrape) · [Problemas comunes](../troubleshooting/common-issues)
