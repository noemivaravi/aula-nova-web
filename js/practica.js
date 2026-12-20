/* Aula NOVA · motor de práctica: retos integradores y juegos.
   Todo se corrige en el navegador. No se envía nada; el progreso se guarda solo en este dispositivo. */
(function(){
  "use strict";
  var N = window.NOVA, el = N.el;
  var P = N.Practica = {};

  /* ---------- Progreso local ---------- */
  P.leer = function(clave){ try{ return JSON.parse(localStorage.getItem("aulaNova:" + clave) || "null"); }catch(e){ return null; } };
  P.guardar = function(clave, v){ try{ localStorage.setItem("aulaNova:" + clave, JSON.stringify(v)); }catch(e){} };

  /* ---------- SQL (sql.js, SQLite en el navegador) ---------- */
  var sqlPromesa = null;
  P.cargarSQL = function(){
    if(!sqlPromesa) sqlPromesa = window.initSqlJs ? window.initSqlJs({ locateFile:function(f){ return "vendor/sqljs/" + f; } }) : Promise.reject(new Error("sql.js no disponible"));
    return sqlPromesa;
  };
  /* Adapta lo básico de MySQL a SQLite para que el alumnado escriba como en clase */
  P.adaptar = function(q){
    return String(q || "")
      .replace(/\bAUTO_INCREMENT\b/gi, "")
      .replace(/\bUNSIGNED\b/gi, "")
      .replace(/\)\s*ENGINE\s*=\s*\w+[^;]*/gi, ")")
      .replace(/\bDEFAULT\s+CHARSET\s*=\s*\w+/gi, "");
  };
  P.nuevaBD = function(SQL, semilla){
    var db = new SQL.Database();
    db.exec("PRAGMA foreign_keys = ON;");
    if(semilla) db.exec(semilla);
    return db;
  };
  P.quitarComentarios = function(q){ return String(q || "").replace(/--[^\n]*/g, " ").replace(/\/\*[\s\S]*?\*\//g, " "); };
  /* Reglas de lo visto en clase */
  P.reglas = {
    bd: [
      [/\(\s*select\b/i, "Aún no usamos subconsultas: resuélvelo con una o varias tablas en el FROM."],
      [/\b(left|right|full|inner|cross|natural)\s+(outer\s+)?join\b|\bjoin\b/i, "Aún no usamos JOIN: pon las tablas en el FROM y la unión en el WHERE."],
      [/\bunion\b|\bwith\b/i, "Esa forma todavía no la hemos visto."]
    ],
    gbd: [
      [/\(\s*select\b/i, "Aún no usamos subconsultas."],
      [/\bjoin\b/i, "En este reto todo se resuelve con una sola tabla."],
      [/\bunion\b|\bwith\b/i, "Esa forma todavía no la hemos visto."]
    ]
  };
  P.validarConsulta = function(q, reglas){
    var limpio = P.quitarComentarios(q).trim().replace(/;\s*$/, "");
    if(!limpio) return {error:"Escribe una consulta."};
    if(/;/.test(limpio)) return {error:"Escribe una sola consulta."};
    if(!/^select\b/i.test(limpio)) return {error:"Aquí solo se piden consultas SELECT."};
    var r = P.reglas[reglas] || [];
    for(var i = 0; i < r.length; i++) if(r[i][0].test(limpio)) return {error:r[i][1]};
    return {sql:limpio};
  };
  P.ejecutar = function(db, q){
    var res = db.exec(q);
    return res.length ? res[0] : {columns:[], values:[]};
  };
  function normFila(f){ return f.map(function(v){ return typeof v === "number" ? Math.round(v * 100) / 100 : (v === null ? null : String(v)); }); }
  P.comparar = function(a, b, orden){
    if(a.columns.length !== b.columns.length) return "Devuelve " + a.columns.length + " columnas y se esperaban " + b.columns.length + ".";
    if(a.values.length !== b.values.length) return "Devuelve " + a.values.length + " filas y se esperaban " + b.values.length + ".";
    var fa = a.values.map(function(f){ return JSON.stringify(normFila(f)); }), fb = b.values.map(function(f){ return JSON.stringify(normFila(f)); });
    if(orden){
      for(var i = 0; i < fa.length; i++) if(fa[i] !== fb[i]) return "Las filas son correctas pero el orden no, o algún dato no coincide (fila " + (i + 1) + ").";
      return "";
    }
    if(fa.slice().sort().join("|") !== fb.slice().sort().join("|")) return "Mismo número de filas, pero algún dato no coincide.";
    return "";
  };
  P.tablaResultado = function(r, max){
    if(!r.columns.length) return el("p", {class:"nota", text:"La consulta no devuelve filas."});
    var t = el("table", {class:"res"}), h = el("tr");
    r.columns.forEach(function(c){ h.appendChild(el("th", {text:c})); });
    t.appendChild(el("thead", null, [h]));
    var b = el("tbody");
    r.values.slice(0, max || 30).forEach(function(f){
      var tr = el("tr"); f.forEach(function(v){ tr.appendChild(el("td", {text:v === null ? "NULL" : String(v)})); }); b.appendChild(tr);
    });
    t.appendChild(b);
    var w = el("div", {class:"tabla-res"}, [t]);
    if(r.values.length > (max || 30)) w.appendChild(el("p", {class:"nota", text:"… y " + (r.values.length - (max || 30)) + " filas más."}));
    return w;
  };
  P.esquema = function(db){
    var tablas = P.ejecutar(db, "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name").values.map(function(f){ return f[0]; });
    return tablas.map(function(t){
      var cols = P.ejecutar(db, "PRAGMA table_info(" + JSON.stringify(t) + ")").values;
      return {tabla:t, columnas:cols.map(function(c){ return {nombre:c[1], tipo:c[2], notnull:!!c[3], pk:c[5]}; })};
    });
  };
  P.pintarEsquema = function(db){
    var d = el("details", {class:"esquema"}, [el("summary", {text:"Ver las tablas de la base de datos"})]);
    P.esquema(db).forEach(function(t){
      var n = P.ejecutar(db, "SELECT COUNT(*) FROM " + JSON.stringify(t.tabla)).values[0][0];
      d.appendChild(el("p", null, [el("strong", {text:t.tabla}), " (" + n + " filas): " + t.columnas.map(function(c){ return c.nombre + (c.pk ? " 🔑" : ""); }).join(", ")]));
    });
    return d;
  };
  /* Comprueba la estructura creada por el alumno */
  P.comprobarDDL = function(db, checks){
    var esquema = {}; P.esquema(db).forEach(function(t){ esquema[t.tabla.toLowerCase()] = t; });
    for(var i = 0; i < checks.length; i++){
      var c = checks[i], t = esquema[c.tabla.toLowerCase()];
      if(!t) return "No encuentro la tabla " + c.tabla + ".";
      var cols = {}; t.columnas.forEach(function(x){ cols[x.nombre.toLowerCase()] = x; });
      var faltan = (c.columnas || []).filter(function(x){ return !cols[x.toLowerCase()]; });
      if(faltan.length) return "En " + c.tabla + " faltan columnas: " + faltan.join(", ") + ".";
      var pk = t.columnas.filter(function(x){ return x.pk; }).map(function(x){ return x.nombre.toLowerCase(); }).sort().join(",");
      if(c.pk && pk !== c.pk.map(function(x){ return x.toLowerCase(); }).sort().join(",")) return "Revisa la clave primaria de " + c.tabla + ".";
      var nn = (c.notnull || []).filter(function(x){ return !cols[x.toLowerCase()].notnull && !cols[x.toLowerCase()].pk; });
      if(nn.length) return "En " + c.tabla + ", " + nn.join(", ") + " no puede quedar vacío (NOT NULL).";
      if(c.fk){
        var fks = P.ejecutar(db, "PRAGMA foreign_key_list(" + JSON.stringify(t.tabla) + ")").values.map(function(f){ return (f[3] + ">" + f[2]).toLowerCase(); });
        for(var k = 0; k < c.fk.length; k++){
          if(fks.indexOf((c.fk[k].col + ">" + c.fk[k].tabla).toLowerCase()) < 0) return "Falta la clave ajena de " + c.tabla + "." + c.fk[k].col + " hacia " + c.fk[k].tabla + ".";
        }
      }
      if(c.unique){
        var idx = P.ejecutar(db, "PRAGMA index_list(" + JSON.stringify(t.tabla) + ")").values.filter(function(f){ return f[2]; });
        var unicas = idx.map(function(f){ return P.ejecutar(db, "PRAGMA index_info(" + JSON.stringify(f[1]) + ")").values.map(function(x){ return String(x[2]).toLowerCase(); }).join(","); });
        for(var u = 0; u < c.unique.length; u++) if(unicas.indexOf(c.unique[u].toLowerCase()) < 0) return "En " + c.tabla + ", " + c.unique[u] + " debe ser único (UNIQUE).";
      }
      if(c.filas !== undefined){
        var n = P.ejecutar(db, "SELECT COUNT(*) FROM " + JSON.stringify(t.tabla)).values[0][0];
        if(n < c.filas) return "La tabla " + c.tabla + " debería tener al menos " + c.filas + " filas y tiene " + n + ".";
      }
    }
    return "";
  };

  /* ---------- CSS en un marco aislado ---------- */
  P.marcoCSS = function(html, css, ancho){
    var f = el("iframe", {class:"marco-css", title:"Vista previa", sandbox:"allow-same-origin"});
    f.srcdoc = "<!doctype html><html><head><meta charset='utf-8'><style>body{margin:0;font-family:system-ui,sans-serif;font-size:14px}*{box-sizing:border-box}</style><style id='alumno'></style></head><body>" + html + "</body></html>";
    if(ancho) f.style.width = ancho + "px";
    f.addEventListener("load", function(){ f.contentDocument.getElementById("alumno").textContent = css || ""; });
    return f;
  };
  P.ponerCSS = function(f, css){ if(f.contentDocument && f.contentDocument.getElementById("alumno")) f.contentDocument.getElementById("alumno").textContent = css; };
  function rects(doc, sel){ return Array.prototype.map.call(doc.querySelectorAll(sel), function(e){ return e.getBoundingClientRect(); }); }
  P.comprobarCSS = function(doc, checks){
    for(var i = 0; i < checks.length; i++){
      var c = checks[i], r = rects(doc, c.sel), cont = c.en ? doc.querySelector(c.en).getBoundingClientRect() : null;
      if(!r.length) return "No encuentro " + c.sel + ".";
      var ok = true;
      if(c.tipo === "fila") ok = r.every(function(x){ return Math.abs(x.top - r[0].top) < 2; });
      else if(c.tipo === "columna") ok = r.every(function(x, k){ return k === 0 || x.top >= r[k - 1].bottom - 1; });
      else if(c.tipo === "extremos"){
        var cs = doc.defaultView.getComputedStyle(doc.querySelector(c.en));
        var izq = cont.left + parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth), der = cont.right - parseFloat(cs.paddingRight) - parseFloat(cs.borderRightWidth);
        ok = Math.abs(r[0].left - izq) < 3 && Math.abs(r[r.length - 1].right - der) < 3;
      }
      else if(c.tipo === "centradoH") ok = r.every(function(x){ return Math.abs((x.left + x.right) / 2 - (cont.left + cont.right) / 2) < 3; });
      else if(c.tipo === "centradoV") ok = r.every(function(x){ return Math.abs((x.top + x.bottom) / 2 - (cont.top + cont.bottom) / 2) < 3; });
      else if(c.tipo === "varias-filas") ok = r.some(function(x){ return x.top > r[0].top + 2; });
      else if(c.tipo === "mismo-ancho") ok = r.every(function(x){ return Math.abs(x.width - r[0].width) < 2; });
      else if(c.tipo === "crece") ok = r[0].width > c.min;
      else if(c.tipo === "orden") ok = r.length > 1 && r[0].left > r[1].left;
      else if(c.tipo === "separacion") ok = r.length > 1 && (r[1].left - r[0].right >= c.min - 1 || r[1].top - r[0].bottom >= c.min - 1);
      else if(c.tipo === "estilo"){ var e = doc.querySelector(c.sel), v = doc.defaultView.getComputedStyle(e)[c.prop]; ok = c.valores.indexOf(v) >= 0; }
      if(!ok) return c.mensaje;
    }
    return "";
  };

  /* ---------- Pasos ---------- */
  function barajar(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  P.barajar = barajar;

  /* ctx: {bd: {nombre: semillaSQL}, alAcertar(), alFallar(), modoJuego} */
  P.pintarPaso = function(cont, paso, ctx){
    cont.textContent = "";
    var fb = el("p", {class:"fb", "aria-live":"polite"});
    var hecho = false;
    function bien(txt){
      fb.className = "fb ok"; fb.textContent = "✔ " + (txt || "¡Correcto!");
      if(paso.explica) fb.appendChild(el("span", {class:"explica", text:" " + paso.explica}));
      if(!hecho){ hecho = true; if(ctx.alAcertar) ctx.alAcertar(); }
    }
    function mal(txt){ fb.className = "fb err"; fb.textContent = "✘ " + txt; if(ctx.alFallar) ctx.alFallar(); }
    if(paso.tema) cont.appendChild(el("p", {class:"antetitulo", text:paso.tema}));
    cont.appendChild(el("h3", {class:"enunciado", text:paso.enunciado}));
    if(paso.contexto) cont.appendChild(el("p", {class:"contexto", text:paso.contexto}));
    var acciones = el("div", {class:"acc-paso"});

    if(paso.tipo === "test"){
      var ops = paso.opciones.map(function(t, i){ return {t:t, i:i}; });
      if(!paso.fijo) ops = barajar(ops);
      var g = el("div", {class:"opciones", role:"group", "aria-label":"Opciones"});
      ops.forEach(function(o){
        g.appendChild(el("button", {type:"button", class:"opcion", text:o.t, onclick:function(ev){
          if(hecho) return;
          if(o.i === paso.correcta){ ev.currentTarget.classList.add("acierto"); bien(); }
          else { ev.currentTarget.classList.add("fallo"); ev.currentTarget.disabled = true; mal(paso.porque && paso.porque[o.i] ? paso.porque[o.i] : "No es esa. Vuelve a pensarlo."); }
        }}));
      });
      cont.appendChild(g);
    }

    else if(paso.tipo === "clasifica"){
      var estado = {}, sel = null;
      var bandeja = el("div", {class:"bandeja"});
      var cajas = el("div", {class:"cajas"});
      var botonesItem = [];
      barajar(paso.items).forEach(function(it){
        var b = el("button", {type:"button", class:"ficha", text:it[0], "aria-pressed":"false", onclick:function(){
          if(hecho) return;
          botonesItem.forEach(function(x){ x.setAttribute("aria-pressed", "false"); });
          sel = it; b.setAttribute("aria-pressed", "true");
        }});
        b._it = it; botonesItem.push(b); bandeja.appendChild(b);
      });
      var zonas = {};
      paso.grupos.forEach(function(gname){
        var lista = el("div", {class:"lista"});
        var caja = el("div", {class:"caja"}, [el("button", {type:"button", class:"caja-tit", text:"⬇ " + gname, onclick:function(){
          if(!sel || hecho) return;
          var btn = botonesItem.filter(function(x){ return x._it === sel; })[0];
          estado[sel[0]] = gname; lista.appendChild(btn); btn.setAttribute("aria-pressed", "false"); btn.classList.remove("fallo"); sel = null;
        }}), lista]);
        zonas[gname] = lista; cajas.appendChild(caja);
      });
      cont.appendChild(el("p", {class:"nota", text:"Toca una tarjeta y después la caja donde va. Para moverla, tócala otra vez y elige otra caja."}));
      cont.appendChild(bandeja); cont.appendChild(cajas);
      acciones.appendChild(el("button", {type:"button", class:"btn prim", text:"Comprobar", onclick:function(){
        if(hecho) return;
        var sinColocar = paso.items.filter(function(it){ return !estado[it[0]]; }).length;
        if(sinColocar){ mal("Te quedan " + sinColocar + " tarjetas por colocar."); return; }
        var malas = 0;
        botonesItem.forEach(function(b){ var okk = estado[b._it[0]] === b._it[1]; b.classList.toggle("fallo", !okk); b.classList.toggle("acierto", okk); if(!okk) malas++; });
        if(malas) mal(malas + (malas === 1 ? " tarjeta está" : " tarjetas están") + " en la caja equivocada (marcadas en rojo). Muévelas."); else bien();
      }}));
    }

    else if(paso.tipo === "ordena"){
      var orden = barajar(paso.pasos.map(function(t, i){ return {t:t, i:i}; }));
      var ol = el("ol", {class:"ordena"});
      function pintarOrden(){
        ol.textContent = "";
        orden.forEach(function(o, k){
          ol.appendChild(el("li", null, [el("span", {text:o.t}), el("span", {class:"flechas"}, [
            el("button", {type:"button", class:"btn mini", "aria-label":"Subir", text:"▲", onclick:function(){ if(k > 0 && !hecho){ var t = orden[k - 1]; orden[k - 1] = orden[k]; orden[k] = t; pintarOrden(); } }}),
            el("button", {type:"button", class:"btn mini", "aria-label":"Bajar", text:"▼", onclick:function(){ if(k < orden.length - 1 && !hecho){ var t = orden[k + 1]; orden[k + 1] = orden[k]; orden[k] = t; pintarOrden(); } }})
          ])]));
        });
      }
      pintarOrden(); cont.appendChild(ol);
      acciones.appendChild(el("button", {type:"button", class:"btn prim", text:"Comprobar", onclick:function(){
        if(hecho) return;
        var bienColocados = orden.filter(function(o, k){ return o.i === k; }).length;
        if(bienColocados === orden.length) bien(); else mal(bienColocados + " de " + orden.length + " están en su sitio. Sigue ordenando.");
      }}));
    }

    else if(paso.tipo === "sql" || paso.tipo === "ddl"){
      var ta = el("textarea", {class:"codigo", spellcheck:"false", autocapitalize:"off", "aria-label":"Tu SQL", rows: paso.tipo === "ddl" ? "10" : "5"});
      ta.value = paso.inicial || "";
      var salida = el("div", {class:"salida"});
      var esq = el("div");
      cont.appendChild(esq);
      cont.appendChild(ta);
      P.cargarSQL().then(function(SQL){
        esq.appendChild(P.pintarEsquema(P.nuevaBD(SQL, ctx.bd[paso.bd])));
      }).catch(function(){ esq.appendChild(el("p", {class:"fb err", text:"No se pudo cargar el motor SQL en este navegador."})); });
      acciones.appendChild(el("button", {type:"button", class:"btn prim", text:paso.tipo === "ddl" ? "Ejecutar y comprobar" : "Ejecutar", onclick:function(){
        if(hecho) return;
        salida.textContent = "";
        P.cargarSQL().then(function(SQL){
          var db = P.nuevaBD(SQL, ctx.bd[paso.bd]);
          try{
            if(paso.tipo === "ddl"){
              db.exec(P.adaptar(ta.value));
              var e = P.comprobarDDL(db, paso.checks);
              if(e) mal(e); else bien("Estructura correcta.");
              salida.appendChild(P.pintarEsquema(db)); salida.lastChild.open = true;
            } else {
              var v = P.validarConsulta(ta.value, paso.reglas);
              if(v.error){ mal(v.error); return; }
              var r = P.ejecutar(db, v.sql), esp = P.ejecutar(P.nuevaBD(SQL, ctx.bd[paso.bd]), paso.esperado);
              salida.appendChild(P.tablaResultado(r));
              var dif = P.comparar(r, esp, paso.orden);
              if(dif) mal(dif); else bien();
            }
          }catch(err){ mal("Error de SQL: " + String(err.message || err).replace(/^.*?:\s*/, "")); }
          finally{ db.close(); }
        });
      }}));
      ta.addEventListener("keydown", function(ev){ if((ev.ctrlKey || ev.metaKey) && ev.key === "Enter"){ ev.preventDefault(); acciones.firstChild.click(); } });
      cont.appendChild(acciones); cont.appendChild(salida);
    }

    else if(paso.tipo === "css"){
      var cssTa = el("textarea", {class:"codigo", spellcheck:"false", autocapitalize:"off", "aria-label":"Tu CSS", rows:"9"});
      cssTa.value = paso.inicial || "";
      var marco = P.marcoCSS(paso.html, "", paso.ancho);
      cont.appendChild(el("details", {class:"esquema"}, [el("summary", {text:"Ver el HTML"}), el("pre", {class:"pre", text:paso.html.replace(/></g, ">\n<")})]));
      cont.appendChild(el("div", {class:"css-par"}, [cssTa, el("div", {class:"marco-wrap"}, [marco])]));
      cssTa.addEventListener("input", function(){ P.ponerCSS(marco, cssTa.value); });
      marco.addEventListener("load", function(){ P.ponerCSS(marco, cssTa.value); });
      acciones.appendChild(el("button", {type:"button", class:"btn prim", text:"Comprobar", onclick:function(){
        if(hecho) return;
        P.ponerCSS(marco, cssTa.value);
        var e = P.comprobarCSS(marco.contentDocument, paso.checks);
        if(e) mal(e); else bien();
      }}));
    }

    if(paso.tipo !== "sql" && paso.tipo !== "ddl") cont.appendChild(acciones);
    if(paso.pista) cont.appendChild(el("details", {class:"pista"}, [el("summary", {text:"💡 Pista"}), el("p", {text:paso.pista})]));
    cont.appendChild(fb);
    return { resuelto:function(){ return hecho; } };
  };
})();
