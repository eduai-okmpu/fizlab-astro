// @ts-nocheck
/**
 * The realistic lab room every 3D scene stands in: a wooden table, a plaster
 * wall lit through a window, and a board on the wall with the live readings.
 * A scene (src/scenes/*.ts) puts its apparatus on the table with the parts
 * from parts.ts and returns a function that is called every frame.
 */
import { indexed, lowered } from '../kit/sub';
import * as T from 'three';
import { makeParts } from './parts';
import { addMore } from './more';
import { contact, dust, finish } from './look';
import { fit } from '../kit/device';
import { BOARD_PLACE } from './board-place';
import { current, during, EXTRA, NAMES, QUIET } from './names';
import { noisy, noisyText } from '../kit/real';

const PI = Math.PI;
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const canvasTex = (w, h, fn, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = indexed(c.getContext('2d')); fn(g, w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.g = g; return t; };

function woodTex(bump) {
  seed = 11;
  const t = canvasTex(2048, 1024, (g, w, h) => {
    g.fillStyle = bump ? '#999' : '#9a6236'; g.fillRect(0, 0, w, h);
    for (let p = 0; p < 4; p++) {
      const y0 = p * h / 4, off = rnd() * 9, sh = rnd() * .16;
      if (!bump) { g.fillStyle = `rgba(40,18,4,${sh})`; g.fillRect(0, y0, w, h / 4); }
      g.save(); g.beginPath(); g.rect(0, y0, w, h / 4); g.clip();
      for (let i = 0; i < 90; i++) { const y = y0 + rnd() * h / 4; g.strokeStyle = bump ? `rgba(30,30,30,${rnd() * .3})` : `rgba(58,28,10,${.04 + rnd() * .2})`; g.lineWidth = .6 + rnd() * 2.6; g.beginPath(); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * .0032 + off) * 13 + Math.sin(x * .009 + off * 2 + i * .02) * 4); g.stroke(); }
      g.restore(); g.fillStyle = bump ? '#111' : 'rgba(25,10,2,.75)'; g.fillRect(0, y0, w, 3);
    }
  }, !bump);
  t.wrapS = t.wrapT = T.RepeatWrapping; return t;
}

function envMap(pm, dim) {
  const s = new T.Scene(), geo = new T.SphereGeometry(30, 32, 16), col = [], a = new T.Color('#c3c8ca'), b = new T.Color('#94785f'), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const c = b.clone().lerp(a, T.MathUtils.clamp(p.getY(i) / 24 + .5, 0, 1)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new T.Float32BufferAttribute(col, 3)); s.add(new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  for (const [x, y, z, w, h, c, i] of [[-8, 6.7, 3, 6, 3.1, '#fff3df', 11], [-8, 3.3, 3, 6, 3.1, '#fff3df', 9], [8, 5, 5, .9, 9, '#e2eeff', 6], [-3, 5, 11, .5, 8, '#fff', 3.5], [0, 11, 0, 8, 5, '#fff', 2.4], [3.5, 3, 10, 3, 9, '#2a2622', 1], [-6, 2, 9, 2, 8, '#2a2622', 1], [0, -5, 0, 26, 26, '#7a4d2c', 1]]) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 2, 0); s.add(m); }
  return pm.fromScene(s, .015).texture;
}

/** The board on the wall: big readings on the left, an optional graph on the right. */
function makeBoard(scene, cfg) {
  const w = cfg.w, h = cfg.h, PX = 1500, PY = Math.round(1500 * h / w);
  const tex = canvasTex(PX, PY, () => {});
  const grp = new T.Group(); grp.position.set(cfg.x, cfg.y, -2.82); scene.add(grp);
  const frame = new T.Mesh(new T.BoxGeometry(w + .2, h + .2, .1), finish(new T.MeshPhysicalMaterial({ color: '#7d4f28', roughness: .48, clearcoat: .4, clearcoatRoughness: .3 }), 'wood')); frame.castShadow = true; frame.receiveShadow = true; grp.add(frame);
  const face = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex, toneMapped: false })); face.position.z = .056; grp.add(face);
  /* chalk ledge with chalk and a sponge */
  const put = (g, m, x, y, z) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; grp.add(o); return o; }, led = put(new T.BoxGeometry(w * .5, .05, .2), frame.material, w * .12, -h / 2 - .12, .12); void led; put(new T.BoxGeometry(w * .5, .05, .03), frame.material, w * .12, -h / 2 - .085, .215);
  [['#fbfaf4', -.05], ['#ffd45e', .09], ['#ff9a7c', .2]].forEach(([c, x], i) => { const o = put(new T.CylinderGeometry(.022, .022, .2 - i * .04, 14), new T.MeshStandardMaterial({ color: c, roughness: .95 }), w * .12 + x * 3 - .2, -h / 2 - .072, .13); o.rotation.set(PI / 2, 0, PI / 2 + i * .12); });
  put(new T.BoxGeometry(.34, .07, .13), new T.MeshStandardMaterial({ color: '#3f6fb0', roughness: 1 }), w * .12 + w * .2 - .1, -h / 2 - .06, .12); put(new T.BoxGeometry(.34, .03, .13), new T.MeshStandardMaterial({ color: '#d9b36a', roughness: .8 }), w * .12 + w * .2 - .1, -h / 2 - .01, .12);
  /* slate with old chalk marks, painted once */
  const slate = document.createElement('canvas'); slate.width = PX; slate.height = PY; { const g = slate.getContext('2d'), q = g.createRadialGradient(PX * .35, PY * .2, 60, PX * .5, PY * .5, PX * .75); q.addColorStop(0, '#1d5446'); q.addColorStop(1, '#123a31'); g.fillStyle = q; g.fillRect(0, 0, PX, PY); let sd = 77; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 26; i++) { g.save(); g.translate(R() * PX, R() * PY); g.rotate(-.25 + R() * .3); const L = 200 + R() * 520, H = 24 + R() * 60, b = g.createLinearGradient(0, -H, 0, H); b.addColorStop(0, 'rgba(230,245,238,0)'); b.addColorStop(.5, `rgba(230,245,238,${.012 + R() * .022})`); b.addColorStop(1, 'rgba(230,245,238,0)'); g.fillStyle = b; g.fillRect(-L / 2, -H, L, H * 2); g.restore(); } for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(235,248,242,${R() * .06})`; g.fillRect(R() * PX, R() * PY, 1 + R() * 3, 1 + R() * 2); } }
  let last = '', wait = 0;
  const F = '"Golos Text",system-ui,sans-serif';
  const fit = (g, s, x, y, size, max, weight = 700, align = 'left') => { g.textAlign = align; g.font = `${weight} ${size}px ${F}`; const m = g.measureText(s).width; if (m > max) g.font = `${weight} ${Math.max(18, size * max / m)}px ${F}`; g.fillText(s, x, y); };
  return {
    grp,
    /** rows: [label, value][]; graph: { x:[a,b], y:[a,b], xl, yl, lines:[{c,f|pts}], dots:[x,y,c][] } */
    show(rows, graph, dt = 1) {
      wait -= dt; if (wait > 0) return;
      const key = JSON.stringify(rows) + (graph ? JSON.stringify([graph.x, graph.y, graph.dots, graph.key ?? graph.lines.map((l) => l.pts?.length)]) : '');
      if (key === last) return; last = key; wait = .1;
      const g = tex.g; g.drawImage(slate, 0, 0);
      const gw = graph ? PX * .4 : 0, W = PX - gw - 70, n = rows.length, cols = n > 3 ? 2 : 1, R = Math.ceil(n / cols), rh = (PY - 50) / R;
      const one = cols === 1 && R > 1, mw = W / cols - 46; let vs = one ? Math.min(rh * .72, 150) : Math.min(rh * .6, 165), ls = one ? Math.min(rh * .42, 74) : Math.min(rh * .27, 60);
      const room = one ? mw * .42 : mw; g.font = `700 ${vs}px ${F}`; vs *= Math.max(.66, Math.min(1, ...rows.map((q) => room / g.measureText(q[1]).width))); g.font = `500 ${ls}px ${F}`; ls *= Math.min(1, ...rows.map((q) => (one ? mw * .56 : mw) / g.measureText(q[0]).width));
      rows.forEach(([a, v], i) => {
        const cx = 50 + (i % cols) * (W / cols), cy = 25 + Math.floor(i / cols) * rh, top = cy + (rh - vs - ls * 1.35) * .42;
        if (one) { g.fillStyle = '#b9d6cc'; fit(g, a, cx, cy + rh / 2 + ls * .36, ls, mw * .6, 500); g.fillStyle = '#fff'; fit(g, v, cx + mw, cy + rh / 2 + vs * .36, vs, room, 700, 'right'); }
        else { g.fillStyle = '#b9d6cc'; fit(g, a, cx, top + ls * .85, ls, mw, 500); g.fillStyle = '#fff'; fit(g, v, cx, top + ls * 1.35 + vs * .8, vs, mw); }
        if (i >= cols) { g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(cx, cy, mw, 2); }
      });
      if (graph) {
        const x0 = PX - gw + 60, x1 = PX - 40, y0 = 62, y1 = PY - 74, [ax, bx] = graph.x, [ay, by] = graph.y;
        const X = (v) => x0 + (v - ax) / (bx - ax) * (x1 - x0), Y = (v) => y1 - (v - ay) / (by - ay) * (y1 - y0);
        g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { const q = x0 + i / 4 * (x1 - x0), r = y0 + i / 4 * (y1 - y0); g.beginPath(); g.moveTo(q, y0); g.lineTo(q, y1); g.moveTo(x0, r); g.lineTo(x1, r); g.stroke(); }
        g.strokeStyle = '#e8f3ef'; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0, y1); g.lineTo(x1, y1); g.stroke();
        g.fillStyle = '#b9d6cc'; fit(g, graph.yl, x0 + 8, 44, 38, gw * .8, 500); fit(g, graph.xl, x1, PY - 22, 38, gw * .8, 500, 'right');
        g.save(); g.beginPath(); g.rect(x0 - 2, y0 - 6, x1 - x0 + 10, y1 - y0 + 12); g.clip(); g.lineJoin = 'round';
        for (const l of graph.lines) { g.strokeStyle = l.c ?? '#ffd45e'; g.lineWidth = l.w ?? 6; g.beginPath(); if (l.f) for (let i = 0; i <= 260; i++) { const v = ax + (bx - ax) * i / 260, r = l.f(v); if (Number.isFinite(r)) g.lineTo(X(v), Y(r)); } else l.pts.forEach(([a, b]) => g.lineTo(X(a), Y(b))); g.stroke(); }
        g.restore();
        for (const [a, b, c] of graph.dots ?? []) if (a >= ax && a <= bx) { g.fillStyle = c ?? '#ff7a5c'; g.beginPath(); g.arc(X(a), Math.max(y0, Math.min(y1, Y(b))), 13, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke(); }
      }
      tex.needsUpdate = true;
    },
  };
}

export async function createRoom(host, build, get, env) {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, test = new URLSearchParams(location.search).has('still');
  const cv = document.createElement('canvas'); cv.className = 'k3-canvas'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', env.label); host.append(cv);
  const renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: test });
  try { await Promise.race([Promise.all([500, 700].map((w) => document.fonts.load(`${w} 40px "Golos Text"`, 'АҒң09'))), new Promise((r) => setTimeout(r, 1500))]); } catch { /* system font */ }
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; renderer.toneMapping = T.ACESFilmicToneMapping;
  const pm = new T.PMREMGenerator(renderer), scene = new T.Scene(), cam = new T.PerspectiveCamera(27, 1, .5, 90);
  const cfg = { w: 9.7, h: 5.7, x: 0, y: 2.2, yaw: -.16, pitch: .14, dim: false, board: { x: 0, y: 3.95, w: 7.6, h: 1.9 }, near: { x: 0, y: 1.35, h: 3.1, w: 5.2 } };

  const k = makeParts(T, scene, canvasTex); Object.assign(k, { T, scene, cam, canvasTex, cfg, ...env, drags: [] }); addMore(k, T);
  k.setup = (o) => { Object.assign(cfg, o); };
  /** Make a mesh draggable: fn gets the pointer moved in room units. */
  k.drag = (mesh, start, move, end, off) => { k.drags.push({ mesh, start, move, end, ring: true, off }); };
  /** Calls fn when a mesh is tapped or clicked. */
  k.tap = (mesh, fn, o = {}) => { k.drags.push({ mesh, start: fn, tap: true, ...o }); };
  /**
   * Hands a drag over to the lab's own drawing: at() is where the part is on the drawing (its units),
   * map([dx, dy, dz]) turns a move in the room into a move on the drawing. The part slides in the
   * plane y = level (z = level with axis 'z'), or simply follows the screen (axis 's').
   */
  k.pull = (mesh, at, map, o = {}) => {
    let p = [0, 0]; const c = env.drawing, send = (type, x, y, e) => { if (!c) return; c.setPointerCapture = () => {}; c.dispatchEvent(new PointerEvent(type, { clientX: x, clientY: y, pointerId: e?.pointerId ?? 1, bubbles: true })); delete c.setPointerCapture; };
    k.drags.push({ mesh, axis: o.axis ?? 'y', start: (e) => { p = at().slice(); send('pointerdown', p[0], p[1], e); }, move: (m, e) => { const q = map(m); p.l = [p[0] + q[0], p[1] + q[1]]; send('pointermove', ...p.l, e); }, end: (e) => { const q = p.l ?? p; send('pointerup', q[0], q[1], e); }, ring: true, ...o, level: () => (typeof o.level === 'function' ? o.level() : o.level ?? .3) });
  };
  /** Presses a point of the lab's drawing (its units). */
  k.press = (x, y) => { const c = env.drawing; if (c) for (const t of ['pointerdown', 'pointerup', 'click']) { c.setPointerCapture = () => {}; c.dispatchEvent(new (t === 'click' ? MouseEvent : PointerEvent)(t, { clientX: x, clientY: y, bubbles: true })); delete c.setPointerCapture; } };
  /* every part remembers its name while the scene is being built */
  const BY = { lamp: 'lamp', laser: 'laser', screen: 'screen', lens: 'lens', polaroid: 'polaroid', coil: 'coil', spring: 'spring', resistor: 'resistor', boardPlate: 'base', bulb: 'bulb', nucleus: 'nucleus', planet: 'planet', magnet: 'magnet', beaker: 'beaker', thermo: 'thermo', burner: 'burner', tripod: 'tripod', ruler: 'ruler', ramp: 'ramp', piston: 'piston', plate: 'base', key: 'key', battery: 'battery', rheo: 'rheo', flow: 'flow', stand: 'stand', post: 'stand', rail: 'rail', holder: 'holder', wire: 'wire', beam: 'beam', scope: 'scope', gauge: 'gauge' };
  for (const n in BY) if (k[n]) { const f = k[n]; k[n] = (...a) => (current() && /^(coil|spring|wire|holder)$/.test(n) ? f(...a) : during(BY[n], () => f(...a))); }
  { const f = k.dial, g = k.device; k.dial = (...a) => during({ A: 'ammeter', mA: 'ammeter', 'µA': 'galvo', V: 'voltmeter', mV: 'voltmeter' }[a[2]] ?? 'meter', () => f(...a)); k.device = (...a) => during(a[4] ? { n: String(a[4]) } : 'device', () => g(...a));
    const k0 = k.dial, k1 = k.device; k.dial = (...a) => { const o = k0(...a), set = o.set; if (set) o.set = (v, ...r) => set(env.real?.() ? noisy(v) : v, ...r); return o; };
    k.device = (...a) => { const o = k1(...a), set = o.set; if (set) o.set = (v, ...r) => set(env.real?.() ? noisyText(String(v), env.given?.()) : v, ...r); return o; }; }
  k.name = (o, id) => { for (const q of [o].flat()) if (q) { q.userData.part = id; q.userData.own = true; } return o; };
  const add0 = T.Object3D.prototype.add; T.Object3D.prototype.add = function (...o) { const c = current(); if (c) for (const q of o) if (q?.userData && !q.userData.part) q.userData.part = c; return add0.apply(this, o); };
  let update; try { update = build(k, get); } finally { T.Object3D.prototype.add = add0; }
  const built = new Set(scene.children); scene.children.forEach((o, i) => { o.userData.bi = i; });
  let stray = null; for (const e of (EXTRA[env.slug] ?? '').split(' ')) { const m = /^(\d+|\*)(\w+)$/.exec(e); if (!m) continue; if (m[1] === '*') stray ??= m[2]; else if (scene.children[+m[1]]) scene.children[+m[1]].userData.part = m[2]; }
  /* what the eye cannot see: forces, fields, molecules, electrons (src/scenes/unseen.ts); off until asked for */
  const veil = new T.Group(); veil.visible = false; let unseen = null;
  try { const n = scene.children.length, f = env.unseen?.(k, get, scene.children.slice(), veil); const mine = scene.children.slice(n); mine.forEach((o) => veil.add(o)); scene.add(veil); veil.traverse((o) => { o.castShadow = o.receiveShadow = false; o.layers.disable(1); }); unseen = f || null; } catch (e) { console.warn('unseen', env.slug, String(e)); }
 scene.traverse((o: any) => { if (o.material?.userData?.first) o.renderOrder = -1; if (o.material?.transparent && o.material.opacity === 0) { o.layers.disable(1); o.castShadow = o.receiveShadow = false; } });

  /* light: sun through the window, softer when the lab needs a dark room */
  const dim = cfg.dim; scene.background = new T.Color(dim ? '#4a4640' : '#d9d3c8'); scene.environment = envMap(pm, dim); scene.environmentIntensity = dim ? .34 : .95; renderer.toneMappingExposure = dim ? 1.05 : 1.2;
  scene.add(new T.AmbientLight('#fff', dim ? .1 : .14));
  const sun = new T.DirectionalLight(dim ? '#b9c8e6' : '#ffe6c4', dim ? 1.1 : 4.4); sun.position.set(-10, 12, 11.5); sun.target.position.set(.5, 2.2, 0); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 45 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .025; sun.shadow.radius = 3.2;
  const inv = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), fr = new T.Group(); fr.position.copy(sun.position).lerp(sun.target.position, .3); fr.lookAt(sun.target.position); scene.add(fr);
  for (const [x, y, w, h] of [[0, 9.6, 40, 9.4], [0, -9.6, 40, 9.4], [-10.4, 0, 14, 40], [10.4, 0, 14, 40], [0, .75, 8, .2], [-1.6, 0, .2, 10], [1.3, 0, .2, 10]]) { const m = new T.Mesh(new T.BoxGeometry(w, h, .1), inv); m.position.set(x, y, 0); m.castShadow = true; fr.add(m); }
  const map = woodTex(false), bump = woodTex(true);
  const table = k.box(17, .34, 6.2, new T.MeshPhysicalMaterial({ map, bumpMap: bump, bumpScale: 1.2, roughness: .42, clearcoat: .35, clearcoatRoughness: .28 }), 0, -.177, .5, scene, .07); table.castShadow = false; table.layers.disable(1);
  const pl = canvasTex(512, 512, (g) => { g.fillStyle = '#888'; g.fillRect(0, 0, 512, 512); seed = 9; for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},.05)`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 4 + rnd() * 22, 2 + rnd() * 7, rnd() * 3, 0, 7); g.fill(); } }, false); pl.wrapS = pl.wrapT = T.RepeatWrapping; pl.repeat.set(7, 5);
  const wall = new T.Mesh(new T.PlaneGeometry(50, 28), new T.MeshStandardMaterial({ color: dim ? '#8d877c' : '#d8d0c1', roughness: .95, bumpMap: pl, bumpScale: 2.2 })); wall.position.set(0, 4, -2.9); wall.receiveShadow = true; scene.add(wall);
  /* on a phone the board grows upwards so the numbers can be read at a glance */
  if ((host.clientWidth || 600) < 620) {
    if (cfg.board.y === 3.95) { cfg.board = { x: 0, y: 4.75 - 3.4 * (Math.tan(cfg.pitch) - .141), w: 8.3, h: 3.5 }; cfg.w = 9.1; cfg.h = 8.6; cfg.y = 2.75; }
    else { const b = cfg.board, w = Math.min(6.1, b.w * 1.15); cfg.board = { ...b, x: b.x + (w - b.w) * .1, w, h: b.h * 1.25, y: b.y + b.h * .1 }; }
  } else if (cfg.board.y === 3.95) cfg.board = { ...cfg.board, y: 3.95 - 3.4 * (Math.tan(cfg.pitch) - .141) }; // seen from above, the wall slides up
  { const m = BOARD_PLACE[env.slug]?.[(host.clientWidth || 600) < 620 ? 'phone' : 'wide']; if (m) cfg.board = { x: cfg.board.x + m[0], y: cfg.board.y + m[1], w: cfg.board.w * m[2], h: cfg.board.h * m[2] }; }
  const board = makeBoard(scene, cfg.board), small = (host.clientWidth || 600) < 620, soft = contact(renderer, scene, { size: small ? 256 : 512, opacity: dim ? .5 : .62 }), motes = dust(scene, dim); let turn = 0, every = small ? 3 : 2;

  /* camera */
  const cs = { yaw: cfg.yaw - .4, pitch: cfg.pitch + .06, x: cfg.x, y: cfg.y, h: cfg.h * .85, w: cfg.w * .85 }, cg = { yaw: cfg.yaw, pitch: cfg.pitch };
  let W = 1, H = 1, dpr = Math.min(2, devicePixelRatio || 1), close = false, upp = .01, dead = false, vis = true, thumb = false;
  const ray = new T.Raycaster(), v2 = new T.Vector2();
  const size = () => { W = host.clientWidth || 600; H = host.clientHeight || 400; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); };
  function camera(dt) {
    const a = close || thumb ? cfg.near : cfg, q = 1 - Math.exp(-dt * (ptr.size ? 14 : 5)), z = thumb ? 1 : u.z, g = { x: a.x + (thumb ? 0 : u.x), y: a.y + (thumb ? 0 : u.y), h: a.h / z, w: a.w / z }; for (const n of ['x', 'y', 'h', 'w']) cs[n] += (g[n] - cs[n]) * q;
    cs.yaw += (cg.yaw - cs.yaw) * q; cs.pitch += (cg.pitch - cs.pitch) * q;
    const tn = Math.tan(cam.fov * PI / 360), d = Math.max(cs.h / (2 * tn), cs.w / (2 * tn * W / H)); upp = 2 * d * tn / H;
    cam.position.set(cs.x + Math.sin(cs.yaw) * Math.cos(cs.pitch) * d, cs.y + Math.sin(cs.pitch) * d, Math.cos(cs.yaw) * Math.cos(cs.pitch) * d); cam.lookAt(cs.x, cs.y, 0);
    cam.aspect = W / H; cam.near = Math.max(.3, d - 12); cam.far = d + 40; cam.updateProjectionMatrix();
  }
  /* what the visitor does with the picture: turn, tilt, pinch, move, double-tap, or take hold of a part */
  const u = { z: 1, x: 0, y: 0 }, C01 = T.MathUtils.clamp, ptr = new Map(); let dr = null, pin = null, lastTap = 0, tapAt = [0, 0];
  const home = () => { Object.assign(cg, { yaw: cfg.yaw, pitch: cfg.pitch }); Object.assign(u, { z: 1, x: 0, y: 0 }); close = false; env.onView?.(false); };
  const bound = () => { u.z = C01(u.z, .75, 4.5); const m = cfg.w / 2; u.x = C01(u.x, -m, m); u.y = C01(u.y, -cfg.h / 2, cfg.h / 2); };
  const cast = (x, y) => { const r = cv.getBoundingClientRect(); v2.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); ray.setFromCamera(v2, cam); };
  const shown = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const at1 = (x, y) => { cast(x, y); let best = null, bd = 1e9; for (const d of k.drags) { if (!shown(d.mesh)) continue; const q = ray.intersectObject(d.mesh, true)[0]; if (q && q.distance < bd) { bd = q.distance; best = d; } } return best; };
  /** Where a part's ring sits. */
  const spot = (d, v) => { d.mesh.getWorldPosition(v); const o = typeof d.off === 'function' ? d.off() : d.off; if (o) { v.x += o[0]; v.y += o[1]; v.z += o[2]; } return v; };
  const sv = new T.Vector3(), byRing = (x, y, R) => { const r = cv.getBoundingClientRect(); let best = null, bd = R; for (const d of k.drags) { if (!d.ring || !shown(d.mesh) || (d.tap && !d.keep && d.on && !d.on())) continue; spot(d, sv).project(cam); const q = Math.hypot(r.left + (sv.x + 1) / 2 * r.width - x, r.top + (1 - sv.y) / 2 * r.height - y); if (q < bd) { bd = q; best = d; } } return best; };
  /** The part under the pointer; a fingertip also finds small parts next to it. */
  const hit = (e) => { if (!k.drags.length) return null; const d = at1(e.clientX, e.clientY); const mouse = (e.pointerType ?? 'touch') === 'mouse', near = d ?? byRing(e.clientX, e.clientY, (mouse ? 14 : 28) * fit()); if (near || mouse) return near; for (const R of [12 * fit(), 22 * fit()]) for (let i = 0; i < 8; i++) { const q = at1(e.clientX + Math.cos(i * PI / 4) * R, e.clientY + Math.sin(i * PI / 4) * R); if (q) return q; } return null; };
  const pl3 = new T.Plane(), p3 = new T.Vector3();
  /** Where the pointer meets the plane a part slides in. */
  const onPlane = (e, d) => { cast(e.clientX, e.clientY); pl3.setComponents(0, d.axis === 'z' ? 0 : 1, d.axis === 'z' ? 1 : 0, -d.level()); return ray.ray.intersectPlane(pl3, p3) ? [p3.x, p3.y, p3.z] : null; };
  const two = () => { const [a, b] = [...ptr.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
  cv.onpointerdown = (e) => {
    ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { cv.setPointerCapture(e.pointerId); } catch { /* synthetic */ }
    if (ptr.size === 2) { dr?.d?.end?.(); dr = null; const q = two(); pin = { ...q, z: u.z, ux: u.x, uy: u.y }; return; }
    if (ptr.size > 2) return;
    const d = hit(e); dr = { d, x: e.clientX, y: e.clientY, yaw: cg.yaw, p: cg.pitch, moved: false, t: performance.now() };
    if (d && !d.tap) { d.used = true; env.buzz?.(); if (d.level && d.axis !== 's') dr.p0 = onPlane(e, d); d.start?.(e); cv.classList.add('is-held'); }
  };
  cv.onpointermove = (e) => {
    if (ptr.has(e.pointerId)) ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pin && ptr.size >= 2) { const q = two(); u.z = pin.z * q.d / pin.d; bound(); u.x = pin.ux - (q.x - pin.x) / fit() * upp; u.y = pin.uy + (q.y - pin.y) / fit() * upp; bound(); return; }
    if (!dr) { if (!ptr.size && e.pointerType === 'mouse') cv.style.cursor = hit(e) ? 'grab' : ''; return; }
    const dx = (e.clientX - dr.x) / fit(), dy = (e.clientY - dr.y) / fit(); if (Math.hypot(dx, dy) > 8) dr.moved = true;
    if (dr.d) e.stopPropagation(); // some drawings listen on the window for the real pointer
    if (dr.d && !dr.d.tap) { if (dr.d.axis === 's') dr.d.move([dx * upp, -dy * upp, 0], e); else if (dr.d.level) { const q = onPlane(e, dr.d); if (q && dr.p0) dr.d.move(q.map((v, i) => v - dr.p0[i]), e); } else dr.d.move(dx * upp, -dy * upp); return; }
    const s = e.pointerType === 'mouse' ? .006 : .0052; cg.yaw = C01(dr.yaw - dx * s, -1, 1); cg.pitch = C01(dr.p + dy * s * .7, .03, .8);
  };
  const up = (e) => {
    ptr.delete(e.pointerId); cv.classList.remove('is-held'); if (ptr.size < 2) pin = null;
    const q = dr; dr = null; if (!q) return; if (q.d) e.stopPropagation();
    if (q.d && !q.d.tap) { q.d.end?.(e); if (!q.moved && e.type !== 'pointercancel') label(e.clientX, e.clientY); return; }
    if (e.type === 'pointercancel' || q.moved) return;
    if (!q.d) label(e.clientX, e.clientY);
    if (q.d) { q.d.used = true; env.buzz?.(); q.d.start?.(e); return; }
    const now = performance.now(); if (now - lastTap < 340 && Math.hypot(e.clientX - tapAt[0], e.clientY - tapAt[1]) < 30 * fit()) { lastTap = 0; if (close || u.z > 1.2) home(); else { close = true; env.onView?.(true); } } else { lastTap = now; tapAt = [e.clientX, e.clientY]; }
  };
  cv.onpointerup = cv.onpointercancel = up;
  /* a vertical swipe still scrolls the page; two fingers or a finger on a part never do */
  const noScroll = (e) => { if (e.touches.length > 1) { e.preventDefault(); return; } const d = hit(e.touches[0]); if (d && !d.tap) e.preventDefault(); }, noMove = (e) => { if (e.touches.length > 1 || (dr?.d && !dr.d.tap)) e.preventDefault(); };
  cv.addEventListener('touchstart', noScroll, { passive: false }); cv.addEventListener('touchmove', noMove, { passive: false });
  cv.addEventListener('wheel', (e) => { if (!e.ctrlKey && !document.fullscreenElement && !host.closest('.is-full')) return; e.preventDefault(); u.z *= Math.exp(-e.deltaY * .0016); bound(); }, { passive: false });
  cv.tabIndex = 0; cv.onkeydown = (e) => { const f = { ArrowLeft: () => { cg.yaw = C01(cg.yaw - .12, -1, 1); }, ArrowRight: () => { cg.yaw = C01(cg.yaw + .12, -1, 1); }, ArrowUp: () => { cg.pitch = C01(cg.pitch + .08, .03, .8); }, ArrowDown: () => { cg.pitch = C01(cg.pitch - .08, .03, .8); }, '+': () => { u.z *= 1.2; bound(); }, '=': () => { u.z *= 1.2; bound(); }, '-': () => { u.z /= 1.2; bound(); }, '0': home }[e.key]; if (f && !e.ctrlKey && !e.metaKey) { e.preventDefault(); f(); } };
  /* names: a tap shows one, the button shows them all */
  const nameOf = (o) => { for (let q = o; q && q !== scene; q = q.parent) { const c = q.userData.part; if (c) return typeof c === 'string' ? (NAMES[c] ? { id: c, name: NAMES[c][env.lang === 'kk' ? 0 : 1], note: NAMES[c][env.lang === 'kk' ? 2 : 3] ?? '' } : null) : { id: 'device', name: c.n, note: '' }; if (q.parent === scene && q.userData.bi === undefined && stray && !q.userData.room) return { id: stray, name: NAMES[stray][env.lang === 'kk' ? 0 : 1], note: '' }; } return null; };
  const chip = (cls) => { const e = document.createElement('div'); e.className = cls; host.append(e); return e; }, place = (e, v) => { sv.copy(v).project(cam); const x = (sv.x + 1) / 2 * W, y = (1 - sv.y) / 2 * H, w = e.offsetWidth, h = e.offsetHeight; e.style.transform = `translate(${Math.round(C01(x - w / 2, 6, Math.max(6, W - w - 6)))}px,${Math.round(C01(y - h - 14, 6, H - h - 6))}px)`; e.style.setProperty('--px', `${Math.round(C01(x - C01(x - w / 2, 6, Math.max(6, W - w - 6)), 12, w - 12))}px`); return [x, y]; };
  let one = null, all = null;
  const unlabel = () => { one?.e.remove(); one = null; };
  const see = (q) => { if (!q.object.isMesh || !shown(q.object)) return false; const m = q.object.material; return !(m.transparent && m.opacity === 0) && m.colorWrite !== false; };
  function label(x, y) {
    unlabel(); cast(x, y); const hs = ray.intersectObjects(scene.children.filter((o) => o !== veil), true).filter(see), h = hs[0]; if (!h || h.object.userData.room) return; let n = nameOf(h.object), at = h.point; if (!n) { const g = hs.find((q) => !q.object.userData.room && nameOf(q.object)); if (!g) return; n = nameOf(g.object); at = g.point; }
    const e = chip('k3-name'); e.innerHTML = '<b></b><span></span>'; e.firstChild.append(...lowered(n.name)); n.note ? (e.lastChild.textContent = n.note) : e.lastChild.remove(); e.setAttribute('role', 'status'); one = { e, p: at.clone(), t: time }; env.buzz?.(5);
  }
  const names = (on) => { all?.forEach((q) => q.e.remove()); all = null; unlabel(); if (!on) return; all = []; const seen = new Set(), bx = new T.Box3(), list = []; scene.updateMatrixWorld(true); scene.traverse((o) => { if (o === veil || o.userData.room || !o.userData.part && !(o.parent === scene && o.userData.bi === undefined && stray) || o.isSprite || !shown(o)) return; if (o.parent?.userData?.part === o.userData.part && o.parent !== scene) return; const n = nameOf(o); if (!n || QUIET.has(n.id) || seen.has(n.name)) return; bx.setFromObject(o); const s = bx.getSize(new T.Vector3()); if (bx.isEmpty() || bx.max.y < .05 || s.length() < .12 || s.length() > 30) return; seen.add(n.name); list.push({ o, n, s: s.length(), d: o.worldToLocal(bx.getCenter(new T.Vector3())) }); }); list.sort((a, b) => b.s - a.s).slice(0, 14).forEach((q) => { const e = chip('k3-name is-small'); e.textContent = q.n.name; all.push({ e, ...q }); }); };
  const nv = new T.Vector3(); let nt = 0;
  const tickNames = () => { if (one) { if (time - one.t > 7) unlabel(); else place(one.e, one.p); } if (!all) return; const boxes = []; if (time < nt) return; nt = time + .05; for (const q of all) { q.o.localToWorld(nv.copy(q.d)); const [x, y] = place(q.e, nv), w = q.e.offsetWidth, h = q.e.offsetHeight, X0 = C01(x - w / 2, 6, W - w - 6), free = (Y) => Y > 4 && Y + h < H - 4 && !boxes.some((c) => X0 < c[0] + c[2] + 3 && c[0] < X0 + w + 3 && Y < c[1] + c[3] + 3 && c[1] < Y + h + 3), out = x < 0 || x > W || y < 0 || y > H || !shown(q.o), Y = out ? undefined : [y - h - 14, y - h * 2 - 18, y - h * 3 - 22, y + 10, y + h + 14].find(free), bad = Y === undefined; q.e.style.opacity = bad ? '0' : '1'; if (!bad) { q.e.style.transform = `translate(${Math.round(X0)}px,${Math.round(Y)}px)`; q.e.classList.toggle('no-tip', Y > y - h - 13 || Y < y - h - 15); boxes.push([X0, Y, w, h]); } } };
  /* a breathing ring marks the parts that can be moved, until one has been */
  const rt = canvasTex(128, 128, (g) => { g.lineWidth = 13; g.strokeStyle = 'rgba(10,50,40,.8)'; g.beginPath(); g.arc(64, 64, 48, 0, 7); g.stroke(); g.lineWidth = 5; g.strokeStyle = '#fff'; g.beginPath(); g.arc(64, 64, 48, 0, 7); g.stroke(); }), rings = k.drags.filter((d) => d.ring).map((d) => { const o = new T.Sprite(new T.SpriteMaterial({ map: rt, transparent: true, depthTest: false, toneMapped: false })); o.renderOrder = 50; scene.add(o); return { d, o }; });
  const pulse = (t) => { const any = k.drags.some((d) => d.used && d.ring && !d.keep); for (const { d, o } of rings) { o.visible = !thumb && shown(d.mesh) && (d.keep || !any) && (d.on ? d.on() : true); if (!o.visible) continue; spot(d, o.position); const q = d.keep ? 0 : (Math.sin(t * 3.2) + 1) / 2; o.scale.setScalar(upp * (d.keep ? 36 : 40 + q * 14)); o.material.opacity = .95 - q * .45; } };

  for (const o of scene.children) if (!built.has(o)) o.traverse((q) => { q.userData.room = true; });
  let last = performance.now(), sum = 0, cnt = 0, time = 0;
  const tick = (dt) => { time += dt; k.time = time; const r = update(dt, time); if (unseen && veil.visible) { try { unseen(dt, time); } catch (e) { console.warn('unseen', env.slug, String(e)); unseen = null; } } if (test && window.__k3) window.__k3.out = r; if (r) board.show(env.real?.() ? r.rows.map(([a, b]) => [a, noisyText(b, env.given?.())]) : r.rows, r.graph, dt); motes(time); camera(dt); pulse(time); tickNames(); if (turn++ % every === 0) soft.update(); };
  const frame = (now) => { if (dead) return; const raw = (now - last) / 1000; last = now; if (!vis || cv.clientWidth === 0) return; tick(Math.min(.05, Math.max(.001, raw))); renderer.render(scene, cam); if (raw < .5) { sum += raw; if (++cnt === 40) { if (sum / 40 > .027 && dpr > .7) { dpr = Math.max(.7, dpr * .82); every = Math.min(12, every * 2); size(); } sum = cnt = 0; } } };
  const ro = new ResizeObserver(() => { size(); camera(0); renderer.render(scene, cam); }); ro.observe(host);
  const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; }); io.observe(host);
  size(); if (still || test) { Object.assign(cs, cfg, cg); }
  if (test) window.__k3 = { board: board.grp, room: cfg, drags: k.drags, get, scene, veil, names, label, hasUnseen: !!unseen, nameOf, spot: (i) => { const v = spot(k.drags[i], new T.Vector3()).project(cam), r = cv.getBoundingClientRect(); return [r.x + (v.x + 1) / 2 * r.width, r.y + (1 - v.y) / 2 * r.height]; }, cs, cg, u, k, cam, w: cfg.near.w, h: cfg.near.h, x: cfg.near.x, step(n, o = {}) { thumb = !!o.thumb; if (o.view) Object.assign(cfg.near, o.view); board.grp.visible = !thumb; if (thumb) { cg.yaw = cs.yaw = cfg.near.yaw ?? -.3; cg.pitch = cs.pitch = cfg.near.pitch ?? .2; Object.assign(cs, { x: cfg.near.x, y: cfg.near.y, h: cfg.near.h, w: cfg.near.w }); } every = 1e9; turn = 1; for (let i = 0; i < n; i++) tick(1 / 30); size(); camera(0); soft.update(); renderer.render(scene, cam); return renderer.info.render.triangles; } };
  else renderer.setAnimationLoop(frame);
  return {
    zoom(on) { close = on; Object.assign(u, { z: 1, x: 0, y: 0 }); },
    home,
    names, unseen: unseen ? (on) => { veil.visible = on; for (const o of veil.userData.hide ?? []) o.visible = !on; } : null, note: () => veil.userData.note ?? '',
    /** True when some part of the scene can be moved or tapped. */
    parts: k.drags.length > 0,
    destroy() { dead = true; unlabel(); names(false); renderer.setAnimationLoop(null); ro.disconnect(); io.disconnect(); scene.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); pm.dispose(); soft.dispose(); renderer.dispose(); cv.remove(); },
  };
}
