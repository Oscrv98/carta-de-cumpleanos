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
  const lista = (x) => (Array.isArray(x) ? x.filter(Boolean) : []);

  /* ---------- Textos simples ---------- */
  document.querySelectorAll("[data-c]").forEach((el) => {
    const v = C[el.dataset.c];
    if (v) el.textContent = v; else el.hidden = true;
  });
  if (C.nombreElla) document.title = "Feliz cumpleaños, " + C.nombreElla;
  if (C.edad) $("#edad").textContent = C.edad;
  lista(C.cartaPrincipal).forEach((t) => $("#parrafos").appendChild(crear("p", null, t)));

  /* ---------- Visor de fotos (sirve para galería y fotos) ---------- */
  const visor = $("#visor");
  const vImg = $("img", visor);
  const vPie = $("figcaption", visor);
  let grupo = [], actual = 0;
  function mostrar(i) {
    actual = (i + grupo.length) % grupo.length;
    vImg.src = grupo[actual].archivo;
    vImg.alt = grupo[actual].pie || "";
    vPie.textContent = grupo[actual].pie || "";
  }
  function abrirVisor(items, i) {
    grupo = items; mostrar(i);
    visor.hidden = false; document.body.style.overflow = "hidden";
    visor.classList.toggle("unica", items.length < 2);
  }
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
    if (Math.abs(dx) > 50 && grupo.length > 1) mostrar(actual + (dx < 0 ? 1 : -1));
    toqueX = null;
  });

  function pintarImagenes(items, contenedor, clase, conGiro) {
    items.forEach((f, i) => {
      const b = crear("button", clase + " revelar");
      b.type = "button";
      if (conGiro) b.style.setProperty("--giro", ((i % 2 ? 1 : -1) * (1.5 + (i * 7) % 4)) + "deg");
      b.setAttribute("aria-label", "Ver imagen" + (f.pie ? ": " + f.pie : ""));
      const img = crear("img");
      img.src = f.archivo; img.alt = f.pie || ""; img.loading = "lazy"; img.decoding = "async";
      img.onerror = () => {
        const ph = crear("div", "foto-error", "imagen no encontrada");
        img.replaceWith(ph);
      };
      const marco = crear("div", "marco-int");
      marco.appendChild(img);
      b.append(marco, crear("span", null, f.pie || ""));
      b.addEventListener("click", () => abrirVisor(items, i));
      contenedor.appendChild(b);
    });
  }

  /* ---------- Parada 2: galería ---------- */
  const galeria = lista(C.galeria).filter((f) => f.archivo);
  if (galeria.length) pintarImagenes(galeria, $("#galeria"), "cuadro", false);
  else $("#seccion-galeria").hidden = true;

  /* ---------- Parada 3: fotos juntos ---------- */
  const fotos = lista(C.fotos).filter((f) => f.archivo);
  if (fotos.length) pintarImagenes(fotos, $("#collage"), "polaroid", true);
  else $("#seccion-fotos").hidden = true;

  /* ---------- Música de fondo (YouTube) ---------- */
  function idYouTube(link) {
    try {
      const u = new URL(link);
      const host = u.hostname.replace(/^www\.|^m\./, "");
      if (host === "youtu.be") return u.pathname.slice(1).split("/")[0];
      if (host === "youtube.com" || host === "music.youtube.com")
        return u.searchParams.get("v") || (u.pathname.match(/\/(shorts|embed|live)\/([^/?]+)/) || [])[2] || null;
    } catch (e) { /* link no válido */ }
    return null;
  }
  // Segundo de inicio: sale del link (?t=4 o ?t=1m4s) o de musicaFondo.inicio
  function segundoInicio(link) {
    try {
      const t = new URL(link).searchParams.get("t") || new URL(link).searchParams.get("start");
      if (!t) return 0;
      const m = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
      return m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0;
    } catch (e) { return 0; }
  }
  const M = C.musicaFondo || {};
  const inicio = Math.max(0, Number(M.inicio) || segundoInicio(M.link || "") || 0);
  const idMusica = idYouTube(M.link || "");
  const btnMusica = $("#btn-musica");
  let reproductor = null, listo = false, quiereSonar = false, sonando = false;
  // El sobre espera a que el reproductor esté listo: así su toque puede arrancar el sonido
  let sobreListo = !idMusica;
  function habilitarSobre() {
    if (sobreListo) return;
    sobreListo = true;
    document.body.classList.remove("cargando");
    $(".pista-abrir").textContent = "toca el sobre para abrirlo";
  }
  if (idMusica) {
    document.body.classList.add("cargando");
    $(".pista-abrir").textContent = "preparando tu carta…";
    setTimeout(habilitarSobre, 8000);
  }
  // Respaldo: si el móvil no dejó sonar, arranca con el siguiente toque en la página
  function reintentar() { if (!sonando && quiereSonar && listo) reproductor.playVideo(); }
  function marcarMusica(on) {
    if (on) { document.removeEventListener("click", reintentar); document.removeEventListener("touchend", reintentar); }
    sonando = on;
    btnMusica.classList.toggle("sonando", on);
    btnMusica.classList.remove("atencion");
    btnMusica.setAttribute("aria-label", on ? "Pausar música" : "Reproducir música");
  }
  function sonar() {
    quiereSonar = true;
    if (listo) { reproductor.unMute(); reproductor.setVolume(80); reproductor.playVideo(); }
  }
  if (idMusica) {
    $(".musica-txt", btnMusica).textContent = M.titulo || "";
    window.onYouTubeIframeAPIReady = function () {
      reproductor = new YT.Player("musica-yt-player", {
        width: 200, height: 200, videoId: idMusica,
        host: "https://www.youtube-nocookie.com",
        playerVars: { playsinline: 1, controls: 0, loop: 1, playlist: idMusica, rel: 0 },
        events: {
          onReady: () => { listo = true; habilitarSobre(); if (quiereSonar) sonar(); },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.PLAYING) {
              marcarMusica(true);
              // Saltar la intro: si va antes del segundo de inicio, adelantarla
              try { if (inicio && reproductor.getCurrentTime() < inicio - 0.5) reproductor.seekTo(inicio, true); } catch (err) { /* sin salto */ }
            }
            else if (e.data === YT.PlayerState.PAUSED) marcarMusica(false);
            else if (e.data === YT.PlayerState.ENDED) { reproductor.seekTo(inicio, true); reproductor.playVideo(); }
          },
        },
      });
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
    btnMusica.addEventListener("click", () => {
      if (!listo) return;
      if (sonando) { quiereSonar = false; reproductor.pauseVideo(); } else sonar();
    });
  }
  function empezarMusica() {
    if (!idMusica) return;
    btnMusica.hidden = false;
    sonar();
    document.addEventListener("click", reintentar);
    document.addEventListener("touchend", reintentar, { passive: true });
    setTimeout(() => btnMusica.classList.add("compacto"), 6000);
    // Si el navegador bloquea el sonido automático, el botón invita a tocarlo
    setTimeout(() => { if (!sonando) btnMusica.classList.add("atencion"); }, 3000);
  }

  /* ---------- Parada 4: pistas y regalo ---------- */
  const regalo = $("#regalo");
  const R = C.regalo || {};
  $("#regalo-titulo").textContent = R.titulo || "";
  $("#regalo-texto").textContent = R.texto || "";
  let desbloqueado = false;
  function desbloquear() {
    if (desbloqueado) return;
    desbloqueado = true;
    $("#sub-pistas").textContent = "¿tienes alguna idea? 😏";
    regalo.classList.remove("bloqueado");
    regalo.classList.add("abierto");
    setTimeout(() => { regalo.scrollIntoView({ behavior: reducirMovimiento ? "auto" : "smooth", block: "center" }); }, 350);
    setTimeout(() => lluvia(30, ["🎁", "✨", "💖", "🎀", "🌸"]), 900);
  }
  const pistas = lista(C.pistas);
  const girar = new Set();
  pistas.forEach((r, i) => {
    const b = crear("button", "pista revelar");
    b.type = "button";
    b.setAttribute("aria-label", "Pista " + (i + 1));
    const int = crear("div", "pista-int");
    const frente = crear("div", "pista-cara frente");
    frente.innerHTML = "<div><b>?</b><small>pista " + (i + 1) + "</small></div>";
    int.append(frente, crear("div", "pista-cara atras", r));
    b.appendChild(int);
    b.addEventListener("click", () => {
      b.classList.add("girada");
      b.setAttribute("aria-label", r);
      girar.add(i);
      if (girar.size === pistas.length) setTimeout(desbloquear, 900);
    });
    $("#pistas").appendChild(b);
  });
  if (!pistas.length) { $("#sub-pistas").hidden = true; regalo.classList.add("auto"); }
  if (!R.titulo && !R.texto) $("#seccion-regalo").hidden = true;

  /* ---------- Cupón rasca y gana ---------- */
  const K = C.cupon || {};
  $("#cupon-enc").textContent = K.encabezado || "";
  $("#cupon-valido").textContent = K.valido || "";
  $("#cupon-valor").textContent = K.valor || "";
  $("#cupon-detalle").textContent = K.detalle || "";
  const lienzo = $("#rasca");
  const ctx = lienzo.getContext("2d");
  const envoltura = $(".cupon-envoltura");
  let rascado = false, trazos = 0, ultimo = null;
  function prepararRasca() {
    if (rascado) return;
    const r = envoltura.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    lienzo.width = r.width * dpr; lienzo.height = r.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, "#d9c3c6"); g.addColorStop(.5, "#f3e6e7"); g.addColorStop(1, "#cfb2b6");
    ctx.fillStyle = g; ctx.fillRect(0, 0, r.width, r.height);
    ctx.fillStyle = "rgba(140,47,68,.10)";
    for (let i = 0; i < 160; i++) ctx.fillRect(Math.random() * r.width, Math.random() * r.height, 2, 2);
    ctx.fillStyle = "#8c2f44"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "700 30px 'Dancing Script', cursive";
    ctx.fillText("Rasca aquí ✏️", r.width / 2, r.height / 2 - 8);
    ctx.font = "italic 15px 'Cormorant Garamond', serif";
    ctx.fillText("hay algo escondido para ti", r.width / 2, r.height / 2 + 24);
  }
  function pos(e) {
    const r = lienzo.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function rascar(p) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 42; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo((ultimo || p).x, (ultimo || p).y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ultimo = p;
    if (++trazos % 12 === 0) comprobar();
  }
  function comprobar() {
    const d = ctx.getImageData(0, 0, lienzo.width, lienzo.height).data;
    let claros = 0, total = 0;
    for (let i = 3; i < d.length; i += 4 * 16) { total++; if (d[i] === 0) claros++; }
    if (claros / total > 0.5) revelarCupon();
  }
  function revelarCupon() {
    if (rascado) return;
    rascado = true;
    lienzo.classList.add("fuera");
    envoltura.classList.add("revelado");
    $("#btn-revelar").hidden = true;
    lluvia(45, ["🎉", "✨", "🎨", "💖", "🖌️"]);
  }
  lienzo.addEventListener("pointerdown", (e) => { if (rascado) return; lienzo.setPointerCapture(e.pointerId); ultimo = null; rascar(pos(e)); });
  lienzo.addEventListener("pointermove", (e) => { if (!rascado && lienzo.hasPointerCapture(e.pointerId)) rascar(pos(e)); });
  lienzo.addEventListener("pointerup", () => { ultimo = null; if (!rascado) comprobar(); });
  $("#btn-revelar").addEventListener("click", revelarCupon);
  if (!K.valor) $("#seccion-cupon").hidden = true;
  let tRes;
  window.addEventListener("resize", () => { clearTimeout(tRes); tRes = setTimeout(prepararRasca, 200); });

  /* ---------- Aparición al hacer scroll ---------- */
  const obs = "IntersectionObserver" in window
    ? new IntersectionObserver((ents) => ents.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); }
      }), { threshold: 0.15 })
    : null;
  document.querySelectorAll(".revelar").forEach((el) => obs ? obs.observe(el) : el.classList.add("visible"));
  if (!pistas.length && obs) {
    new IntersectionObserver((ents, o) => { if (ents[0].isIntersecting) { desbloquear(); o.disconnect(); } }, { threshold: .4 }).observe(regalo);
  }

  /* ---------- Corazones y lluvia ---------- */
  const fondo = $("#corazones-fondo");
  function corazonFondo() {
    if (document.hidden) return;
    const h = crear("span", "corazon-flota", ["♥", "♡", "✎", "✦"][Math.floor(Math.random() * 4)]);
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 12 + Math.random() * 18 + "px";
    h.style.animationDuration = 9 + Math.random() * 8 + "s";
    h.addEventListener("animationend", () => h.remove());
    fondo.appendChild(h);
  }
  if (!reducirMovimiento) setInterval(corazonFondo, 1400);

  function lluvia(n, simbolos) {
    if (reducirMovimiento) n = Math.min(n, 8);
    simbolos = simbolos || ["❤️", "💕", "💖", "🌸", "✨", "💗"];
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
    if (abierto || !sobreListo) return;
    abierto = true;
    sobre.classList.add("abierto");
    empezarMusica();
    setTimeout(() => {
      document.body.classList.remove("cerrado");
      window.scrollTo(0, 0);
      lluvia(30);
      const listo = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      listo.then(prepararRasca);
    }, reducirMovimiento ? 100 : 1700);
  });
})();
