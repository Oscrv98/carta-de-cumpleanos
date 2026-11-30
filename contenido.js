/* ==========================================================
   ⭐ ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR ⭐
   Cambia los textos entre comillas "..." por los tuyos.
   - No borres las comas ni las comillas.
   - Si un texto lleva comillas dentro, usa ‘ ’ o « » en vez de " ".
   - Si quieres quitar una sección entera, deja su lista vacía: []
   ========================================================== */

const CONTENIDO = {

  // Su nombre (o como la llamas tú)
  nombreElla: "Mi amor",

  // Tu nombre, para la firma
  tuNombre: "Tu nombre",

  // Cuántos años cumple (pon "" si prefieres no mostrarlo)
  edad: "25",

  // Texto que aparece debajo del sobre antes de abrirlo
  textoSobre: "Un pequeño recorrido hecho para ti",

  // ---------- PARADA 1: LA CARTA ----------
  saludo: "Feliz cumpleaños, artista",
  cartaPrincipal: [
    "Hoy es tu día, y quise hacerte algo distinto: un pequeño recorrido por todo lo que te hace ser tú.",
    "Me encanta verte dibujar, cómo te concentras, cómo de una línea sacas un mundo entero. Tienes un talento enorme y quiero que nunca dejes de crear.",
    "Sigue bajando, que al final del camino te espera una sorpresa ✏️",
  ],

  // ---------- PARADA 2: TU GALERÍA ----------
  // Sus dibujos. Súbelos a la carpeta "fotos" y escribe aquí el nombre exacto.
  tituloGaleria: "Tu galería",
  textoGaleria: "Algunas de mis obras favoritas de la artista",
  galeria: [
    { archivo: "fotos/arte1.jpg", pie: "Título del dibujo" },
    { archivo: "fotos/arte2.jpg", pie: "Otro dibujo" },
    { archivo: "fotos/arte3.jpg", pie: "Mi favorito" },
    { archivo: "fotos/arte4.jpg", pie: "Este me encanta" },
  ],

  // ---------- PARADA 3: NOSOTROS ----------
  // Unas pocas fotos juntos (con 2–4 basta).
  tituloFotos: "Y un poquito de nosotros",
  fotos: [
    { archivo: "fotos/ejemplo1.jpg", pie: "Pie de foto" },
    { archivo: "fotos/ejemplo2.jpg", pie: "Pie de foto" },
    { archivo: "fotos/ejemplo3.jpg", pie: "Pie de foto" },
  ],

  // ---------- PARADA 4: TU BANDA SONORA ----------
  // Canciones que le gustan a ella. Pega el link de "Compartir" de Spotify o YouTube.
  tituloCanciones: "Tu banda sonora",
  textoCanciones: "Para ponerte de fondo mientras dibujas",
  canciones: [
    {
      titulo: "Canción 1",
      link: "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT",
      dedicatoria: "Porque siempre la cantas.",
    },
    {
      titulo: "Canción 2",
      link: "https://www.youtube.com/watch?v=450p7goxZqg",
      dedicatoria: "Para tus tardes de dibujo.",
    },
  ],

  // ---------- PARADA 5: PISTAS DEL REGALO ----------
  // Ella voltea cada pista; al descubrirlas todas se desbloquea el regalo.
  pistas: [
    "Tiene pantalla, pero no es para ver series… bueno, también 😏",
    "Viene con su propio lápiz",
    "Es para que tus ideas no quepan solo en papel",
  ],

  regalo: {
    titulo: "¡Tu nueva tablet para dibujar!",
    texto: "Una Lenovo con lápiz para que lleves tu arte a todas partes. Ya tienes el lienzo: ahora a llenarlo.",
  },

  // ---------- FINAL: CUPÓN (rasca y gana) ----------
  cupon: {
    encabezado: "Cupón regalo",
    valido: "Válido por",
    valor: "1 anualidad de Ibis",
    detalle: "Para que dibujes sin límites todo el año",
  },

  // ---------- CIERRE ----------
  mensajeFinal: "Que este año esté lleno de colores, ideas y dibujos increíbles. Te quiero.",
  despedida: "Con todo mi amor,",
};
