/* Aula NOVA · modo claro/oscuro (oscuro por defecto), en todas las páginas de la web.
   Al pulsar el interruptor salen chispas y, detrás, el color nuevo avanza por la página como un líquido.
   Algunas chispas dejan un charquito donde caen, que crece hasta que el líquido lo alcanza.
   Es el mismo efecto que en iaenelaulaprofes.com. Los estilos están en css/aula.css («Interruptor» y «Repintado»).
   Va en el <head>: así la página ya se pinta con el modo elegido. */
(function(){
  "use strict";
  var html = document.documentElement, boton = null, CLAVE = "aulaNovaTema";
  var DURA = 2600, ocupado = false;
  function esClaro(){ return html.getAttribute("data-tema") === "claro"; }
  function pon(t){
    if(t === "claro") html.setAttribute("data-tema", "claro"); else html.removeAttribute("data-tema");
    if(boton) boton.setAttribute("aria-checked", t === "claro" ? "false" : "true");
  }
  var guardado = "";
  try{ guardado = localStorage.getItem(CLAVE); }catch(e){}
  pon(guardado === "claro" ? "claro" : "oscuro");

  function azar(a, b){ return a + Math.random()*(b - a); }
  function dec(x){ return Math.round(x*10)/10; }
  function suave(x){ x = x < 0 ? 0 : x > 1 ? 1 : x; return x*x*(3 - 2*x); }

  /* El líquido es un campo: positivo = mojado. Lo forman un frente que crece desde el interruptor, con
     ondas que se mueven, y gotas que se adelantan y se vuelven a unir a él (unión suave, como el mercurio).
     En cada fotograma se saca su contorno y se dibuja con curvas, sin picos. */
  function creaLiquido(W, H, ox, oy){
    var paso = Math.max(9, Math.sqrt(W*H/5500)), nx = Math.ceil(W/paso) + 5, ny = Math.ceil(H/paso) + 5;
    var campo = new Float32Array(nx*ny), dist = new Float32Array(nx*ny), total = nx*ny, sig = new Int32Array(total*2);
    var px = new Float32Array(total*2), py = new Float32Array(total*2);
    var lejos = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)), onda = Math.min(46, 20 + W*.025);
    var i, j, k, fase = azar(0, 6.28), gotas = [], UNE = 46;
    for(j = 0; j < ny; j++) for(i = 0; i < nx; i++) dist[j*nx + i] = Math.hypot((i - 2)*paso - ox, (j - 2)*paso - oy);
    /* gotas repartidas por los ángulos que caen dentro de la pantalla */
    var hacia = Math.atan2(H*.55 - oy, W/2 - ox), n = W < 600 ? 9 : 13;
    for(k = 0; k < n; k++){
      var ang = 0, largo = 0, x, y;
      for(j = 0; j < 12; j++){               /* busca una dirección con recorrido suficiente */
        ang = hacia + azar(-1.7, 1.7); largo = 0;
        do{ largo += 30; x = ox + Math.cos(ang)*largo; y = oy + Math.sin(ang)*largo; }while(x > 0 && x < W && y > 0 && y < H);
        if(largo > lejos*.35) break;
      }
      gotas.push({c:Math.cos(ang), s:Math.sin(ang), nace:.04 + .7*k/n + azar(0, .05), vida:azar(.24, .36), salto:onda*azar(1.7, 3.2), r:onda*azar(.5, .95), lado:azar(-22, 22)});
    }
    function frente(p){ return (lejos + onda*2.4)*(.3*p + .7*suave(p)) + 16*suave(p*12); }

    /* chispas: cada una cae un poco por delante del líquido; una de cada tres deja charquito */
    var chispas = [], cuantas = W < 600 ? 60 : 95, col = Math.max(2, Math.round(Math.sqrt(cuantas*W/H))), fil = Math.ceil(cuantas/col);
    for(j = 0; j < fil; j++) for(i = 0; i < col; i++){
      var cx = (i + azar(.1, .9))*W/col, cy = (j + azar(.1, .9))*H/fil, meta = Math.hypot(cx - ox, cy - oy) - azar(100, 210), pc = .05;
      while(pc < 1 && frente(pc) < meta) pc += .01;
      pc += azar(0, .03);
      chispas.push({x:cx, y:cy, cae:pc, sale:Math.max(.005, pc - azar(.2, .36)), curva:azar(-.14, .14), charco:(i + j*2)%3 ? 0 : onda*azar(.4, .8)});
    }

    function moja(p, seg){                   /* p: avance de 0 a 1; seg: segundos, para mover las ondas */
      var R = frente(p), A = Math.min(onda, R*.22), vivas = [], g, q, v, d, h, dx, dy, m = 0;
      for(k = 0; k < gotas.length; k++){
        g = gotas[k]; q = (p - g.nace)/g.vida;
        if(q <= 0 || q >= 1) continue;
        v = Math.sin(q*Math.PI);
        d = R - onda*.6 + (g.salto + onda*.6)*v;
        vivas.push(ox + g.c*d - g.s*g.lado*v, oy + g.s*d + g.c*g.lado*v, g.r*(.55 + .45*v)*Math.min(1, R/90));
      }
      for(k = 0; k < chispas.length; k++){
        g = chispas[k];
        if(g.charco && p > g.cae) vivas.push(g.x, g.y, g.charco*(1 - Math.pow(1 - Math.min(1, (p - g.cae)/.12), 3)));
      }
      var cerca = A*1.2 + 60, x0, x1, y0, y1;
      for(j = 0; j < ny; j++) for(i = 0, dy = (j - 2)*paso; i < nx; i++, m++){
        v = R - dist[m];
        if(v < cerca && v > -cerca){         /* las ondas solo se calculan cerca del borde */
          dx = (i - 2)*paso;
          v += A*(.52*Math.sin(dx*.0125 + dy*.006 + seg*2.1 + fase) + .42*Math.sin(dy*.0155 - dx*.007 - seg*1.7 + fase*2) + .24*Math.sin((dx - dy)*.026 + seg*3.1));
        }
        campo[m] = v;
      }
      for(k = 0; k < vivas.length; k += 3){  /* cada gota solo toca las casillas de su alrededor */
        g = vivas[k+2] + UNE + paso*2;
        x0 = Math.max(0, Math.floor((vivas[k] - g)/paso) + 2); x1 = Math.min(nx - 1, Math.ceil((vivas[k] + g)/paso) + 2);
        y0 = Math.max(0, Math.floor((vivas[k+1] - g)/paso) + 2); y1 = Math.min(ny - 1, Math.ceil((vivas[k+1] + g)/paso) + 2);
        for(j = y0; j <= y1; j++) for(i = x0; i <= x1; i++){
          m = j*nx + i; dx = (i - 2)*paso - vivas[k]; dy = (j - 2)*paso - vivas[k+1]; v = campo[m];
          d = vivas[k+2] - Math.sqrt(dx*dx + dy*dy);
          h = Math.max(UNE - Math.abs(v - d), 0)/UNE;
          campo[m] = Math.max(v, d) + h*h*UNE*.25;
        }
      }
      for(i = 0; i < nx; i++) campo[i] = campo[total - 1 - i] = -1;                 /* cierra el contorno fuera de la pantalla */
      for(j = 0; j < ny; j++) campo[j*nx] = campo[j*nx + nx - 1] = -1;
      return contorno();
    }
    return {moja:moja, chispas:chispas};
    function contorno(){
      var mojado = 0, m, a, b, c, d, t, caso, T, D, B, I, camino = "";
      sig.fill(-1);
      for(j = 0; j < ny - 1; j++) for(i = 0; i < nx - 1; i++){
        m = j*nx + i; a = campo[m]; b = campo[m+1]; c = campo[m+nx+1]; d = campo[m+nx];
        if(a > 0 && i > 1 && j > 1 && i < nx - 2 && j < ny - 2) mojado++;
        caso = (a > 0 ? 1 : 0) | (b > 0 ? 2 : 0) | (c > 0 ? 4 : 0) | (d > 0 ? 8 : 0);
        if(!caso || caso === 15) continue;
        T = 2*m; I = 2*m + 1; B = 2*(m + nx); D = 2*(m + 1) + 1;                    /* lados: arriba, izquierda, abajo, derecha */
        if((a > 0) !== (b > 0)){ t = a/(a - b); px[T] = (i - 2 + t)*paso; py[T] = (j - 2)*paso; }
        if((a > 0) !== (d > 0)){ t = a/(a - d); px[I] = (i - 2)*paso; py[I] = (j - 2 + t)*paso; }
        if((d > 0) !== (c > 0)){ t = d/(d - c); px[B] = (i - 2 + t)*paso; py[B] = (j - 1)*paso; }
        if((b > 0) !== (c > 0)){ t = b/(b - c); px[D] = (i - 1)*paso; py[D] = (j - 2 + t)*paso; }
        switch(caso){
          case 1: sig[I] = T; break;  case 14: sig[T] = I; break;  case 2: sig[T] = D; break;  case 13: sig[D] = T; break;
          case 4: sig[D] = B; break;  case 11: sig[B] = D; break;  case 8: sig[B] = I; break;  case 7: sig[I] = B; break;
          case 3: sig[I] = D; break;  case 12: sig[D] = I; break;  case 6: sig[T] = B; break;  case 9: sig[B] = T; break;
          case 5: sig[I] = T; sig[D] = B; break;  case 10: sig[T] = D; sig[B] = I;
        }
      }
      for(m = 0; m < sig.length; m++){
        if(sig[m] < 0) continue;
        var u = m, w = sig[m];
        camino += "M" + dec((px[u] + px[w])/2) + " " + dec((py[u] + py[w])/2);
        while(w >= 0 && sig[w] >= 0){
          var z = sig[w]; sig[w] = -1;
          camino += "Q" + dec(px[w]) + " " + dec(py[w]) + " " + dec((px[w] + px[z])/2) + " " + dec((py[w] + py[z])/2);
          w = z;
        }
        camino += "Z";
      }
      return {camino:camino, parte:mojado/((nx - 4)*(ny - 4))};
    }
  }

  function lugar(c, ox, oy, q){              /* recorrido algo curvo del interruptor a donde cae */
    q = 1 - Math.pow(1 - q, 1.7);
    var dx = c.x - ox, dy = c.y - oy, s = Math.sin(q*Math.PI)*c.curva;
    return [ox + dx*q - dy*s, oy + dy*q + dx*s];
  }
  function sello(color){                     /* chispa con halo, dibujada una sola vez */
    var s = document.createElement("canvas"), g; s.width = s.height = 48; g = s.getContext("2d");
    var d = g.createRadialGradient(24, 24, 0, 24, 24, 24);
    d.addColorStop(0, "#fff"); d.addColorStop(.12, "rgba(" + color + ",1)"); d.addColorStop(.35, "rgba(" + color + ",.38)"); d.addColorStop(1, "rgba(" + color + ",0)");
    g.fillStyle = d; g.fillRect(0, 0, 48, 48); return s;
  }

  function cambia(){
    if(ocupado) return;
    var nuevo = esClaro() ? "oscuro" : "claro";
    try{ localStorage.setItem(CLAVE, nuevo); }catch(e){}
    if(matchMedia("(prefers-reduced-motion: reduce)").matches){ pon(nuevo); return; }
    ocupado = true;
    var menu = parseFloat(getComputedStyle(html).paddingBottom) || 0;   /* alto del menú del móvil: el cartelito va encima */
    var W = html.clientWidth, H = window.innerHeight, caja = boton.getBoundingClientRect();
    var ox = caja.left + caja.width*(nuevo === "oscuro" ? .75 : .25), oy = caja.top + caja.height/2;
    var liquido = creaLiquido(W, H, ox, oy), color = nuevo === "oscuro" ? "124,112,255" : "255,176,32", punto = sello(color);
    var lienzo = document.createElement("canvas"), escala = Math.min(window.devicePixelRatio || 1, 1.5);
    lienzo.className = "tema-liquido"; lienzo.setAttribute("aria-hidden", "true");
    lienzo.width = Math.round(W*escala); lienzo.height = Math.round(H*escala);
    document.body.appendChild(lienzo);
    var g = lienzo.getContext("2d"), hoja = null, recorte = null, antes = 0, t = 0, paso = null;
    g.font = '700 13px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif'; g.textBaseline = "middle";   /* una sola vez: es lento */

    function dibuja(ahora){
      /* si el móvil se atasca un instante, el líquido espera en vez de dar un salto */
      if(antes) t += Math.min(34, ahora - antes);
      antes = ahora;
      var p = Math.min(1, t/(DURA - 150)), agua = liquido.moja(p, t/1000);
      if(recorte){                           /* se recorta por animación: así el navegador no recalcula toda la página */
        var forma = t >= DURA ? "none" : 'path("' + (agua.camino || "M-9 -9h1v1z") + '")';
        recorte.effect.setKeyframes({clipPath:[forma, forma]});
      }
      g.setTransform(escala, 0, 0, escala, 0, 0); g.clearRect(0, 0, W, H);
      if(agua.camino){                       /* borde del líquido: sombra, color y brillo */
        var borde = new Path2D(agua.camino); g.lineJoin = "round";
        g.strokeStyle = "rgba(" + color + ",.13)"; g.lineWidth = 26; g.stroke(borde);
        g.strokeStyle = "rgba(" + color + ",.28)"; g.lineWidth = 11; g.stroke(borde);
        g.strokeStyle = "rgba(" + color + ",.95)"; g.lineWidth = 3; g.stroke(borde);
        g.translate(-1.5, -2); g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 1.1; g.stroke(borde); g.translate(1.5, 2);
      }
      for(var k = 0; k < liquido.chispas.length; k++){
        var c = liquido.chispas[k], tras = (p - c.cae)/.16;
        if(p <= c.sale || tras >= 1) continue;
        if(tras > 0){                        /* anillo que se abre donde ha caído */
          g.strokeStyle = "rgba(" + color + "," + (.55*(1 - tras)) + ")"; g.lineWidth = 1.2;
          g.beginPath(); g.arc(c.x, c.y, (c.charco || 10) + 26*tras, 0, 6.3); g.stroke();
        }
        var q = Math.min(1, (p - c.sale)/(c.cae - c.sale)), a = lugar(c, ox, oy, q), b = lugar(c, ox, oy, Math.max(0, q - .13));
        g.globalAlpha = tras > 0 ? Math.max(0, 1 - tras*2) : 1;
        g.strokeStyle = "rgba(" + color + ",.65)"; g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(a[0], a[1]); g.stroke();
        g.drawImage(punto, a[0] - 13, a[1] - 13, 26, 26);
        g.globalAlpha = 1;
      }
      /* cartelito con el porcentaje, abajo a la izquierda */
      var pc = Math.min(100, Math.round(100*agua.parte)), ve = Math.min(1, t/200, Math.max(0, (DURA - t)/250)), py = H - 54 - menu;
      g.globalAlpha = Math.max(0, ve);
      g.fillStyle = nuevo === "oscuro" ? "#0D1230" : "#fff"; g.strokeStyle = "rgba(" + color + ",.7)"; g.lineWidth = 1;
      g.beginPath(); if(g.roundRect) g.roundRect(16.5, py, 186, 36, 18); else g.rect(16.5, py, 186, 36); g.fill(); g.stroke();
      g.fillStyle = nuevo === "oscuro" ? "#EEF0FF" : "#1C2040";
      g.fillText("Repintando " + pc + "%", 31, py + 19);
      g.fillStyle = "rgba(" + color + ",.25)"; g.fillRect(148, py + 17, 40, 3);
      g.fillStyle = "rgb(" + color + ")"; g.fillRect(148, py + 17, 40*pc/100, 3);
      g.globalAlpha = 1;
      if(t < DURA) requestAnimationFrame(dibuja); else if(paso) paso.skipTransition(); else fin();
    }
    function fin(){
      if(!ocupado) return;
      ocupado = false; html.classList.remove("tema-vt"); lienzo.remove(); if(hoja) hoja.remove(); if(recorte) recorte.cancel();
    }

    if(!document.startViewTransition){       /* navegadores antiguos: solo el borde del líquido y cambio directo */
      setTimeout(function(){ pon(nuevo); }, 300); requestAnimationFrame(dibuja); return;
    }
    hoja = document.createElement("style");
    hoja.textContent = '.tema-vt::view-transition-new(root){clip-path:path("M-9 -9h1v1z")}';
    document.head.appendChild(hoja);
    html.classList.add("tema-vt");
    paso = document.startViewTransition(function(){ pon(nuevo); });
    paso.ready.then(function(){
      recorte = html.animate({clipPath:['path("M-9 -9h1v1z")', 'path("M-9 -9h1v1z")']}, {duration:9000, fill:"both", pseudoElement:"::view-transition-new(root)"});
      requestAnimationFrame(dibuja);
    }, function(){});
    paso.finished.then(fin, fin);
  }
  document.addEventListener("DOMContentLoaded", function(){
    boton = document.getElementById("btnTema");
    if(!boton) return;
    pon(esClaro() ? "claro" : "oscuro");
    boton.addEventListener("click", cambia);
  });
})();
