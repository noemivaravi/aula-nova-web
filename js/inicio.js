/* Aula NOVA · portada: una tarjeta por aula */
(function(){
  "use strict";
  var N = window.NOVA, el = N.el;
  document.addEventListener("DOMContentLoaded", function(){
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
