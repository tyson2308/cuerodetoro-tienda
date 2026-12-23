/* home-extras.js · cuerodetoro.com.ar
   Agregados del inicio (solo corre en la página principal "/"):
   1. Contador de números (debajo del carrusel)
   2. Barra de confianza con íconos (debajo del contador)
   3. Subtítulos cortos y Envío Flash resumido
   4. Tarjeta destacada Bota Polo Chocolate (entre Envío Flash y 7% OFF)
   5. Accesorios centrados y más grandes
   6. "Envíos y cambios" en dos tarjetas (reemplaza los dos bloques de texto del final)
   Se carga desde Etiquetas HTML (head) vía jsDelivr fijado a un commit. */
(function () {
  var O = "#F57A1F"; // naranja de la marca
  var WA = "https://wa.me/5491128194292";

  function q(s) { return document.querySelector(s); }
  function el(tag, cls, txt, parent) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt) n.textContent = txt;
    if (parent) parent.appendChild(n);
    return n;
  }
  function after(ref, node) { ref.parentNode.insertBefore(node, ref.nextSibling); }

  var ICON = {
    truck: '<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
    pct: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    swap: '<path d="M4 9h13l-3-3M20 15H7l3 3"/>'
  };
  function svg(p) {
    return '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="' + O +
      '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
  }

  var CSS =
    /* contador */
    "#cdt-cnt{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;max-width:1100px;margin:28px auto;padding:0 16px;box-sizing:border-box}" +
    "#cdt-cnt div{background:#0E0E0E;border-radius:14px;padding:22px 12px;text-align:center;min-width:0}" +
    "#cdt-cnt b{display:block;font-size:38px;font-weight:700;line-height:1.1;color:" + O + "}" +
    "#cdt-cnt i{display:block;margin-top:6px;font-size:14px;font-style:normal;color:#fff}" +
    /* barra de confianza */
    "#cdt-tb{max-width:1100px;margin:8px auto 30px;padding:0 16px;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;box-sizing:border-box}" +
    "#cdt-tb div{display:flex;align-items:center;gap:12px;border:1px solid #e6e6e6;border-radius:14px;padding:14px 16px;background:#fff}" +
    "#cdt-tb svg{flex:none}#cdt-tb b{display:block;font-size:14.5px;color:#111}#cdt-tb small{display:block;font-size:12px;color:#777;margin-top:2px}" +
    /* tarjeta destacada */
    "#cq{max-width:1100px;margin:36px auto;padding:0 16px;box-sizing:border-box}" +
    "#cq .w{display:grid;grid-template-columns:1fr 1fr;border-radius:18px;overflow:hidden;background:#0E0E0E}" +
    "#cq img{width:100%;height:100%;min-height:420px;object-fit:cover;object-position:center 70%;display:block}" +
    "#cq .t{padding:36px 40px;color:#fff;display:flex;flex-direction:column;justify-content:center}" +
    "#cq .g{align-self:flex-start;background:" + O + ";color:#000;font-size:11px;font-weight:700;letter-spacing:.12em;padding:5px 12px;border-radius:99px}" +
    "#cq h2{margin:12px 0 8px;font-size:34px;font-weight:600;color:#fff}" +
    "#cq .p{margin:0 0 16px;font-size:14px;color:#ccc}#cq ul{margin:0 0 22px;padding:0;list-style:none}" +
    "#cq li{font-size:13.5px;margin:7px 0}#cq li:before{content:'\\2713';color:" + O + ";margin-right:10px}" +
    "#cq .r{font-size:30px;font-weight:700}#cq .q{font-size:13px;color:" + O + ";margin:2px 0 20px}" +
    "#cq a{align-self:flex-start;background:#fff;color:#000;font-weight:600;padding:13px 26px;border-radius:99px;text-decoration:none}" +
    /* envios y cambios */
    "#cdt-ec{max-width:1100px;margin:28px auto 0;padding:0 16px;display:grid;grid-template-columns:1fr 1fr;gap:16px;box-sizing:border-box;text-align:left}" +
    "#cdt-ec>div{background:#fff;border-radius:16px;padding:22px 24px;border:1px solid #e6e6e6}" +
    "#cdt-ec h3{margin:10px 0 6px;font-size:18px;font-weight:700;color:#111}" +
    "#cdt-ec p{margin:0 0 8px;font-size:14px;color:#555;line-height:1.5}#cdt-ec .tip{color:" + O + ";font-weight:600}" +
    ".cdt-btn{display:inline-block;margin-top:8px;background:#111;color:#fff!important;border-radius:99px;padding:10px 22px;font-size:13.5px;font-weight:600;text-decoration:none}" +
    ".cdt-sub{font-size:15px!important;letter-spacing:0!important;text-transform:none!important;color:#555!important;max-width:640px;margin-left:auto!important;margin-right:auto!important}" +
    /* accesorios centrados y mas grandes */
    "[class*=\"690724\"] .uk-grid{justify-content:center}" +
    "@media(min-width:960px){[class*=\"690724\"] .uk-grid>*{width:33.3%}}" +
    /* reseñas */
    "#cdt-rv{max-width:1100px;margin:48px auto 56px;padding:0 16px;box-sizing:border-box;text-align:center}" +
    "#cdt-rv h2{margin:0 0 6px;font-size:30px;font-weight:700;color:#111}" +
    "#cdt-rv .sc{display:inline-flex;align-items:center;gap:10px;font-size:15px;color:#555;margin-bottom:24px}#cdt-rv .sc b{font-size:22px;color:#111}" +
    "#cdt-rv .st{color:" + O + ";letter-spacing:2px;font-size:18px}" +
    "#cdt-rv .g{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;text-align:left}" +
    "#cdt-rv .c{background:#fff;border:1px solid #e6e6e6;border-radius:16px;padding:20px 22px;display:flex;flex-direction:column}" +
    "#cdt-rv .c .st{font-size:16px}#cdt-rv .c p{margin:10px 0 14px;font-size:14px;line-height:1.55;color:#333;flex:1}" +
    "#cdt-rv .n{display:flex;align-items:center;gap:10px;font-size:13.5px;font-weight:600;color:#111}" +
    "#cdt-rv .n i{width:34px;height:34px;border-radius:50%;background:#0E0E0E;color:#fff;font-style:normal;display:flex;align-items:center;justify-content:center;font-size:14px}" +
    "#cdt-rv .n small{display:block;font-weight:400;color:#888;font-size:12px}" +
    "#cdt-rv .lk{display:inline-block;margin-top:22px;font-size:14px;font-weight:600;color:#111;text-decoration:underline}" +
    /* celular */
    "@media(max-width:800px){#cdt-cnt{grid-template-columns:repeat(2,1fr);gap:10px;margin:18px auto}#cdt-cnt b{font-size:28px}#cdt-cnt i{font-size:12.5px}" +
    "#cdt-tb{grid-template-columns:1fr 1fr;gap:8px}#cdt-tb div{padding:12px;gap:8px}#cdt-tb b{font-size:13px}" +
    "#cq .w{grid-template-columns:1fr}#cq img{min-height:0;aspect-ratio:4/5}#cq .t{padding:26px 22px}#cq h2{font-size:28px}" +
    "#cdt-ec{grid-template-columns:1fr}" +
    "#cdt-rv h2{font-size:24px}#cdt-rv .g{grid-template-columns:1fr;gap:12px}}";

  /* 1. contador */
  function contador(c) {
    var D = [["+", 13500, "", "ventas en todo el país", 1], ["", 4, ",0 ★", "en Google · 43 opiniones", 1],
      ["", 2022, "", "fabricando en Parque Avellaneda", 0], ["", 19, " mil", "seguidores en Instagram", 1]];
    var w = el("section"); w.id = "cdt-cnt"; w.setAttribute("aria-label", "Cuero de Toro en números");
    var N = [];
    D.forEach(function (r) {
      var k = el("div", 0, 0, w), b = el("b", 0, r[0] + (r[4] ? 0 : r[1]) + r[2], k);
      el("i", 0, r[3], k); N.push([b, r]);
    });
    after(c, w);
    function fin() { N.forEach(function (n) { var r = n[1]; if (r[4]) n[0].textContent = r[0] + r[1].toLocaleString("es-AR") + r[2]; }); }
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) { fin(); return w; }
    var io = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      io.disconnect();
      var t0 = performance.now();
      (function f(now) {
        var p = Math.min(1, (now - t0) / 1600), k = 1 - Math.pow(1 - p, 3);
        N.forEach(function (n) { var r = n[1]; if (r[4]) n[0].textContent = r[0] + Math.round(r[1] * k).toLocaleString("es-AR") + r[2]; });
        if (p < 1) requestAnimationFrame(f); else fin();
      })(t0);
    }, { threshold: .3 });
    io.observe(w);
    return w;
  }

  /* 2. barra de confianza */
  function barra(ref) {
    var tb = el("section"); tb.id = "cdt-tb";
    [[ICON.truck, "Envíos a todo el país", "Despacho en 2 a 10 días hábiles"],
     [ICON.card, "Hasta 12 cuotas", "Con tarjeta de crédito"],
     [ICON.pct, "7% OFF", "Pagando por transferencia"],
     [ICON.swap, "Cambio de talle", "Dentro de los 15 días"]].forEach(function (x) {
      var k = el("div", 0, 0, tb);
      k.innerHTML = svg(x[0]) + "<span><b>" + x[1] + "</b><small>" + x[2] + "</small></span>";
    });
    after(ref, tb);
  }

  /* 3. textos cortos */
  function textos() {
    function sub(sel, t) { var p = q(sel + " .uk-section-block__subtitle"); if (p) { p.textContent = t; p.classList.add("cdt-sub"); } }
    sub(".block-products-set--918436", "Precio de fábrica, directo a tu casa.");
    sub(".block-products-feed--405704", "Los más elegidos de la fábrica.");
    sub(".block-products-set--690724", "Sumá el cinturón que combina.");
    var ef = q(".block-text--1157514");
    if (ef) {
      var h = ef.querySelector(".uk-section-block__title"); if (h) h.textContent = "Envío Flash en CABA";
      var t = ef.querySelector(".block-text__text");
      if (t) {
        t.innerHTML = "¿Estás en Capital? Elegí <b>“Envío por motomensajería”</b> al pagar y avisanos por WhatsApp. " +
          "Si tu talle está en stock, lo recibís en el día; si hay que fabricarlo, demora de 2 a 10 días.";
        t.classList.add("cdt-sub");
      }
      var b = ef.querySelector('a[href*="wa.me"]'); if (b) { b.textContent = "Avisar por WhatsApp"; b.className = "cdt-btn"; }
    }
  }

  /* 4. tarjeta destacada */
  function destacado() {
    var c = q(".block-text--1157514") || q("#cdt-cnt");
    if (!c) return;
    var W = el("section"); W.id = "cq";
    var w = el("div", "w", 0, W), i = el("img", 0, 0, w);
    i.src = "https://d22fxaf9t8d39k.cloudfront.net/8a4a2ac601dd4e81834f0f10757d6da2b1134d057218d6b92809e4cac44868c2153508.jpg";
    i.alt = "Bota Polo Chocolate"; i.loading = "lazy";
    var t = el("div", "t", 0, w);
    el("span", "g", "MÁS VENDIDO", t);
    el("h2", 0, "Bota Polo Chocolate", t);
    el("p", "p", "La Chelsea marrón que va con todo, de la oficina a la noche. Hecha en nuestra fábrica de Parque Avellaneda.", t);
    var u = el("ul", 0, 0, t);
    ["Suela de spanzor antideslizante y con amortiguación", "Exterior sintético, se limpia con un paño húmedo",
     "Interior textil · taco de 2 cm aprox.", "Talles 39 al 46 · horma angosta, pedí un talle más"].forEach(function (x) { el("li", 0, x, u); });
    el("div", "r", "$48.000", t);
    el("div", "q", "$44.640 con transferencia (7% OFF)", t);
    el("a", 0, "Ver la Bota Polo", t).href = "/borcegos/bota-polo-chocolate";
    after(c, W);
  }

  /* 6. envios y cambios */
  function enviosCambios() {
    var es = q(".block-text--1140337"), ca = q(".block-text--1377472");
    if (!es || !ca) return;
    var tt = es.querySelector(".block-text__text"); if (!tt) return;
    var h = es.querySelector(".uk-section-block__title"); if (h) h.textContent = "Envíos y cambios";
    tt.style.display = "none";
    var ec = el("div"); ec.id = "cdt-ec";
    ec.innerHTML =
      "<div>" + svg(ICON.truck) + "<h3>Envíos a sucursal</h3><p>Tenés <b>5 días</b> para retirar tu pedido una vez que llega a la sucursal. " +
      "Pasado ese plazo, vuelve automáticamente a nuestro depósito.</p></div>" +
      "<div>" + svg(ICON.swap) + "<h3>Cambios</h3><p>Te lo cambiamos por otro talle del mismo modelo dentro de los <b>15 días</b> de recibido. " +
      "Escribinos y te pasamos las instrucciones: el paquete se envía a nuestro depósito (no retiramos en sucursales de correo).</p>" +
      "<p>¿Elegiste mal el talle? Avisanos por WhatsApp apenas te llegue el código de seguimiento y lo resolvemos antes de que viaje.</p>" +
      '<p class="tip">Tip: nuestras hormas son angostas, pedí un talle más.</p><a class="cdt-btn" href="' + WA + '">Escribinos</a></div>';
    tt.parentNode.appendChild(ec);
    ca.style.display = "none";
    var pp = q("p.parrafo"); if (pp && /Env[ií]os \| Cambios/.test(pp.textContent)) pp.style.display = "none";
  }

  /* En toda la tienda: las tarjetas de producto muestran solo la primera foto
     (sin carrusel de fotos, flechas ni puntitos). Pedido del dueño, dic 2026. */
  function sinCarrusel() {
    if (q("#cdt-nocar")) return;
    var s = el("style"); s.id = "cdt-nocar";
    s.textContent = ".product-preview-carrousel__item{display:none!important}" +
      ".product-preview-carrousel__item:first-child{display:block!important}" +
      ".product-preview-carrousel__nav,.product-preview-carrousel__dotnav{display:none!important}";
    document.head.appendChild(s);
  }

  /* 7. reseñas reales de Google (3), al pie de la página, justo antes del footer */
  var MAPS = "https://maps.app.goo.gl/YUWUo7MmDhELJ6gm7";
  var RESENAS = [
    ["Rodrigo O.", "Excelente experiencia. Compré unas botas y la verdad que me encantaron. Muy buena calidad, excelentes terminaciones y una presentación impecable. Da gusto encontrar una fábrica nacional que trabaja con tanta dedicación y compromiso."],
    ["José Luis A.", "Demoraron menos de lo que me habían advertido, pero sin lugar a dudas valió la pena la espera. Pedí un número más de lo normal, tal como me aconsejaron, y estoy muy conforme por la calidad y la comodidad del producto. 100% recomendable."],
    ["José V.", "Soy de Corrientes capital, compré con envío y me llegó todo excelente. Unos genios… excelente calidad, impresionante."]
  ];
  function resenas() {
    var f = q("footer.footer") || q("footer");
    if (!f) return;
    var s = el("section"); s.id = "cdt-rv";
    s.innerHTML = '<h2>Lo que dicen nuestros clientes</h2><div class="sc"><b>4,0</b><span class="st">★★★★☆</span><span>43 opiniones en Google</span></div><div class="g">' +
      RESENAS.map(function (r) {
        return '<div class="c"><span class="st">★★★★★</span><p>“' + r[1] + '”</p><div class="n"><i>' + r[0][0] +
          "</i><span>" + r[0] + "<small>Reseña de Google</small></span></div></div>";
      }).join("") +
      '</div><a class="lk" href="' + MAPS + '" target="_blank" rel="noopener">Ver todas las opiniones en Google →</a>';
    f.parentNode.insertBefore(s, f);
  }

  /* 8. Música de fondo (en toda la tienda), dic 2026.
     Botón flotante abajo a la izquierda. Arranca apagada (los navegadores no dejan
     que suene sola); si el cliente la prende, sigue sonando al cambiar de página
     desde el mismo segundo. Tema: "Deep House Sunset" (sunset-house-grooves),
     Pixabay Content License, uso libre. */
  var MUSICA = "https://cdn.jsdelivr.net/gh/tyson2308/cuerodetoro-tienda@8b5d4eb5439e17800b504d8fdd096ae15ba3cbdc/audio/musica-tienda.mp3";
  function musica() {
    if (q("#cdt-mu")) return;
    var ss = {};
    try { ss = window.sessionStorage; } catch (e) {}
    function get(k) { try { return ss.getItem(k); } catch (e) { return null; } }
    function set(k, v) { try { ss.setItem(k, v); } catch (e) {} }
    var st = el("style");
    st.textContent = "#cdt-mu{position:fixed;left:16px;bottom:16px;z-index:9990;display:flex;align-items:center;gap:8px;" +
      "height:44px;padding:0 16px 0 12px;border:0;border-radius:22px;background:#3b2417;color:#fff;font-family:inherit;font-weight:600;font-size:13px;line-height:1;" +
      "box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;opacity:.92}" +
      "#cdt-mu:hover{opacity:1}#cdt-mu .eq{display:flex;align-items:flex-end;gap:2px;height:16px;width:16px}" +
      "#cdt-mu .eq i{display:block;width:3px;height:4px;background:#e0b07a;border-radius:1px}" +
      "#cdt-mu.on .eq i{animation:cdtEq .9s ease-in-out infinite}" +
      "#cdt-mu.on .eq i:nth-child(2){animation-delay:.2s}#cdt-mu.on .eq i:nth-child(3){animation-delay:.45s}#cdt-mu.on .eq i:nth-child(4){animation-delay:.1s}" +
      "@keyframes cdtEq{0%,100%{height:4px}50%{height:16px}}" +
      "@media(max-width:600px){#cdt-mu{height:40px;padding:0 12px 0 10px;font-size:12px}}";
    document.head.appendChild(st);
    var a = new Audio(MUSICA);
    a.loop = true; a.volume = 0.35; a.preload = "none";
    var b = el("button"); b.id = "cdt-mu"; b.type = "button";
    b.setAttribute("aria-label", "Prender o apagar la música");
    b.innerHTML = '<span class="eq"><i></i><i></i><i></i><i></i></span><span class="tx">Música</span>';
    var tx = b.querySelector(".tx");
    function pinta(on) {
      b.classList.toggle("on", on);
      tx.textContent = on ? "Pausar" : "Música";
    }
    function prender() {
      var t = parseFloat(get("cdt-mu-t"));
      if (t > 0) { try { a.currentTime = t; } catch (e) {} }
      var p = a.play();
      if (p && p.then) p.then(function () { pinta(true); set("cdt-mu", "1"); }, function () { pinta(false); });
      else { pinta(true); set("cdt-mu", "1"); }
    }
    b.addEventListener("click", function () {
      if (a.paused) prender();
      else { a.pause(); pinta(false); set("cdt-mu", "0"); }
    });
    setInterval(function () { if (!a.paused) set("cdt-mu-t", String(a.currentTime)); }, 1000);
    window.addEventListener("pagehide", function () { if (!a.paused) set("cdt-mu-t", String(a.currentTime)); });
    document.body.appendChild(b);
    // si la venía escuchando en otra página, intenta seguir; si el navegador no deja,
    // arranca con el primer toque del cliente en cualquier parte
    if (get("cdt-mu") === "1") {
      a.preload = "auto"; prender();
      var uno = function (ev) {
        if (b.contains(ev.target)) return;
        document.removeEventListener("pointerdown", uno, true);
        if (a.paused && get("cdt-mu") === "1") prender();
      };
      document.addEventListener("pointerdown", uno, true);
    }
  }

  function go() {
    sinCarrusel();
    try { musica(); } catch (e) {}
    if (location.pathname !== "/" || q("#cdt-cnt")) return;
    var car = q("section.block-carrousel");
    if (!car) return;
    var s = el("style"); s.textContent = CSS; document.head.appendChild(s);
    var run = [function () { barra(contador(car)); }, textos, destacado, enviosCambios, resenas];
    run.forEach(function (f) { try { f(); } catch (e) {} });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
})();
