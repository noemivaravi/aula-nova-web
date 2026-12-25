/* Aula NOVA · funciones comunes de la vista de alumnado.
   No guarda ni envía datos: los mensajes se abren en el correo del propio alumno. */
(function(){
  "use strict";
  var NOVA = window.NOVA = {};
  var cfg = window.AULA_CONFIG || {};

  NOVA.$ = function(id){ return document.getElementById(id); };
  NOVA.el = function(tag, attrs, children){
    var e = document.createElement(tag);
    if(attrs) Object.keys(attrs).forEach(function(k){
      if(attrs[k] === null || attrs[k] === undefined || attrs[k] === false) return;
      if(k === "text") e.textContent = attrs[k];
      else if(k === "class") e.className = attrs[k];
      else if(k.indexOf("on") === 0) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function(c){ if(c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  };
  NOVA.urlSegura = function(u){ return /^https:\/\//.test(String(u || "")) ? String(u) : ""; };
  NOVA.youtubeId = function(u){ var m = String(u || "").match(/[?&]v=([A-Za-z0-9_-]{6,})/); return m ? m[1] : ""; };
  NOVA.fecha = function(iso){
    var m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? (+m[3]) + "/" + (+m[2]) + "/" + m[1] : "";
  };
  /* Blog de noticias: data/noticias.js + vídeos antiguos de data/comunidad.js (tipo "video") que no estén ya en el blog.
     Devuelve las entradas del curso (o todas si no hay curso), de la más nueva a la más antigua. */
  NOVA.noticias = function(cursoId){
    var blog = ((window.AULA_NOTICIAS || {}).entradas || []).slice(), ids = {};
    blog.forEach(function(n){ ids[n.id] = 1; });
    ((window.AULA_COMUNIDAD || {}).publicaciones || []).forEach(function(p){
      if(p.tipo !== "video" || ids[p.id]) return;
      blog.push({id:p.id, fecha:p.fecha, categoria:p.categoria, cursos:p.cursos, titulo:p.titulo, resumen:p.texto,
        fuente:NOVA.youtubeId(p.url) ? "YouTube" : "", url:p.url, video:NOVA.youtubeId(p.url) ? p.url : "", comentarios:p.comentarios || []});
    });
    return blog.filter(function(n){
      var c = n.cursos || ["todos"];
      return !cursoId || c.indexOf("todos") >= 0 || c.indexOf(cursoId) >= 0;
    }).sort(function(a, b){ return String(b.fecha).localeCompare(String(a.fecha)); });
  };
  /* Lunes de la semana de una fecha "AAAA-MM-DD" (para agrupar el blog por semanas). */
  NOVA.lunes = function(iso){
    var m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/); if(!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    return d;
  };
  NOVA.textoSemana = function(lunes){
    var MES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
    var dom = new Date(lunes.getTime() + 6 * 864e5);
    var a = lunes.getUTCDate() + (lunes.getUTCMonth() !== dom.getUTCMonth() ? " de " + MES[lunes.getUTCMonth()] : "");
    return "Semana del " + a + " al " + dom.getUTCDate() + " de " + MES[dom.getUTCMonth()] + " de " + dom.getUTCFullYear();
  };
  /* Vídeo destacado (data/videos.js): portada y Comunidad. Si no hay, el hueco queda oculto. */
  NOVA.pintarDestacado = function(){
    var c = NOVA.$("videoDestacado"), v = (window.AULA_VIDEOS || {}).destacado, el = NOVA.el;
    var url = v && NOVA.urlSegura(v.url), yt = url && NOVA.youtubeId(url);
    if(!c || !yt) return;
    c.appendChild(el("a", {class:"card video-destacado", href:url, target:"_blank", rel:"noopener"}, [
      el("span", {class:"miniatura"}, [el("img", {src:"https://i.ytimg.com/vi/" + yt + "/maxresdefault.jpg", alt:""})]),
      el("div", null, [
        el("p", {class:"antetitulo", text:"★ Vídeo destacado"}),
        el("h2", {text:v.titulo}),
        el("p", {class:"nota", text:[v.fuente, v.duracion].filter(Boolean).join(" · ")}),
        v.resumen ? el("p", {class:"resumen", text:v.resumen}) : null,
        v.porque ? el("p", {class:"porque"}, [el("strong", {text:"Por qué te interesa: "}), v.porque]) : null,
        el("span", {class:"btn prim", text:"▶ Ver en YouTube ↗"})
      ])
    ]));
    c.hidden = false;
  };
  NOVA.cursos = function(){ return window.AULA_CURSOS || []; };
  NOVA.curso = function(id){ return NOVA.cursos().filter(function(c){ return c.id === id; })[0] || null; };
  NOVA.param = function(n){ return new URLSearchParams(location.search).get(n) || ""; };

  /* Tema claro/oscuro (oscuro por defecto) */
  NOVA.aplicarTema = function(){
    var t = "";
    try{ t = localStorage.getItem("aulaNovaTema") || ""; }catch(e){}
    if(t === "claro") document.documentElement.setAttribute("data-tema", "claro");
    else document.documentElement.removeAttribute("data-tema");
    var b = NOVA.$("btnTema");
    if(b){ b.textContent = t === "claro" ? "☾ Oscuro" : "☀ Claro"; b.setAttribute("aria-label", t === "claro" ? "Cambiar a tema oscuro" : "Cambiar a tema claro"); }
  };
  NOVA.cambiarTema = function(){
    var claro = document.documentElement.getAttribute("data-tema") === "claro";
    try{ localStorage.setItem("aulaNovaTema", claro ? "oscuro" : "claro"); }catch(e){}
    NOVA.aplicarTema();
  };

  /* Correo: el mensaje sale de la cuenta de EducaCyL del alumno */
  NOVA.correoListo = function(){ return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cfg.correoProfesora || ""); };
  NOVA.prepararCorreo = function(asunto, lineas, datos){
    var cuerpo = lineas.join("\n") +
      "\n\n(No borres lo de abajo: sirve para publicarlo si se aprueba.)\n---NOVA---\n" +
      JSON.stringify(datos) + "\n---FIN---\n";
    var to = cfg.correoProfesora;
    return {
      asunto: asunto, cuerpo: cuerpo,
      mailto: "mailto:" + encodeURIComponent(to) + "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo),
      outlook: "https://outlook.office.com/mail/deeplink/compose?to=" + encodeURIComponent(to) + "&subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo)
    };
  };
  NOVA.mostrarEnvio = function(c){
    var d = NOVA.$("dlgEnvio");
    NOVA.$("envioMailto").href = c.mailto;
    NOVA.$("envioOutlook").href = c.outlook;
    if(NOVA.$("envioPara")) NOVA.$("envioPara").textContent = cfg.correoProfesora;
    NOVA.$("envioTexto").value = "Para: " + cfg.correoProfesora + "\nAsunto: " + c.asunto + "\n\n" + c.cuerpo;
    d.showModal();
  };
  NOVA.copiarEnvio = function(){
    var t = NOVA.$("envioTexto");
    t.select();
    var ok = false;
    if(navigator.clipboard){ navigator.clipboard.writeText(t.value).then(function(){ NOVA.$("envioCopiado").hidden = false; }); return; }
    try{ ok = document.execCommand("copy"); }catch(e){}
    NOVA.$("envioCopiado").hidden = !ok;
  };
  NOVA.limpiarTexto = function(s, max){
    return String(s || "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim().slice(0, max || cfg.maxCaracteres || 800);
  };
  /* Avisa si parece haber datos personales (correo o teléfono) en un texto público */
  NOVA.datosPersonales = function(s){
    return /[^@\s]+@[^@\s]+\.[a-z]{2,}/i.test(s) || /(\+34)?[\s.-]?[6789]\d{2}[\s.-]?\d{3}[\s.-]?\d{3}/.test(s);
  };
  NOVA.contador = function(textarea, salida){
    var max = cfg.maxCaracteres || 800;
    textarea.setAttribute("maxlength", max);
    function act(){ salida.textContent = textarea.value.length + " / " + max; }
    textarea.addEventListener("input", act); act();
  };

  document.addEventListener("DOMContentLoaded", function(){
    NOVA.aplicarTema();
    NOVA.pintarDestacado();
    var b = NOVA.$("btnTema"); if(b) b.addEventListener("click", NOVA.cambiarTema);
    var d = NOVA.$("dlgEnvio");
    if(d){
      NOVA.$("envioCerrar").addEventListener("click", function(){ d.close(); });
      NOVA.$("envioCopiar").addEventListener("click", NOVA.copiarEnvio);
      d.addEventListener("close", function(){ NOVA.$("envioCopiado").hidden = true; });
    }
  });
})();
