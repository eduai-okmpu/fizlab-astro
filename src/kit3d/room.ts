// @ts-nocheck
/**
 * The realistic lab room every 3D scene stands in: a wooden table, a plaster
 * wall lit through a window, and a board on the wall with the live readings.
 * A scene (src/scenes/*.ts) puts its apparatus on the table with the parts
 * from parts.ts and returns a function that is called every frame.
 */
import * as T from 'three';
import { makeParts } from './parts';
import { addMore } from './more';
import { contact, dust, finish } from './look';

const PI = Math.PI;
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const canvasTex = (w, h, fn, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g, w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.g = g; return t; };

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
  k.drag = (mesh, start, move, end) => { k.drags.push({ mesh, start, move, end }); };
  const update = build(k, get); scene.traverse((o: any) => { if (o.material?.userData?.first) o.renderOrder = -1; });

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
  const board = makeBoard(scene, cfg.board), small = (host.clientWidth || 600) < 620, soft = contact(renderer, scene, { size: small ? 256 : 512, opacity: dim ? .5 : .62 }), motes = dust(scene, dim); let turn = 0, every = small ? 3 : 2;

  /* camera */
  const cs = { yaw: cfg.yaw - .4, pitch: cfg.pitch + .06, x: cfg.x, y: cfg.y, h: cfg.h * .85, w: cfg.w * .85 }, cg = { yaw: cfg.yaw, pitch: cfg.pitch };
  let W = 1, H = 1, dpr = Math.min(2, devicePixelRatio || 1), close = false, upp = .01, dead = false, vis = true, thumb = false;
  const ray = new T.Raycaster(), v2 = new T.Vector2();
  const size = () => { W = host.clientWidth || 600; H = host.clientHeight || 400; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); };
  function camera(dt) {
    const a = close || thumb ? cfg.near : cfg, q = 1 - Math.exp(-dt * 3.4); for (const n of ['x', 'y', 'h', 'w']) cs[n] += (a[n] - cs[n]) * q;
    cs.yaw += (cg.yaw - cs.yaw) * q; cs.pitch += (cg.pitch - cs.pitch) * q;
    const tn = Math.tan(cam.fov * PI / 360), d = Math.max(cs.h / (2 * tn), cs.w / (2 * tn * W / H)); upp = 2 * d * tn / H;
    cam.position.set(cs.x + Math.sin(cs.yaw) * Math.cos(cs.pitch) * d, cs.y + Math.sin(cs.pitch) * d, Math.cos(cs.yaw) * Math.cos(cs.pitch) * d); cam.lookAt(cs.x, cs.y, 0);
    cam.aspect = W / H; cam.near = Math.max(.3, d - 12); cam.far = d + 40; cam.updateProjectionMatrix();
  }
  let dr = null;
  const hit = (e) => { if (!k.drags.length) return null; const r = cv.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, cam); for (const d of k.drags) if (ray.intersectObject(d.mesh, true).length) return d; return null; };
  cv.onpointerdown = (e) => { const d = hit(e); if (d) { d.start?.(); cv.setPointerCapture(e.pointerId); } dr = { d, x: e.clientX, y: e.clientY, yaw: cg.yaw, p: cg.pitch }; };
  cv.onpointermove = (e) => { if (!dr) { cv.style.cursor = hit(e) ? 'grab' : ''; return; } const dx = e.clientX - dr.x, dy = e.clientY - dr.y; if (dr.d) dr.d.move(dx * upp, -dy * upp); else { cg.yaw = T.MathUtils.clamp(dr.yaw - dx * .006, -1, 1); if (e.pointerType === 'mouse') cg.pitch = T.MathUtils.clamp(dr.p + dy * .004, .03, .8); } };
  cv.onpointerup = cv.onpointercancel = () => { dr?.d?.end?.(); dr = null; };
  const noScroll = (e) => { const t = e.touches[0]; if (hit(t)) e.preventDefault(); }; cv.addEventListener('touchstart', noScroll, { passive: false });

  let last = performance.now(), sum = 0, cnt = 0, time = 0;
  const tick = (dt) => { time += dt; k.time = time; const r = update(dt, time); if (test && window.__k3) window.__k3.out = r; if (r) board.show(r.rows, r.graph, dt); motes(time); camera(dt); if (turn++ % every === 0) soft.update(); };
  const frame = (now) => { if (dead) return; const raw = (now - last) / 1000; last = now; if (!vis || cv.clientWidth === 0) return; tick(Math.min(.05, Math.max(.001, raw))); renderer.render(scene, cam); if (raw < .5) { sum += raw; if (++cnt === 40) { if (sum / 40 > .027 && dpr > .7) { dpr = Math.max(.7, dpr * .82); every = Math.min(12, every * 2); size(); } sum = cnt = 0; } } };
  const ro = new ResizeObserver(() => { size(); if (test) renderer.render(scene, cam); }); ro.observe(host);
  const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; }); io.observe(host);
  size(); if (still || test) { Object.assign(cs, cfg, cg); }
  if (test) window.__k3 = { get, w: cfg.near.w, h: cfg.near.h, x: cfg.near.x, step(n, o = {}) { thumb = !!o.thumb; if (o.view) Object.assign(cfg.near, o.view); board.grp.visible = !thumb; if (thumb) { cg.yaw = cs.yaw = cfg.near.yaw ?? -.3; cg.pitch = cs.pitch = cfg.near.pitch ?? .2; Object.assign(cs, { x: cfg.near.x, y: cfg.near.y, h: cfg.near.h, w: cfg.near.w }); } every = 1e9; turn = 1; for (let i = 0; i < n; i++) tick(1 / 30); size(); camera(0); soft.update(); renderer.render(scene, cam); return renderer.info.render.triangles; } };
  else renderer.setAnimationLoop(frame);
  return {
    zoom(on) { close = on; },
    destroy() { dead = true; renderer.setAnimationLoop(null); ro.disconnect(); io.disconnect(); scene.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material].flat()) { m?.map?.dispose(); m?.dispose?.(); } }); pm.dispose(); soft.dispose(); renderer.dispose(); cv.remove(); },
  };
}
