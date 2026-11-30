# 💌 Carta de cumpleaños

Una carta web que se abre desde el móvil escaneando un QR.

## Cómo poner tu contenido

Solo tienes que editar **`contenido.js`**. Desde github.com:

1. Entra al repositorio y abre `contenido.js`.
2. Pulsa el lápiz ✏️ (Edit), cambia los textos entre comillas y pulsa **Commit changes**.
3. En 1–2 minutos la página se actualiza sola.

### El recorrido
1. **Sobre** (al abrirlo empieza la música de fondo) → 2. **Carta** → 3. **Tu galería** (sus dibujos) → 4. **Nosotros** (pocas fotos) → 5. **Pistas** del regalo, sin decir qué es → 6. **Cupón rasca y gana** → cierre.

### Dibujos y fotos
1. Entra a la carpeta `fotos` → **Add file → Upload files** y arrastra sus dibujos y vuestras fotos.
2. En `contenido.js` escribe el nombre exacto de cada archivo: los dibujos en `galeria` y las fotos juntos en `fotos`, por ejemplo `"fotos/playa.jpg"` (cuidado con mayúsculas y la extensión `.jpg` / `.JPG` / `.jpeg`).
3. Borra las imágenes de ejemplo (`arte1.jpg`…`arte4.jpg`, `ejemplo1.jpg`…`ejemplo3.jpg`) cuando ya no las uses.

### Pistas, regalo y cupón
En `contenido.js`: `pistas` (las que ella voltea), `regalo` (título y texto que aparecen al desbloquear) y `cupon` (lo que aparece al rascar).

Consejo: antes de subirlas, redúcelas a unos 1600 px de ancho (por ejemplo con https://squoosh.app) para que carguen rápido con datos móviles. Las fotos del iPhone en formato `.HEIC` no se ven en todos los navegadores: conviértelas a `.jpg`.

### Música de fondo
En YouTube abre la canción → **Compartir → Copiar** y pega el link en `musicaFondo.link` dentro de `contenido.js`. Suena al abrir el sobre y se repite sola. Si su móvil bloquea el sonido automático, el botón ♪ de abajo a la derecha se pone a latir para que lo toque.

### Secciones opcionales
- Para quitar una sección deja su lista vacía, por ejemplo `fotos: [],`
- Sin edad: `edad: "",`

## Publicación (GitHub Pages)
1. **Settings → General →** abajo del todo, *Danger Zone* → **Change visibility → Make public**.
2. **Settings → Pages →** *Source*: **Deploy from a branch**, *Branch*: **main** y **/(root)** → **Save**.
3. Tras 1–2 minutos estará en: `https://oscrv98.github.io/carta-de-cumpleanos/`

La página no aparece en buscadores (lleva `noindex`), pero cualquiera con el link puede verla.

## QR
`qr.png` apunta al link de arriba. Imprímelo de unos 3–4 cm como mínimo y pruébalo con tu móvil antes de meterlo en la carta.
