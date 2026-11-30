/* ==========================================================
   ⭐ ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR ⭐
   Cambia los textos entre comillas "..." por los tuyos.
   - No borres las comas ni las comillas.
   - Si un texto lleva comillas dentro, usa ‘ ’ o « » en vez de " ".
   - Si quieres quitar una sección entera, deja su lista vacía: []
   ========================================================== */

const CONTENIDO = {

  // Su nombre (o como la llamas tú)
  nombreElla: "Wendy",

  // Tu nombre, para la firma
  tuNombre: "Oscar",

  // Cuántos años cumple (pon "" si prefieres no mostrarlo)
  edad: "25",

  // ---------- MÚSICA DE FONDO ----------
  // Pega el link de YouTube de la canción. Empieza a sonar al abrir el sobre
  // y se repite sola. Ella puede pausarla con el botón ♪ de abajo a la derecha.
  // (Spotify no deja reproducir canciones de fondo, por eso es YouTube)
  musicaFondo: {
    link: "https://www.youtube.com/watch?v=LakJahiBl2Y",
    titulo: "Bendita esposa mía · Los Príncipes",
  },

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

  // ---------- PARADA 4: PISTAS DEL REGALO ----------
  // Ella voltea cada pista para intentar adivinar su regalo.
  // ¡Sin decir qué es! El regalo lo abre después de leer la carta.
  pistas: [
    "Es para crear cosas increíbles",
    "Viene con su propio lápiz… pero no es un cuaderno",
    "Con él tus ideas no se quedarán sin papel",
  ],

  // Lo que aparece al voltear todas las pistas (sin revelar el regalo)
  regalo: {
    titulo: "¿Ya lo adivinaste?",
    texto: "Tu regalo te está esperando. Puedes ir a abrirlo… pero antes, una última sorpresa 👇",
  },

  // ---------- ÚLTIMA PARADA: CUPÓN (rasca y gana) ----------
  cupon: {
    encabezado: "Cupón regalo",
    valido: "Válido por",
    valor: "1 anualidad de Ibis",
    detalle: "Para que dibujes sin límites todo el año",
  },

  // ---------- CIERRE ----------
  mensajeFinal: "Que este año esté lleno de colores, ideas y dibujos increíbles. Ahora sí: ve a abrir tu regalo. Te quiero.",
  despedida: "Con todo mi amor,",
};
