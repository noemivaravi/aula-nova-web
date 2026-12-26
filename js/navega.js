/* Aula NOVA · menú fijo y cohete para volver arriba, en todas las páginas del alumnado.
   - En el móvil: menú fijo abajo (Inicio, Aulas, Retos, Comunidad) y el cohete justo encima.
   - En el ordenador: menú fijo arriba. Las páginas de la web ya lo tienen en su cabecera (.top): aquí solo se completa.
   Los apuntes tienen cada uno sus estilos: por eso el menú va aislado (shadow DOM) y no depende de css/aula.css.
   Lo pone en cada página tools/icono_y_subir.py. */
(function(){
  "use strict";
  if(!document.body.attachShadow) return;
  /* La misma condición está en css/aula.css, para esconder allí el menú de la cabecera. */
  var MOVIL = "(max-width:760px),(pointer:coarse) and (max-width:1024px)";
  var ALTO_MOVIL = 60, ALTO_WEB = 48;
  /* Nubes de humo del despegue: hacia dónde van (x, y) y cuándo salen */
  var HUMO = [[-34, 14, .05], [12, 20, .12], [-14, 24, .25], [-44, 4, .35], [14, 8, .45], [-24, 18, .55], [4, 26, .65]];
  var CURSOS = [["dam", "1.º DAM"], ["asir", "1.º ASIR"], ["daw", "1.º DAW"], ["smr", "2.º SMR"]];

  var base = new URL("../", document.currentScript.src);
  var html = document.documentElement;
  var movil = matchMedia(MOVIL);
  var cabecera = document.querySelector(".top nav");
  var aventura = document.body.classList.contains("aventura");
  function url(rel){ return new URL(rel, base).href; }

  /* ---------- ¿Dónde estamos? ---------- */
  var pagina = decodeURIComponent(location.pathname).slice(decodeURIComponent(base.pathname).length) || "index.html";
  var enApuntes = pagina.match(/^apuntes\/([a-z]+)-/);
  var curso = enApuntes ? enApuntes[1] : new URLSearchParams(location.search).get("curso") || "";
  if(!CURSOS.some(function(c){ return c[0] === curso; })) curso = "";
  var seccion = /^index/.test(pagina) ? "inicio" : /^(aula\.|apuntes\/)/.test(pagina) ? "aulas" :
    /^(practica|aventura|juegos\/)/.test(pagina) ? "retos" : /^comunidad/.test(pagina) ? "comunidad" : "";

  /* ---------- Menú ---------- */
  function trazo(d){ return "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'>" + d + "</svg>"; }
  var ICONOS = {
    inicio: trazo("<path d='M3 11l9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5'/>"),
    aulas: trazo("<path d='M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14'/>"),
    retos: trazo("<path d='M7 8h10a5 5 0 0 1 0 10c-2 0-2.500-2-5-2s-3 2-5 2A5 5 0 0 1 7 8zM8 11v4M6 13h4M16 12h.01M18 14h.01'/>"),
    comunidad: trazo("<path d='M4 4h16v12H10l-5 4v-4H4zM8 8.500h8M8 12h5'/>")
  };
  function enlace(destino, texto, actual, icono){
    return "<a href='" + url(destino) + "'" + (actual ? " aria-current='page'" : "") + ">" + (icono || "") + "<span>" + texto + "</span></a>";
  }
  function elegir(tipo, texto, icono){
    return "<button type='button' class='abre' data-tipo='" + tipo + "' aria-expanded='false' aria-controls='hoja'" +
      (seccion === tipo ? " data-actual" : "") + ">" + (icono || "") + "<span>" + texto + "</span></button>";
  }
  /* Los retos son de un curso: si se sabe cuál, se va directo; si no, se pregunta. */
  function retos(icono){
    return curso ? enlace("practica.html?curso=" + curso, "Retos", seccion === "retos", icono) : elegir("retos", "Retos", icono);
  }

  var caja = document.createElement("div");
  caja.id = "novaMenu";
  caja.style.cssText = "all:initial";
  var raiz = caja.attachShadow({mode:"open"});
  raiz.innerHTML =
    "<style>" +
    "*{box-sizing:border-box;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
    "a,button{-webkit-tap-highlight-color:transparent;cursor:pointer}" +
    "a:focus-visible,button:focus-visible{outline:3px solid #f2a65a;outline-offset:-3px}" +
    "#marco{position:fixed;inset:0;visibility:hidden;pointer-events:none}" +
    "#abajo,#arriba{display:none}" +
    /* Móvil */
    "#abajo{position:fixed;z-index:900;left:var(--x,0px);bottom:var(--y,0px);width:var(--ancho,100%);transform:scale(var(--esc,1));transform-origin:0 100%;pointer-events:none}" +
    "#abajo nav{pointer-events:auto;display:grid;grid-template-columns:repeat(4,1fr);height:calc(" + ALTO_MOVIL + "px + env(safe-area-inset-bottom,0px));padding-bottom:env(safe-area-inset-bottom,0px);" +
    "background:#0a1e3a;border-top:1px solid #2f4d7d;box-shadow:0 -6px 20px rgba(0,0,0,.35)}" +
    "#abajo nav>*{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;margin:0;padding:0;border:0;background:none;color:#c6d5ea;font-size:12px;font-weight:700;line-height:1.2;text-decoration:none}" +
    "#abajo nav svg{width:24px;height:24px}" +
    "[aria-current],[data-actual],[aria-expanded=true]{color:#67e8f9!important}" +
    "#abajo nav>[aria-current],#abajo nav>[data-actual]{box-shadow:inset 0 3px #67e8f9}" +
    /* Ordenador */
    "#arriba{position:fixed;z-index:900;top:0;left:0;right:0;height:" + ALTO_WEB + "px;align-items:center;gap:20px;padding:0 20px;background:#0a1e3a;border-bottom:1px solid #2f4d7d;box-shadow:0 4px 16px rgba(0,0,0,.25)}" +
    "#arriba .marca{display:flex;align-items:center;gap:8px;color:#fff;font-weight:800;font-size:16px;text-decoration:none;white-space:nowrap}" +
    "#arriba .marca img{width:28px;height:28px;display:block}" +
    "#arriba nav{display:flex;flex:1;justify-content:center;gap:4px}" +
    "#arriba nav>*{padding:7px 12px;margin:0;border:0;border-radius:8px;background:none;color:#dbe7f5;font-size:15px;font-weight:700;line-height:1.3;text-decoration:none;white-space:nowrap}" +
    "#arriba nav>*:hover{background:rgba(103,232,249,.14)}" +
    /* Elegir curso */
    "#hoja{position:fixed;z-index:899;visibility:hidden;opacity:0;padding:14px;background:#111c45;border:1px solid #2f4d7d;color:#eef2ff;box-shadow:0 10px 34px rgba(0,0,0,.5);transition:opacity .15s,visibility .15s}" +
    "#hoja.ver{visibility:visible;opacity:1;pointer-events:auto}" +
    "#hoja p{margin:0 0 10px;font-size:14px;font-weight:700;color:#b7c3ea}" +
    "#hoja div{display:grid;grid-template-columns:1fr 1fr;gap:10px}" +
    "#hoja a{display:block;padding:13px 10px;border:1px solid #456898;border-radius:12px;color:#fff;font-size:16px;font-weight:800;text-align:center;text-decoration:none}" +
    "#hoja a:hover{background:rgba(103,232,249,.14)}" +
    "#hoja.web{top:" + (ALTO_WEB + 12) + "px;left:50%;width:340px;margin-left:-170px;border-radius:14px}" +
    "#abajo #hoja{position:absolute;left:0;right:0;bottom:100%;border-width:1px 0 0;border-radius:18px 18px 0 0}" +
    /* Cohete: el mismo que en iaenelaulaprofes.com */
    "#cohete{position:absolute;right:12px;bottom:calc(100% + 14px);display:grid;place-items:center;width:50px;height:50px;padding:0;border:2px solid #0d1540;border-radius:50%;background:#ffce1f;box-shadow:0 8px 22px rgba(0,0,0,.35);" +
    "opacity:0;visibility:hidden;transform:translateY(16px);transition:opacity .25s ease,transform .25s ease,visibility .25s}" +
    "#cohete.ver{opacity:1;visibility:visible;transform:none;pointer-events:auto}" +
    "#cohete:active{background:#ffde66}" +
    "#cohete svg{position:relative;z-index:1;display:block;width:34px;height:34px;overflow:visible}" +
    "#cohete .llama{transform-origin:16px 22px;animation:llama .5s ease-in-out infinite alternate}" +
    "#cohete .humo{position:absolute;left:50%;top:68%;width:22px;height:22px;margin:-11px;border-radius:50%;background:#e9ecff;opacity:0;pointer-events:none}" +
    "#cohete.despega{opacity:1;visibility:visible;transform:none;pointer-events:none;animation:plataforma 1.8s linear forwards}" +
    "#cohete.despega svg{animation:despega 1.8s linear forwards}" +
    "#cohete.despega .llama{animation:llamarada .12s linear infinite alternate}" +
    "#cohete.despega .humo{animation:humo 1.2s ease-out both;animation-delay:var(--t)}" +
    "@keyframes llama{from{transform:scaleY(.75)}to{transform:scaleY(1.05)}}" +
    "@keyframes llamarada{from{transform:scale(1.1,1.5)}to{transform:scale(1.35,2.3)}}" +
    "@keyframes despega{0%{transform:none}4%{transform:translate(-1.5px,2px)}8%{transform:translate(1.5px,2px)}12%{transform:translate(-2px,3px)}" +
    "16%{transform:translate(2px,3px)}20%{transform:translate(-2px,3px)}24%{transform:translate(2px,3px)}" +
    "28%{transform:translate(0,3px);animation-timing-function:cubic-bezier(.55,.05,.85,.5)}95%,100%{transform:translateY(-110vh)}}" +
    "@keyframes humo{0%{opacity:0;transform:scale(.3)}20%{opacity:.95}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(2.1)}}" +
    "@keyframes plataforma{0%,65%{background:#ffce1f;border-color:#0d1540;box-shadow:0 8px 22px rgba(0,0,0,.35)}100%{background:transparent;border-color:transparent;box-shadow:none}}" +
    "@media " + MOVIL + "{#abajo{display:block}#abajo.escribe{display:none}}" +
    "@media not all and (max-width:760px){@media not all and (pointer:coarse) and (max-width:1024px){#arriba{display:flex}}}" +
    "@media (prefers-reduced-motion:reduce){#cohete,#cohete *,#hoja{animation:none!important;transition:none}}" +
    "@media print{#abajo,#arriba,#hoja{display:none!important}}" +
    "</style><div id='marco'></div>" +
    (cabecera ? "" : "<div id='arriba'><a class='marca' href='" + url("index.html") + "'><img src='" + url("assets/favicon.svg") + "' alt=''>Aula NOVA</a><nav aria-label='Aula NOVA'>" +
      enlace("index.html", "Inicio") +
      CURSOS.map(function(c){ return enlace("aula.html?curso=" + c[0], c[1], curso === c[0] && seccion === "aulas"); }).join("") +
      retos() + enlace("comunidad.html", "Comunidad") + "</nav></div>") +
    "<div id='abajo'><button type='button' id='cohete' aria-label='Volver arriba' title='Volver arriba'>" +
    HUMO.map(function(h){ return "<span class='humo' style='--x:" + h[0] + "px;--y:" + h[1] + "px;--t:" + h[2] + "s'></span>"; }).join("") +
    "<svg viewBox='0 0 32 32' aria-hidden='true'><path class='llama' d='M12.500 22.500h7c.3 3-1.300 5.500-3.500 8-2.200-2.500-3.800-5-3.500-8z' fill='#ff5c39'/>" +
    "<path d='M10.500 14.500 6 19.500v5l5.500-3zM21.500 14.500l4.500 5v5l-5.500-3z' fill='#5a4cff' stroke='#0d1540' stroke-width='1.500' stroke-linejoin='round'/>" +
    "<path d='M16 1.500c4 3 6 7.300 6 12 0 3.300-.8 6.300-2 9h-8c-1.200-2.700-2-5.700-2-9 0-4.700 2-9 6-12z' fill='#fff' stroke='#0d1540' stroke-width='1.800' stroke-linejoin='round'/>" +
    "<circle cx='16' cy='12' r='2.800' fill='#9cc8ff' stroke='#0d1540' stroke-width='1.600'/></svg></button>" +
    "<nav aria-label='Aula NOVA'>" + enlace("index.html", "Inicio", seccion === "inicio", ICONOS.inicio) + elegir("aulas", "Aulas", ICONOS.aulas) +
    retos(ICONOS.retos) + enlace("comunidad.html" + (curso ? "?curso=" + curso : ""), "Comunidad", seccion === "comunidad", ICONOS.comunidad) + "</nav></div>" +
    "<div id='hoja' role='group' aria-label='Elegir curso'><p></p><div></div></div>";
  document.body.appendChild(caja);

  var abajo = raiz.getElementById("abajo"), hoja = raiz.getElementById("hoja"), cohete = raiz.getElementById("cohete"), abridor = null;

  if(cabecera){
    cabecera.insertAdjacentHTML("afterbegin", enlace("index.html", "Inicio", seccion === "inicio"));
    var r = document.createElement("a");
    r.textContent = "Retos";
    r.href = curso ? url("practica.html?curso=" + curso) : "#";
    if(!curso){
      r.setAttribute("role", "button"); r.setAttribute("aria-expanded", "false"); r.dataset.tipo = "retos";
      r.addEventListener("click", function(e){ e.preventDefault(); alternar(r); });
    }
    cabecera.insertBefore(r, cabecera.querySelector('[data-curso="comunidad"]'));
  }

  function cerrar(){
    hoja.classList.remove("ver");
    if(abridor) abridor.setAttribute("aria-expanded", "false");
    abridor = null;
  }
  function alternar(b){
    var mismo = abridor === b;
    cerrar();
    if(mismo) return;
    var esRetos = b.dataset.tipo === "retos";
    hoja.querySelector("p").textContent = esRetos ? "¿De qué curso quieres los retos?" : "¿A qué aula quieres ir?";
    hoja.querySelector("div").innerHTML = CURSOS.map(function(c){
      return enlace((esRetos ? "practica" : "aula") + ".html?curso=" + c[0], c[1], !esRetos && curso === c[0]);
    }).join("");
    hoja.classList.toggle("web", !movil.matches);
    if(movil.matches) abajo.insertBefore(hoja, abajo.firstChild); else raiz.appendChild(hoja);
    hoja.classList.add("ver");
    b.setAttribute("aria-expanded", "true");
    abridor = b;
  }
  raiz.querySelectorAll(".abre").forEach(function(b){ b.addEventListener("click", function(){ alternar(b); }); });
  document.addEventListener("click", function(e){
    if(abridor && e.target !== abridor && e.composedPath().indexOf(caja) < 0) cerrar();
  });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && abridor){ var b = abridor; cerrar(); b.focus(); } });
  movil.addEventListener("change", cerrar);

  /* ---------- Hacer sitio al menú ---------- */
  var estilo = document.createElement("style");
  estilo.textContent =
    ":root{--nova-arriba:" + (cabecera ? 0 : ALTO_WEB) + "px;--nova-abajo:0px}" +
    "@media " + MOVIL + "{:root{--nova-arriba:0px;--nova-abajo:calc(" + ALTO_MOVIL + "px*var(--nova-esc,1) + env(safe-area-inset-bottom,0px))}#backTop{display:none!important}}" +
    (aventura ? "" : "html{padding-top:var(--nova-arriba)!important;padding-bottom:var(--nova-abajo)!important;scroll-padding-top:calc(" +
      (parseFloat(getComputedStyle(html).scrollPaddingTop) || 0) + "px + var(--nova-arriba))!important}") +
    "@media print{:root{--nova-arriba:0px;--nova-abajo:0px}}";
  document.head.appendChild(estilo);

  /* Los índices y barras que cada apunte deja fijos arriba bajan lo que ocupa el menú, para no quedar debajo. */
  function recolocar(reglas){
    Array.prototype.forEach.call(reglas, function(regla){
      if(regla.cssRules && regla.cssRules.length && !regla.selectorText) return recolocar(regla.cssRules);
      var s = regla.style, saltar = s && s.top && /:focus/.test(regla.selectorText);      /* enlaces «Saltar al contenido» */
      if(!s || !(saltar || /fixed|sticky/.test(s.position))) return;
      if(/^-?[\d.]+(px|rem|em)?$/.test(s.top)) s.setProperty("top", "calc(" + (s.top === "0" ? "0px" : s.top) + " + var(--nova-arriba))", s.getPropertyPriority("top"));
      if(s.position === "fixed" && /^0(px)?$/.test(s.bottom)) s.setProperty("bottom", "var(--nova-abajo)", s.getPropertyPriority("bottom"));
      if(/vh/.test(s.maxHeight)) s.setProperty("max-height", "calc(" + s.maxHeight + " - var(--nova-arriba))", s.getPropertyPriority("max-height"));
    });
  }
  if(!cabecera && !aventura) document.querySelectorAll("style").forEach(function(e){
    if(e !== estilo && e.sheet) recolocar(e.sheet.cssRules);
  });

  /* ---------- Colocar el menú del móvil ---------- */
  function medir(){
    /* Algunos apuntes son más anchos que la pantalla del móvil: el menú se ajusta a lo que se ve, no a la página entera. */
    var v = window.visualViewport;
    if(v && movil.matches){
      var marco = raiz.getElementById("marco").getBoundingClientRect();
      var pantalla = matchMedia("(orientation:landscape)").matches ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
      var esc = v.width / Math.min(pantalla, window.outerWidth || pantalla);
      if(!(esc > 0.2 && esc < 4)) esc = 1;
      if(Math.abs(esc - 1) < 0.02) esc = 1;
      abajo.style.setProperty("--esc", esc);
      abajo.style.setProperty("--ancho", v.width / esc + "px");
      abajo.style.setProperty("--x", v.offsetLeft - marco.left + "px");
      abajo.style.setProperty("--y", Math.max(0, marco.bottom - v.offsetTop - v.height) + "px");
      html.style.setProperty("--nova-esc", Math.max(1, esc));
    }
    actualizar();
  }
  window.addEventListener("resize", medir);
  if(window.visualViewport){
    visualViewport.addEventListener("resize", medir);
    visualViewport.addEventListener("scroll", medir);
  }
  /* Con el teclado abierto, el menú se aparta para no tapar lo que se escribe. */
  function escribe(e){ return e.target.matches && e.target.matches("textarea,[contenteditable=true],input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=submit]):not([type=range])"); }
  var vuelve = 0;   /* el menú espera un poco al volver, para no tapar el botón que se está pulsando */
  document.addEventListener("focusin", function(e){ if(escribe(e)){ clearTimeout(vuelve); abajo.classList.add("escribe"); } });
  document.addEventListener("focusout", function(){ clearTimeout(vuelve); vuelve = setTimeout(function(){ abajo.classList.remove("escribe"); }, 350); });

  /* ---------- Cohete ---------- */
  var pendiente = false;
  function actualizar(){
    pendiente = false;
    cohete.classList.toggle("ver", window.scrollY > window.innerHeight * 0.6);
  }
  window.addEventListener("scroll", function(){
    if(!pendiente){ pendiente = true; requestAnimationFrame(actualizar); }
  }, {passive:true});
  cohete.addEventListener("click", function(){
    var quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
    function sube(){ window.scrollTo({top:0, behavior:quieto ? "auto" : "smooth"}); }
    cerrar();
    if(quieto){ sube(); return; }
    cohete.classList.add("despega");
    setTimeout(sube, 500);               /* primero se enciende y luego sube la página */
    setTimeout(function(){               /* al acabar, el botón se retira sin que el cohete reaparezca */
      cohete.style.transition = "none";
      cohete.classList.remove("despega");
      actualizar();
      void cohete.offsetWidth;
      cohete.style.transition = "";
    }, 1800);
  });
  medir();
})();
