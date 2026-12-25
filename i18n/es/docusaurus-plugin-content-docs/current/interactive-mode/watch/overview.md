---
sidebar_label: "Resumen"
---

# Watch

**Watch** programa descargas recurrentes. Usa el mismo motor de scrape, guardas
de sesión y política de Archive que las ejecuciones normales.

## En la TUI

Abre **Watch** desde el menú principal. Desde ahí puedes:

- crear un monitor (reusar una tarea, reusar un perfil o crear una fuente personalizada);
- listar monitores y ver intervalo, modo de notificación, última ejecución y próximo estado;
- pausar/reanudar, editar horario/notificación, editar cuentas/contenido custom, ver historial o eliminar un monitor.

Al crear un monitor custom, el asistente permite elegir sitio/cuenta/contenido y
sesión de cookies por cuenta, elegir un intervalo (preset o días/horas/minutos),
elegir notificaciones (apagado, archivos nuevos, errores, ambos o cada ciclo),
luego revisar y guardar.

## Notas de comportamiento

- Nombres de monitor: hasta 64 caracteres (letras, dígitos, espacios, `_`, `-`).
- Un monitor nuevo queda pendiente inmediatamente.
- Cada monitor espera su intervalo después de completar; los ciclos perdidos no se repiten.
- Pausar solicita cancelación. Reanudar no limpia una pausa de seguridad de sitio/sesión.
- Solo corre un scheduler por directorio de configuración.

## CLI y servicio

Para uso por línea de comandos, historial, prune y configuración del servicio
systemd de usuario, ver [scrapmf watch](../../cli-reference/watch).
