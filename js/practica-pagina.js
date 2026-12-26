/* Aula NOVA · página de práctica.
   practica.html?curso=dam              → lista de retos y juegos del curso
   practica.html?curso=dam&reto=reto-bd → reto integrador paso a paso
   practica.html?curso=dam&juego=sql-bd → juego
   practica.html?curso=dam&extra=extra-bd-1 → ejercicios adicionales («Practica más») */
(function(){
  "use strict";
  var N = window.NOVA, el = N.el, P = N.Practica;
  var RETOS = window.AULA_RETOS || {}, JUEGOS = window.AULA_JUEGOS || [], EXTRA = window.AULA_EXTRA || {}, BD = window.AULA_BD || {};

  function modulosDe(curso){ return curso.modulos.map(function(m){ return m.nombre; }); }
  function colorModulo(curso, nombre){ var m = curso.modulos.filter(function(x){ return x.nombre === nombre; })[0]; return m ? m.color : curso.color; }
  function retoPorId(id){ var r = null; Object.keys(RETOS).forEach(function(k){ if(RETOS[k].id === id){ r = RETOS[k]; r._modulo = k; } }); return r; }
  function extraPorId(id){ var r = null; Object.keys(EXTRA).forEach(function(k){ EXTRA[k].forEach(function(x){ if(x.id === id){ r = x; r._modulo = k; r._extra = true; } }); }); return r; }
  function juegoPorId(id){ return JUEGOS.filter(function(j){ return j.id === id; })[0] || null; }
  function url(curso, extra){ return "practica.html?curso=" + curso.id + (extra || ""); }
  function migas(curso, partes){
    var m = N.$("migas"); m.textContent = "";
    m.appendChild(el("a", {href:"aula.html?curso=" + curso.id, text:"← " + curso.titulo}));
    if(partes){ m.appendChild(document.createTextNode(" · ")); m.appendChild(el("a", {href:url(curso), text:"Retos y juegos"})); }
  }

  /* ---------- Lista ---------- */
  function pintarLista(curso, cont){
    migas(curso, false);
    cont.appendChild(el("section", {class:"cab-practica"}, [
      el("p", {class:"antetitulo", text:curso.nombre}),
      el("h1", {text:"Retos y juegos"}),
      el("p", {class:"nota", text:"Los retos recorren todo lo visto en el módulo con un mismo caso. Los juegos sirven para coger soltura. Son voluntarios y no cuentan para nota."})
    ]));
    JUEGOS.filter(function(j){ return j.tipo === "aventura" && j.modulos.some(function(m){ return modulosDe(curso).indexOf(m) >= 0; }); }).forEach(function(j){
      cont.appendChild(el("a", {class:"card juego destacado", href:"aventura.html?curso=" + curso.id}, [
        el("p", {class:"antetitulo", text:(j.icono || "🎮") + " Aventura 3D"}), el("h3", {text:j.titulo}), el("p", {text:j.descripcion})
      ]));
    });
    modulosDe(curso).forEach(function(mod){
      var sec = el("section", {class:"modulo", style:"--c:" + colorModulo(curso, mod)});
      sec.appendChild(el("h2", {text:mod}));
      var g = el("div", {class:"grid"});
      var r = RETOS[mod];
      if(r){
        var hechos = (P.leer("reto:" + r.id) || []).length;
        g.appendChild(el("a", {class:"card juego reto", href:url(curso, "&reto=" + r.id)}, [
          el("p", {class:"antetitulo", text:"🧩 Reto integrador"}), el("h3", {text:r.titulo}), el("p", {text:r.intro}),
          el("span", {class:"nota", text:hechos ? hechos + " de " + r.pasos.length + " pasos resueltos" : r.pasos.length + " pasos"})
        ]));
      }
      JUEGOS.filter(function(j){ return j.modulos.indexOf(mod) >= 0 && j.tipo !== "aventura"; }).forEach(function(j){
        var rec = P.leer("record:" + j.id);
        var ext = j.tipo === "externo";
        g.appendChild(el("a", {class:"card juego" + (j.tipo === "aventura" ? " destacado" : ""), href:ext ? j.url : j.tipo === "aventura" ? "aventura.html?curso=" + curso.id : url(curso, "&juego=" + j.id), target:ext ? "_blank" : null, rel:ext ? "noopener" : null}, [
          el("p", {class:"antetitulo", text:(j.icono || "🎮") + (ext ? " Juego del departamento" : j.tipo === "aventura" ? " Aventura 3D" : " Juego")}), el("h3", {text:j.titulo}), el("p", {text:j.descripcion}),
          rec ? el("span", {class:"nota", text:"Tu récord: " + rec + " puntos"}) : null
        ])); 
      });
      sec.appendChild(g);
      if(EXTRA[mod]) pintarExtras(curso, mod, sec);
      cont.appendChild(sec);
    });
  }

  /* ---------- Practica más ---------- */
  function pintarExtras(curso, mod, sec){
    sec.appendChild(el("h3", {class:"tit-extra", id:"practica-mas", text:"➕ Practica más"}));
    sec.appendChild(el("p", {class:"nota", text:"Ejercicios adicionales para quien quiera seguir. Son voluntarios: no se entregan y no cuentan para nota."}));
    var g = el("div", {class:"grid"});
    EXTRA[mod].forEach(function(x){
      var hechos = (P.leer("extra:" + x.id) || []).length;
      g.appendChild(el("a", {class:"card juego", href:url(curso, "&extra=" + x.id)}, [
        el("p", {class:"antetitulo", text:"Voluntario · " + x.nivel}), el("h3", {text:x.titulo}), el("p", {text:x.intro}),
        el("span", {class:"nota", text:hechos ? hechos + " de " + x.pasos.length + " ejercicios resueltos" : x.pasos.length + " ejercicios"})
      ]));
    });
    sec.appendChild(g);
  }

  /* ---------- Reto ---------- */
  function pintarReto(curso, reto, cont){
    migas(curso, true);
    document.title = reto.titulo + " · Aula NOVA";
    var extra = !!reto._extra, clave = (extra ? "extra:" : "reto:") + reto.id, resueltos = P.leer(clave) || [];
    var actual = 0;
    for(var i = 0; i < reto.pasos.length; i++){ if(resueltos.indexOf(i) < 0){ actual = i; break; } }
    cont.style.setProperty("--c", colorModulo(curso, reto._modulo));
    cont.appendChild(el("section", {class:"cab-practica"}, [
      el("p", {class:"antetitulo", text:extra ? "➕ Practica más · " + reto.nivel + " · Voluntario, sin nota" : "🧩 Reto integrador · " + reto._modulo}), el("h1", {text:reto.titulo}), el("p", {text:reto.intro})
    ]));
    var barra = el("div", {class:"progreso", role:"progressbar", "aria-label":extra ? "Progreso de los ejercicios" : "Progreso del reto", "aria-valuemin":"0", "aria-valuemax":String(reto.pasos.length)}, [el("span")]);
    var nav = el("ol", {class:"pasos-nav", "aria-label":extra ? "Ejercicios" : "Pasos del reto"});
    var zona = el("section", {class:"paso card", "aria-live":"polite"});
    var pie = el("div", {class:"acc-reto"});
    var fin = el("section", {class:"card fin", hidden:"hidden"});
    cont.appendChild(barra); cont.appendChild(nav); cont.appendChild(zona); cont.appendChild(pie); cont.appendChild(fin);

    function actualizar(){
      barra.firstChild.style.width = (100 * resueltos.length / reto.pasos.length) + "%";
      barra.setAttribute("aria-valuenow", String(resueltos.length));
      nav.textContent = "";
      reto.pasos.forEach(function(p, k){
        nav.appendChild(el("li", null, [el("button", {type:"button", class:"btn mini" + (resueltos.indexOf(k) >= 0 ? " hecho" : "") + (k === actual ? " actual" : ""),
          "aria-current":k === actual ? "step" : null, "aria-label":(extra ? "Ejercicio " : "Paso ") + (k + 1) + (resueltos.indexOf(k) >= 0 ? ", resuelto" : ""), text:String(k + 1),
          onclick:function(){ ir(k); }})]));
      });
      if(resueltos.length === reto.pasos.length){
        fin.hidden = false; fin.textContent = "";
        fin.appendChild(el("h2", {text:extra ? "🏁 ¡Has terminado!" : "🏁 ¡Reto completado!"}));
        fin.appendChild(el("p", {text:extra ? "Has resuelto los " + reto.pasos.length + " ejercicios de este nivel." : "Has recorrido todo lo visto en " + reto._modulo + "."}));
        if(reto.sinAyuda) fin.appendChild(el("p", null, [el("strong", {text:"Y ahora, sin ayuda: "}), reto.sinAyuda]));
        fin.appendChild(el("button", {type:"button", class:"btn", text:"Empezar de nuevo", onclick:function(){ resueltos = []; P.guardar(clave, resueltos); fin.hidden = true; ir(0); }}));
      }
    }
    function ir(k){
      actual = k;
      var div = el("div");
      zona.textContent = "";
      zona.appendChild(el("p", {class:"nota", text:(extra ? "Ejercicio " : "Paso ") + (k + 1) + " de " + reto.pasos.length}));
      zona.appendChild(div);
      P.pintarPaso(div, reto.pasos[k], {bd:BD, alAcertar:function(){
        if(resueltos.indexOf(k) < 0){ resueltos.push(k); P.guardar(clave, resueltos); }
        actualizar(); sig.focus();
      }});
      pie.textContent = "";
      pie.appendChild(el("button", {type:"button", class:"btn", text:"← Anterior", disabled:k === 0 ? "disabled" : null, onclick:function(){ ir(k - 1); }}));
      var sig = el("button", {type:"button", class:"btn prim", text:k === reto.pasos.length - 1 ? "Ver resumen" : "Siguiente →", onclick:function(){
        if(k < reto.pasos.length - 1) ir(k + 1); else fin.scrollIntoView({behavior:"smooth"});
      }});
      pie.appendChild(sig);
      actualizar();
    }
    ir(actual);
  }

  /* ---------- Juego en serie (contrarreloj / quiz) ---------- */
  function pasosDe(j){
    if(j.desdeReto){
      var r = RETOS[j.desdeReto];
      return r ? r.pasos.filter(function(p){ return j.tiposReto.indexOf(p.tipo) >= 0; }) : [];
    }
    return j.cronometro === "pregunta" ? P.barajar(j.pasos) : j.pasos;
  }
  function pintarSerie(curso, j, cont){
    var pasos = pasosDe(j), k = 0, puntos = 0, racha = 0, mejorRacha = 0, aciertos = 0, fallos = 0, inicio = 0, reloj = null, restante = 0;
    var marcador = el("div", {class:"marcador", "aria-live":"off"});
    var zona = el("section", {class:"paso card"});
    var pie = el("div", {class:"acc-reto"});
    cont.appendChild(marcador); cont.appendChild(zona); cont.appendChild(pie);
    function pintarMarcador(){
      var t = j.cronometro === "total" ? Math.floor((Date.now() - inicio) / 1000) + " s" : restante + " s";
      marcador.textContent = "";
      [["Pregunta", (Math.min(k + 1, pasos.length)) + "/" + pasos.length], ["Puntos", puntos], ["Racha", racha ? "🔥 " + racha : "0"], [j.cronometro === "total" ? "Tiempo" : "Quedan", t]].forEach(function(x){
        marcador.appendChild(el("div", null, [el("span", {class:"nota", text:x[0]}), el("strong", {text:String(x[1])})]));
      });
      if(j.cronometro !== "total") marcador.lastChild.classList.toggle("urgente", restante <= 5);
    }
    function parar(){ if(reloj){ clearInterval(reloj); reloj = null; } }
    function siguiente(){
      parar(); k++;
      if(k >= pasos.length) return terminar();
      paso();
    }
    function paso(){
      var acertado = false, fallosPaso = 0;
      zona.textContent = ""; pie.textContent = "";
      var div = el("div"); zona.appendChild(div);
      var sig = el("button", {type:"button", class:"btn prim", text:k === pasos.length - 1 ? "Terminar" : "Siguiente →", onclick:siguiente});
      var saltar = el("button", {type:"button", class:"btn", text:"Saltar", onclick:function(){ racha = 0; fallos++; siguiente(); }});
      pie.appendChild(saltar);
      var ctrl = P.pintarPaso(div, pasos[k], {bd:BD,
        alAcertar:function(){
          if(acertado) return; acertado = true; aciertos++; racha++; mejorRacha = Math.max(mejorRacha, racha);
          var base = j.cronometro === "pregunta" ? 50 + restante * 5 : 100;
          puntos += Math.max(10, base - fallosPaso * 20) + (racha >= 3 ? 20 : 0);
          parar(); pintarMarcador(); pie.textContent = ""; pie.appendChild(sig); sig.focus();
        },
        alFallar:function(){ fallosPaso++; racha = 0; pintarMarcador(); }
      });
      if(j.cronometro === "pregunta"){
        restante = j.segundos || 20;
        reloj = setInterval(function(){
          restante--; pintarMarcador();
          if(restante <= 0 && !ctrl.resuelto()){
            parar(); racha = 0; fallos++;
            Array.prototype.forEach.call(div.querySelectorAll("button"), function(b){ b.disabled = true; });
            var p = pasos[k];
            div.appendChild(el("p", {class:"fb err", text:"⏰ Se acabó el tiempo." + (p.tipo === "test" ? " Era: " + p.opciones[p.correcta] : "")}));
            pie.textContent = ""; pie.appendChild(sig); sig.focus();
          }
        }, 1000);
      }
      pintarMarcador();
    }
    function terminar(){
      parar();
      var seg = Math.floor((Date.now() - inicio) / 1000);
      if(j.cronometro === "total") puntos += Math.max(0, pasos.length * 30 - seg);
      var rec = P.leer("record:" + j.id) || 0, nuevo = puntos > rec;
      if(nuevo) P.guardar("record:" + j.id, puntos);
      marcador.textContent = ""; pie.textContent = ""; zona.textContent = "";
      zona.appendChild(el("h2", {text:nuevo ? "🏆 ¡Nuevo récord!" : "🏁 Fin de la partida"}));
      zona.appendChild(el("p", {class:"gran", text:puntos + " puntos"}));
      zona.appendChild(el("p", {text:aciertos + " de " + pasos.length + " aciertos · mejor racha " + mejorRacha + " · " + seg + " s" + (rec && !nuevo ? " · tu récord: " + rec : "")}));
      zona.appendChild(el("div", {class:"acc-reto"}, [
        el("button", {type:"button", class:"btn prim", text:"Jugar otra vez", onclick:empezar}),
        el("a", {class:"btn", href:url(curso), text:"Otros retos y juegos"})
      ]));
    }
    function empezar(){
      pasos = pasosDe(j); k = 0; puntos = 0; racha = 0; mejorRacha = 0; aciertos = 0; fallos = 0; inicio = Date.now();
      paso();
    }
    zona.appendChild(el("p", {text:j.cronometro === "total"
      ? pasos.length + " pasos seguidos. Cada acierto suma 100 puntos (menos si fallas antes) y al final hay bonus por rapidez."
      : pasos.length + " preguntas de " + (j.segundos || 20) + " segundos. Cuanto antes aciertes, más puntos. Tres seguidas dan bonus de racha."}));
    var rec = P.leer("record:" + j.id);
    if(rec) zona.appendChild(el("p", {class:"nota", text:"Tu récord en este dispositivo: " + rec + " puntos."}));
    zona.appendChild(el("button", {type:"button", class:"btn prim", text:"▶ Empezar", onclick:empezar}));
    if(j.bd) P.cargarSQL();
  }

  /* ---------- Cazaselectores ---------- */
  function pintarSelectores(curso, j, cont){
    var niveles = window.AULA_SELECTORES || [], hechos = P.leer("selectores") || [], n = 0;
    for(var i = 0; i < niveles.length; i++){ if(hechos.indexOf(i) < 0){ n = i; break; } }
    var nav = el("ol", {class:"pasos-nav", "aria-label":"Niveles"});
    var zona = el("section", {class:"paso card"});
    cont.appendChild(nav); cont.appendChild(zona);
    function pintarNav(){
      nav.textContent = "";
      niveles.forEach(function(lv, k){
        var b = el("button", {type:"button", class:"btn mini" + (hechos.indexOf(k) >= 0 ? " hecho" : "") + (k === n ? " actual" : ""), text:String(k + 1), "aria-label":"Nivel " + (k + 1) + (hechos.indexOf(k) >= 0 ? ", superado" : ""), onclick:function(){ nivel(k); }});
        if(k === n) b.setAttribute("aria-current", "step");
        nav.appendChild(el("li", null, [b]));
      });
    }
    function etiqueta(e){
      var t = "<" + e.tagName.toLowerCase();
      Array.prototype.forEach.call(e.attributes, function(a){ t += " " + a.name + (a.value ? "=\"" + a.value + "\"" : ""); });
      return t + ">";
    }
    function nivel(k){
      n = k; pintarNav();
      var lv = niveles[k];
      var doc = new DOMParser().parseFromString("<!doctype html><body>" + lv.html + "</body>", "text/html");
      var mapa = new Map();
      function ficha(e){
        var f = el("div", {class:"tesela"});
        f.appendChild(el("code", {class:"etq", text:etiqueta(e)}));
        var propio = Array.prototype.filter.call(e.childNodes, function(c){ return c.nodeType === 3 && c.textContent.trim(); }).map(function(c){ return c.textContent.trim(); }).join(" ");
        if(propio) f.appendChild(el("span", {class:"txt", text:propio}));
        var hijos = el("div", {class:"hijos"});
        Array.prototype.forEach.call(e.children, function(c){ hijos.appendChild(ficha(c)); });
        if(hijos.childNodes.length) f.appendChild(hijos);
        mapa.set(e, f);
        return f;
      }
      var mesa = el("div", {class:"mesa"});
      Array.prototype.forEach.call(doc.body.children, function(c){ mesa.appendChild(ficha(c)); });
      var objetivo = Array.prototype.slice.call(doc.body.querySelectorAll(lv.objetivo));
      objetivo.forEach(function(e){ mapa.get(e).classList.add("diana"); });
      var inp = el("input", {type:"text", class:"codigo una", spellcheck:"false", autocapitalize:"off", autocomplete:"off", "aria-label":"Tu selector CSS", placeholder:"Escribe tu selector…"});
      var fb = el("p", {class:"fb", "aria-live":"polite"});
      function probar(){
        mapa.forEach(function(f){ f.classList.remove("cazada", "erronea"); });
        var sel = inp.value.trim(), lista;
        if(!sel){ fb.className = "fb err"; fb.textContent = "✘ Escribe un selector."; return; }
        try{ lista = Array.prototype.slice.call(doc.body.querySelectorAll(sel)); }
        catch(e){ fb.className = "fb err"; fb.textContent = "✘ Ese selector no es válido en CSS."; return; }
        lista.forEach(function(e){ var f = mapa.get(e); if(f) f.classList.add(objetivo.indexOf(e) >= 0 ? "cazada" : "erronea"); });
        var sobran = lista.filter(function(e){ return objetivo.indexOf(e) < 0; }).length;
        var faltan = objetivo.filter(function(e){ return lista.indexOf(e) < 0; }).length;
        if(!sobran && !faltan){
          fb.className = "fb ok"; fb.textContent = "✔ ¡Atrapados todos! ";
          if(hechos.indexOf(k) < 0){ hechos.push(k); P.guardar("selectores", hechos); pintarNav(); }
          if(k < niveles.length - 1) fb.appendChild(el("button", {type:"button", class:"btn prim", text:"Siguiente nivel →", onclick:function(){ nivel(k + 1); }}));
          else fb.appendChild(el("strong", {text:hechos.length === niveles.length ? "🏆 ¡Has superado los " + niveles.length + " niveles!" : "Último nivel superado. Te quedan " + (niveles.length - hechos.length) + " por resolver."}));
        } else {
          fb.className = "fb err";
          fb.textContent = "✘ " + (faltan ? "Te faltan " + faltan + ". " : "") + (sobran ? "Atrapas " + sobran + " que no debías (en rojo)." : "");
        }
      }
      inp.addEventListener("keydown", function(ev){ if(ev.key === "Enter"){ ev.preventDefault(); probar(); } });
      zona.textContent = "";
      zona.appendChild(el("p", {class:"antetitulo", text:"Nivel " + (k + 1) + " de " + niveles.length + " · " + lv.titulo}));
      zona.appendChild(el("h3", {class:"enunciado", text:"Atrapa los " + objetivo.length + " elementos que parpadean."}));
      zona.appendChild(mesa);
      zona.appendChild(el("details", {class:"esquema"}, [el("summary", {text:"Ver el HTML"}), el("pre", {class:"pre", text:lv.html.replace(/></g, ">\n<")})]));
      zona.appendChild(el("div", {class:"acc-paso fila-sel"}, [inp, el("button", {type:"button", class:"btn prim", text:"Probar", onclick:probar})]));
      zona.appendChild(el("details", {class:"pista"}, [el("summary", {text:"💡 Pista"}), el("p", {text:lv.pista})]));
      zona.appendChild(fb);
      inp.focus();
    }
    nivel(n);
  }

  function pintarJuego(curso, j, cont){
    migas(curso, true);
    document.title = j.titulo + " · Aula NOVA";
    cont.appendChild(el("section", {class:"cab-practica"}, [el("p", {class:"antetitulo", text:(j.icono || "🎮") + " Juego · " + j.modulos.join(" / ")}), el("h1", {text:j.titulo}), el("p", {text:j.descripcion})]));
    if(j.tipo === "selectores") pintarSelectores(curso, j, cont);
    else if(j.tipo === "serie") pintarSerie(curso, j, cont);
    else if(j.tipo === "aventura") cont.appendChild(el("a", {class:"btn prim", href:"aventura.html?curso=" + curso.id, text:"Entrar en la estación →"}));
    else if(j.tipo === "externo") cont.appendChild(el("a", {class:"btn prim", href:j.url, target:"_blank", rel:"noopener", text:"Abrir el juego ↗"}));
  }

  document.addEventListener("DOMContentLoaded", function(){
    var curso = N.curso(N.param("curso"));
    if(!curso){ location.replace("index.html"); return; }
    document.documentElement.style.setProperty("--c", curso.color);
    var nav = document.querySelector('.top nav a[data-curso="' + curso.id + '"]'); if(nav) nav.setAttribute("aria-current", "page");
    var cont = N.$("practica"), mods = modulosDe(curso);
    var reto = N.param("reto") && retoPorId(N.param("reto"));
    var juego = N.param("juego") && juegoPorId(N.param("juego"));
    var extra = N.param("extra") && extraPorId(N.param("extra"));
    if(extra && mods.indexOf(extra._modulo) >= 0) pintarReto(curso, extra, cont);
    else if(reto && mods.indexOf(reto._modulo) >= 0) pintarReto(curso, reto, cont);
    else if(juego && juego.modulos.some(function(m){ return mods.indexOf(m) >= 0; })) pintarJuego(curso, juego, cont);
    else {
      pintarLista(curso, cont);
      if(location.hash === "#practica-mas" && N.$("practica-mas")) N.$("practica-mas").scrollIntoView();
    }
  });
})();
