/* ==========================================================
   ⭐ ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR ⭐
   Cambia los textos entre comillas "..." por los tuyos.
   - No borres las comas ni las comillas.
   - Si un texto lleva comillas dentro, usa ‘ ’ o « » en vez de " ".
   ========================================================== */

const CONTENIDO = {

  // Su nombre (o como la llamas tú)
  nombreElla: "Mi amor",

  // Tu nombre, para la firma
  tuNombre: "Tu nombre",

  // Cuántos años cumple (pon "" si prefieres no mostrarlo)
  edad: "25",

  // Texto pequeño que aparece en el sobre antes de abrirlo
  textoSobre: "Para ti, con todo mi amor",

  // ---------- LA CARTA ----------
  // Cada línea entre comillas es un párrafo.
  saludo: "Feliz cumpleaños, mi vida",
  cartaPrincipal: [
    "Hoy es un día especial, porque hace unos años llegó al mundo la persona que más feliz me hace.",
    "Quería regalarte algo que pudieras abrir una y otra vez, así que te escribí esta carta llena de nuestras fotos, nuestras canciones y todo lo que a veces no sé decirte en voz alta.",
    "Gracias por cada risa, cada abrazo y cada día a tu lado. Ojalá este año te dé todo lo que mereces, que es muchísimo.",
  ],

  // ---------- FOTOS ----------
  // Sube tus fotos a la carpeta "fotos" y escribe aquí su nombre exacto.
  // "pie" es el texto que sale debajo de la foto (puede quedar vacío "").
  fotos: [
    { archivo: "fotos/ejemplo1.jpg", pie: "Nuestra primera cita" },
    { archivo: "fotos/ejemplo2.jpg", pie: "Aquel viaje" },
    { archivo: "fotos/ejemplo3.jpg", pie: "Tu sonrisa favorita" },
    { archivo: "fotos/ejemplo4.jpg", pie: "Domingo cualquiera" },
    { archivo: "fotos/ejemplo5.jpg", pie: "Nosotros" },
    { archivo: "fotos/ejemplo6.jpg", pie: "Siempre juntos" },
  ],

  // ---------- CANCIONES ----------
  // Pega el link de "Compartir" de Spotify o YouTube.
  // Sirven links de canción, álbum o playlist de Spotify, y de vídeos de YouTube.
  canciones: [
    {
      titulo: "Nuestra canción",
      link: "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT",
      dedicatoria: "La que sonaba la primera vez que bailamos.",
    },
    {
      titulo: "La que me recuerda a ti",
      link: "https://www.youtube.com/watch?v=450p7goxZqg",
      dedicatoria: "Cada vez que la escucho pienso en ti.",
    },
  ],

  // ---------- RAZONES POR LAS QUE TE QUIERO ----------
  // Ella toca cada tarjeta para descubrir la razón.
  // Si no quieres esta sección, déjalo así:  razones: [],
  razones: [
    "Tu risa",
    "Cómo me miras",
    "Tu forma de cuidarme",
    "Que siempre me entiendes",
    "Tus abrazos",
    "Que eres tú",
  ],

  // ---------- FINAL ----------
  mensajeFinal: "Te quiero hoy, mañana y todos los cumpleaños que vengan.",
  despedida: "Con todo mi amor,",
};
