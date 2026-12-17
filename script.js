// Vídeos que tocam ao aparecer, entrada das seções e botões de copiar.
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
})();
