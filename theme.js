// Tema Frutiger Aero - decoração animada
//  - Atrás dos painéis: raios de sol, reflexos de lente, faixas aurora,
//    brilhinhos, bolhas iridescentes, um peixinho e uma borboleta.
//  - Na frente (sem bloquear cliques): poucas bolhas pequenas que estouram
//    quando o mouse passa por cima, e ondas de água em cada clique.
//  - Orbe de play pulsando e progresso "correndo" enquanto a música toca.
// Tudo é animado por CSS (transform/opacity), pausado com o Spotify
// minimizado e desligado se o Windows pedir menos movimento.
(function faTema() {
  const raiz = document.querySelector(".Root__top-container");
  if (!raiz || !document.body) {
    setTimeout(faTema, 300);
    return;
  }
  if (document.getElementById("fa-fundo")) return;
  try {

  /* ===== AJUSTES ===== */
  const BOLHAS_FUNDO = 22;   // bolhas atrás dos painéis
  const BOLHAS_FRENTE = 12;  // bolhas flutuando pela janela (estouram no mouse)
  const ONDAS_NO_CLIQUE = true;

  // O Windows com "Mostrar animações" desligado pede "menos movimento".
  // false = o tema anima mesmo assim (bolhas, peixe, flare...).
  // true  = respeita o Windows e desliga as animações.
  const RESPEITAR_MENOS_MOVIMENTO = false;
  const semMovimento = RESPEITAR_MENOS_MOVIMENTO && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  // erros aparecem num selo no canto (diagnóstico); desligue com false
  const MOSTRAR_ERROS = false;
  function erro(onde, e) {
    const msg = "Frutiger Aero / " + onde + ": " + (e && e.message ? e.message : e);
    try { console.error(msg, e); } catch (_) {}
    if (MOSTRAR_ERROS) document.documentElement.setAttribute("data-fa-js", "ERRO " + msg);
  }
  window.addEventListener("error", (ev) => {
    if (ev && ev.filename && ev.filename.indexOf("theme.js") !== -1) erro("geral", ev.error || ev.message);
  });
  const protegido = (onde, fn) => { try { return fn(); } catch (e) { erro(onde, e); } };
  const svgUrl = (svg) => 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  const el = (cls, pai) => {
    const d = document.createElement("div");
    if (cls) d.className = cls;
    if (pai) pai.appendChild(d);
    return d;
  };

  /* ========== botões da janela (minimizar/maximizar/fechar) ==========
     São nativos; o CSS põe um "clareador" atrás deles. Aqui ajustamos o
     tamanho ao zoom do Spotify (Ctrl + / Ctrl -). */
  function ajustarControles() {
    const zoom = window.outerWidth && window.innerWidth ? window.outerWidth / window.innerWidth : 1;
    const z = zoom > 0.4 && zoom < 3 ? zoom : 1;
    document.documentElement.style.setProperty("--fa-controles-w", (138 / z).toFixed(1) + "px");
    const nav = document.querySelector(".Root__globalNav");
    if (nav) document.documentElement.style.setProperty("--fa-controles-h", nav.offsetHeight + "px");
  }
  ajustarControles();
  window.addEventListener("resize", ajustarControles);

  /* ========== tocando / pausado ========== */
  function atualizarTocando() {
    // isPlaying() falha enquanto o player ainda está carregando: protegido
    let tocando = false;
    try {
      const P = window.Spicetify && Spicetify.Player;
      if (P && P.data) tocando = typeof P.isPlaying === "function" ? !!P.isPlaying() : !P.data.isPaused;
    } catch (e) { tocando = false; }
    document.body.classList.toggle("fa-tocando", tocando);
  }
  (function ligarPlayer() {
    if (window.Spicetify && Spicetify.Player && Spicetify.Player.addEventListener) {
      Spicetify.Player.addEventListener("onplaypause", () => setTimeout(atualizarTocando, 50));
      Spicetify.Player.addEventListener("songchange", () => setTimeout(atualizarTocando, 50));
      atualizarTocando();
    } else {
      setTimeout(ligarPlayer, 500);
    }
  })();

  document.addEventListener("visibilitychange", () => {
    document.body.classList.toggle("fa-pausado", document.hidden);
  });

  if (semMovimento) {
    document.body.classList.add("fa-sem-movimento");
    return;
  }

  /* ========== camada de trás ========== */
  const fundo = el("");
  raiz.prepend(fundo);
  fundo.id = "fa-fundo";

  // sol e reflexos de lente (o sol do wallpaper fica no canto superior esquerdo)
  el("fa-sol", fundo);
  [
    [24, 22, 70, "rgba(255,255,255,.18)"],
    [33, 31, 34, "rgba(140,230,255,.25)"],
    [46, 44, 110, "rgba(120,255,200,.10)"],
    [58, 55, 22, "rgba(255,255,255,.3)"],
  ].forEach(([x, y, t, c], i) => {
    const f = el("fa-flare", fundo);
    Object.assign(f.style, {
      left: x + "%", top: y + "%", width: t + "px", height: t + "px",
      background: `radial-gradient(circle, ${c} 0%, ${c} 45%, rgba(255,255,255,0) 72%)`,
      border: "1px solid rgba(255,255,255,.18)",
      animationDelay: -i * 2 + "s",
    });
  });

  // faixas aurora
  const aurora = el("fa-aurora", fundo);
  aurora.style.backgroundImage = svgUrl(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" preserveAspectRatio="none" width="100%" height="100%">' +
    "<defs>" +
    '<linearGradient id="faA1" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="#bff6ff" stop-opacity=".55"/><stop offset=".7" stop-color="#9dffd6" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="faA2" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    "</defs>" +
    '<path d="M0 260 C 250 140, 450 340, 700 220 S 1050 120, 1200 200 L1200 250 C 1000 190, 900 300, 700 280 S 300 230, 0 320 Z" fill="url(#faA1)"/>' +
    '<path d="M0 300 C 300 200, 500 330, 760 250 S 1080 190, 1200 240" fill="none" stroke="url(#faA2)" stroke-width="3"/>' +
    '<path d="M0 330 C 280 250, 560 360, 800 290 S 1100 240, 1200 280" fill="none" stroke="url(#faA2)" stroke-width="1.5" opacity=".7"/>' +
    "</svg>");
  aurora.style.backgroundSize = "100% 100%";

  // brilhinhos
  for (let i = 0; i < 14; i++) {
    const b = el("fa-brilho", fundo);
    b.style.left = rnd(2, 98) + "%";
    b.style.top = rnd(2, 70) + "%";
    const s = rnd(0.6, 1.4);
    b.style.width = b.style.height = 14 * s + "px";
    b.style.animationDuration = rnd(3, 6).toFixed(1) + "s";
    b.style.animationDelay = (-rnd(0, 6)).toFixed(1) + "s";
  }

  // bolhas de trás
  function criarBolha(pai, min, max, grandes) {
    const b = el("fa-bolha", pai);
    const tam = Math.random() < grandes ? rnd(80, 150) : rnd(min, max);
    b.style.width = b.style.height = tam + "px";
    b.style.left = rnd(0, 100) + "%";
    b.style.setProperty("--fa-desvio", rnd(-50, 50).toFixed(0) + "px");
    b.style.setProperty("--fa-op", rnd(0.6, 1).toFixed(2));
    const dur = rnd(20, 45);
    b.style.animationDuration = dur.toFixed(1) + "s";
    b.style.animationDelay = (-rnd(0, dur)).toFixed(1) + "s";
    return b;
  }
  protegido("bolhas de trás", () => {
    for (let i = 0; i < BOLHAS_FUNDO; i++) criarBolha(fundo, 16, 60, 0.25);
  });

  /* ========== peixinho e borboleta ========== */
  const PEIXE =
    '<svg xmlns="http://www.w3.org/2000/svg" width="70" height="40" viewBox="0 0 70 40"><defs>' +
    '<linearGradient id="faP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#ff8a2b"/><stop offset="1" stop-color="#e2531a"/></linearGradient></defs>' +
    '<g class="fa-cauda"><path d="M50 20 L68 6 Q63 20 68 34 Z" fill="url(#faP)" opacity=".9"/></g>' +
    '<ellipse cx="28" cy="20" rx="25" ry="13" fill="url(#faP)"/>' +
    '<path d="M22 8 Q30 0 38 8" fill="#ffb347" opacity=".9"/>' +
    '<ellipse cx="24" cy="13" rx="15" ry="5" fill="#fff" opacity=".55"/>' +
    '<circle cx="13" cy="18" r="3.2" fill="#fff"/><circle cx="12.4" cy="18" r="1.8" fill="#123"/>' +
    "</svg>";
  const BORBOLETA =
    '<svg xmlns="http://www.w3.org/2000/svg" width="44" height="36" viewBox="0 0 44 36"><defs>' +
    '<radialGradient id="faB" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#e9fcff"/><stop offset=".5" stop-color="#3fd8f2"/><stop offset="1" stop-color="#0a6fb8"/></radialGradient></defs>' +
    '<g class="fa-asa"><path d="M22 18 C10 0, 0 6, 4 16 C0 26, 12 32, 22 20 Z" fill="url(#faB)" opacity=".92"/>' +
    '<path d="M22 18 C34 0, 44 6, 40 16 C44 26, 32 32, 22 20 Z" fill="url(#faB)" opacity=".92"/>' +
    '<ellipse cx="12" cy="10" rx="5" ry="3" fill="#fff" opacity=".6"/><ellipse cx="32" cy="10" rx="5" ry="3" fill="#fff" opacity=".6"/></g>' +
    '<rect x="21" y="9" width="2" height="18" rx="1" fill="#0a2a4a"/>' +
    "</svg>";

  function passeio(html, cls, opts) {
    if (document.hidden) return;
    const a = el(cls, fundo);
    const corpo = el("fa-corpo", a);
    corpo.style.backgroundImage = svgUrl(html);
    const W = raiz.clientWidth, H = raiz.clientHeight;
    const daEsquerda = Math.random() < 0.5;
    const y0 = rnd(opts.yMin, opts.yMax) * H;
    const x0 = daEsquerda ? -90 : W + 90;
    const x1 = daEsquerda ? W + 90 : -90;
    const vira = daEsquerda ? -1 : 1; // os desenhos olham para a esquerda
    const passos = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const x = x0 + (x1 - x0) * t;
      const y = y0 + Math.sin(t * Math.PI * opts.ondas) * opts.amp;
      passos.push({ transform: `translate(${x}px, ${y}px) scaleX(${vira})` });
    }
    const anim = a.animate(passos, { duration: rnd(opts.durMin, opts.durMax), easing: "linear" });
    anim.onfinish = () => a.remove();
  }
  (function peixe() {
    protegido("peixe", () => passeio(PEIXE, "fa-peixe", { yMin: 0.62, yMax: 0.8, ondas: 3, amp: 18, durMin: 18000, durMax: 26000 }));
    setTimeout(peixe, rnd(25000, 45000));
  })();
  setTimeout(function borboleta() {
    protegido("borboleta", () => passeio(BORBOLETA, "fa-borboleta", { yMin: 0.15, yMax: 0.5, ondas: 5, amp: 60, durMin: 14000, durMax: 20000 }));
    setTimeout(borboleta, rnd(30000, 55000));
  }, 8000);

  /* ========== camada da frente ========== */
  const frente = el("");
  frente.id = "fa-frente";
  document.body.appendChild(frente);

  protegido("bolhas flutuantes", () => {

  /* bolhas que flutuam pela janela inteira: deriva lenta, ondulação,
     leve subida e rebote suave nas bordas. Estouram com o mouse. */
  const flutuantes = [];
  function posicionarNova(f, naBorda) {
    const W = window.innerWidth, H = window.innerHeight;
    f.r = f.tam / 2;
    if (naBorda) {
      // renasce entrando por baixo ou pelas laterais
      const lado = Math.random();
      if (lado < 0.6) { f.x = rnd(0, W); f.y = H + f.r; }
      else if (lado < 0.8) { f.x = -f.r; f.y = rnd(H * 0.3, H); }
      else { f.x = W + f.r; f.y = rnd(H * 0.3, H); }
    } else {
      f.x = rnd(0, W);
      f.y = rnd(0, H);
    }
    f.vx = rnd(-18, 18);
    f.vy = rnd(-22, -6); // tendência a subir, como bolha de sabão
    f.fase = rnd(0, Math.PI * 2);
    f.freq = rnd(0.25, 0.6);
    f.amp = rnd(8, 22);
  }
  for (let i = 0; i < BOLHAS_FRENTE; i++) {
    const b = el("fa-bolha fa-flutuante", frente);
    const tam = Math.random() < 0.3 ? rnd(46, 74) : rnd(16, 40);
    b.style.width = b.style.height = tam + "px";
    b.style.setProperty("--fa-op", rnd(0.65, 0.95).toFixed(2));
    const f = { el: b, tam, estourada: false };
    posicionarNova(f, false);
    flutuantes.push(f);
  }

  let ultimo = performance.now();
  function animarFlutuantes(agora) {
    const dt = Math.min((agora - ultimo) / 1000, 0.05);
    ultimo = agora;
    if (!document.hidden) {
      const W = window.innerWidth, H = window.innerHeight, t = agora / 1000;
      for (const f of flutuantes) {
        if (f.estourada) continue;
        // deriva + ondulação
        const ox = Math.sin(t * f.freq + f.fase) * f.amp;
        const oy = Math.cos(t * f.freq * 0.8 + f.fase) * f.amp * 0.6;
        f.x += (f.vx + ox) * dt;
        f.y += (f.vy + oy) * dt;
        // pequenas mudanças de rumo, como se o ar empurrasse
        f.vx += rnd(-6, 6) * dt;
        f.vx = Math.max(-26, Math.min(26, f.vx));
        // rebote suave nas laterais
        if (f.x < f.r && f.vx < 0) f.vx = Math.abs(f.vx);
        if (f.x > W - f.r && f.vx > 0) f.vx = -Math.abs(f.vx);
        // saiu por cima: volta por baixo
        if (f.y < -f.tam * 1.5) posicionarNova(f, true);
        const s = 1 + Math.sin(t * 1.3 + f.fase) * 0.035; // "respira"
        f.el.style.transform = `translate3d(${(f.x - f.r).toFixed(1)}px, ${(f.y - f.r).toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
      }
    }
    requestAnimationFrame(animarFlutuantes);
  }
  requestAnimationFrame(animarFlutuantes);

  function estourar(f) {
    f.estourada = true;
    const b = f.el;
    b.style.setProperty("--fa-pos", `translate3d(${(f.x - f.r).toFixed(1)}px, ${(f.y - f.r).toFixed(1)}px, 0)`);
    b.classList.add("fa-estourou");
    const n = f.tam > 40 ? 9 : 6;
    for (let i = 0; i < n; i++) {
      const g = el("fa-gotinha", frente);
      const ang = (i / n) * Math.PI * 2 + rnd(-0.3, 0.3);
      const d = rnd(14, 18 + f.tam * 0.5);
      g.style.left = f.x + "px";
      g.style.top = f.y + "px";
      g.style.setProperty("--dx", Math.cos(ang) * d + "px");
      g.style.setProperty("--dy", Math.sin(ang) * d + "px");
      setTimeout(() => g.remove(), 550);
    }
    setTimeout(() => {
      b.classList.remove("fa-estourou");
      posicionarNova(f, true);
      f.estourada = false;
    }, 360);
  }

  let mx = -1, my = -1, pendente = false;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (pendente) return;
    pendente = true;
    requestAnimationFrame(() => {
      pendente = false;
      for (const f of flutuantes) {
        if (!f.estourada && Math.hypot(mx - f.x, my - f.y) < f.r + 4) estourar(f);
      }
    });
  }, { passive: true });

  });

  if (ONDAS_NO_CLIQUE) {
    document.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      ["fa-ripple", "fa-ripple fa-r2"].forEach((c) => {
        const r = el(c, frente);
        r.style.left = e.clientX + "px";
        r.style.top = e.clientY + "px";
        setTimeout(() => r.remove(), 900);
      });
    }, { passive: true });
  }


  // o Spotify às vezes recria o contêiner principal: recoloca as camadas
  new MutationObserver(() => {
    const atual = document.querySelector(".Root__top-container");
    if (atual && !atual.contains(fundo)) atual.prepend(fundo);
    if (!document.body.contains(frente)) document.body.appendChild(frente);
  }).observe(document.body, { childList: true });
  } catch (e) {
    if (MOSTRAR_ERROS) document.documentElement.setAttribute("data-fa-js", "ERRO geral: " + String(e && e.stack ? e.stack : e).replace(/\s+/g, " ").slice(0, 260));
  }
})();
