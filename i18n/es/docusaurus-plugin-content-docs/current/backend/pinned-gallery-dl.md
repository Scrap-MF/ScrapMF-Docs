# El backend pineado de gallery-dl

scrapmf nunca usa tu gallery-dl del sistema por defecto. Descarga su propia copia una vez (`scrapmf setup`) en `$XDG_DATA_HOME/scrapmf/bin/` y la congela en una versión probada — el pin que trae esa release de scrapmf.

¿Por qué? Porque "en mi máquina funcionaba el mes pasado" no es una estrategia de despliegue. Es una confesión.

## Orden de resolución

1. Variable de entorno `SCRAPMF_GALLERY_DL` (escape hatch para desarrollo)
2. `backend.gallery_dl_path` en `config.toml`
3. La copia manejada por scrapmf (**incluida, pineada**)
4. `$PATH` del sistema — funciona, pero se etiqueta como `system (NOT pinned)`

## ¿Por qué pinear?

gallery-dl sigue los sitios que scrapea, y los extractores se rompen cuando un sitio cambia. Una instalación flotante del sistema significa que un archivo que funcionó el mes pasado puede fallar hoy por razones que no tienen nada que ver con tu configuración.

Pinear hace que cada ejecución sea reproducible y convierte una rotura de upstream en una actualización deliberada y probada, no en una sorpresa. Actualizaciones controladas. Ejecuciones predecibles. Eficiencia.

## Actualizar

Los nuevos pins llegan con releases de scrapmf: actualiza scrapmf y luego vuelve a ejecutar `scrapmf setup`. Tu instalación del sistema nunca se toca, y la copia manejada no se actualiza sola.

```bash
scrapmf doctor
```

`doctor` te dice qué backend se resolvió y de dónde viene. Léelo.

## Subir el pin

Subir el pin es un paso manual y deliberado: confirmar que el nuevo build standalone y su checksum existen en el release de upstream, subir el pin en el CLI, correr la suite de tests y luego publicar una nueva release de scrapmf. Nada de actualizaciones vaqueras.

## Siguiente

[scrapmf doctor & setup](../cli-reference/doctor-setup)
