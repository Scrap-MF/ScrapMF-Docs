# scrapmf watch

Programa y administra descargas recurrentes.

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

- Nombres: hasta 64 caracteres (letras, dígitos, espacios, `_`, `-`).
- Un monitor nuevo queda pendiente inmediatamente.
- `--every` está en segundos (mínimo `60`, por defecto `3600`). Cada monitor espera su propio intervalo después de completar. Los ciclos perdidos no se repiten.
- `run --once` ejecuta monitores pendientes una vez; `run` queda en primer plano.
- Solo un scheduler corre por directorio de configuración.
- Pausar solicita cancelación de un ciclo en ejecución. Reanudar no limpia una pausa de seguridad de sitio/sesión.
- `edit` actualiza un monitor sin perder historial ni estado de pausa.
- `history` muestra los últimos 50 registros. `--archived` muestra registros de monitores eliminados y filas legacy previas al upgrade.

## Concurrencia y seguridad de sesión

Watch usa el motor normal de scrape, guardas de sesión y política de Archive.

- Por defecto corre hasta 4 monitores concurrentes (`[general] watch_max_concurrent = 4`, rango `1`-`32`).
- Los jobs comparten la coordinación por sitio/sesión con scrapes manuales. El intervalo mínimo es `[general] session_interval_seconds = 2` (`0` lo desactiva).
- Si una restricción del sitio pausa una sesión, Watch también se ve afectado; reanuda con `scrapmf safety resume <ID>`.

## Historial y almacenamiento

- Horario e historial se guardan en `~/.config/scrapmf/watch/watch.sqlite`.
- El primer comando Watch actualiza la DB en transacción si hace falta. Detén servicios Watch viejos antes de actualizar.
- El historial se conserva por defecto. `watch_history_days` en `[general]` habilita limpieza automática (`0` desactiva).

## Systemd (servicio de usuario en Linux)

```sh
scrapmf watch service install
scrapmf watch service enable
scrapmf watch service start
scrapmf watch service status
journalctl --user -u scrapmf-watch.service
```

- `enable`/`disable` controlan inicio al login. `start`/`stop` controlan el estado actual.
- `watch unit` imprime la unidad generada. La unidad ejecuta `scrapmf watch run` con `Restart=on-failure`.
- Al actualizar, detén Watch primero, instala el nuevo binario y vuelve a ejecutar `scrapmf watch service install` si cambió la ruta.

## Siguiente

[scrapmf safety](./safety) · [Configuración](../configuration/overview)
