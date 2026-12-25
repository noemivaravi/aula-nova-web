/* Felicitación de Navidad al abrir la portada, igual que en iaenelaulaprofes.com.
   Sale una vez por visitante y deja de salir sola después de Reyes.
   Para volver a verla: index.html?navidad */
(function(){
  "use strict";
  var CLAVE = "aulanova_navidad", FIN = Date.parse("2027-01-07T00:00:00+01:00");
  var VIDEO = "assets/felicitacion-navidad.mp4", FOTO = "assets/felicitacion-navidad.jpg";
  var repetir = /[?&]navidad\b/.test(location.search);

  if(Date.now() >= FIN){ try{ localStorage.removeItem(CLAVE); }catch(e){} return; }
  if(!window.HTMLDialogElement) return;
  /* Sin almacenamiento no se podría recordar que ya la ha visto y saldría siempre */
  function vista(){ try{ return !!localStorage.getItem(CLAVE); }catch(e){ return true; } }
  if(vista() && !repetir) return;

  var foto = new Image();                 /* si los archivos no están, la web se abre como siempre */
  foto.onload = function(){ setTimeout(abrir, 500); };
  foto.src = FOTO;

  function abrir(){
    try{ localStorage.setItem(CLAVE, "1"); }catch(e){}
    var caja = document.createElement("dialog");
    caja.className = "navidad";
    caja.setAttribute("aria-label", "Felicitación de Navidad y Año Nuevo");
    caja.innerHTML =
      '<div class="navidad-franja"><span>🎄 Aula NOVA</span><button type="button" class="navidad-x" aria-label="Cerrar la felicitación">✕</button></div>' +
      '<video muted playsinline preload="auto" width="480" height="608" poster="' + FOTO + '" src="' + VIDEO + '" ' +
      'aria-label="Vídeo: Noe y Pixie saludan junto al árbol. ¡Feliz Navidad! ¡Feliz 2027! Que el nuevo año venga lleno de salud, ilusión y momentos felices."></video>' +
      '<div class="navidad-botones"><button type="button" class="navidad-sonido">🔊 Activar sonido</button>' +
      '<button type="button" class="navidad-entrar" autofocus>Entrar en la web</button></div>';
    document.body.appendChild(caja);

    var video = caja.querySelector("video"), sonido = caja.querySelector(".navidad-sonido");
    video.muted = true;                   /* con innerHTML el atributo muted no basta en todos los navegadores */
    function reproducir(){
      var p = video.play();
      if(p) p.catch(function(){ if(video.paused) sonido.textContent = "▶ Ver con sonido"; });
    }
    function cerrar(){ caja.close(); }

    sonido.addEventListener("click", function(){
      if(!video.muted && !video.paused){ video.muted = true; sonido.textContent = "🔊 Activar sonido"; return; }
      video.muted = false; video.currentTime = 0; sonido.textContent = "🔇 Quitar sonido"; reproducir();
    });
    video.addEventListener("ended", function(){ sonido.textContent = video.muted ? "▶ Ver con sonido" : "▶ Ver otra vez"; });
    caja.querySelector(".navidad-x").addEventListener("click", cerrar);
    caja.querySelector(".navidad-entrar").addEventListener("click", cerrar);
    caja.addEventListener("click", function(e){ if(e.target === caja) cerrar(); });
    caja.addEventListener("close", function(){
      video.pause(); document.documentElement.classList.remove("con-navidad"); caja.remove();
    });

    document.documentElement.classList.add("con-navidad");
    caja.showModal();
    if(matchMedia("(prefers-reduced-motion: reduce)").matches) sonido.textContent = "▶ Ver con sonido";
    else reproducir();
  }
})();
