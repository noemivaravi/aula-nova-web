/* Aula NOVA · Comunidad: blog de noticias (data/noticias.js), experiencias aprobadas y comentarios moderados.
   Nada se publica solo: el alumno envía desde su correo de EducaCyL y la profesora aprueba. */
(function(){
  "use strict";
  var N = window.NOVA, el = N.el;
  var cursoActual = "";
  var pubActual = null;

  /* ---- Vídeos: canales de YouTube recomendados (data/videos.js) ---- */
  function pintarVideos(){
    var c = N.$("listaCanales"); if(!c) return; c.textContent = "";
    var canales = ((window.AULA_VIDEOS || {}).canales || []).filter(function(v){
      var cs = v.cursos || ["todos"];
      return N.urlSegura(v.url) && (!cursoActual || cs.indexOf("todos") >= 0 || cs.indexOf(cursoActual) >= 0);
    });
    if(!canales.length){ c.appendChild(el("p", {class:"vacio", text:"Todavía no hay canales recomendados."})); return; }
    var temas = [], porTema = {};
    canales.forEach(function(v){ var t = v.tema || "Otros"; if(!porTema[t]){ porTema[t] = []; temas.push(t); } porTema[t].push(v); });
    temas.forEach(function(t){
      c.appendChild(el("h3", {class:"semana", text:t}));
      c.appendChild(el("div", {class:"canales"}, porTema[t].map(function(v){
        return el("a", {class:"canal", href:N.urlSegura(v.url), target:"_blank", rel:"noopener"}, [
          el("span", {class:"canal-ico", "aria-hidden":"true", text:"▶"}),
          el("span", null, [el("strong", {text:v.nombre}), el("span", {class:"nota", text:v.descripcion || ""})])
        ]);
      })));
    });
  }

  /* ---- Blog de noticias ---- */
  function comentarios(p){
    var cs = el("div", {class:"coments"}), lista = (p.comentarios || []);
    cs.appendChild(el("p", {class:"nota", text:lista.length ? lista.length + (lista.length === 1 ? " comentario" : " comentarios") : "Sin comentarios todavía."}));
    lista.forEach(function(c){
      cs.appendChild(el("div", {class:"coment"}, [el("div", {text:c.texto}), el("div", {class:"meta nota", text:firmaTexto(c.firma) + " · " + N.fecha(c.fecha)})]));
    });
    cs.appendChild(el("button", {type:"button", class:"btn", text:"💬 Comentar", onclick:function(){ abrirComentario(p); }}));
    return cs;
  }

  function entradaBlog(n){
    var url = N.urlSegura(n.url), yt = N.youtubeId(n.video || "") || N.youtubeId(n.url);
    var art = el("article", {class:"pub entrada", id:n.id});
    var texto = el("div", null, [
      el("p", {class:"antetitulo", text:n.categoria || "Noticia"}),
      el("h3", {text:n.titulo}),
      el("p", {class:"meta", text:N.fecha(n.fecha) + (n.fuente ? " · " + n.fuente : "")}),
      n.resumen ? el("p", {text:n.resumen}) : null,
      n.porque ? el("p", {class:"porque"}, [el("strong", {text:"Por qué te interesa: "}), n.porque]) : null,
      url ? el("a", {class:"btn", href:url, target:"_blank", rel:"noopener", text:yt && /youtube\.com/.test(url) ? "Ver en YouTube ↗" : "Leer la noticia ↗"}) : null
    ]);
    art.appendChild(yt ? el("div", {class:"cuerpo"}, [el("img", {src:"https://i.ytimg.com/vi/" + yt + "/mqdefault.jpg", alt:"", loading:"lazy"}), texto]) : texto);
    art.appendChild(comentarios(n));
    return art;
  }

  function pintarBlog(){
    var c = N.$("listaNoticias"); c.textContent = "";
    var todas = N.noticias(cursoActual);
    if(!todas.length){ c.appendChild(el("p", {class:"vacio", text:"Todavía no hay noticias."})); return; }
    var semanas = [], porClave = {};
    todas.forEach(function(n){
      var l = N.lunes(n.fecha), k = l ? l.toISOString().slice(0, 10) : "sin-fecha";
      if(!porClave[k]){ porClave[k] = {lunes:l, items:[]}; semanas.push(porClave[k]); }
      porClave[k].items.push(n);
    });
    semanas.forEach(function(s, i){
      var titulo = s.lunes ? N.textoSemana(s.lunes) : "Otras noticias";
      var cont = el("div");
      s.items.forEach(function(n){ cont.appendChild(entradaBlog(n)); });
      if(i === 0){
        c.appendChild(el("h3", {class:"semana", text:titulo + " · " + s.items.length + (s.items.length === 1 ? " noticia" : " noticias")}));
        c.appendChild(cont);
        if(semanas.length > 1) c.appendChild(el("h3", {class:"semana", text:"Archivo: semanas anteriores"}));
      } else {
        c.appendChild(el("details", {class:"unidad semana-archivo"}, [el("summary", null, [titulo, el("span", {class:"num", text:s.items.length + (s.items.length === 1 ? " noticia" : " noticias")})]), el("div", {class:"lista-semana"}, [cont])]));
      }
    });
    var act = (window.AULA_NOTICIAS || {}).actualizado;
    if(act) N.$("blogActualizado").textContent = "Actualizado el " + N.fecha(act);
  }

  function experiencias(curso){
    return ((window.AULA_COMUNIDAD || {}).publicaciones || []).filter(function(p){
      return p.tipo === "experiencia" && (!curso || p.cursos.indexOf("todos") >= 0 || p.cursos.indexOf(curso) >= 0);
    }).sort(function(a, b){ return String(b.fecha).localeCompare(String(a.fecha)); });
  }

  function firmaTexto(f){ return f ? f : "Anónimo"; }

  function publicacion(p){
    var url = N.urlSegura(p.url), yt = N.youtubeId(p.url);
    var art = el("article", {class:"pub", id:p.id});
    var texto = el("div", null, [
      el("p", {class:"antetitulo", text:p.categoria || (p.tipo === "experiencia" ? "Probado por vosotros" : "")}),
      el("h3", {text:p.titulo}),
      p.texto ? el("p", {text:p.texto}) : null,
      el("p", {class:"meta", text:(p.tipo === "experiencia" ? firmaTexto(p.firma) + " · " : "") + N.fecha(p.fecha)}),
      url ? el("a", {class:"btn", href:url, target:"_blank", rel:"noopener", text:yt ? "Ver en YouTube ↗" : "Abrir enlace ↗"}) : null,
      url && p.aviso ? el("p", {class:"nota", text:"⚠ " + p.aviso}) : null
    ]);
    art.appendChild(yt ? el("div", {class:"cuerpo"}, [el("img", {src:"https://i.ytimg.com/vi/" + yt + "/mqdefault.jpg", alt:"", loading:"lazy"}), texto]) : texto);
    art.appendChild(comentarios(p));
    return art;
  }

  function pintar(){
    var exps = experiencias(cursoActual), deOtros = !exps.length && cursoActual ? experiencias("") : [];
    var ce = N.$("listaExperiencias");
    ce.textContent = "";
    pintarBlog();
    pintarVideos();
    if(!exps.length && !deOtros.length) ce.appendChild(el("p", {class:"vacio", text:"Aún no hay experiencias publicadas. ¡Puedes ser la primera persona en compartir la tuya!"}));
    /* Si el curso elegido aún no tiene ninguna, se enseñan las de los demás: así la sección no sale vacía */
    if(deOtros.length) ce.appendChild(el("p", {class:"nota de-otros", text:"De tu curso aún no hay ninguna. Mira lo que han probado en otros cursos:"}));
    exps.concat(deOtros).forEach(function(p){ ce.appendChild(publicacion(p)); });
  }

  function err(id, t){ var m = N.$(id); m.textContent = t; m.className = "msg err"; m.hidden = false; }

  function firmaDe(prefijo){
    var autoriza = N.$(prefijo + "Autorizo").checked, firma = N.limpiarTexto(N.$(prefijo + "Firma").value, 60);
    return autoriza && firma ? firma : "";
  }

  function abrirComentario(p){
    pubActual = p;
    N.$("comPara").textContent = p.titulo;
    N.$("comTexto").value = ""; N.$("comFirma").value = ""; N.$("comAutorizo").checked = false;
    N.$("comMsg").hidden = true;
    N.$("dlgComentar").showModal();
    N.$("comTexto").focus();
  }

  function enviarComentario(ev){
    ev.preventDefault();
    if(!N.correoListo()){ err("comMsg", "Tu profesora todavía no ha configurado el correo de envío. Inténtalo más adelante."); return; }
    var texto = N.limpiarTexto(N.$("comTexto").value);
    if(texto.length < 3){ err("comMsg", "Escribe tu comentario."); return; }
    if(N.datosPersonales(texto)){ err("comMsg", "Parece que hay un correo o un teléfono en el comentario. Quítalo: esto se puede publicar."); return; }
    var firma = firmaDe("com");
    var c = N.prepararCorreo("[Aula NOVA] Comentario · " + pubActual.titulo.slice(0, 60), [
      "Comentario para: " + pubActual.titulo, "", texto, "",
      firma ? "Firma autorizada: " + firma : "Publicar como: Anónimo"
    ], {tipo:"comentario", ref:pubActual.id, curso:cursoActual, texto:texto, firma:firma});
    N.$("dlgComentar").close();
    N.mostrarEnvio(c);
  }

  function marcar(ids, mal){ ids.forEach(function(id){ var e = N.$(id); if(mal) e.setAttribute("aria-invalid", "true"); else e.removeAttribute("aria-invalid"); }); }

  function enviarExperiencia(ev){
    ev.preventDefault();
    if(!N.correoListo()){ err("expMsg", "Tu profesora todavía no ha configurado el correo de envío. Inténtalo más adelante."); return; }
    var curso = N.$("expCurso").value, modulo = N.limpiarTexto(N.$("expModulo").value, 80);
    var que = N.limpiarTexto(N.$("expQue").value, 120), como = N.limpiarTexto(N.$("expComo").value);
    var enlace = N.limpiarTexto(N.$("expEnlace").value, 300);
    marcar(["expCurso", "expQue", "expComo"], false);
    var falta = [];
    if(!curso) falta.push(["expCurso", "elige tu curso"]);
    if(!que) falta.push(["expQue", "escribe qué has probado (una app, una web, una forma de estudiar…)"]);
    if(como.length < 10) falta.push(["expComo", como ? "cuenta un poco más cómo te ha funcionado (al menos 10 letras)" : "cuenta cómo te ha funcionado"]);
    if(falta.length){
      marcar(falta.map(function(f){ return f[0]; }), true);
      err("expMsg", "Te falta: " + falta.map(function(f){ return f[1]; }).join("; ") + ".");
      N.$(falta[0][0]).focus();
      return;
    }
    if(enlace && !N.urlSegura(enlace)){ err("expMsg", "El enlace debe empezar por https://"); return; }
    if(N.datosPersonales(que + " " + como)){ err("expMsg", "Parece que hay un correo o un teléfono en el texto. Quítalo: esto se puede publicar."); return; }
    var firma = firmaDe("exp");
    var c = N.prepararCorreo("[Aula NOVA] Experiencia · " + que.slice(0, 60), [
      "Curso: " + (N.curso(curso) || {nombre:curso}).nombre, "Módulo: " + (modulo || "—"),
      "Qué he probado: " + que, "", "Cómo me ha funcionado:", como, "", "Enlace: " + (enlace || "—"),
      firma ? "Firma autorizada: " + firma : "Publicar como: Anónimo"
    ], {tipo:"experiencia", curso:curso, modulo:modulo, titulo:que, texto:como, url:enlace, firma:firma});
    N.$("expMsg").hidden = true;
    N.mostrarEnvio(c);
  }

  document.addEventListener("DOMContentLoaded", function(){
    var pc = N.param("curso");
    cursoActual = N.curso(pc) ? pc : "";
    var sel = N.$("expCurso"), filtro = N.$("filtroCurso");
    N.cursos().forEach(function(c){
      sel.appendChild(el("option", {value:c.id, text:c.nombre}));
      filtro.appendChild(el("option", {value:c.id, text:c.nombre}));
    });
    sel.value = cursoActual; filtro.value = cursoActual;
    if(cursoActual){
      var cur = N.curso(cursoActual);
      N.$("volverAula").href = "aula.html?curso=" + cursoActual; N.$("volverAula").hidden = false;
      N.$("volverAula").textContent = "← Volver a " + cur.titulo.toLowerCase().replace("tu aula", "tu aula");
    }
    filtro.addEventListener("change", function(){
      cursoActual = filtro.value;
      history.replaceState(null, "", cursoActual ? "?curso=" + cursoActual : location.pathname);
      pintar();
    });
    if(!N.correoListo()) N.$("avisoCorreo").hidden = false;
    pintar();
    N.contador(N.$("expComo"), N.$("expCont"));
    N.contador(N.$("comTexto"), N.$("comCont"));
    N.$("formExp").addEventListener("submit", enviarExperiencia);
    ["expCurso", "expQue", "expComo"].forEach(function(id){
      N.$(id).addEventListener("input", function(){ N.$(id).removeAttribute("aria-invalid"); });
      N.$(id).addEventListener("change", function(){ N.$(id).removeAttribute("aria-invalid"); });
    });
    N.$("formCom").addEventListener("submit", enviarComentario);
    N.$("comCancelar").addEventListener("click", function(){ N.$("dlgComentar").close(); });
    if(location.hash === "#comparte") setTimeout(function(){ N.$("comparte").scrollIntoView(); }, 50);
  });
})();
