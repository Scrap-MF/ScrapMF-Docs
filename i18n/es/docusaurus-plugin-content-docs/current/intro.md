---
sidebar_position: 1
---

# ScrapMF

**Un binario. Un backend pineado. Cero basura duplicada.**

¿Qué pensabas, que archivar tus propias galerías de redes sociales iba a ser babysittear scripts, adivinar flags y rezar para que un cambio upstream no te incendiara la configuración a mitad de la corrida? ERROR. **scrapmf** es el orquestador de línea de comandos de MFApplications para [gallery-dl](https://github.com/mikf/gallery-dl) — hecho para archivar contenido al que tienes derecho de acceso, con control, velocidad y cero drama.

No reimplementa la descarga. Dirige la operación:

- incluye su **propia copia pineada del backend**, para que un cambio en upstream nunca rompa tu archivo a mitad de la ejecución;
- valida cada URL, ruta y navegador que le indiques;
- envuelve el backend en una interfaz de terminal guiada, para que archivar un perfil sea elegir un usuario en un menú;
- recuerda lo que ya descargó, para que las re-ejecuciones solo traigan lo nuevo;
- reporta archivos incompletos y calidad al final;
- puede programar descargas recurrentes con Watch y pausa sesiones cuando un sitio reporta una restricción.

```bash
scrapmf
```

¿Puede bajar las historias de esa chica que viste en Instagram? Claro. Técnicamente, la máquina es HERMOSA. Pero escucha bien: solo cuentas a las que realmente tengas acceso y permiso. "¿Cómo consigo permiso para scrapear la cuenta de alguien?" No puedes. No preguntes. No les digas. Archiva lo que tienes permitido archivar y sigue.

## ¿Por qué un backend pineado?

gallery-dl sigue las redes que scrapea, y un extractor que funciona hoy puede romperse mañana cuando un sitio cambia. scrapmf congela el backend en una versión probada y solo lo actualiza cuando el propio scrapmf publica un nuevo pin.

Tus archivos se mantienen reproducibles. Tus fallos son fallos reales — no una sorpresa random de upstream. Eso no es cautela. Eso es EFICIENCIA.

## Redes soportadas

| Red | Tipos de contenido |
|---|---|
| Instagram | Todo · Posts · Reels · Highlights · Stories · Perfil · Instagram_id |
| TikTok | Todo · Videos · Fotos · Stories · Perfil |
| Twitter/X | Todo · Media · Perfil |
| VSCO | Todo · Media · Perfil |
| Threads | Todo · Fotos · Videos · Perfil |
| Facebook | Todo · Posts · Albums · Videos |

Threads lo sirve un plugin opcional, no gallery-dl. TikTok lo sirve el plugin **Tikstractormf**, no gallery-dl. Ambos son tecnología hecha por MFApplications — y sí, `threadstractor` y `tikstractor` son tecnología de MFApplications. Actívalos desde el menú **Plugins**; cuando un plugin está desactivado, sus superficies se esconden en lugar de hacerte perder el tiempo.

## A dónde ir ahora

- [Instalación](./getting-started/installation) — instala scrapmf en tu máquina
- [Inicio rápido](./getting-started/quickstart) — tu primer scrape en dos minutos
- [Referencia CLI](./cli-reference/scrape) — cada comando y flag
- [Configuración](./configuration/overview) — sitios, perfiles y reglas de precedencia
