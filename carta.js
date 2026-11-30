/* Lógica de la carta. No hace falta tocar este archivo:
   todo el contenido sale de contenido.js */
(function () {
  "use strict";
  const C = typeof CONTENIDO !== "undefined" ? CONTENIDO : {};
  const $ = (s, el = document) => el.querySelector(s);
  const crear = (tag, clase, texto) => {
    const el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  };
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Textos simples ---------- */
  document.querySelectorAll("[data-c]").forEach((el) => {
    const v = C[el.dataset.c];
    if (v) el.textContent = v; else el.hidden = true;
  });
  if (C.nombreElla) document.title = "Feliz cumpleaños, " + C.nombreElla;
  if (C.edad) $("#edad").textContent = C.edad;

  const parrafos = $("#parrafos");
  (C.cartaPrincipal || []).forEach((t) => parrafos.appendChild(crear("p", null, t)));

  /* ---------- Collage ---------- */
  const fotos = (C.fotos || []).filter((f) => f && f.archivo);
  const collage = $("#collage");
  if (!fotos.length) $("#seccion-fotos").hidden = true;
  fotos.forEach((f, i) => {
    const b = crear("button", "polaroid revelar");
    b.type = "button";
    b.style.setProperty("--giro", ((i % 2 ? 1 : -1) * (1.5 + (i * 7) % 4)) + "deg");
    b.setAttribute("aria-label", "Ver foto" + (f.pie ? ": " + f.pie : ""));
    const img = crear("img");
    img.src = f.archivo;
    img.alt = f.pie || "";
    img.loading = "lazy";
    img.decoding = "async";
    img.onload = () => { if (img.naturalHeight > img.naturalWidth * 1.15) b.classList.add("alta"); };
    img.onerror = () => {
      const ph = crear("div", "foto-error", "foto no encontrada");
      ph.style.aspectRatio = "1";
      img.replaceWith(ph);
    };
    b.append(img, crear("span", null, f.pie || ""));
    b.addEventListener("click", () => abrirVisor(i));
    collage.appendChild(b);
  });

  /* ---------- Visor de fotos ---------- */
  const visor = $("#visor");
  const vImg = $("img", visor);
  const vPie = $("figcaption", visor);
  let actual = 0;
  function mostrar(i) {
    actual = (i + fotos.length) % fotos.length;
    vImg.src = fotos[actual].archivo;
    vImg.alt = fotos[actual].pie || "";
    vPie.textContent = fotos[actual].pie || "";
  }
  function abrirVisor(i) { mostrar(i); visor.hidden = false; document.body.style.overflow = "hidden"; }
  function cerrarVisor() { visor.hidden = true; document.body.style.overflow = ""; }
  $(".visor-cerrar", visor).onclick = cerrarVisor;
  $(".ant", visor).onclick = (e) => { e.stopPropagation(); mostrar(actual - 1); };
  $(".sig", visor).onclick = (e) => { e.stopPropagation(); mostrar(actual + 1); };
  visor.addEventListener("click", (e) => { if (e.target === visor) cerrarVisor(); });
  document.addEventListener("keydown", (e) => {
    if (visor.hidden) return;
    if (e.key === "Escape") cerrarVisor();
    if (e.key === "ArrowLeft") mostrar(actual - 1);
    if (e.key === "ArrowRight") mostrar(actual + 1);
  });
  let toqueX = null;
  visor.addEventListener("touchstart", (e) => { toqueX = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener("touchend", (e) => {
    if (toqueX == null) return;
    const dx = e.changedTouches[0].clientX - toqueX;
    if (Math.abs(dx) > 50) mostrar(actual + (dx < 0 ? 1 : -1));
    toqueX = null;
  });

  /* ---------- Canciones ---------- */
  function embed(link) {
    try {
      const u = new URL(link);
      const host = u.hostname.replace(/^www\.|^m\./, "");
      if (host === "open.spotify.com") {
        const partes = u.pathname.split("/").filter((p) => p && !p.startsWith("intl-"));
        const [tipo, id] = partes;
        if (tipo && id) {
          const alto = tipo === "track" || tipo === "episode" ? 152 : 352;
          return { src: `https://open.spotify.com/embed/${tipo}/${id}?utm_source=generator`, alto, clase: "sp" };
        }
      }
      let yt = null;
      if (host === "youtu.be") yt = u.pathname.slice(1);
      else if (host === "youtube.com" || host === "music.youtube.com") {
        yt = u.searchParams.get("v") || (u.pathname.match(/\/(shorts|embed|live)\/([^/?]+)/) || [])[2];
      }
      if (yt) return { src: `https://www.youtube-nocookie.com/embed/${yt}`, clase: "yt" };
    } catch (e) { /* link no válido */ }
    return null;
  }
  const canciones = (C.canciones || []).filter((c) => c && c.link);
  if (!canciones.length) $("#seccion-canciones").hidden = true;
  canciones.forEach((c) => {
    const tarjeta = crear("article", "cancion revelar");
    if (c.titulo) tarjeta.appendChild(crear("h3", null, c.titulo));
    if (c.dedicatoria) tarjeta.appendChild(crear("p", null, c.dedicatoria));
    const e = embed(c.link);
    if (e) {
      const f = crear("iframe", e.clase);
      f.src = e.src;
      if (e.alto) f.height = e.alto;
      f.loading = "lazy";
      f.title = c.titulo || "Canción";
      f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      f.allowFullscreen = true;
      tarjeta.appendChild(f);
    } else {
      const a = crear("a", "enlace", "Escuchar la canción ♪");
      a.href = c.link; a.target = "_blank"; a.rel = "noopener";
      tarjeta.appendChild(a);
    }
    $("#canciones").appendChild(tarjeta);
  });

  /* ---------- Razones ---------- */
  const razones = (C.razones || []).filter(Boolean);
  if (!razones.length) $("#seccion-razones").hidden = true;
  razones.forEach((r, i) => {
    const b = crear("button", "razon revelar");
    b.type = "button";
    b.setAttribute("aria-label", "Razón " + (i + 1));
    const int = crear("div", "razon-int");
    const frente = crear("div", "razon-cara frente");
    frente.innerHTML = "<div>♥<small>razón " + (i + 1) + "</small></div>";
    int.append(frente, crear("div", "razon-cara atras", r));
    b.appendChild(int);
    b.addEventListener("click", () => {
      b.classList.toggle("girada");
      if (b.classList.contains("girada")) b.setAttribute("aria-label", r);
    });
    $("#razones").appendChild(b);
  });

  /* ---------- Aparición al hacer scroll ---------- */
  const obs = "IntersectionObserver" in window
    ? new IntersectionObserver((ents) => ents.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
      }), { threshold: 0.15 })
    : null;
  document.querySelectorAll(".revelar").forEach((el) => obs ? obs.observe(el) : el.classList.add("visible"));

  /* ---------- Corazones ---------- */
  const fondo = $("#corazones-fondo");
  function corazonFondo() {
    if (document.hidden) return;
    const h = crear("span", "corazon-flota", Math.random() < .5 ? "♥" : "♡");
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 12 + Math.random() * 18 + "px";
    h.style.animationDuration = 9 + Math.random() * 8 + "s";
    h.addEventListener("animationend", () => h.remove());
    fondo.appendChild(h);
  }
  if (!reducirMovimiento) setInterval(corazonFondo, 1400);

  function lluvia(n) {
    if (reducirMovimiento) n = Math.min(n, 8);
    const simbolos = ["❤️", "💕", "💖", "🌸", "✨", "💗"];
    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        const s = crear("span", "lluvia", simbolos[i % simbolos.length]);
        s.style.left = Math.random() * 100 + "vw";
        s.style.fontSize = 16 + Math.random() * 20 + "px";
        s.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
        s.style.setProperty("--r", (Math.random() * 360 - 180) + "deg");
        s.addEventListener("animationend", () => s.remove());
        document.body.appendChild(s);
      }, i * 60);
    }
  }
  $("#btn-corazones").addEventListener("click", () => lluvia(40));

  /* ---------- Abrir el sobre ---------- */
  const sobre = $("#sobre");
  let abierto = false;
  sobre.addEventListener("click", () => {
    if (abierto) return;
    abierto = true;
    sobre.classList.add("abierto");
    setTimeout(() => {
      document.body.classList.remove("cerrado");
      window.scrollTo(0, 0);
      lluvia(30);
    }, reducirMovimiento ? 100 : 1700);
  });
})();
