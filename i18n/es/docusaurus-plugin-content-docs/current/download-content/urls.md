---
sidebar_label: "URL(s)"
---

# URL(s)

Pega una o más URLs y deja que scrapmf detecte el sitio de cada una. Este es el camino más rápido cuando ya tienes un link.

## Qué haces

1. Pega una URL, o varias separadas por espacios/saltos de línea.
2. scrapmf valida cada URL (`http`/`https`, ≤ 2048 caracteres) y reporta cualquier token que no pueda parsear.
3. El sitio se detecta automáticamente por URL, así que un solo lote puede mezclar redes.
4. Elige tipos de contenido donde el sitio ofrece menú; los sitios de un solo tipo se saltan el menú.
5. Confirma y ejecuta.

## Comportamiento

- Los lotes multi-sitio corren como jobs separados, uno por (sitio, cuenta).
- Cookies, directorio de salida y archive siguen la misma precedencia que un perfil guardado (flags CLI > perfil > sitio > global).
- Tokens inválidos o vacíos se saltan con un mensaje en lugar de abortar todo el lote.

Solo URLs que apunten a contenido al que tengas acceso y permiso. La herramienta es filosa. Úsala bien.

## Ver también

- [Perfil guardado](./saved-profile)
- [Scrape rápido](./quick-scrape)
- [scrapmf scrape (CLI)](../cli-reference/scrape)
