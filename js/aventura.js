/* Estación NOVA · aventura gráfica 3D con retos.
   Escena con three.js (vendor/three, MIT). Los retos usan NOVA.Practica, así que se corrigen igual que en practica.html.
   No se envía nada: el progreso se guarda solo en este navegador. */
import * as THREE from "../vendor/three/three.module.min.js";
import { nova1, nova2, bit as crearBit } from "./personajes.js";

const N = window.NOVA, P = N.Practica, el = N.el;
const AV = window.AULA_AVENTURA, RETOS = window.AULA_RETOS || {}, BD = window.AULA_BD || {};
const $ = N.$;
const MEDIA = 11;            // media anchura de la sala
const RADIO_USO = 2.4;       // distancia para usar un terminal
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Estado ---------- */
let modulo = null, sector = null, pasos = [], resueltos = [], puertaAbierta = false, ganado = false;
let pausa = true;
const jugador = { x: 0, z: 6, yaw: 0, vel: 4.2 };
const teclas = {};
let joy = { x: 0, y: 0 };

/* ---------- Escena ---------- */
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
$("escena").appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030616);
scene.fog = new THREE.Fog(0x030616, 18, 48);
const camara = new THREE.PerspectiveCamera(60, 1, 0.1, 200);

scene.add(new THREE.HemisphereLight(0x9cc8ff, 0x101830, 0.9));
const sol = new THREE.DirectionalLight(0xffffff, 1.1); sol.position.set(6, 14, 4); scene.add(sol);

function texturaSuelo(){
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#0d1838"; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "#1f3a78"; g.lineWidth = 4; g.strokeRect(0, 0, 256, 256);
  g.strokeStyle = "#16295a"; g.lineWidth = 2; g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke();
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(11, 11); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function etiqueta(texto, color){
  const c = document.createElement("canvas"); c.width = 512; c.height = 128;
  const g = c.getContext("2d");
  g.fillStyle = "rgba(7,13,36,.85)"; g.beginPath(); g.roundRect(4, 4, 504, 120, 28); g.fill();
  g.strokeStyle = color; g.lineWidth = 6; g.stroke();
  g.fillStyle = "#eef2ff"; g.font = "bold 46px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(texto.length > 20 ? texto.slice(0, 19) + "…" : texto, 256, 66);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthWrite: false }));
  s.scale.set(2.4, 0.6, 1);
  return s;
}

/* Sala */
const sala = new THREE.Group(); scene.add(sala);
const suelo = new THREE.Mesh(new THREE.PlaneGeometry(MEDIA * 2, MEDIA * 2), new THREE.MeshStandardMaterial({ map: texturaSuelo(), roughness: .8 }));
suelo.rotation.x = -Math.PI / 2; sala.add(suelo);
const matPared = new THREE.MeshStandardMaterial({ color: 0x1b2b5c, roughness: .6, metalness: .3 });
const matFranja = new THREE.MeshStandardMaterial({ color: 0x0e7490, emissive: 0x22d3ee, emissiveIntensity: .8 });
function pared(w, x, z, rotY){
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, 4, .4), matPared); m.position.y = 2; g.add(m);
  const f = new THREE.Mesh(new THREE.BoxGeometry(w, .12, .45), matFranja); f.position.y = 3.2; g.add(f);
  const ventana = new THREE.Mesh(new THREE.PlaneGeometry(w * .6, 1.1), new THREE.MeshBasicMaterial({ color: 0x0a1a44 }));
  ventana.position.set(0, 2.1, .21); g.add(ventana);
  g.position.set(x, 0, z); g.rotation.y = rotY; sala.add(g);
  return g;
}
pared(MEDIA * 2, 0, MEDIA, Math.PI);
pared(MEDIA * 2, -MEDIA, 0, Math.PI / 2);
pared(MEDIA * 2, MEDIA, 0, -Math.PI / 2);
// Pared del fondo con compuerta
const hueco = 1.8;
[-1, 1].forEach(s => { const w = MEDIA - hueco; const p = pared(w, s * (hueco + w / 2), -MEDIA, 0); p.children[2].visible = false; });
const marco = new THREE.Mesh(new THREE.BoxGeometry(hueco * 2 + .6, .5, .6), matFranja); marco.position.set(0, 4, -MEDIA); sala.add(marco);
const matPuerta = new THREE.MeshStandardMaterial({ color: 0x7c2d12, emissive: 0xf97316, emissiveIntensity: .35, metalness: .5, roughness: .4 });
const hojas = [-1, 1].map(s => { const h = new THREE.Mesh(new THREE.BoxGeometry(hueco, 3.8, .3), matPuerta); h.position.set(s * hueco / 2, 1.9, -MEDIA); sala.add(h); return h; });
const portal = new THREE.Mesh(new THREE.CircleGeometry(1.6, 40), new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .0 }));
portal.position.set(0, 1.9, -MEDIA - 1.2); sala.add(portal);

/* Estrellas */
{
  const n = 900, pos = new Float32Array(n * 3);
  for(let i = 0; i < n; i++){
    const u = Math.random() * Math.PI * 2, v = Math.random() * .45 + .05, r = 70;
    pos[i * 3] = r * Math.cos(u) * Math.cos(v); pos[i * 3 + 1] = r * Math.sin(v) + 4; pos[i * 3 + 2] = r * Math.sin(u) * Math.cos(v);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: .35, fog: false })));
  const planeta = new THREE.Mesh(new THREE.SphereGeometry(9, 32, 24), new THREE.MeshStandardMaterial({ color: 0x1e5aa8, emissive: 0x0b2a5c, roughness: 1 }));
  planeta.position.set(-28, 16, -40); scene.add(planeta);
}

/* Jugador: personaje elegido (NOVA-1 o NOVA-2, en js/personajes.js) */
const avatar = new THREE.Group();
scene.add(avatar);
let personaje = P.leer("aventura:personaje") || "nova1";
function vestirAvatar(color){
  avatar.clear();
  avatar.add(personaje === "nova2" ? nova2(color) : nova1(color));
}
vestirAvatar(0x3b82f6);

/* Bit, el dron ayudante */
const bit = crearBit();
scene.add(bit);

/* Terminales */
let terminales = [];
const matBase = new THREE.MeshStandardMaterial({ color: 0x2b3a7a, metalness: .6, roughness: .35 });
function crearTerminales(){
  terminales.forEach(t => sala.remove(t.grupo));
  terminales = [];
  const n = pasos.length;
  for(let i = 0; i < n; i++){
    const ang = Math.PI * (0.15 + 0.7 * (i / Math.max(1, n - 1)));      // semicírculo al fondo de la sala
    const x = Math.cos(ang) * 7.5 * -1, z = -Math.sin(ang) * 6.5 + 1.5;
    const g = new THREE.Group(); g.position.set(x, 0, z);
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.1, .8), matBase); base.position.y = .55; g.add(base);
    const pantallaMat = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: 0xf97316, emissiveIntensity: 1 });
    const pantalla = new THREE.Mesh(new THREE.BoxGeometry(1.3, .9, .08), pantallaMat); pantalla.position.set(0, 1.45, .1); pantalla.rotation.x = -.35; g.add(pantalla);
    const nucleo = new THREE.Mesh(new THREE.OctahedronGeometry(.28), new THREE.MeshStandardMaterial({ color: 0xffb36b, emissive: 0xf97316, emissiveIntensity: .9 }));
    nucleo.position.y = 2.5; g.add(nucleo);
    const et = etiqueta((i + 1) + ". " + (sector.terminales[i] || "Terminal"), sector.color); et.position.y = 3.25; g.add(et);
    g.lookAt(0, 0, 4);
    sala.add(g);
    terminales.push({ grupo: g, pantallaMat, nucleo, x, z, i });
  }
  pintarEstadoTerminales();
}
function pintarEstadoTerminales(){
  terminales.forEach(t => {
    const ok = resueltos.includes(t.i);
    t.pantallaMat.emissive.set(ok ? 0x14b8a6 : 0xf97316);
    t.nucleo.material.emissive.set(ok ? 0x14b8a6 : 0xf97316);
    t.nucleo.material.color.set(ok ? 0x99f6e4 : 0xffb36b);
  });
  $("hudNucleos").textContent = "Núcleos: " + resueltos.length + " / " + pasos.length;
  const abrir = pasos.length && resueltos.length === pasos.length;
  if(abrir && !puertaAbierta){ puertaAbierta = true; decir([sector.final, "Bit: ¡La compuerta del fondo está abierta! Cruza el portal para terminar."]); }
  if(!abrir) puertaAbierta = false;
}

/* ---------- Diálogo de Bit ---------- */
let cola = [], alTerminar = null;
function decir(lineas, fin){
  cola = lineas.slice(); alTerminar = fin || null; pausa = true;
  $("bocadillo").hidden = false; $("avisoUsar").hidden = true;
  siguienteLinea();
}
function siguienteLinea(){
  if(!cola.length){ $("bocadillo").hidden = true; pausa = false; const f = alTerminar; alTerminar = null; if(f) f(); return; }
  $("bocadilloTxt").textContent = cola.shift();
  $("bocadilloSig").textContent = cola.length ? "Seguir ▸" : "¡Vamos!";
  $("bocadilloSig").focus();
}
$("bocadilloSig").addEventListener("click", siguienteLinea);

/* ---------- Retos ---------- */
function elegirPasos(lista, n){
  if(lista.length <= n) return lista.slice();
  const out = [];
  for(let i = 0; i < n; i++) out.push(lista[Math.round(i * (lista.length - 1) / (n - 1))]);
  return out;
}
const dlg = $("dlgReto");
let terminalAbierto = null;
function usarTerminal(t){
  terminalAbierto = t; pausa = true;
  $("retoTit").textContent = "Terminal " + (t.i + 1) + " · " + (sector.terminales[t.i] || "");
  const cuerpo = $("retoCuerpo"); cuerpo.textContent = "";
  if(resueltos.includes(t.i)) cuerpo.appendChild(el("p", { class: "msg ok", text: "Este núcleo ya está encendido. Puedes repetir el reto para practicar." }));
  const div = el("div"); cuerpo.appendChild(div);
  P.pintarPaso(div, pasos[t.i], { bd: BD, alAcertar: () => {
    if(!resueltos.includes(t.i)){ resueltos.push(t.i); P.guardar("aventura:" + modulo, resueltos); pintarEstadoTerminales(); }
    cuerpo.appendChild(el("p", { class: "msg ok", text: "⚡ ¡Núcleo encendido! (" + resueltos.length + " de " + pasos.length + ")" }));
    cuerpo.appendChild(el("button", { type: "button", class: "btn prim", text: "Volver a la sala", onclick: () => dlg.close() }));
  }});
  dlg.showModal();
}
$("retoCerrar").addEventListener("click", () => dlg.close());
dlg.addEventListener("close", () => {
  terminalAbierto = null;
  if(puertaAbierta && !$("bocadillo").hidden) return;
  pausa = !$("bocadillo").hidden;
});

/* ---------- Portada y sectores ---------- */
function modulosDisponibles(){
  const curso = N.curso(N.param("curso"));
  const todos = Object.keys(AV.sectores).filter(m => RETOS[m]);
  return curso ? todos.filter(m => curso.modulos.some(x => x.nombre === m)) : todos;
}
function pintarElegir(){
  const cont = $("elegir"); cont.textContent = "";
  [["nova1", "NOVA-1", "Robot explorador"], ["nova2", "NOVA-2", "Astronauta robótica"]].forEach(([id, nom, txt]) => {
    cont.appendChild(el("button", { type: "button", class: "pj", "aria-pressed": personaje === id ? "true" : "false", onclick: () => { personaje = id; P.guardar("aventura:personaje", id); vestirAvatar(0x3b82f6); pintarElegir(); } }, [
      el("img", { src: "assets/personaje-" + id + ".png", alt: "" }), el("strong", { text: nom }), el("span", { text: txt })
    ]));
  });
}
function pintarPortada(){
  pintarElegir();
  const cont = $("sectores"); cont.textContent = "";
  $("portadaCtl").textContent = AV.controles;
  const curso = N.curso(N.param("curso"));
  $("salir").href = curso ? "practica.html?curso=" + curso.id : "index.html";
  modulosDisponibles().forEach(m => {
    const s = AV.sectores[m], hechos = (P.leer("aventura:" + m) || []).length;
    cont.appendChild(el("button", { type: "button", class: "sector", style: "--c:" + s.color, onclick: () => empezar(m) }, [
      el("strong", { text: s.nombre }), el("span", { text: m }), el("br"),
      el("span", { class: hechos ? "hecho" : null, text: hechos ? hechos + " de 6 núcleos encendidos" : "6 terminales" })
    ]));
  });
}
function empezar(m){
  modulo = m; sector = AV.sectores[m]; ganado = false;
  pasos = elegirPasos(RETOS[m].pasos, 6);
  resueltos = (P.leer("aventura:" + m) || []).filter(i => i < pasos.length);
  puertaAbierta = resueltos.length === pasos.length;
  matFranja.emissive.set(sector.color); matFranja.color.set(sector.color);
  vestirAvatar(new THREE.Color(sector.color).getHex());
  $("hudSector").textContent = sector.nombre;
  crearTerminales();
  jugador.x = 0; jugador.z = 6; jugador.yaw = 0; camara.position.set(0, 3.6, 10);
  $("portada").hidden = true;
  if(RETOS[m].bd) P.cargarSQL().catch(() => {});
  const vista = P.leer("aventura:intro");
  decir((vista ? [] : AV.intro).concat([sector.historia]));
  P.guardar("aventura:intro", true);
}
$("btnAyuda").addEventListener("click", () => decir([AV.controles, "Bit: Los terminales naranjas aún no tienen energía. Los verdes ya están arreglados."]));

/* ---------- Controles ---------- */
addEventListener("keydown", e => {
  if(dlg.open || e.target.closest && e.target.closest("input,textarea")) return;
  teclas[e.key.toLowerCase()] = true;
  if(e.key.toLowerCase() === "e" && !pausa && cercano) usarTerminal(cercano);
});
addEventListener("keyup", e => { teclas[e.key.toLowerCase()] = false; });
addEventListener("blur", () => { for(const k in teclas) teclas[k] = false; });
// Girar arrastrando sobre la escena
let arrastre = null;
renderer.domElement.addEventListener("pointerdown", e => { arrastre = { id: e.pointerId, x: e.clientX }; renderer.domElement.setPointerCapture(e.pointerId); });
renderer.domElement.addEventListener("pointermove", e => { if(arrastre && e.pointerId === arrastre.id){ jugador.yaw -= (e.clientX - arrastre.x) * 0.006; arrastre.x = e.clientX; } });
renderer.domElement.addEventListener("pointerup", () => { arrastre = null; });
renderer.domElement.addEventListener("pointercancel", () => { arrastre = null; });
// Joystick táctil
{
  const j = $("joystick"), palo = $("palo"); let id = null;
  const mover = e => {
    const r = j.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let dx = (e.clientX - cx) / (r.width / 2), dy = (e.clientY - cy) / (r.height / 2);
    const l = Math.hypot(dx, dy); if(l > 1){ dx /= l; dy /= l; }
    joy = { x: dx, y: dy }; palo.style.transform = `translate(${dx * 35}px,${dy * 35}px)`;
  };
  j.addEventListener("pointerdown", e => { id = e.pointerId; j.setPointerCapture(id); mover(e); });
  j.addEventListener("pointermove", e => { if(e.pointerId === id) mover(e); });
  const soltar = () => { id = null; joy = { x: 0, y: 0 }; palo.style.transform = ""; };
  j.addEventListener("pointerup", soltar); j.addEventListener("pointercancel", soltar);
}
$("btnUsar").addEventListener("click", () => { if(cercano) usarTerminal(cercano); });

/* ---------- Bucle ---------- */
let cercano = null, ultimo = performance.now();
function tamano(){
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix();
}
addEventListener("resize", tamano); tamano();

function paso(dt, t){
  if(!pausa){
    let f = 0, s = 0;
    if(teclas["w"] || teclas["arrowup"]) f += 1;
    if(teclas["s"] || teclas["arrowdown"]) f -= 1;
    if(teclas["a"]) s -= 1;
    if(teclas["d"]) s += 1;
    if(teclas["arrowleft"]) jugador.yaw += 2.2 * dt;
    if(teclas["arrowright"]) jugador.yaw -= 2.2 * dt;
    f -= joy.y; s += joy.x;
    const l = Math.hypot(f, s);
    if(l > 0.05){
      const k = Math.min(1, l) / l;
      const sin = Math.sin(jugador.yaw), cos = Math.cos(jugador.yaw);
      const dx = (-sin * f + cos * s) * k, dz = (-cos * f - sin * s) * k;
      jugador.x += dx * jugador.vel * dt; jugador.z += dz * jugador.vel * dt;
      avatar.rotation.y = Math.atan2(-dx, -dz);
    }
    // Límites de la sala y compuerta
    const lim = MEDIA - .6;
    jugador.x = Math.max(-lim, Math.min(lim, jugador.x));
    jugador.z = Math.min(lim, jugador.z);
    const enHueco = puertaAbierta && Math.abs(jugador.x) < hueco - .5;
    if(!enHueco) jugador.z = Math.max(-lim, jugador.z);
    else jugador.z = Math.max(-MEDIA - 1.4, jugador.z);
    // Terminales como obstáculos
    terminales.forEach(tm => {
      const dx = jugador.x - tm.x, dz = jugador.z - tm.z, d = Math.hypot(dx, dz);
      if(d < 1.1 && d > 0){ jugador.x = tm.x + dx / d * 1.1; jugador.z = tm.z + dz / d * 1.1; }
    });
    if(puertaAbierta && jugador.z < -MEDIA - .8 && !ganado) victoria();
  }
  // Terminal cercano
  let mejor = null, md = RADIO_USO;
  terminales.forEach(tm => { const d = Math.hypot(jugador.x - tm.x, jugador.z - tm.z); if(d < md){ md = d; mejor = tm; } });
  cercano = pausa ? null : mejor;
  const av = $("avisoUsar");
  if(cercano){ $("avisoTxt").textContent = sector.terminales[cercano.i] + (resueltos.includes(cercano.i) ? " ✔" : ""); av.hidden = false; }
  else av.hidden = true;

  avatar.position.set(jugador.x, 0, jugador.z);
  const anim = reducido ? 0 : 1;
  bit.position.set(jugador.x + Math.cos(jugador.yaw) * 1.1, 2.3 + Math.sin(t * 2) * .12 * anim, jugador.z - Math.sin(jugador.yaw) * 1.1);
  bit.rotation.y = jugador.yaw + Math.PI * .85;
  terminales.forEach(tm => { tm.nucleo.rotation.y = t * 1.5 * anim; tm.nucleo.position.y = 2.5 + Math.sin(t * 2 + tm.i) * .08 * anim; });
  hojas[0].position.x += ((puertaAbierta ? -hueco * 1.4 : -hueco / 2) - hojas[0].position.x) * Math.min(1, dt * 3);
  hojas[1].position.x += ((puertaAbierta ? hueco * 1.4 : hueco / 2) - hojas[1].position.x) * Math.min(1, dt * 3);
  portal.material.opacity = puertaAbierta ? .55 + Math.sin(t * 3) * .2 * anim : 0;

  // Cámara en tercera persona
  const dist = 6.2, alto = 3.6;
  // Dentro de la sala: si la pared queda detrás, la cámara se acerca en lugar de atravesarla
  const lc = MEDIA - .5;
  let cx = jugador.x + Math.sin(jugador.yaw) * dist, cz = jugador.z + Math.cos(jugador.yaw) * dist;
  cx = Math.max(-lc, Math.min(lc, cx)); cz = Math.min(lc, cz);
  if(jugador.z > -MEDIA + .5) cz = Math.max(-lc, cz);
  camara.position.lerp(new THREE.Vector3(cx, alto, cz), Math.min(1, dt * 6));
  camara.lookAt(jugador.x, 1.4, jugador.z);
}
function bucle(ahora){
  const dt = Math.min(.05, (ahora - ultimo) / 1000); ultimo = ahora;
  paso(dt, ahora / 1000);
  renderer.render(scene, camara);
  requestAnimationFrame(bucle);
}
requestAnimationFrame(bucle);

function victoria(){
  ganado = true;
  P.guardar("aventura:ganado:" + modulo, true);
  decir(["Bit: ¡Lo conseguiste! El " + sector.nombre + " vuelve a tener energía.", "Bit: Puedes volver a la portada y reparar otro sector, o repetir los terminales para practicar."], () => {
    jugador.x = 0; jugador.z = 6; pintarPortada(); $("portada").hidden = false; pausa = true;
  });
}

pintarPortada();

/* Ganchos para las pruebas automáticas (no afectan al juego) */
window.__estacion = {
  ir(i){ const t = terminales[i]; jugador.x = t.x + Math.sin(Math.atan2(-t.x, 4 - t.z)) * 1.6; jugador.z = t.z + Math.cos(Math.atan2(-t.x, 4 - t.z)) * 1.6; },
  irA(x, z){ jugador.x = x; jugador.z = z; },
  personaje(){ return personaje; },
  estado(){ return { modulo, resueltos: resueltos.slice(), total: pasos.length, puertaAbierta, ganado, cercano: cercano ? cercano.i : null, pausa, pasos }; }
};
