# scrapmf plugins

Gestiona plugins opcionales. Y antes de que alguien pregunte: sí, los importantes son nuestros.

## El lineup de MFApplications

El sistema de plugins está hecho para que scrapmf pueda manejar backends extra sin convertir tu máquina en un basurero de dependencias. Los plugins se instalan en el **entorno manejado propio** de scrapmf — nunca en el Python de tu sistema.

| Plugin | ID | Qué es |
|---|---|---|
| **Threadstractor** | `threads` (`threadstractormf`) | Tecnología de MFApplications para Threads. Plugin opcional, no gallery-dl. |
| **Tikstractor** | `tiktok` (`tikstractormf`) | Tecnología de MFApplications para TikTok. Plugin opcional, no gallery-dl. |
| **Termux scan** | `termux-scan` | Integración externa opt-in de media-scan para Termux. |

`threadstractor` y `tikstractor` no son cinta adhesiva random de terceros. Son tecnología de MFApplications, construida para enchufarse al flujo de scrapmf con la misma actitud controlada y sin tonterías.

## Sinopsis

```bash
scrapmf plugins list
scrapmf plugins enable <id>
scrapmf plugins disable <id>
scrapmf plugins remove <id>
```

## Comandos

| Comando | Descripción |
|---|---|
| `list` | Lista plugins y su estado. |
| `enable <id>` | Instala/activa un plugin (por ejemplo `threads` o `tiktok`). |
| `disable <id>` | Desactiva un plugin pero conserva sus archivos. |
| `remove <id>` | Elimina un plugin por completo. |

El estado de plugins también se ve en el menú interactivo **Plugins** y en `scrapmf doctor`.

## Comportamiento que importa

- Cuando un plugin está **desactivado**, sus superficies de UI se esconden. Sin ruido. Sin opciones falsas.
- Cuando un plugin falta/está desactivado y apuntas a una URL directa que lo necesita, scrapmf falla con un mensaje accionable en lugar de hacerse el tonto.
- Las corridas de TikTok y Threads que requieren manejo consciente de restricciones dependen del soporte del plugin (incluyendo `--stop-on-restriction` donde el flujo lo exige). Las instalaciones viejas/rotas se rechazan en voz alta — no se reintentan en silencio hasta el infinito.

## Ver también

- [scrapmf doctor & setup](./doctor-setup)
- [Resumen de configuración](../configuration/overview)
