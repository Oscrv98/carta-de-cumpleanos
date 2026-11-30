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
  edad: "24",

  // ---------- MÚSICA DE FONDO ----------
  // Pega el link de YouTube de la canción. Empieza a sonar al abrir el sobre
  // y se repite sola. Ella puede pausarla con el botón ♪ de abajo a la derecha.
  // (Spotify no deja reproducir canciones de fondo, por eso es YouTube)
  musicaFondo: {
    link: "https://www.youtube.com/watch?v=LakJahiBl2Y",
    titulo: "Bendita esposa mía · Los Príncipes",
    inicio: 4,   // segundo en el que empieza (para saltar la intro)
  },

  // Texto que aparece debajo del sobre antes de abrirlo
  textoSobre: "Un pequeño recorrido hecho para ti mi amor",

  // ---------- PARADA 1: LA CARTA ----------
  saludo: "Feliz cumpleaños, Mi gran Artista",
  cartaPrincipal: [
    "Hoy es tu día, y quise hacerte algo distinto: un pequeño recorrido por todo lo que te hace ser tú.",
    "Me encanta verte, eres tan creativa, tan linda, amo cómo de una línea sacas un mundo entero. Tienes un talento enorme y quiero que nunca dejes de crear.",
    "Sigue bajando, que al final del camino te espera una sorpresa",
  ],

  // ---------- PARADA 2: TU GALERÍA ----------
  // Sus dibujos. Súbelos a la carpeta "fotos" y escribe aquí el nombre exacto.
  tituloGaleria: "Tu galería",
  textoGaleria: "Algunas de mis obras favoritas",
  galeria: [
    { archivo: "fotos/dibujo-1.jpg", pie: "Nani y Emi" },
    { archivo: "fotos/dibujo-2.jpg", pie: "Gato Teo Navideño" },
    { archivo: "fotos/dibujo-3.jpg", pie: "Mapache Halloween" },
    { archivo: "fotos/dibujo-4.jpg", pie: "El Ing. Oscar" },
  ],

  // ---------- PARADA 3: NOSOTROS ----------
  // Unas pocas fotos juntos (con 2–4 basta).
  tituloFotos: "Y un poquito de nosotros",
  fotos: [
    { archivo: "fotos/juntos-1.jpg", pie: "" },
    { archivo: "fotos/juntos-2.jpg", pie: "" },
    { archivo: "fotos/juntos-3.jpg", pie: "" },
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
    texto: "Tu regalo te está esperando. Puedes ir a abrirlo… pero antes, una última sorpresa",
  },

  // ---------- ÚLTIMA PARADA: CUPÓN (rasca y gana) ----------
  cupon: {
    encabezado: "Cupón regalo",
    valido: "Válido por",
    valor: "1 anualidad de Ibis",
    detalle: "Para que dibujes sin límites todo el año",
  },

  // ---------- CIERRE ----------
  mensajeFinal: "Que este año esté lleno de colores, ideas y dibujos increíbles. Ahora sí: ve a abrir tu regalo. Te Amo.",
  despedida: "Con todo mi amor,",
};
