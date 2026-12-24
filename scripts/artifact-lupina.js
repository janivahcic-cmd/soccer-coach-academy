(function () {
  "use strict";

  var path = __DATOTEKA__; // ime trenutne datoteke vstavi build
  var isIndex = path === "" || path === "index.html";
  function u(file, hash) {
    if (file === path || (isIndex && file === "index.html")) return "#" + hash;
    return file + "#" + hash;
  }

  // Katalog vstavi build iz lib/katalog-domov.ts (poti so že pretvorjene v datoteka + oznaka).
  var CATALOG = __KATALOG__;

  function allItems() {
    var out = [];
    CATALOG.forEach(function (cat) {
      cat.items.forEach(function (it) {
        out.push({
          catId: cat.id,
          catTitle: cat.title,
          name: it.name,
          desc: it.desc,
          href: u(it.file, it.hash),
          hay: (it.name + " " + it.desc + " " + it.kw + " " + cat.title).toLowerCase()
        });
      });
    });
    return out;
  }

  function norm(s) {
    return (s || "")
      .toLowerCase()
      .replace(/[čć]/g, "c")
      .replace(/š/g, "s")
      .replace(/ž/g, "z");
  }

  function renderLinkCard(it) {
    return (
      '<a class="u15-drawer-link" href="' + it.href + '">' +
      "<strong>" + it.name + "</strong>" +
      "<span>" + it.desc + "</span>" +
      "</a>"
    );
  }

  function buildOverlay() {
    if (document.getElementById("u15-overlay")) return;
    var ov = document.createElement("div");
    ov.id = "u15-overlay";
    ov.className = "u15-overlay";
    ov.hidden = true;
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", "Vsa orodja in iskanje");
    ov.innerHTML =
      '<div class="u15-sheet">' +
      '  <div class="u15-sheet-head">' +
      '    <input id="u15-drawer-search" class="u15-sheet-input" type="search" placeholder="Išči modul, trening, 3D vajo, PDF, sRPE …" aria-label="Iskanje modulov" autocomplete="off" />' +
      '    <button type="button" id="u15-drawer-close" class="u15-sheet-close" aria-label="Zapri">✕</button>' +
      "  </div>" +
      '  <div id="u15-drawer-body" class="u15-sheet-body"></div>' +
      "</div>";
    document.body.appendChild(ov);

    var input = document.getElementById("u15-drawer-search");
    var body = document.getElementById("u15-drawer-body");
    var closeBtn = document.getElementById("u15-drawer-close");

    function renderDrawer(q) {
      var nq = norm(q).trim();
      var html = "";
      var count = 0;
      CATALOG.forEach(function (cat) {
        var matched = cat.items.filter(function (it) {
          if (!nq) return true;
          return norm(it.name + " " + it.desc + " " + it.kw + " " + cat.title).indexOf(nq) !== -1;
        });
        if (!matched.length) return;
        count += matched.length;
        html +=
          '<div><h3 class="u15-cat-title">' + cat.icon + " " + cat.title + "</h3>" +
          '<div class="u15-link-grid">' +
          matched.map(function (it) {
            return renderLinkCard({ name: it.name, desc: it.desc, href: u(it.file, it.hash) });
          }).join("") +
          "</div></div>";
      });
      if (!count) {
        html = '<p style="color:#9fb3ca;font-size:14px;padding:12px 4px;">Ni zadetkov za "' + q.replace(/</g, "&lt;") + '".</p>';
      }
      body.innerHTML = html;
      body.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", closeOverlay);
      });
    }

    function openOverlay(focusSearch) {
      renderDrawer("");
      input.value = "";
      ov.hidden = false;
      if (focusSearch) setTimeout(function () { input.focus(); }, 40);
    }

    function closeOverlay() {
      ov.hidden = true;
    }

    window.u15OpenMenu = openOverlay;
    input.addEventListener("input", function () { renderDrawer(input.value); });
    closeBtn.addEventListener("click", closeOverlay);
    ov.addEventListener("click", function (e) { if (e.target === ov) closeOverlay(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !ov.hidden) closeOverlay();
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || ""))) {
        e.preventDefault();
        openOverlay(true);
      }
    });
  }

  function enhanceHeaderAndBottomNav() {
    var nav = document.querySelector("nav.stranska");
    if (!nav) return;

    // 1. Desktop zgornja vrstica: dodaj gumb "← Domov" na podstraneh in "🔍 Hitro iskanje"
    var zg = nav.querySelector(".zgornja");
    if (zg) {
      var left = zg.firstElementChild;
      if (left && !zg.querySelector(".u15-back-home")) {
        var back = document.createElement("a");
        back.className = "u15-back-home";
        back.href = u("index.html", "domov");
        back.textContent = "← Domov";
        back.id = "u15-desktop-back";
        left.style.display = "flex";
        left.style.alignItems = "center";
        left.insertBefore(back, left.firstChild);
      }
      var dej = zg.querySelector(".dejanja");
      if (dej && !dej.querySelector(".u15-search-trigger")) {
        var sb = document.createElement("button");
        sb.type = "button";
        sb.className = "u15-search-trigger";
        sb.innerHTML = '<span>🔍 Hitro iskanje</span><kbd>/</kbd>';
        sb.addEventListener("click", function () { window.u15OpenMenu && window.u15OpenMenu(true); });
        dej.insertBefore(sb, dej.firstChild);
      }
    }

    // 2. Mobilni desni gumbi (🔍 + 💾)
    var mobKop = nav.querySelector(".kopija-mobilno");
    if (mobKop && !nav.querySelector(".u15-mob-actions")) {
      var wrap = document.createElement("div");
      wrap.className = "u15-mob-actions lg:hidden";
      var sBtn = document.createElement("button");
      sBtn.type = "button";
      sBtn.className = "u15-mob-icon-btn";
      sBtn.setAttribute("aria-label", "Iskanje in vsa orodja");
      sBtn.textContent = "🔍";
      sBtn.addEventListener("click", function () { window.u15OpenMenu && window.u15OpenMenu(true); });
      wrap.appendChild(sBtn);
      mobKop.parentNode.insertBefore(wrap, mobKop);
      wrap.appendChild(mobKop);
    }

    // 3. Mobilna podstranska vrstica (← Domov + naslov)
    if (!document.getElementById("u15-subpage-bar")) {
      var subBar = document.createElement("div");
      subBar.id = "u15-subpage-bar";
      subBar.className = "u15-subpage-bar";
      subBar.innerHTML =
        '<a class="u15-back-home" style="margin:0" href="' + u("index.html", "domov") + '">← Domov</a>' +
        '<span class="u15-sub-title" id="u15-mob-sub-title"></span>';
      nav.insertAdjacentElement("afterend", subBar);
    }

    // 4. Mobilna spodnja vrstica (Bottom Tab Bar)
    if (!document.getElementById("u15-bottom-nav")) {
      var bn = document.createElement("nav");
      bn.id = "u15-bottom-nav";
      bn.className = "u15-bottom-nav print:hidden";
      bn.setAttribute("aria-label", "Hitra mobilna navigacija");
      bn.innerHTML =
        '<a data-tab="domov" href="' + u("index.html", "domov") + '"><span class="u15-bn-ic">◆</span><span>Domov</span></a>' +
        '<a data-tab="treningi" href="' + u("index.html", "treningi") + '"><span class="u15-bn-ic">▦</span><span>Treningi</span></a>' +
        '<a data-tab="vaje" href="' + u("metodika.html", "metodika") + '"><span class="u15-bn-ic">★</span><span>Vaje</span></a>' +
        '<a data-tab="tekme" href="' + u("index.html", "tekme") + '"><span class="u15-bn-ic">◎</span><span>Tekme</span></a>' +
        '<button type="button" data-tab="meni" id="u15-bn-menu"><span class="u15-bn-ic">☰</span><span>Vsa orodja</span></button>';
      document.body.appendChild(bn);
      document.getElementById("u15-bn-menu").addEventListener("click", function () {
        window.u15OpenMenu && window.u15OpenMenu(false);
      });
    }
  }

  function syncActiveState() {
    var activePg = document.querySelector(".pg:not([hidden])");
    var id = activePg ? activePg.id : "";
    var isHome = isIndex && (id === "domov" || !id);

    // Desktop "← Domov" skrit na #domov, viden na podstraneh
    var dBack = document.getElementById("u15-desktop-back");
    if (dBack) dBack.style.display = isHome ? "none" : "inline-flex";

    // Mobilna podstranska vrstica
    var subBar = document.getElementById("u15-subpage-bar");
    var subTitle = document.getElementById("u15-mob-sub-title");
    if (subBar) {
      subBar.classList.toggle("is-visible", !isHome);
      if (subTitle && activePg) {
        var ns = document.querySelector("[data-naslov-strani]");
        subTitle.textContent = (ns && ns.textContent.trim()) || (activePg.dataset.naslov || "").split(" – ")[0];
      }
    }

    // Aktivni zavihek v spodnji vrstici
    var tab = "domov";
    if (!isHome) {
      if (path === "zima.html" || path === "pomlad.html" || path === "december.html" || id === "treningi" || id === "urnik" || id === "priprave" || id === "trening-periodizacija" || id === "odmor") {
        tab = "treningi";
      } else if (path === "metodika.html" || id === "vaje-3d" || id === "gradivo") {
        tab = "vaje";
      } else if (id === "tekme" || id === "analiza-tekme" || id === "video") {
        tab = "tekme";
      } else {
        tab = "meni";
      }
    }
    document.querySelectorAll("#u15-bottom-nav [data-tab]").forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-tab") === tab);
    });
  }

  function wireHomeWidgets() {
    var searchInput = document.getElementById("u15-home-search");
    var searchResults = document.getElementById("u15-home-search-results");
    if (searchInput && searchResults) {
      var flat = allItems();
      searchInput.addEventListener("input", function () {
        var q = norm(searchInput.value).trim();
        if (!q) {
          searchResults.hidden = true;
          searchResults.innerHTML = "";
          return;
        }
        var hits = flat.filter(function (it) { return norm(it.hay).indexOf(q) !== -1; }).slice(0, 12);
        searchResults.hidden = false;
        searchResults.innerHTML = hits.length
          ? hits.map(renderLinkCard).join("")
          : '<p style="color:#9fb3ca;font-size:13px;padding:6px 2px;">Ni zadetkov. Poskusi npr. "3D", "viri", "zima", "sRPE", "video" …</p>';
      });
    }

    // Zavihki "Vsi moduli" na #domov
    var tabsWrap = document.getElementById("u15-mod-tabs");
    if (tabsWrap) {
      var tabs = tabsWrap.querySelectorAll("[data-mod-tab]");
      var panels = document.querySelectorAll("[data-mod-panel]");
      tabs.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-mod-tab");
          tabs.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
          panels.forEach(function (p) { p.hidden = p.getAttribute("data-mod-panel") !== target; });
        });
      });
    }
  }

  function wrapWideTables() {
    document.querySelectorAll("table").forEach(function (tbl) {
      if (tbl.parentElement && (tbl.parentElement.classList.contains("u15-table-wrap") || tbl.parentElement.classList.contains("overflow-x-auto"))) return;
      var w = document.createElement("div");
      w.className = "u15-table-wrap";
      tbl.parentNode.insertBefore(w, tbl);
      w.appendChild(tbl);
    });
  }

  function init() {
    buildOverlay();
    enhanceHeaderAndBottomNav();
    wireHomeWidgets();
    wrapWideTables();
    syncActiveState();
    window.addEventListener("hashchange", function () { setTimeout(syncActiveState, 20); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
