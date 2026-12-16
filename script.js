// Mapa de relações, vídeos que tocam ao aparecer, entrada das seções e botões de copiar.
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // trailer: toca sozinho, sem som e em loop; parado para quem reduz animações
  var trailer = document.querySelector(".trailer-video");
  if (trailer) {
    trailer.muted = true;
    if (reduced) {
      trailer.removeAttribute("autoplay");
      trailer.pause();
    } else {
      var p = trailer.play();
      if (p && p.catch) { p.catch(function () {}); }
    }
  }

  // entrada das seções ao rolar
  var revealables = document.querySelectorAll(".reveal, .chart");
  if ("IntersectionObserver" in window && !reduced) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealables.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add("visible"); });
  }

  // menu lateral: aberto e preso à esquerda em telas largas, gaveta no celular
  var toggle = document.querySelector(".menu-toggle");
  var drawer = document.getElementById("menu");
  var overlay = document.querySelector(".menu-overlay");
  if (toggle && drawer) {
    var wide = window.matchMedia("(min-width: 1024px)");
    var setMenu = function (open, focusBack, focusIn) {
      var docked = wide.matches;
      drawer.classList.toggle("open", open);
      overlay.hidden = !open || docked;
      document.body.classList.toggle("menu-open", open && !docked);
      document.body.classList.toggle("menu-docked", open && docked);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      if (open && focusIn) {
        var cur = drawer.querySelector("a.current") || drawer.querySelector(".drawer-links a");
        if (cur) { cur.focus({ preventScroll: true }); }
      } else if (!open && focusBack) {
        toggle.focus();
      }
    };
    var isOpen = function () { return drawer.classList.contains("open"); };
    toggle.addEventListener("click", function () { setMenu(!isOpen(), false, !wide.matches); });
    overlay.addEventListener("click", function () { setMenu(false, true, false); });
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { if (!wide.matches) { setMenu(false, false, false); } });
    });
    document.addEventListener("keydown", function (ev) {
      if (wide.matches || !isOpen()) { return; }
      if (ev.key === "Escape") { setMenu(false, true, false); }
      if (ev.key === "Tab") {
        var f = [toggle].concat(Array.prototype.slice.call(drawer.querySelectorAll("a")));
        var i = f.indexOf(document.activeElement);
        if (ev.shiftKey && i <= 0) { ev.preventDefault(); f[f.length - 1].focus(); }
        else if (!ev.shiftKey && i === f.length - 1) { ev.preventDefault(); f[0].focus(); }
      }
    });
    var onWide = function () { setMenu(wide.matches, false, false); };
    if (wide.addEventListener) { wide.addEventListener("change", onWide); } else if (wide.addListener) { wide.addListener(onWide); }
    document.body.classList.add("menu-no-anim");
    onWide();
    requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.remove("menu-no-anim"); }); });

    // destaca no menu a seção que está na tela
    if ("IntersectionObserver" in window) {
      var links = {};
      drawer.querySelectorAll(".drawer-links a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
      var secObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && links[e.target.id]) {
            Object.keys(links).forEach(function (k) { links[k].classList.toggle("current", k === e.target.id); });
          }
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      Object.keys(links).forEach(function (id) {
        var s = document.getElementById(id);
        if (s) { secObs.observe(s); }
      });
    }
  }

  // vídeos curtos: tocam só enquanto aparecem na tela
  var clips = document.querySelectorAll("video.autoplay");
  if (reduced || !("IntersectionObserver" in window)) {
    clips.forEach(function (v) { v.controls = true; });
  } else {
    var videoObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          var p = v.play();
          if (p && p.catch) { p.catch(function () { v.controls = true; }); }
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.35 });
    clips.forEach(function (v) { videoObs.observe(v); });
  }

  // tocar num vídeo curto abre em tela cheia, para ler os detalhes
  clips.forEach(function (v) {
    v.style.cursor = "zoom-in";
    v.addEventListener("click", function () {
      if (v.controls) { return; }
      var fs = v.requestFullscreen || v.webkitRequestFullscreen || v.webkitEnterFullscreen;
      if (fs) { fs.call(v); }
    });
  });

  // slider do "O jogo se explica"
  document.querySelectorAll(".slider").forEach(function (slider) {
    var track = slider.querySelector(".slider-track");
    var slides = Array.prototype.slice.call(track.querySelectorAll(".slide"));
    var dots = Array.prototype.slice.call(slider.querySelectorAll(".slider-dot"));
    var prev = slider.querySelector(".slider-arrow.prev");
    var next = slider.querySelector(".slider-arrow.next");
    var current = 0;

    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: reduced ? "instant" : "smooth" });
      setActive(i);
    }

    function update() {
      setActive(Math.round(track.scrollLeft / track.clientWidth));
    }

    function setActive(i) {
      if (i === current) { return; }
      current = i;
      dots.forEach(function (d, k) { d.setAttribute("aria-current", k === i ? "true" : "false"); });
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
      slides.forEach(function (s, k) {
        var v = s.querySelector("video");
        if (k === i) {
          if (!reduced) { var p = v.play(); if (p && p.catch) { p.catch(function () { v.controls = true; }); } }
        } else {
          v.pause();
        }
      });
    }

    prev.addEventListener("click", function () { go(current - 1); });
    next.addEventListener("click", function () { go(current + 1); });
    dots.forEach(function (d, k) { d.addEventListener("click", function () { go(k); }); });
    track.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") { ev.preventDefault(); go(current + 1); }
      if (ev.key === "ArrowLeft") { ev.preventDefault(); go(current - 1); }
    });
    var t = null;
    track.addEventListener("scroll", function () {
      clearTimeout(t);
      t = setTimeout(update, 80);
    });
    window.addEventListener("resize", function () {
      track.scrollTo({ left: slides[current].offsetLeft - track.offsetLeft, behavior: "instant" });
    });
    current = -1;
    track.scrollLeft = 0;
    setActive(0);
  });

  // copiar citação
  document.querySelectorAll("button.copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var el = document.getElementById(b.getAttribute("data-copy"));
      var text = el ? el.innerText : "";
      var done = function () {
        b.textContent = "Copiado!";
        setTimeout(function () { b.textContent = "Copiar"; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var r = document.createRange();
        r.selectNodeContents(el);
        var s = window.getSelection();
        s.removeAllRanges();
        s.addRange(r);
      }
    });
  });

  // mapa de relações (coeficientes da matriz do jogo: linha = alvo, coluna = fonte)
  var svg = document.getElementById("mapa");
  if (!svg) { return; }

  var P = [
    { id: "renda", nome: "Renda" },
    { id: "energia", nome: "Energia" },
    { id: "seguranca", nome: "Segurança" },
    { id: "populacao", nome: "População" },
    { id: "pesquisa", nome: "Pesquisa" },
    { id: "sustentabilidade", nome: "Sustentabilidade" },
    { id: "bem-estar", nome: "Bem-estar" },
    { id: "saude", nome: "Saúde" },
    { id: "mobilidade", nome: "Mobilidade" }
  ];
  var M = [
    [0, 0.4, 0.6, 1.2, 0.5, -0.2, 0.3, 0.3, 0.8],
    [0.3, 0, 0, -1.3, 0.4, 0.7, 0, 0, -0.6],
    [0.4, 0, 0, -0.7, 0.2, 0, 0.8, 0.2, 0],
    [0.3, 0.3, 0.7, 0, 0, 0.2, 1, 0.4, 0.5],
    [0.5, 0.2, 0, 0.2, 0, 0.3, 0.3, 0, 0],
    [-0.2, -0.6, 0, -1, 0.8, 0, 0, 0, -0.5],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0.4, 0, 0, -0.6, 0.4, 0.7, 0.5, 0, 0.2],
    [0.5, 0.3, 0, -0.9, 0.3, 0.2, 0.4, 0, 0]
  ];
  var BE = 6;
  // partes do Bem-estar: média de quatro parâmetros, menos o adensamento acima de 50
  var PARTS = { 2: "entra na média", 5: "entra na média", 7: "entra na média", 8: "entra na média", 3: "acima de 50, o adensamento reduz" };

  var NS = "http://www.w3.org/2000/svg";
  var C = 200, R = 150, NR = 26;
  var pos = P.map(function (_, i) {
    var a = -Math.PI / 2 + i * 2 * Math.PI / P.length;
    return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
  });

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (parent) { parent.appendChild(e); }
    return e;
  }

  var defs = el("defs", {}, svg);
  [["pos", "#4be39a"], ["neg", "#ff5c8a"], ["part", "#ffd166"], ["faint", "#3a4680"]].forEach(function (m) {
    var mk = el("marker", { id: "seta-" + m[0], viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "5", markerHeight: "5", orient: "auto-start-reverse" }, defs);
    el("path", { d: "M0,0 L10,5 L0,10 z", fill: m[1] }, mk);
  });

  var edgesLayer = el("g", {}, svg);
  var nodesLayer = el("g", {}, svg);

  function edgePath(s, t) {
    var a = pos[s], b = pos[t];
    var dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy);
    var ux = dx / len, uy = dy / len;
    var x1 = a.x + ux * NR, y1 = a.y + uy * NR, x2 = b.x - ux * (NR + 4), y2 = b.y - uy * (NR + 4);
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    var cx = mx + (C - mx) * 0.25 - uy * 14, cy = my + (C - my) * 0.25 + ux * 14;
    return "M" + x1.toFixed(1) + "," + y1.toFixed(1) + " Q" + cx.toFixed(1) + "," + cy.toFixed(1) + " " + x2.toFixed(1) + "," + y2.toFixed(1);
  }

  function drawAllFaint() {
    edgesLayer.innerHTML = "";
    for (var t = 0; t < 9; t++) {
      for (var s = 0; s < 9; s++) {
        if (M[t][s] !== 0) {
          el("path", { d: edgePath(s, t), class: "edge", stroke: "#3a4680", "stroke-width": "1.2", "marker-end": "url(#seta-faint)", opacity: "0.55" }, edgesLayer);
        }
      }
    }
  }

  var nodes = P.map(function (p, i) {
    var g = el("g", { class: "node", tabindex: "0", role: "button", "aria-label": p.nome }, nodesLayer);
    el("circle", { class: "ring", cx: pos[i].x, cy: pos[i].y, r: NR }, g);
    el("image", { href: "imagens/icones/" + p.id + ".png", x: pos[i].x - 17, y: pos[i].y - 17, width: 34, height: 34 }, g);
    var label = el("text", { x: pos[i].x, y: pos[i].y + NR + 14 }, g);
    label.textContent = p.nome;
    g.addEventListener("click", function () { select(i); });
    g.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); select(i); }
    });
    return g;
  });

  var titulo = document.getElementById("mapa-titulo");
  var texto = document.getElementById("mapa-texto");
  var lista = document.getElementById("mapa-lista");
  var current = -1;

  function select(i) {
    if (current === i) { reset(); return; }
    current = i;
    edgesLayer.innerHTML = "";
    var targets = {};
    var items = [];

    for (var t = 0; t < 9; t++) {
      var c = M[t][i];
      if (c !== 0) {
        var kind = c > 0 ? "pos" : "neg";
        el("path", { d: edgePath(i, t), class: "edge", stroke: kind === "pos" ? "#4be39a" : "#ff5c8a", "stroke-width": (1.5 + Math.abs(c) * 3).toFixed(1), "marker-end": "url(#seta-" + kind + ")" }, edgesLayer);
        targets[t] = true;
        items.push({ t: t, kind: kind, txt: (c > 0 ? "ajuda " : "atrapalha ") + P[t].nome + " (" + (c > 0 ? "+" : "") + c.toString().replace(".", ",") + ")", w: Math.abs(c) });
      }
    }
    if (PARTS[i] !== undefined) {
      el("path", { d: edgePath(i, BE), class: "edge", stroke: "#ffd166", "stroke-width": "2.5", "stroke-dasharray": "5 4", "marker-end": "url(#seta-part)" }, edgesLayer);
      targets[BE] = true;
      items.push({ t: BE, kind: "part", txt: "compõe o Bem-estar: " + PARTS[i], w: 99 });
    }
    if (i === BE) {
      Object.keys(PARTS).forEach(function (k) {
        el("path", { d: edgePath(+k, BE), class: "edge", stroke: "#ffd166", "stroke-width": "2.5", "stroke-dasharray": "5 4", "marker-end": "url(#seta-part)" }, edgesLayer);
        targets[k] = true;
      });
    }

    nodes.forEach(function (g, k) {
      g.classList.toggle("active", k === i);
      g.classList.toggle("target", !!targets[k]);
      g.classList.toggle("dim", k !== i && !targets[k]);
    });

    titulo.textContent = P[i].nome;
    if (i === BE) {
      texto.textContent = "O Bem-estar é a média de Mobilidade, Saúde, Segurança e Sustentabilidade, menos o adensamento quando a População passa de 50. Só ele encerra a fase com derrota.";
    } else if (items.length === 0) {
      texto.textContent = "Não influencia diretamente os outros parâmetros.";
    } else {
      texto.textContent = "A cada turno, " + P[i].nome + " influencia:";
    }
    lista.innerHTML = "";
    items.sort(function (a, b) { return b.w - a.w; }).forEach(function (it) {
      var li = document.createElement("li");
      var sp = document.createElement("span");
      sp.className = it.kind;
      sp.textContent = it.txt;
      li.appendChild(sp);
      lista.appendChild(li);
    });
  }

  function reset() {
    current = -1;
    nodes.forEach(function (g) { g.classList.remove("active", "target", "dim"); });
    drawAllFaint();
    titulo.textContent = "Toque em um parâmetro";
    texto.textContent = "As setas mostram quais outros parâmetros ele influencia a cada turno.";
    lista.innerHTML = "";
  }

  reset();
})();
