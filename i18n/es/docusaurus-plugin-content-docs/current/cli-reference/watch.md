# scrapmf watch

Programa y gestiona descargas recurrentes.

¿Quieres ejecutar el mismo archivo a mano todos los días como si fueras un entusiasta heroico del trabajo manual? Lindo. El resto usamos Watch.

## Sinopsis

```bash
scrapmf watch add <name> <source> [--every <seconds>] [--kinds <kinds>] [--notify]
scrapmf watch list
scrapmf watch pause <name>
scrapmf watch resume <name>
scrapmf watch remove <name>
scrapmf watch history [name] [--archived]
scrapmf watch run [--once]
scrapmf watch edit <name> [--source <source>] [--every <seconds>] [--kinds <kinds>] [--notify <true|false>]
scrapmf watch prune --days <days>
scrapmf watch unit
scrapmf watch service <install|enable|disable|start|stop|restart|status|uninstall>
```

## Fuentes

- `task:NAME` — carga una tarea guardada.
- `profile:NAME` — usa las cuentas y overrides del perfil (todo el contenido por defecto).
- `custom:NAME` — carga `~/.config/scrapmf/watch/NAME.toml` (formato de tarea).

Ejemplo de fuente custom (`~/.config/scrapmf/watch/example.toml`):

```toml
[[accounts.instagram]]
username = "example"
kinds = ["Posts"]
session = { source = "anonymous" }

[[accounts.twitter]]
username = "example"
kinds = ["Media"]
```

## Comandos comunes

```sh
scrapmf watch add daily task:backup --every 86400
scrapmf watch add clips profile:friends --kinds Videos --every 7200 --notify
scrapmf watch list
scrapmf watch run --once
scrapmf watch history daily
scrapmf watch history daily --archived
scrapmf watch edit daily --every 43200 --notify true
scrapmf watch prune --days 30
scrapmf watch pause daily
scrapmf watch resume daily
scrapmf watch remove daily
```

## Comportamiento

- Los nombres de monitor aceptan hasta 64 caracteres: letras, dígitos, espacios, `_` y `-`.
- Un monitor nuevo queda pendiente inmediatamente.
- `--every` va en segundos (mínimo `60`, por defecto `3600`). Cada monitor espera su propio intervalo después de completar. Los ciclos perdidos no se repiten.
- `run --once` ejecuta los monitores pendientes una vez; `run` se queda en primer plano.
- Solo corre un scheduler por directorio de configuración.
- Pausar un monitor solicita cancelar un ciclo en ejecución. Reanudar **no** limpia una pausa de safety de sitio/sesión.
- `edit` actualiza un monitor sin perder historial ni estado de pausa.
- `history` muestra los últimos 50 registros. `history <name>` muestra el monitor actual (o registros previos si ese nombre fue eliminado). `--archived` muestra registros de monitores eliminados y filas `[legacy]` pre-upgrade.

En el TUI, **Watch → Add monitor** te guía por nombre, fuente (reusar tarea/perfil/custom), cuentas/contenido, intervalo y alertas de escritorio. La misma máquina, mejor volante.

## Concurrencia y seguridad de sesión

Watch usa el motor normal de scrape, guards de sesión y la política de Archive.

- Por defecto Watch corre hasta 4 monitores concurrentes, incluyendo jobs esperando por una sesión. Configura `[general] watch_max_concurrent = 2` (rango `1`-`32`) y reinicia el scheduler para cambiarlo.
- Los jobs comparten la misma coordinación de sitio/sesión que los scrapes manuales. El tiempo mínimo inactivo entre jobs del mismo sitio y sesión es `[general] session_interval_seconds = 2` (`0` desactiva solo ese delay).
- Si una restricción de sitio pausa una sesión, las corridas de Watch se ven afectadas como cualquier otra; reanúdala con `scrapmf safety resume <ID>` después de revisar la cuenta.

## Historial y almacenamiento

- El horario y el historial se guardan en `~/.config/scrapmf/watch/watch.sqlite`.
- El primer comando de Watch actualiza la base en una transacción si hace falta. Detén servicios/procesos viejos de Watch antes de actualizar.
- El historial se conserva indefinidamente por defecto. `watch_history_days` en `[general]` activa limpieza automática (días, `0` desactiva). La limpieza corre al iniciar el scheduler y cada 24 horas. Afecta solo historial, no media ni Archive.

## systemd en Linux (servicio de usuario)

```sh
scrapmf watch service install
scrapmf watch service enable
scrapmf watch service start
scrapmf watch service status
journalctl --user -u scrapmf-watch.service
```

- `enable`/`disable` controlan el arranque al iniciar sesión. `start`/`stop` controlan el estado actual.
- `watch unit` imprime la unidad generada. `service install` la escribe en el directorio systemd del usuario y recarga systemd.
- El servicio generado ejecuta `scrapmf watch run` con `Restart=on-failure`.
- Al actualizar una instalación existente, detén Watch primero, instala el binario nuevo y luego ejecuta `scrapmf watch service install` otra vez si cambió su ruta.

Configúralo. Déjalo trabajar. Ve a construir algo que sí necesite tu cerebro.

## Siguiente

[scrapmf safety](./safety) · [Configuración](../configuration/overview)
