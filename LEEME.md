# 💌 Carta de cumpleaños

Una carta web que se abre desde el móvil escaneando un QR.

## Cómo poner tu contenido

Solo tienes que editar **`contenido.js`**. Desde github.com:

1. Entra al repositorio y abre `contenido.js`.
2. Pulsa el lápiz ✏️ (Edit), cambia los textos entre comillas y pulsa **Commit changes**.
3. En 1–2 minutos la página se actualiza sola.

### Fotos
1. Entra a la carpeta `fotos` → **Add file → Upload files** y arrastra tus fotos.
2. En `contenido.js`, en la sección `fotos`, escribe el nombre exacto de cada archivo, por ejemplo `"fotos/playa.jpg"` (cuidado con mayúsculas y la extensión `.jpg` / `.JPG` / `.jpeg`).
3. Borra las fotos `ejemplo1.jpg` … `ejemplo6.jpg` cuando ya no las uses.

Consejo: antes de subirlas, redúcelas a unos 1600 px de ancho (por ejemplo con https://squoosh.app) para que carguen rápido con datos móviles. Las fotos del iPhone en formato `.HEIC` no se ven en todos los navegadores: conviértelas a `.jpg`.

### Canciones
En Spotify o YouTube: **Compartir → Copiar enlace** y pégalo en `link`. Sirven canciones, álbumes y playlists de Spotify, y vídeos de YouTube.

### Secciones opcionales
- Sin razones: `razones: [],`
- Sin edad: `edad: "",`

## Publicación (GitHub Pages)
1. **Settings → General →** abajo del todo, *Danger Zone* → **Change visibility → Make public**.
2. **Settings → Pages →** *Source*: **Deploy from a branch**, *Branch*: **main** y **/(root)** → **Save**.
3. Tras 1–2 minutos estará en: `https://oscrv98.github.io/carta-de-cumpleanos/`

La página no aparece en buscadores (lleva `noindex`), pero cualquiera con el link puede verla.

## QR
`qr.png` apunta al link de arriba. Imprímelo de unos 3–4 cm como mínimo y pruébalo con tu móvil antes de meterlo en la carta.
