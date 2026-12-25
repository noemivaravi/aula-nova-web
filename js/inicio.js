/* Aula NOVA · portada: última experiencia del alumnado y una tarjeta por aula */
(function(){
  "use strict";
  var N = window.NOVA, el = N.el;

  /* La experiencia más reciente de data/comunidad.js. Si no hay ninguna, el hueco queda oculto.
     No lleva el enlace del alumno: ese sale en la Comunidad, junto a su aviso si lo tiene. */
  function pintarExperiencia(){
    var c = N.$("ultimaExperiencia");
    var p = ((window.AULA_COMUNIDAD || {}).publicaciones || []).filter(function(x){ return x.tipo === "experiencia"; })
      .sort(function(a, b){ return String(b.fecha).localeCompare(String(a.fecha)); })[0];
    if(!p) return;
    var cursos = p.cursos.map(function(id){ return (N.curso(id) || {}).nombre; }).filter(Boolean).join(", ");
    c.appendChild(el("div", {class:"card ultima-exp"}, [
      el("p", {class:"antetitulo", text:"💡 Probado por vosotros"}),
      el("h2", {text:p.titulo}),
      el("p", {class:"nota", text:[p.firma || "Anónimo", cursos, N.fecha(p.fecha)].filter(Boolean).join(" · ")}),
      el("p", {class:"resumen", text:p.texto}),
      el("div", {class:"acc"}, [
        el("a", {class:"btn prim", href:"comunidad.html#experiencias", text:"Ver todas →"}),
        el("a", {class:"btn", href:"comunidad.html#comparte", text:"Comparte la tuya"})
      ])
    ]));
    c.hidden = false;
  }

  document.addEventListener("DOMContentLoaded", function(){
    pintarExperiencia();
    var g = N.$("aulas");
    N.cursos().forEach(function(c){
      var n = c.modulos.reduce(function(a, m){ return a + m.unidades.reduce(function(b, u){ return b + u.items.length; }, 0); }, 0);
      g.appendChild(el("a", {class:"card", href:"aula.html?curso=" + c.id, style:"--c:" + c.color}, [
        el("h3", {text:c.nombre}), el("p", {text:c.modulos.map(function(m){ return m.nombre; }).join(" · ")}),
        el("p", {class:"nota", text:n + " materiales"}), el("span", {class:"btn", text:"Entrar →"})
      ]));
    });
  });
})();
