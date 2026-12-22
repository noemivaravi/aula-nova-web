/* Aula NOVA · botón flotante «volver arriba» para el móvil.
   Lo cargan todas las páginas, también los apuntes, que tienen cada uno sus estilos:
   por eso el botón va aislado (shadow DOM) y no depende de css/aula.css. */
(function(){
  "use strict";
  if(!document.body.attachShadow) return;
  var MOVIL = "(max-width:760px),(pointer:coarse) and (max-width:1024px)";
  var caja = document.createElement("div");
  caja.id = "novaSubir";
  caja.style.cssText = "all:initial";
  var raiz = caja.attachShadow({mode:"open"});
  raiz.innerHTML =
    "<style>" +
    "button{display:none;position:fixed;z-index:50;box-sizing:border-box;width:calc(50px*var(--esc,1));height:calc(50px*var(--esc,1));padding:0;" +
    "right:calc(var(--dx,0px) + 16px*var(--esc,1) + env(safe-area-inset-right,0px));bottom:calc(var(--dy,0px) + 18px*var(--esc,1) + env(safe-area-inset-bottom,0px));" +
    "align-items:center;justify-content:center;border-radius:50%;border:2px solid #67e8f9;background:#0a1e3a;color:#67e8f9;" +
    "box-shadow:0 6px 18px rgba(0,0,0,.4);cursor:pointer;opacity:0;visibility:hidden;transform:translateY(12px);" +
    "transition:opacity .2s,transform .2s,visibility .2s;-webkit-tap-highlight-color:transparent}" +
    "button.ver{opacity:1;visibility:visible;transform:none}" +
    "button:active{background:#1e5aa8;color:#fff}" +
    "button:focus-visible{outline:3px solid #f2a65a;outline-offset:2px}" +
    "svg{width:50%;height:50%}" +
    "div{position:fixed;inset:0;visibility:hidden;pointer-events:none}" +
    "@media " + MOVIL + "{button{display:flex}}" +
    "@media (prefers-reduced-motion:reduce){button{transition:none}}" +
    "@media print{button{display:none}}" +
    "</style><div></div>" +
    "<button type='button' aria-label='Volver arriba' title='Volver arriba'>" +
    "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 20V5M5 12l7-7 7 7'/></svg></button>";
  document.body.appendChild(caja);
  /* Algunos apuntes ya traen un botón «↑ Arriba» (#backTop): en el ordenador sigue el suyo y en el móvil, este. */
  var estilo = document.createElement("style");
  estilo.textContent = "@media " + MOVIL + "{#backTop{display:none!important}}";
  document.head.appendChild(estilo);

  var boton = raiz.querySelector("button"), pendiente = false;
  function medir(){
    /* Algunos apuntes son más anchos que la pantalla del móvil. El botón se coloca en la esquina de lo que
       se ve (no de la página entera) y, si la página sale reducida, crece para que se pueda pulsar. */
    var v = window.visualViewport;
    if(v){
      var marco = raiz.querySelector("div").getBoundingClientRect();
      var pantalla = matchMedia("(orientation:landscape)").matches ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
      caja.style.setProperty("--dx", Math.max(0, marco.right - v.offsetLeft - v.width) + "px");
      caja.style.setProperty("--dy", Math.max(0, marco.bottom - v.offsetTop - v.height) + "px");
      caja.style.setProperty("--esc", Math.min(3, Math.max(1, v.width / pantalla)).toFixed(2));
    }
    actualizar();
  }
  function actualizar(){
    pendiente = false;
    boton.classList.toggle("ver", window.scrollY > window.innerHeight * 0.6);
  }
  window.addEventListener("scroll", function(){
    if(!pendiente){ pendiente = true; requestAnimationFrame(actualizar); }
  }, {passive:true});
  window.addEventListener("resize", medir);
  if(window.visualViewport){
    visualViewport.addEventListener("resize", medir);
    visualViewport.addEventListener("scroll", medir);
  }
  boton.addEventListener("click", function(){
    var quieto = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    window.scrollTo({top:0, behavior:quieto ? "auto" : "smooth"});
  });
  medir();
})();
