// Almanaque de cartas: busca, filtros e ficha de cada carta.
(function () {
  "use strict";

  var cartas = window.METIS_CARTAS;
  var grade = document.getElementById("alm-grade");
  if (!cartas || !grade) { return; }

  var PARAM = [
    ["Renda", "renda"], ["Energia", "energia"], ["Segurança", "seguranca"],
    ["População", "populacao"], ["Pesquisa", "pesquisa"], ["Sustentabilidade", "sustentabilidade"],
    ["Bem-estar", "bem-estar"], ["Saúde", "saude"], ["Mobilidade", "mobilidade"]
  ];
  var NIVEIS = ["Básica", "Cidade Digital", "Cidade Conectada", "Smart City"];
  var BARALHOS = ["Todos os baralhos", "Sustentabilidade", "Indústria", "Automação", "Comunitário"];
  var CLASSE = ["geral", "sust", "ind", "aut", "com"];

  function baralhoDe(c) {
    if (c.extra) { return "Fora dos baralhos"; }
    return BARALHOS[c.baralho];
  }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (txt !== undefined && txt !== null) { e.textContent = txt; }
    return e;
  }

  function semAcento(s) {
    return (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }

  // ordem: baralho, nível, nome
  cartas = cartas.slice().sort(function (a, b) {
    return (a.extra - b.extra) || (a.baralho - b.baralho) || (a.nivel - b.nivel) || a.nome.localeCompare(b.nome, "pt");
  });
  cartas.forEach(function (c) {
    c.busca = semAcento([c.nome, c.desc, c.resumo, c.real, c.pros].join(" "));
  });

  // filtros
  var filtro = { baralho: -1, nivel: -1, texto: "" };

  function chips(container, rotulos, chave) {
    var box = document.getElementById(container);
    var todos = ["Todos"].concat(rotulos);
    todos.forEach(function (r, i) {
      var b = el("button", "alm-chip", r);
      b.type = "button";
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", function () {
        filtro[chave] = i - 1;
        box.querySelectorAll(".alm-chip").forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        render();
      });
      box.appendChild(b);
    });
  }
  chips("alm-baralhos", ["Compartilhadas", "Sustentabilidade", "Indústria", "Automação", "Comunitário"], "baralho");
  chips("alm-niveis", NIVEIS, "nivel");

  var busca = document.getElementById("alm-busca");
  var t = null;
  busca.addEventListener("input", function () {
    clearTimeout(t);
    t = setTimeout(function () { filtro.texto = semAcento(busca.value.trim()); render(); }, 120);
  });

  function arte(c, cls) {
    if (c.img) {
      var img = el("img", cls);
      img.src = "imagens/cartas/todas/" + c.img + ".jpg";
      img.alt = "";
      img.loading = "lazy";
      img.width = 300;
      img.height = 295;
      return img;
    }
    var ph = el("div", cls + " sem-arte");
    var ic = el("img");
    ic.src = c.extra ? "imagens/icones/pesquisa.png" : "imagens/icones/bem-estar.png";
    ic.alt = "";
    ph.appendChild(ic);
    ph.appendChild(el("span", null, "Sem arte"));
    return ph;
  }

  function efeitos(c, cls) {
    var ul = el("ul", cls);
    c.efeitos.forEach(function (e) {
      var li = el("li", e[1] > 0 ? "pos" : "neg");
      var ic = el("img");
      ic.src = "imagens/icones/" + PARAM[e[0]][1] + ".png";
      ic.alt = PARAM[e[0]][0];
      ic.title = PARAM[e[0]][0];
      li.appendChild(ic);
      li.appendChild(el("span", null, (e[1] > 0 ? "+" : "") + e[1]));
      ul.appendChild(li);
    });
    return ul;
  }

  function render() {
    grade.innerHTML = "";
    var n = 0;
    cartas.forEach(function (c, idx) {
      if (filtro.baralho >= 0 && (c.extra || c.baralho !== filtro.baralho)) { return; }
      if (filtro.nivel >= 0 && c.nivel !== filtro.nivel) { return; }
      if (filtro.texto && c.busca.indexOf(filtro.texto) < 0) { return; }
      n++;
      var li = el("li");
      var b = el("button", "alm-card alm-" + (c.extra ? "extra" : CLASSE[c.baralho]));
      b.type = "button";
      b.setAttribute("aria-haspopup", "dialog");
      b.appendChild(el("span", "alm-card-name", c.nome));
      b.appendChild(arte(c, "alm-card-art"));
      var meta = el("span", "alm-card-meta");
      meta.appendChild(el("span", "alm-cost", c.custo));
      meta.appendChild(el("span", "alm-tier", NIVEIS[c.nivel]));
      b.appendChild(meta);
      b.addEventListener("click", function () { abrir(idx); });
      li.appendChild(b);
      grade.appendChild(li);
    });
    document.getElementById("alm-contagem").textContent = n === 1 ? "1 carta" : n + " cartas";
  }

  // ficha
  var dialog = document.getElementById("alm-ficha");
  var corpo = document.getElementById("ficha-corpo");
  var ultimo = null;

  function secao(titulo, texto) {
    if (!texto) { return null; }
    var d = el("div", "ficha-sec");
    d.appendChild(el("h4", null, titulo));
    d.appendChild(el("p", null, texto));
    return d;
  }

  function abrir(idx) {
    var c = cartas[idx];
    ultimo = document.activeElement;
    corpo.innerHTML = "";
    corpo.className = "ficha alm-" + (c.extra ? "extra" : CLASSE[c.baralho]);

    var topo = el("div", "ficha-topo");
    topo.appendChild(arte(c, "ficha-arte"));
    var info = el("div", "ficha-info");
    var h = el("h3", null, c.nome);
    h.id = "ficha-nome";
    info.appendChild(h);
    info.appendChild(el("p", "ficha-desc", c.desc));
    var tags = el("div", "ficha-tags");
    tags.appendChild(el("span", "ficha-tag deck", baralhoDe(c)));
    tags.appendChild(el("span", "ficha-tag", NIVEIS[c.nivel] + (c.pesquisa ? " (Pesquisa " + c.pesquisa + ")" : "")));
    tags.appendChild(el("span", "ficha-tag", "Custo: " + c.custo + " de Renda"));
    if (c.habilidade) { tags.appendChild(el("span", "ficha-tag", "Ação livre")); }
    info.appendChild(tags);
    if (c.efeitos.length) {
      info.appendChild(el("h4", null, "Efeitos"));
      info.appendChild(efeitos(c, "ficha-efeitos"));
    }
    topo.appendChild(info);
    corpo.appendChild(topo);

    [["O que é", c.resumo], ["No mundo real", c.real], ["Prós e contras", c.pros]].forEach(function (s) {
      var d = secao(s[0], s[1]);
      if (d) { corpo.appendChild(d); }
    });
    if (c.fontes && c.fontes.length) {
      var f = el("div", "ficha-sec");
      f.appendChild(el("h4", null, "Fontes"));
      var ul = el("ul", "ficha-fontes");
      c.fontes.forEach(function (s) {
        var li = el("li");
        var a = el("a", null, s[0]);
        a.href = s[1];
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        li.appendChild(a);
        ul.appendChild(li);
      });
      f.appendChild(ul);
      corpo.appendChild(f);
    }

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    document.getElementById("alm-fechar").focus();
  }

  function fechar() {
    if (typeof dialog.close === "function") { dialog.close(); } else { dialog.removeAttribute("open"); }
  }

  document.getElementById("alm-fechar").addEventListener("click", fechar);
  dialog.addEventListener("click", function (ev) {
    if (ev.target === dialog) { fechar(); }
  });
  dialog.addEventListener("close", function () {
    if (ultimo && ultimo.focus) { ultimo.focus(); }
  });

  render();
})();
