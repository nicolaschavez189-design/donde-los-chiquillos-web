/* ============================================================
   DONDE LOS CHIQUILLOS 2.0 - app.js
   Catalogo, pedido por WhatsApp, vitrina 3D y panel de precios.
   No necesita ningun servidor ni librerias externas.
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.CHIGUILLOS;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!DATA || !Array.isArray(DATA.productos)) {
    var gridErr = $("#productGrid");
    if (gridErr) gridErr.innerHTML = '<p class="p-empty">No pudimos cargar los precios. Escríbenos por WhatsApp al +56 9 8275 4409 y te los enviamos.</p>';
    return;
  }

  /* ---------- Utilidades ---------- */
  var fmtCLP = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });
  function precio(n) { return fmtCLP.format(Math.round(Number(n) || 0)).replace(/\s/g, ""); }
  function fmtKg(n) {
    var num = Number(n) || 0;
    return new Intl.NumberFormat("es-CL", { maximumFractionDigits: 2 }).format(num) + " kg";
  }
  function hoyTexto() {
    var d = new Date();
    var p = function (x) { return (x < 10 ? "0" : "") + x; };
    return p(d.getDate()) + "-" + p(d.getMonth() + 1) + "-" + d.getFullYear();
  }
  function copia(obj) { return JSON.parse(JSON.stringify(obj)); }
  function escapar(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function leerStorage(clave, porDefecto) {
    try {
      var raw = window.localStorage.getItem(clave);
      return raw ? JSON.parse(raw) : porDefecto;
    } catch (e) { return porDefecto; }
  }
  function guardarStorage(clave, valor) {
    try { window.localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* modo privado: seguimos sin guardar */ }
  }

  /* ---------- Estado ---------- */
  var original = copia(DATA);
  var state = {
    telefonos: String(DATA.negocio.whatsapp || "56982754409").replace(/\D/g, ""),
    minimo: Number(DATA.negocio.minimoDespacho) || 0,
    actualizado: DATA.negocio.actualizado || hoyTexto(),
    productos: copia(DATA.productos).map(function (p) {
      return { id: String(p.id), nombre: p.nombre, categoria: p.categoria || "Otros", precio: Number(p.precio) || 0, imagen: p.imagen || "", disponible: p.disponible !== false };
    }),
    filtro: "Todos",
    selector: {},
    carrito: {},
    entrega: "retiro",
    nombre: "",
    comuna: "",
    nota: ""
  };

  // Recuperar pedido guardado (si el cliente cierra la pagina sin enviar)
  var guardado = leerStorage("chiquillos_pedido_v1", null);
  if (guardado && guardado.items) {
    Object.keys(guardado.items).forEach(function (id) {
      var kg = Number(guardado.items[id]);
      if (kg > 0) state.carrito[id] = Math.round(kg * 2) / 2;
    });
    if (guardado.entrega === "despacho") state.entrega = "despacho";
    if (typeof guardado.nombre === "string") state.nombre = guardado.nombre.slice(0, 60);
    if (typeof guardado.comuna === "string") state.comuna = guardado.comuna.slice(0, 40);
    if (typeof guardado.nota === "string") state.nota = guardado.nota.slice(0, 240);
  }
  // Limpiar productos que ya no existen o estan agotados
  Object.keys(state.carrito).forEach(function (id) {
    var p = buscarProducto(id);
    if (!p || !p.disponible) delete state.carrito[id];
  });

  function buscarProducto(id) {
    for (var i = 0; i < state.productos.length; i++) if (state.productos[i].id === id) return state.productos[i];
    return null;
  }
  function itemsCarrito() {
    var out = [];
    state.productos.forEach(function (p) {
      var kg = state.carrito[p.id];
      if (kg > 0 && p.disponible) out.push({ producto: p, kg: kg, subtotal: Math.round(p.precio * kg) });
    });
    return out;
  }
  function totalCarrito() {
    return itemsCarrito().reduce(function (acc, it) { return acc + it.subtotal; }, 0);
  }
  function kilosCarrito() {
    return itemsCarrito().reduce(function (acc, it) { return acc + it.kg; }, 0);
  }
  function guardarPedido() {
    guardarStorage("chiquillos_pedido_v1", { items: state.carrito, entrega: state.entrega, nombre: state.nombre, comuna: state.comuna, nota: state.nota });
  }
  function escalones(valor) { return Math.round(valor * 2) / 2; }
  function selectorDe(id) {
    if (!state.selector[id] || state.selector[id] < 0.5) state.selector[id] = 1;
    return state.selector[id];
  }

  /* ============================================================
     NAVEGACION
     ============================================================ */
  var nav = $("#nav"), navLinks = $("#navLinks"), burger = $("#burger");
  function onScroll() { if (nav) nav.classList.toggle("scrolled", window.scrollY > 24); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function cerrarMenu() {
    if (!navLinks) return;
    navLinks.classList.remove("open");
    if (burger) { burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Abrir menú"); }
  }
  if (burger && navLinks) {
    burger.addEventListener("click", function () {
      var abrir = !navLinks.classList.contains("open");
      navLinks.classList.toggle("open", abrir);
      burger.setAttribute("aria-expanded", abrir ? "true" : "false");
      burger.setAttribute("aria-label", abrir ? "Cerrar menú" : "Abrir menú");
    });
    navLinks.addEventListener("click", function (e) { if (e.target.closest("a")) cerrarMenu(); });
    document.addEventListener("click", function (e) {
      if (!navLinks.classList.contains("open")) return;
      if (e.target.closest("#navLinks") || e.target.closest("#burger")) return;
      cerrarMenu();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrarMenu(); });
  }

  /* ============================================================
     ENLACES DE WHATSAPP CON MENSAJE LISTO
     ============================================================ */
  var saludos = {
    retiro: "Hola 👋, escribo desde la página web de Donde Los Chiquillos 2.0. Quiero hacer un pedido para retirar en el local (Hércules 1131, Renca).",
    despacho: "Hola 👋, escribo desde la página web de Donde Los Chiquillos 2.0. Quiero hacer un pedido con despacho a domicilio. ¿Me confirmas el recargo según mi comuna?",
    porDefecto: "Hola 👋, escribo desde la página web de Donde Los Chiquillos 2.0. Quiero hacer una consulta o un pedido."
  };
  function waLink(texto) {
    return "https://wa.me/" + state.telefonos + "?text=" + encodeURIComponent(texto);
  }
  function initWa() {
    $$("[data-wa]").forEach(function (a) {
      var tipo = a.getAttribute("data-wa");
      a.setAttribute("href", waLink(saludos[tipo] || saludos.porDefecto));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
    var fab = $("#waFab");
    if (fab) { fab.setAttribute("href", waLink(saludos.porDefecto)); }
  }

  /* ============================================================
     ANIMACION DE APARICION AL HACER SCROLL
     ============================================================ */
  function initReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ============================================================
     VITRINA 3D DE LA PORTADA (portada giratoria de productos)
     ============================================================ */
  var stage = $("#stage"), showcase = $("#showcase"), stageInner = $("#stageInner");
  var giro = { angulo: 0, velocidad: 0.16, velObjetivo: 0.16, tilt: -4, tiltObjetivo: -4, activo: true, visible: true, r: 320, n: 0 };

  function anchoTarjeta() {
    if (window.innerWidth <= 760) return 158;
    if (window.innerWidth <= 1080) return 176;
    return 196;
  }
  function armarVitrina() {
    if (!stage || !showcase) return;
    if (!window.CSS || !CSS.supports || !CSS.supports("transform-style", "preserve-3d")) {
      stage.classList.add("no3d");
      return;
    }
    var lista = state.productos.filter(function (p) { return p.imagen; }).slice(0, 9);
    if (!lista.length) { stage.classList.add("no3d"); return; }
    var n = lista.length;
    var w = anchoTarjeta();
    var r = Math.round((w / 2) / Math.tan(Math.PI / n) + (window.innerWidth <= 760 ? 52 : 72));
    giro.n = n; giro.r = r;
    showcase.innerHTML = "";
    lista.forEach(function (p, i) {
      var card = document.createElement("div");
      card.className = "sc-card";
      card.style.transform = "rotateY(" + (i * 360 / n) + "deg) translateZ(" + r + "px)";
      card.innerHTML =
        '<img src="' + escapar(p.imagen) + '" alt="" width="392" height="524" loading="eager" decoding="async" draggable="false">' +
        '<span class="sc-num">' + escapar(p.categoria) + '</span>' +
        '<span class="sc-name">' + escapar(p.nombre) + ' <b>' + precio(p.precio) + '</b></span>';
      showcase.appendChild(card);
    });
    pintarVitrina();
  }
  function pintarVitrina() {
    if (!showcase || giro.n === 0) return;
    showcase.style.transform = "rotateX(" + giro.tilt.toFixed(2) + "deg) rotateY(" + giro.angulo.toFixed(2) + "deg)";
  }
  function animarVitrina() {
    if (giro.n === 0) return;
    if (!reduceMotion && giro.activo && giro.visible && !document.hidden) {
      giro.velocidad += (giro.velObjetivo - giro.velocidad) * 0.05;
      giro.tilt += (giro.tiltObjetivo - giro.tilt) * 0.06;
      giro.angulo += giro.velocidad;
      pintarVitrina();
    }
    window.requestAnimationFrame(animarVitrina);
  }
  if (stage && showcase) {
    var rectStage = null;
    stage.addEventListener("pointermove", function (e) {
      if (reduceMotion || e.pointerType === "touch") return;
      rectStage = stage.getBoundingClientRect();
      var nx = (e.clientX - rectStage.left) / rectStage.width - 0.5;
      var ny = (e.clientY - rectStage.top) / rectStage.height - 0.5;
      giro.velObjetivo = 0.16 + nx * 0.95;
      giro.tiltObjetivo = Math.max(-14, Math.min(10, -ny * 14));
    });
    stage.addEventListener("pointerleave", function () {
      giro.velObjetivo = 0.16; giro.tiltObjetivo = -4;
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        giro.visible = entries[0].isIntersecting;
      }, { threshold: 0.02 }).observe(stage);
    }
    var resizeT = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeT);
      resizeT = setTimeout(function () { armarVitrina(); }, 220);
    });
  }

  /* ============================================================
     CINTA DE MENSAJES (duplicar grupo para que el bucle sea continuo)
     ============================================================ */
  var marqueeTrack = $("#marqueeTrack");
  if (marqueeTrack) {
    var grupo = $(".m-group", marqueeTrack);
    if (grupo) {
      var copiaGrupo = grupo.cloneNode(true);
      copiaGrupo.setAttribute("aria-hidden", "true");
      marqueeTrack.appendChild(copiaGrupo);
      // Si la pantalla es muy ancha, duplicamos de nuevo
      if (grupo.scrollWidth * 2 < window.innerWidth * 1.2) {
        marqueeTrack.appendChild(grupo.cloneNode(true));
        marqueeTrack.appendChild(grupo.cloneNode(true));
      }
    }
  }

  /* ============================================================
     CATALOGO: FILTROS Y TARJETAS
     ============================================================ */
  var filtrosEl = $("#filters"), gridEl = $("#productGrid");

  function categorias() {
    var cats = [];
    state.productos.forEach(function (p) { if (cats.indexOf(p.categoria) === -1) cats.push(p.categoria); });
    return cats;
  }
  function renderFiltros() {
    if (!filtrosEl) return;
    var cats = ["Todos"].concat(categorias());
    filtrosEl.innerHTML = cats.map(function (c) {
      var n = c === "Todos" ? state.productos.length : state.productos.filter(function (p) { return p.categoria === c; }).length;
      var activo = state.filtro === c;
      return '<button type="button" class="filter-btn' + (activo ? " active" : "") + '" role="tab" aria-selected="' + activo + '" data-cat="' + escapar(c) + '">' + escapar(c) + ' <small>' + n + '</small></button>';
    }).join("");
  }
  function renderProductos() {
    if (!gridEl) return;
    var lista = state.productos.filter(function (p) { return state.filtro === "Todos" || p.categoria === state.filtro; });
    if (!lista.length) {
      gridEl.innerHTML = '<p class="p-empty">No hay productos en esta categoría por ahora. Escríbenos por WhatsApp y te ayudamos.</p>';
      return;
    }
    gridEl.innerHTML = lista.map(function (p, i) {
      var agotado = !p.disponible;
      var cant = selectorDe(p.id);
      var claseCat = p.categoria === "Vacuno" ? " beef" : (p.categoria === "Cerdo" ? " pork" : "");
      var badge = agotado ? '<span class="p-badge out">Agotado hoy</span>' : '<span class="p-badge' + claseCat + '">' + escapar(p.categoria) + '</span>';
      return (
        '<article class="p-card enter' + (agotado ? " soldout" : "") + '" style="--i:' + i + '" data-id="' + escapar(p.id) + '">' +
          '<div class="p-media">' + badge +
            '<img src="' + escapar(p.imagen) + '" alt="' + escapar(p.nombre) + '" width="810" height="540" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="p-body">' +
            '<h3 class="p-name">' + escapar(p.nombre) + '</h3>' +
            '<div class="p-price-row"><span class="p-price">' + precio(p.precio) + '</span><span class="p-per">por kg</span></div>' +
            '<div class="p-controls">' +
              '<div class="p-qty" role="group" aria-label="Cantidad de ' + escapar(p.nombre) + ' en kilos">' +
                '<button type="button" class="qty-btn" data-act="menos" data-id="' + escapar(p.id) + '" aria-label="Medio kilo menos de ' + escapar(p.nombre) + '"' + (agotado ? " disabled" : "") + '>−</button>' +
                '<span class="p-qty-val" data-qty="' + escapar(p.id) + '">' + fmtKg(cant) + '</span>' +
                '<button type="button" class="qty-btn" data-act="mas" data-id="' + escapar(p.id) + '" aria-label="Medio kilo más de ' + escapar(p.nombre) + '"' + (agotado ? " disabled" : "") + '>+</button>' +
              '</div>' +
              '<button type="button" class="p-add" data-act="agregar" data-id="' + escapar(p.id) + '"' + (agotado ? " disabled" : "") + '>' +
                (agotado ? "Agotado hoy" : '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Agregar</span>') +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }
  function actualizarFecha() {
    var el = $("#fechaPrecios");
    if (el) el.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg> Precios actualizados el ' + escapar(state.actualizado);
  }

  if (filtrosEl) {
    filtrosEl.addEventListener("click", function (e) {
      var b = e.target.closest(".filter-btn");
      if (!b) return;
      state.filtro = b.getAttribute("data-cat");
      renderFiltros();
      renderProductos();
    });
  }
  if (gridEl) {
    gridEl.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-act]");
      if (!btn || btn.disabled) return;
      var id = btn.getAttribute("data-id");
      var p = buscarProducto(id);
      if (!p || !p.disponible) return;
      var act = btn.getAttribute("data-act");
      var cant = selectorDe(id);
      if (act === "menos") {
        state.selector[id] = Math.max(0.5, escalones(cant - 0.5));
      } else if (act === "mas") {
        state.selector[id] = Math.min(50, escalones(cant + 0.5));
      } else if (act === "agregar") {
        state.carrito[id] = Math.min(50, escalones((state.carrito[id] || 0) + cant));
        guardarPedido();
        actualizarCarrito();
        marcarAgregado(btn, p);
        return;
      }
      var val = $('[data-qty="' + id + '"]', gridEl);
      if (val) val.textContent = fmtKg(state.selector[id]);
    });

    // Inclinacion 3D suave de las tarjetas con el mouse
    gridEl.addEventListener("pointermove", function (e) {
      if (reduceMotion || e.pointerType === "touch") return;
      var card = e.target.closest(".p-card");
      if (!card) return;
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--ry", (px * 7).toFixed(2) + "deg");
      card.style.setProperty("--rx", (-py * 7).toFixed(2) + "deg");
    });
    gridEl.addEventListener("pointerout", function (e) {
      var card = e.target.closest(".p-card");
      if (!card) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      card.style.setProperty("--ry", "0deg");
      card.style.setProperty("--rx", "0deg");
    });
  }
  function marcarAgregado(btn, p) {
    var originalHtml = btn.innerHTML;
    var cant = selectorDe(p.id);
    btn.classList.add("added");
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>' + fmtKg(cant) + ' agregado</span>';
    clearTimeout(btn._t);
    btn._t = setTimeout(function () {
      btn.classList.remove("added");
      btn.innerHTML = originalHtml;
    }, 1400);
  }

  /* ============================================================
     CARRITO / PEDIDO
     ============================================================ */
  var drawer = $("#cartDrawer"), overlay = $("#cartOverlay"), cartItemsEl = $("#cartItems"), cartEmpty = $("#cartEmpty");
  var cartExtra = $("#cartExtra"), cartFoot = $("#cartFoot"), cartError = $("#cartError"), cartHint = $("#cartDeliveryHint");
  var comunaField = $("#comunaField"), inputComuna = $("#cartComuna"), inputNombre = $("#cartNombre"), inputNota = $("#cartNota");
  var ultimoFoco = null;

  function actualizarCarrito() {
    var items = itemsCarrito();
    var total = totalCarrito();
    var nLineas = items.length;
    var count = $("#cartCount"), bar = $("#mobileBar");
    if (count) {
      count.textContent = nLineas;
      count.hidden = nLineas === 0;
      count.classList.remove("bump");
      void count.offsetWidth;
      count.classList.add("bump");
    }
    if (bar) {
      bar.classList.toggle("show", nLineas > 0);
      var bc = $("#mobileBarCount"), bt = $("#mobileBarTotal");
      if (bc) bc.textContent = nLineas;
      if (bt) bt.textContent = precio(total);
    }
    if (cartEmpty) cartEmpty.hidden = nLineas > 0;
    if (cartExtra) cartExtra.hidden = nLineas === 0;
    if (cartFoot) cartFoot.hidden = nLineas === 0;

    if (cartItemsEl) {
      cartItemsEl.innerHTML = items.map(function (it) {
        var p = it.producto;
        return (
          '<li class="ci" data-id="' + escapar(p.id) + '">' +
            '<img class="ci-img" src="' + escapar(p.imagen) + '" alt="" width="74" height="74" loading="lazy">' +
            '<div class="ci-info">' +
              '<div class="ci-name">' + escapar(p.nombre) + '</div>' +
              '<div class="ci-meta">' + precio(p.precio) + ' / kg × <b>' + fmtKg(it.kg) + '</b></div>' +
              '<div class="ci-row">' +
                '<div class="ci-qty" role="group" aria-label="Cantidad de ' + escapar(p.nombre) + '">' +
                  '<button type="button" data-act="ci-menos" data-id="' + escapar(p.id) + '" aria-label="Medio kilo menos de ' + escapar(p.nombre) + '">−</button>' +
                  '<span>' + fmtKg(it.kg) + '</span>' +
                  '<button type="button" data-act="ci-mas" data-id="' + escapar(p.id) + '" aria-label="Medio kilo más de ' + escapar(p.nombre) + '">+</button>' +
                '</div>' +
                '<span class="ci-price">' + precio(it.subtotal) + '</span>' +
              '</div>' +
              '<button type="button" class="ci-remove" data-act="ci-quitar" data-id="' + escapar(p.id) + '">' +
                '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg> Quitar' +
              '</button>' +
            '</div>' +
          '</li>'
        );
      }).join("");
    }

    var tg = $("#cartTotalKg"), tt = $("#cartTotal");
    if (tg) tg.textContent = nLineas ? "(" + fmtKg(kilosCarrito()) + " aprox.)" : "";
    if (tt) tt.textContent = precio(total);
    actualizarEntrega();
  }

  function actualizarEntrega() {
    $$(".dt-opt").forEach(function (b) {
      var activo = b.getAttribute("data-entrega") === state.entrega;
      b.classList.toggle("active", activo);
      b.setAttribute("aria-checked", activo ? "true" : "false");
    });
    if (comunaField) comunaField.hidden = state.entrega !== "despacho";
    if (!cartHint) return;
    var total = totalCarrito();
    cartHint.classList.remove("warn", "ok");
    if (state.entrega === "retiro") {
      cartHint.textContent = "Retiras en Hércules 1131, Renca. Te avisamos por WhatsApp cuando tu pedido esté listo.";
    } else if (state.minimo > 0 && total < state.minimo) {
      cartHint.classList.add("warn");
      cartHint.textContent = "Para despacho el pedido mínimo es " + precio(state.minimo) + ". Te faltan " + precio(state.minimo - total) + ". También puedes retirar en el local.";
    } else {
      cartHint.classList.add("ok");
      cartHint.textContent = "Cumples el mínimo de despacho" + (state.minimo > 0 ? " (" + precio(state.minimo) + ")" : "") + ". El recargo según tu comuna se confirma por WhatsApp.";
    }
  }

  function abrirCarrito() {
    if (!drawer) return;
    ultimoFoco = document.activeElement;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    if (overlay) overlay.hidden = false;
    document.body.classList.add("no-scroll");
    closeAdmin();
    var cerrar = $("#cartClose");
    if (cerrar) cerrar.focus();
  }
  function cerrarCarrito() {
    if (!drawer || !drawer.classList.contains("open")) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    if (overlay) overlay.hidden = true;
    document.body.classList.remove("no-scroll");
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }

  var navCartBtn = $("#navCartBtn");
  if (navCartBtn) navCartBtn.addEventListener("click", abrirCarrito);
  var cartClose = $("#cartClose");
  if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
  if (overlay) overlay.addEventListener("click", cerrarCarrito);
  var mobileBar = $("#mobileBar");
  if (mobileBar) mobileBar.addEventListener("click", abrirCarrito);
  var cartGo = $("#cartGoCatalog");
  if (cartGo) cartGo.addEventListener("click", function () {
    cerrarCarrito();
    var cat = $("#catalogo");
    if (cat) cat.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });

  if (cartItemsEl) {
    cartItemsEl.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-act]");
      if (!b) return;
      var id = b.getAttribute("data-id");
      var act = b.getAttribute("data-act");
      var actual = state.carrito[id] || 0;
      if (act === "ci-menos") {
        var nuevo = escalones(actual - 0.5);
        if (nuevo <= 0) delete state.carrito[id]; else state.carrito[id] = nuevo;
      } else if (act === "ci-mas") {
        state.carrito[id] = Math.min(50, escalones(actual + 0.5));
      } else if (act === "ci-quitar") {
        delete state.carrito[id];
      }
      guardarPedido();
      mostrarError("");
      actualizarCarrito();
      // mantener el foco dentro del panel si se elimino el boton
      if (act === "ci-quitar" && drawer && drawer.classList.contains("open")) {
        var sig = cartItemsEl.querySelector("button[data-act]") || $("#cartClose");
        if (sig) sig.focus();
      }
    });
  }

  $$(".dt-opt").forEach(function (b) {
    b.addEventListener("click", function () {
      state.entrega = b.getAttribute("data-entrega");
      guardarPedido();
      mostrarError("");
      actualizarCarrito();
      if (state.entrega === "despacho" && inputComuna && !inputComuna.value) inputComuna.focus();
    });
  });

  if (inputNombre) {
    inputNombre.value = state.nombre;
    inputNombre.addEventListener("input", function () { state.nombre = inputNombre.value.slice(0, 60); guardarPedido(); });
  }
  if (inputComuna) {
    inputComuna.value = state.comuna;
    inputComuna.addEventListener("input", function () { state.comuna = inputComuna.value.slice(0, 40); guardarPedido(); mostrarError(""); });
  }
  if (inputNota) {
    inputNota.value = state.nota;
    inputNota.addEventListener("input", function () { state.nota = inputNota.value.slice(0, 240); guardarPedido(); });
  }

  function mostrarError(msg) {
    if (!cartError) return;
    cartError.textContent = msg;
    cartError.hidden = !msg;
  }

  function armarMensaje() {
    var items = itemsCarrito();
    var total = totalCarrito();
    var lineas = ["Hola 👋, escribo desde la página web de Donde Los Chiquillos 2.0. Quiero hacer este pedido:", ""];
    items.forEach(function (it) {
      lineas.push("• " + it.producto.nombre + ": " + fmtKg(it.kg) + " × " + precio(it.producto.precio) + "/kg = " + precio(it.subtotal));
    });
    lineas.push("");
    lineas.push("Total estimado: " + precio(total) + " (" + fmtKg(kilosCarrito()) + " aprox.)");
    if (state.entrega === "despacho") {
      lineas.push("Entrega: Despacho a domicilio — Comuna: " + state.comuna.trim());
      if (state.minimo > 0 && total < state.minimo) {
        lineas.push("(Mi pedido aún no llega al mínimo de " + precio(state.minimo) + " para despacho)");
      }
    } else {
      lineas.push("Entrega: Retiro en tienda (Hércules 1131, Renca)");
    }
    var nombre = state.nombre.trim();
    if (nombre) lineas.push("Nombre: " + nombre);
    var nota = state.nota.trim();
    if (nota) lineas.push("Comentario para el carnicero: " + nota);
    lineas.push("");
    lineas.push("¿Me confirmas disponibilidad, peso exacto y valor final? ¡Gracias!");
    return lineas.join("\n");
  }

  var cartSend = $("#cartSend");
  if (cartSend) {
    cartSend.addEventListener("click", function () {
      mostrarError("");
      if (!itemsCarrito().length) { mostrarError("Tu pedido está vacío. Agrega productos del catálogo."); return; }
      if (state.entrega === "despacho" && state.comuna.trim().length < 3) {
        mostrarError("Escribe tu comuna para coordinar el despacho.");
        if (inputComuna) inputComuna.focus();
        return;
      }
      var url = waLink(armarMensaje());
      var ventana = window.open(url, "_blank", "noopener,noreferrer");
      if (!ventana) window.location.href = url;
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (drawer && drawer.classList.contains("open")) cerrarCarrito();
    }
  });

  /* ============================================================
     PANEL DE PRECIOS (para el equipo del local)
     ============================================================ */
  var adminDialog = $("#adminDialog"), adminRows = $("#adminRows"), adminMinimo = $("#adminMinimo"), adminStatus = $("#adminStatus");
  var adminAbierto = false;

  function pintarAdmin(desdeState) {
    if (!adminRows) return;
    var fuente = desdeState ? state.productos : original.productos;
    adminRows.innerHTML = fuente.map(function (p, i) {
      return (
        '<tr data-idx="' + i + '">' +
          '<td><span class="ar-name"><img src="' + escapar(p.imagen) + '" alt="" width="42" height="42"><span>' + escapar(p.nombre) + '<small>' + escapar(p.categoria) + ' · por kg</small></span></span></td>' +
          '<td><input type="number" inputmode="numeric" min="0" step="10" data-campo="precio" aria-label="Precio de ' + escapar(p.nombre) + '" value="' + Number(p.precio) + '"></td>' +
          '<td><label class="ar-avail"><input type="checkbox" data-campo="disponible" aria-label="Disponible hoy: ' + escapar(p.nombre) + '"' + (p.disponible ? " checked" : "") + '> Disponible</label></td>' +
        '</tr>'
      );
    }).join("");
    if (adminMinimo) adminMinimo.value = desdeState ? state.minimo : (Number(original.negocio.minimoDespacho) || 0);
  }
  function estadoAdmin(msg, esError) {
    if (!adminStatus) return;
    adminStatus.textContent = msg || "";
    adminStatus.classList.toggle("err", !!esError);
  }
  // Lee el formulario. Devuelve {ok, productos, minimo} o {ok:false}
  function leerAdmin() {
    var filas = $$("tr", adminRows);
    var productos = [];
    var error = "";
    filas.forEach(function (tr, i) {
      var base = state.productos[i];
      var inputP = $('input[data-campo="precio"]', tr);
      var inputD = $('input[data-campo="disponible"]', tr);
      if (!base) return;
      var val = Number(String(inputP.value).replace(/[^\d.-]/g, ""));
      inputP.classList.remove("changed");
      if (!isFinite(val) || val < 0) { error = "Revisa el precio de " + base.nombre + ": debe ser un número en pesos, sin puntos ni $ (ejemplo: 15990)."; inputP.classList.add("changed"); }
      if (Math.abs(val - base.precio) > 0.001) inputP.classList.add("changed");
      productos.push({ id: base.id, nombre: base.nombre, categoria: base.categoria, precio: Math.round(val || 0), imagen: base.imagen, disponible: inputD.checked });
    });
    var min = Number(String(adminMinimo ? adminMinimo.value : "").replace(/[^\d.-]/g, ""));
    if (!isFinite(min) || min < 0) error = error || "El pedido mínimo para despacho debe ser un número en pesos.";
    if (error) { estadoAdmin(error, true); return { ok: false }; }
    return { ok: true, productos: productos, minimo: Math.round(min) };
  }
  function aplicarCambios() {
    var r = leerAdmin();
    if (!r.ok) return null;
    state.productos = r.productos;
    state.minimo = r.minimo;
    state.actualizado = hoyTexto();
    // limpiar carrito de productos ahora agotados
    Object.keys(state.carrito).forEach(function (id) {
      var p = buscarProducto(id);
      if (!p || !p.disponible) delete state.carrito[id];
    });
    guardarPedido();
    // conservar filtro si aun existe
    if (state.filtro !== "Todos" && categorias().indexOf(state.filtro) === -1) state.filtro = "Todos";
    renderFiltros();
    renderProductos();
    actualizarFecha();
    actualizarCarrito();
    return r;
  }

  function abrirAdmin() {
    if (!adminDialog || adminAbierto) return;
    if (drawer && drawer.classList.contains("open")) cerrarCarrito();
    adminAbierto = true;
    pintarAdmin(false);
    estadoAdmin("", false);
    document.body.classList.add("no-scroll");
    if (typeof adminDialog.showModal === "function") adminDialog.showModal();
    else adminDialog.setAttribute("open", "");
  }
  function closeAdmin() {
    if (!adminDialog || !adminAbierto) return;
    adminAbierto = false;
    if (typeof adminDialog.close === "function") adminDialog.close();
    else adminDialog.removeAttribute("open");
    document.body.classList.remove("no-scroll");
  }

  var adminOpen = $("#adminOpen"), adminClose = $("#adminClose"), adminApply = $("#adminApply"), adminReset = $("#adminReset"), adminDownload = $("#adminDownload");
  if (adminOpen) adminOpen.addEventListener("click", abrirAdmin);
  if (adminClose) adminClose.addEventListener("click", closeAdmin);
  if (adminDialog) {
    adminDialog.addEventListener("close", function () { adminAbierto = false; document.body.classList.remove("no-scroll"); });
    adminDialog.addEventListener("click", function (e) { if (e.target === adminDialog) closeAdmin(); });
  }
  if (adminApply) adminApply.addEventListener("click", function () {
    var r = aplicarCambios();
    if (r) estadoAdmin("Listo: así se verá tu catálogo en esta vista previa. Para publicarlo, descarga productos.js y súbelo a GitHub.", false);
  });
  if (adminReset) adminReset.addEventListener("click", function () {
    state.productos = copia(original.productos).map(function (p) {
      return { id: String(p.id), nombre: p.nombre, categoria: p.categoria || "Otros", precio: Number(p.precio) || 0, imagen: p.imagen || "", disponible: p.disponible !== false };
    });
    state.minimo = Number(original.negocio.minimoDespacho) || 0;
    state.actualizado = original.negocio.actualizado || hoyTexto();
    Object.keys(state.carrito).forEach(function (id) {
      var p = buscarProducto(id);
      if (!p || !p.disponible) delete state.carrito[id];
    });
    guardarPedido();
    pintarAdmin(true);
    renderFiltros();
    renderProductos();
    actualizarFecha();
    actualizarCarrito();
    estadoAdmin("Valores restaurados a los publicados.", false);
  });

  function textoArchivo(productos, minimo, actualizado) {
    var salida = {
      negocio: { whatsapp: state.telefonos, minimoDespacho: minimo, actualizado: actualizado },
      productos: productos.map(function (p) { return { id: p.id, nombre: p.nombre, categoria: p.categoria, precio: p.precio, imagen: p.imagen, disponible: p.disponible }; })
    };
    return "/* ============================================================\n" +
      "   DONDE LOS CHIQUILLOS 2.0 - PRECIOS Y PRODUCTOS\n" +
      "   ============================================================\n" +
      "   Archivo generado desde el Panel de precios el " + actualizado + ".\n\n" +
      "   ESTE ES EL UNICO ARCHIVO QUE TIENES QUE EDITAR CUANDO\n" +
      "   CAMBIAN LOS PRECIOS O SE AGOTA UN PRODUCTO.\n\n" +
      "   COMO SE EDITA (sin saber programar):\n" +
      "   - \"precio\": escribe el precio en pesos, SIN puntos y SIN $.\n" +
      "     Ejemplo: para $15.990 escribe 15990\n" +
      "   - \"disponible\": true = se muestra y se puede pedir.\n" +
      "     false = aparece como \"Agotado hoy\" y no se puede pedir.\n" +
      "   - No borres las comas, las llaves ni las comillas. Si dudas, usa el\n" +
      "     \"Panel de precios\" que hay al pie de la pagina.\n\n" +
      "   COMO SE PUBLICA:\n" +
      "   - Entra a GitHub, abre el archivo productos.js del sitio, pulsa el\n" +
      "     lapiz, borra todo, pega el contenido de este archivo, confirma\n" +
      "     con \"Commit changes\" y espera unos minutos.\n" +
      "   ============================================================ */\n\n" +
      "window.CHIGUILLOS = " + JSON.stringify(salida, null, 2) + ";\n";
  }

  if (adminDownload) adminDownload.addEventListener("click", function () {
    var r = aplicarCambios();
    if (!r) return;
    var contenido = textoArchivo(r.productos, r.minimo, state.actualizado);
    var blob = new Blob([contenido], { type: "text/javascript;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "productos.js";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
    estadoAdmin("Descargado: productos.js. Ahora súbelo a GitHub reemplazando el archivo actual. En unos minutos la página quedará actualizada para todos.", false);
  });

  /* ============================================================
     INICIO
     ============================================================ */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initWa();
  renderFiltros();
  renderProductos();
  actualizarFecha();
  actualizarCarrito();
  initReveal();
  armarVitrina();
  if (giro.n > 0) {
    if (reduceMotion) {
      giro.angulo = -18; giro.tilt = -4;
      pintarVitrina();
    } else {
      window.requestAnimationFrame(animarVitrina);
    }
  }
})();
