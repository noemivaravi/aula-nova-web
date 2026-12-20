import * as THREE from "../vendor/three/three.module.min.js";
/* Personajes de Estación NOVA. Estilo amable: cabeza grande, formas redondas, ojos grandes con brillo, mejillas y sonrisa.
   Cada función devuelve un THREE.Group con los pies en y = 0 mirando hacia -z. */
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .4, metalness: .1, ...o });
const E = c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1 });
const B = c => new THREE.MeshBasicMaterial({ color: c });
const sph = (r, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => { const k = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), m); k.position.set(x, y, z); k.scale.set(sx, sy, sz); return k; };
const cap = (r, l, m, x = 0, y = 0, z = 0) => { const k = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 8, 20), m); k.position.set(x, y, z); return k; };
const cyl = (r1, r2, h, m, x = 0, y = 0, z = 0) => { const k = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 24), m); k.position.set(x, y, z); return k; };
/* Cara amable sobre una superficie que mira a -z en (0, y, z) */
function cara(g, y, z, { ojo = 0x0b1e3a, sep = .16, r = .085, mejillas = 0xff8fab, boca = 0x0b1e3a, brilla = false } = {}){
  [-1, 1].forEach(s => {
    g.add(sph(r, brilla ? E(ojo) : B(ojo), s * sep, y, z, 1, 1.2, .5));
    g.add(sph(r * .38, B(0xffffff), s * sep + .025, y + .04, z - r * .45, 1, 1, .4));
    g.add(sph(r * .7, B(mejillas), s * (sep + .1), y - .11, z + .015, 1, .6, .3));
  });
  const sonrisa = new THREE.Mesh(new THREE.TorusGeometry(.065, .016, 8, 20, Math.PI), brilla ? E(boca) : B(boca));
  sonrisa.position.set(0, y - .09, z - .01); sonrisa.rotation.z = Math.PI; g.add(sonrisa);
}
/* A · NOVA-1, robot explorador: cabeza-pantalla redondeada con cara luminosa */
export function nova1(color = 0x3b82f6){
  const g = new THREE.Group(), blanco = M(0xf8fafc), col = M(color), gris = M(0x64748b);
  [-.17, .17].forEach(x => { g.add(cap(.1, .12, gris, x, .2)); g.add(sph(.15, col, x, .07, -.04, 1, .6, 1.3)); });
  g.add(sph(.38, blanco, 0, .68, 0, 1, .95, .85));
  g.add(sph(.2, col, 0, .66, -.24, 1, 1, .4));
  g.add(sph(.06, E(0xfde047), 0, .7, -.33));
  [-1, 1].forEach(s => { const b = cap(.08, .22, blanco, s * .42, .64, 0); b.rotation.z = s * .5; g.add(b); g.add(sph(.1, col, s * .52, .46)); });
  g.add(sph(.18, col, 0, .72, .32, 1.2, 1.2, .8));
  // cabeza grande
  g.add(sph(.5, blanco, 0, 1.38, 0, 1.15, .95, .95));
  g.add(sph(.4, M(0x0b1e3a, { roughness: .2 }), 0, 1.38, -.33, 1, .72, .45));
  cara(g, 1.42, -.49, { ojo: 0x67e8f9, mejillas: 0xff8fab, boca: 0x67e8f9, brilla: true });
  [-1, 1].forEach(s => g.add(sph(.12, col, s * .58, 1.38, 0, .6, 1, 1)));
  g.add(cyl(.02, .02, .25, gris, 0, 1.95)); g.add(sph(.08, E(0xfb923c), 0, 2.1));
  return g;
}
/* B · NOVA-2, astronauta robótica: casco de burbuja, cara de robot dentro */
export function nova2(color = 0x8b5cf6){
  const g = new THREE.Group(), blanco = M(0xf8fafc), col = M(color), gris = M(0x94a3b8);
  [-.17, .17].forEach(x => { g.add(cap(.11, .14, blanco, x, .22)); g.add(sph(.15, col, x, .07, -.04, 1, .6, 1.3)); });
  g.add(sph(.37, blanco, 0, .7, 0, 1, 1, .9)); g.add(cyl(.33, .33, .07, col, 0, .62));
  g.add(sph(.1, E(0x22c55e), -.08, .78, -.31, 1, 1, .4)); g.add(sph(.1, E(0xfacc15), .08, .78, -.31, 1, 1, .4));
  [-1, 1].forEach(s => { const b = cap(.09, .22, blanco, s * .42, .66, 0); b.rotation.z = s * .45; g.add(b); g.add(sph(.11, col, s * .52, .47)); });
  g.add(cap(.2, .2, gris, 0, .78, .32));
  // casco burbuja con cara dentro
  g.add(sph(.42, M(0xfde4cf, { roughness: .6 }), 0, 1.38, 0));
  cara(g, 1.42, -.4, { ojo: 0x1e293b, mejillas: 0xff8fab, boca: 0x1e293b });
  g.add(sph(.55, new THREE.MeshPhysicalMaterial({ color: 0xbfe9ff, transparent: true, opacity: .25, roughness: 0, metalness: 0, clearcoat: 1 }), 0, 1.38, 0));
  g.add(cyl(.42, .45, .12, col, 0, .97));
  [-1, 1].forEach(s => g.add(sph(.1, col, s * .55, 1.38, 0, .6, 1, 1)));
  g.add(cyl(.018, .018, .22, gris, .25, 1.95)); g.add(sph(.06, E(0xfb923c), .25, 2.08));
  return g;
}
/* C · Bit, dron ayudante: bola con cara, anillo de hélices */
export function bit(){
  const g = new THREE.Group(), blanco = M(0xf8fafc), cian = M(0x22d3ee), gris = M(0x64748b);
  g.add(sph(.36, blanco));
  g.add(sph(.26, M(0x0b1e3a, { roughness: .2 }), 0, .08, -.2, 1.1, .8, .6));
  cara(g, .12, -.36, { ojo: 0x67e8f9, sep: .09, r: .055, boca: 0x67e8f9, brilla: true });
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(.5, .05, 12, 48), cian); anillo.rotation.x = Math.PI / 2; anillo.position.y = -.2; g.add(anillo);
  [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2 + Math.PI / 4; const h = sph(.16, gris, Math.cos(a) * .5, -.14, Math.sin(a) * .5, 1, .1, .35); h.rotation.y = a; g.add(h); });
  [-1, 1].forEach(s => g.add(sph(.07, cian, s * .37, -.02, -.1)));
  g.add(cyl(.015, .015, .18, gris, 0, .42)); g.add(sph(.055, E(0xfb923c), 0, .53));
  return g;
}
