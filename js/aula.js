/* Aula NOVA · página de un curso (aula.html?curso=dam) */
(function(){
  "use strict";
  var N = window.NOVA, el = N.el;
  var TIPO_APUNTES = /apuntes|presentaci|documento|v[ií]deo/i;

  function abrirVisor(item){
    var d = N.$("dlgVisor");
    N.$("visorTitulo").textContent = item.titulo;
    N.$("visorDrive").href = N.urlSegura(item.url);
    var f = N.$("visorMarco");
    f.src = item.drive ? "https://drive.google.com/file/d/" + encodeURIComponent(item.drive) + "/preview" : "about:blank";
    d.showModal();
  }

  function tarjeta(item){
    var url = N.urlSegura(item.url);
    var acc = [];
    if(item.drive) acc.push(el("button", {type:"button", class:"btn prim", text:"Abrir", onclick:function(){ abrirVisor(item); }}));
    var pagina = /^apuntes\/[a-z-]+\/[A-Za-z0-9._-]+\.html$/.test(String(item.pagina || "")) ? item.pagina : "";
    if(pagina) acc.push(el("a", {class:"btn prim", href:pagina, target:"_blank", rel:"noopener", text:"Abrir"}));
    else if(url) acc.push(el("a", {class:"btn", href:url, target:"_blank", rel:"noopener", text:item.drive ? "En Drive ↗" : "Abrir en Teams ↗"}));
    return el("article", {class:"item" + (TIPO_APUNTES.test(item.tipo) ? " apuntes" : ""), "data-buscar": (item.titulo + " " + item.tipo).toLowerCase()}, [
      el("span", {class:"tipo", text:item.tipo}), el("h3", {text:item.titulo}), el("div", {class:"acc"}, acc)
    ]);
  }

  function pintarModulos(curso){
    var cont = N.$("materiales");
    curso.modulos.forEach(function(m, mi){
      var sec = el("section", {class:"modulo", id:"mod-" + mi, style:"--c:" + m.color, "aria-labelledby":"modt-" + mi});
      sec.appendChild(el("p", {class:"antetitulo", text:"Material de clase"}));
      sec.appendChild(el("h2", {id:"modt-" + mi, text:m.nombre}));
      if(m.aviso) sec.appendChild(el("p", {class:"aviso"}, [el("strong", {text:"Aviso: "}), m.aviso]));
      m.unidades.forEach(function(u){
        var det = el("details", {class:"unidad"});
        det.appendChild(el("summary", null, [el("span", {text:u.titulo}), el("span", {class:"num", text:u.items.length + (u.items.length === 1 ? " material" : " materiales")})]));
        var g = el("div", {class:"items"});
        u.items.forEach(function(it){ g.appendChild(tarjeta(it)); });
        det.appendChild(g);
        det.addEventListener("toggle", function(){
          if(det.open && !N.$("buscar").value) Array.prototype.forEach.call(cont.querySelectorAll("details.unidad[open]"), function(o){ if(o !== det) o.open = false; });
        });
        sec.appendChild(det);
      });
      if((window.AULA_EXTRA || {})[m.nombre]) sec.appendChild(el("a", {class:"btn practica-mas", href:"practica.html?curso=" + curso.id + "#practica-mas", text:"➕ Practica más (voluntario, sin nota)"}));
      cont.appendChild(sec);
    });
  }

  function filtrar(){
    var q = N.$("buscar").value.trim().toLowerCase(), total = 0;
    Array.prototype.forEach.call(document.querySelectorAll("details.unidad"), function(det){
      var vis = 0;
      Array.prototype.forEach.call(det.querySelectorAll(".item"), function(it){
        var ok = !q || it.getAttribute("data-buscar").indexOf(q) >= 0;
        it.hidden = !ok; if(ok) vis++;
      });
      det.hidden = q && !vis;
      if(q) det.open = vis > 0;
      total += vis;
    });
    N.$("buscarRes").textContent = q ? total + " materiales encontrados" : "";
  }

  function pintarNoticias(curso){
    var pubs = N.noticias(curso.id).slice(0, 4);
    var c = N.$("noticias");
    if(!pubs.length){ c.appendChild(el("p", {class:"vacio", text:"Esta semana no hay noticias nuevas."})); return; }
    pubs.forEach(function(p){
      var id = N.youtubeId(p.video || ""), url = N.urlSegura(p.url);
      c.appendChild(el("div", {class:"vid"}, [
        id ? el("img", {src:"https://i.ytimg.com/vi/" + id + "/mqdefault.jpg", alt:"", loading:"lazy"}) : null,
        el("div", null, [el("a", {href:url, target:"_blank", rel:"noopener", text:p.titulo}), el("div", {class:"nota", text:(p.categoria || "") + " · " + N.fecha(p.fecha)})])
      ]));
    });
  }

  function pintarPractica(curso){
    var mods = curso.modulos.map(function(m){ return m.nombre; }), lista = N.$("practicaLista"), base = "practica.html?curso=" + curso.id;
    var retos = window.AULA_RETOS || {}, n = 0;
    mods.forEach(function(m){ if(retos[m]){ n++; lista.appendChild(el("a", {href:base + "&reto=" + retos[m].id, text:"🧩 " + retos[m].titulo})); } });
    (window.AULA_JUEGOS || []).forEach(function(j){
      if(!j.modulos.some(function(m){ return mods.indexOf(m) >= 0; })) return;
      n++;
      if(j.tipo === "aventura"){ lista.appendChild(el("a", {href:"aventura.html?curso=" + curso.id, text:(j.icono || "🎮") + " " + j.titulo})); return; }
      lista.appendChild(j.tipo === "externo" ? el("a", {href:j.url, target:"_blank", rel:"noopener", text:(j.icono || "🎮") + " " + j.titulo + " ↗"}) : el("a", {href:base + "&juego=" + j.id, text:(j.icono || "🎮") + " " + j.titulo}));
    });
    N.$("linkPractica").href = base;
    if(!n) N.$("cardPractica").hidden = true;
  }

  document.addEventListener("DOMContentLoaded", function(){
    var curso = N.curso(N.param("curso"));
    if(!curso){ location.replace("index.html"); return; }
    document.title = curso.titulo + " · Aula NOVA";
    document.documentElement.style.setProperty("--c", curso.color);
    N.$("heroPill").textContent = curso.nombre + " · " + ((window.AULA_CONFIG || {}).curso || "");
    N.$("heroTitulo").textContent = curso.titulo;
    var nav = document.querySelector('.top nav a[data-curso="' + curso.id + '"]'); if(nav) nav.setAttribute("aria-current", "page");
    var bot = N.$("heroBotones");
    curso.modulos.forEach(function(m, i){ bot.appendChild(el("a", {href:"#mod-" + i, text:m.nombre})); });
    bot.appendChild(el("a", {href:"practica.html?curso=" + curso.id, text:"Retos y juegos"}));
    bot.appendChild(el("a", {href:"comunidad.html?curso=" + curso.id, text:"Comunidad NOVA"}));
    N.$("linkComparte").href = "comunidad.html?curso=" + curso.id + "#comparte";
    N.$("linkComunidad").href = "comunidad.html?curso=" + curso.id + "#noticias";
    N.$("linkVideos").href = "comunidad.html?curso=" + curso.id + "#videos";
    N.$("pie").textContent = "Aula NOVA · Materiales de " + curso.nombre;
    pintarModulos(curso);
    pintarNoticias(curso);
    pintarPractica(curso);
    N.$("buscar").addEventListener("input", filtrar);
    var d = N.$("dlgVisor");
    N.$("visorCerrar").addEventListener("click", function(){ d.close(); });
    d.addEventListener("close", function(){ N.$("visorMarco").src = "about:blank"; });
  });
})();
