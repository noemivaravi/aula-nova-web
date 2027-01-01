/* Felicitación de Año Nuevo al abrir la portada: dos vídeos de Noe y Pixie, uno detrás de otro.
   Sale una vez por visitante (también a quien ya vio la de Navidad) y deja de salir sola el 18 de enero.
   Para volver a verla: index.html?anonuevo */
(function(){
  "use strict";
  var CLAVE = "aulanova_anonuevo_2027", FIN = Date.parse("2027-01-18T00:00:00+01:00");
  var VIDEOS = [
    {id:"feliz", boton:"🥂 Feliz 2027", src:"assets/anonuevo-feliz-2027.mp4", foto:"assets/anonuevo-feliz-2027.jpg", forma:"h",
     texto:"Vídeo: Noe y Pixie brindan en la Plaza Mayor de Salamanca y los fuegos artificiales escriben «Feliz 2027»."},
    {id:"adios", boton:"👟 Adiós 2026", src:"assets/anonuevo-adios-2026.mp4", foto:"assets/anonuevo-adios-2026.jpg", forma:"v",
     texto:"Vídeo: delante de la catedral de Salamanca, Noe despide 2026 de una patada, Pixie se ríe y llega 2027. ¡Feliz Año Nuevo!"}
  ];
  var repetir = /[?&]anonuevo\b/.test(location.search);

  if(Date.now() >= FIN){ try{ localStorage.removeItem(CLAVE); }catch(e){} return; }
  if(!window.HTMLDialogElement) return;
  function vista(){ try{ return !!localStorage.getItem(CLAVE); }catch(e){ return true; } }
  if(vista() && !repetir) return;

  var foto = new Image();                 /* si los archivos no están, la web se abre como siempre */
  foto.onload = function(){ setTimeout(abrir, 500); };
  foto.src = VIDEOS[0].foto;

  function abrir(){
    try{ localStorage.setItem(CLAVE, "1"); }catch(e){}
    var caja = document.createElement("dialog");
    caja.className = "anonuevo";
    caja.setAttribute("aria-label", "Felicitación de Año Nuevo");
    caja.innerHTML =
      '<div class="anonuevo-franja"><div class="anonuevo-pestanas" role="group" aria-label="Vídeos"></div>' +
      '<button type="button" class="anonuevo-x" aria-label="Cerrar la felicitación">✕</button></div>' +
      '<video muted playsinline preload="auto"></video>' +
      '<div class="anonuevo-botones"><button type="button" class="anonuevo-sonido">🔊 Activar sonido</button>' +
      '<button type="button" class="anonuevo-entrar" autofocus>Entrar en la web</button></div>';
    document.body.appendChild(caja);

    var video = caja.querySelector("video"), sonido = caja.querySelector(".anonuevo-sonido");
    var pestanas = caja.querySelector(".anonuevo-pestanas"), actual = 0, conSonido = false;
    video.muted = true;
    VIDEOS.forEach(function(v, i){
      var b = document.createElement("button");
      b.type = "button"; b.textContent = v.boton;
      b.addEventListener("click", function(){ poner(i, true); });
      pestanas.appendChild(b);
    });

    function reproducir(){
      var p = video.play();
      if(p) p.catch(function(){ if(video.paused) sonido.textContent = "▶ Ver con sonido"; });
    }
    function textoSonido(){ sonido.textContent = conSonido ? "🔇 Quitar sonido" : "🔊 Activar sonido"; }
    function poner(i, jugar){
      actual = i; var v = VIDEOS[i];
      caja.classList.toggle("vertical", v.forma === "v");
      [].forEach.call(pestanas.children, function(b, j){ b.setAttribute("aria-pressed", j === i ? "true" : "false"); });
      video.poster = v.foto; video.src = v.src; video.setAttribute("aria-label", v.texto);
      video.muted = !conSonido; textoSonido();
      if(jugar) reproducir();
    }
    function cerrar(){ caja.close(); }

    sonido.addEventListener("click", function(){
      if(video.ended){ poner(actual === VIDEOS.length - 1 ? 0 : actual, true); return; }   /* «Ver otra vez» */
      if(conSonido && !video.paused){ conSonido = false; video.muted = true; textoSonido(); return; }
      conSonido = true; video.muted = false; textoSonido(); reproducir();
    });
    video.addEventListener("ended", function(){
      if(actual < VIDEOS.length - 1){ poner(actual + 1, true); return; }   /* al acabar el primero, sigue el segundo */
      sonido.textContent = "▶ Ver otra vez";
    });
    caja.querySelector(".anonuevo-x").addEventListener("click", cerrar);
    caja.querySelector(".anonuevo-entrar").addEventListener("click", cerrar);
    caja.addEventListener("click", function(e){ if(e.target === caja) cerrar(); });
    caja.addEventListener("close", function(){
      video.pause(); document.documentElement.classList.remove("con-anonuevo"); caja.remove();
    });

    document.documentElement.classList.add("con-anonuevo");
    poner(0, false);
    caja.showModal();
    if(matchMedia("(prefers-reduced-motion: reduce)").matches) sonido.textContent = "▶ Ver con sonido";
    else reproducir();
  }
})();
