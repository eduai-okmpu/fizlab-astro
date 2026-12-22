import * as T from 'three';
import { RoundedBoxGeometry as RB } from './RoundedBoxGeometry.js';
const $ = (i) => document.getElementById(i), PI = Math.PI, clamp = T.MathUtils.clamp;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, test = new URLSearchParams(location.search).has('test');

/* ---------- стили ---------- */
const V = [
  { fov: 28, yaw: -.3, pitch: .13, bg: '#d9d3c8', exp: 1.22, envI: .95, sun: ['#ffe6c4', 4.6, [-6.5, 7.5, 7]], amb: .12,
    env: { sky: '#c3c8ca', low: '#94785f', boxes: [[-8, 5, 3, 6, 7, '#fff3df', 9], [7, 6, 4, 3, 5, '#cfe2ff', 2.2], [0, 11, 0, 8, 5, '#ffffff', 2]] } },
  { fov: 24, yaw: .28, pitch: .07, bg: '#f1f1f1', exp: 1.02, envI: .95, sun: ['#ffffff', 2.6, [-5, 10, 7]], amb: .35,
    env: { sky: '#dcdcdc', low: '#bdbdbd', boxes: [[-8, 4, 2, 2.2, 11, '#ffffff', 11], [8, 4, 1, 1.6, 11, '#ffffff', 9], [0, 12, 0, 9, 6, '#ffffff', 5], [4, 3, 9, .5, 9, '#111111', 1], [-4, 3, 9, .5, 9, '#111111', 1]] } },
  { fov: 13, yaw: -.62, pitch: .46, bg: '#a9dbff', exp: 1.0, envI: .75, sun: ['#fff1d6', 3.1, [-5, 11, 6]], amb: .5,
    env: { sky: '#cfe9ff', low: '#ffd9c2', boxes: [[0, 12, 0, 12, 12, '#ffffff', 3]] } },
];
const LIQ = [
  { n: 'су', r: 1000, c: '#5cb6e6' }, { n: 'тұзды су', r: 1200, c: '#3fc4b4' },
  { n: 'май', r: 900, c: '#f0b51e' }, { n: 'спирт', r: 800, c: '#b7a2ee' }];

/* ---------- физика: 1 см³ = VB/100 куб. бірлік ---------- */
const RB0 = .32, HB = .95, VB = PI * RB0 * RB0 * HB, RC = .8, AC = PI * RC * RC, RM = .3, AM = PI * RM * RM;
const L0 = 1.72, MX = 1.74, CASE = 1.5, STR = .14, NECK = .13, SC = 1.02, P0 = 2.646;
const ext = (P) => P / 4 * SC, CY0 = 2.22 + HB + STR + NECK + ext(P0) + CASE / 2, TRAVEL = 1.84;
const S = { goal: 0, c: 0, bot: 2.22, v: 0, level: L0, spill: 0, liq: 0, flow: 0, wave: 0, t: 0 };
const caseY = () => CY0 - S.c, sub = () => clamp((S.level - S.bot) / HB, 0, 1);
const extNow = () => caseY() - CASE / 2 - NECK - STR - HB - S.bot;
function physics(dt) {
  S.t += dt;
  S.c += (S.goal - S.c) * Math.min(1, dt * 7);
  const F = LIQ[S.liq].r * 9.8 * 1e-4 * sub(), k = 4 / SC;               // Н, Н/бірлік
  const net = k * extNow() + F - P0;                                       // жоғары оң
  S.v += (net * 34 - S.v * (3.2 + 9 * sub())) * dt; S.bot += S.v * dt;
  const V = sub() * VB; S.level = L0 + (V - S.spill) / AC;
  S.flow = Math.max(0, S.level - L0) * 5.5; if (S.flow < .0012) S.flow = 0; S.spill += S.flow * dt;
  const s = sub(); if (s > 0 && s < 1) S.wave = Math.min(.034, S.wave + Math.abs(S.v) * dt * .11);
  S.wave *= Math.exp(-dt * 1.5);
}

/* ---------- сцена ---------- */
let renderer;
try { renderer = new T.WebGLRenderer({ canvas: $('cv'), antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('hint').textContent = 'Бұл браузерде 3D (WebGL) өшірулі. Chrome немесе Safari-де ашып көріңіз.'; $('sw').hidden = true; $('sw').style.display = 'none'; throw e; }
renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.toneMapping = T.ACESFilmicToneMapping;
const pmrem = new T.PMREMGenerator(renderer), cam = new T.PerspectiveCamera(28, 1, .1, 120);
let vi = 0, scene, O = {}, view = 'all', forces = false, W = 1, H = 1, dpr = Math.min(1.75, devicePixelRatio || 1);
const liqCol = new T.Color(LIQ[0].c);

const canvasTex = (w, h, fn, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
function woodTex(base, dark, bump) {
  seed = 11;
  return canvasTex(2048, 1024, (g, w, h) => {
    g.fillStyle = bump ? '#999' : base; g.fillRect(0, 0, w, h);
    const n = 4;
    for (let p = 0; p < n; p++) {
      const y0 = p * h / n, off = rnd() * 9, sh = rnd() * .16;
      if (!bump) { g.fillStyle = `rgba(40,18,4,${sh})`; g.fillRect(0, y0, w, h / n); }
      g.save(); g.beginPath(); g.rect(0, y0, w, h / n); g.clip();
      for (let i = 0; i < 95; i++) {
        const y = y0 + rnd() * h / n; g.strokeStyle = bump ? `rgba(30,30,30,${rnd() * .3})` : `rgba(${dark},${.04 + rnd() * .2})`; g.lineWidth = .6 + rnd() * 2.6; g.beginPath();
        for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * .0032 + off) * 13 + Math.sin(x * .009 + off * 2 + i * .02) * 4); g.stroke();
      }
      g.restore(); g.fillStyle = bump ? '#111' : 'rgba(25,10,2,.75)'; g.fillRect(0, y0, w, 3);
    }
  }, !bump);
}
const blobTex = canvasTex(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(.55, 'rgba(0,0,0,.55)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });

const add = (geo, mat, x = 0, y = 0, z = 0, p = scene, cast = true) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; p.add(m); return m; };
const lathe = (pts, seg = 72) => new T.LatheGeometry(pts.map((p) => new T.Vector2(p[0], p[1])), seg);
/** Цилиндр с фаской */
const puck = (r, h, b, seg = 72) => { const a = [[0, 0]]; for (let i = 0; i <= 5; i++) { const t = i / 5 * PI / 2; a.push([r - b + Math.sin(t) * b, b - Math.cos(t) * b]); } for (let i = 0; i <= 5; i++) { const t = i / 5 * PI / 2; a.push([r - b + Math.cos(t) * b, h - b + Math.sin(t) * b]); } a.push([0, h]); return lathe(a, seg); };
const std = (o) => new T.MeshStandardMaterial(o), phy = (o) => new T.MeshPhysicalMaterial(o);
const blob = (x, z, r, a, y = .004) => { const m = add(new T.PlaneGeometry(r * 2, r * 2), new T.MeshBasicMaterial({ map: blobTex, transparent: true, opacity: a, depthWrite: false, toneMapped: false }), x, y, z, scene, false); m.rotation.x = -PI / 2; m.receiveShadow = false; m.renderOrder = -1; };

/** Стекло: прозрачно в центре, плотнее на краях */
function glassMat(tint, mid, rim, pow = 2.6, hi = .55) {
  const m = phy({ color: tint, roughness: .03, metalness: 0, transparent: true, depthWrite: false, side: T.DoubleSide, envMapIntensity: 1.5, specularIntensity: 1 });
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),${pow.toFixed(2)});float lum=dot(outgoingLight,vec3(.3,.6,.1));diffuseColor.a=clamp(mix(${mid.toFixed(3)},${rim.toFixed(3)},fr)+max(0.,lum-.95)*${hi.toFixed(2)},0.,1.);\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => `glass${mid}|${rim}|${pow}|${hi}`;
  return m;
}
const waterMat = (clay) => clay
  ? phy({ color: liqCol, roughness: .22, transparent: true, opacity: .9, clearcoat: .6, depthWrite: false })
  : phy({ color: '#ffffff', roughness: .02, transmission: 1, thickness: 1.1, ior: 1.2, attenuationColor: liqCol, attenuationDistance: vi === 1 ? 1.5 : 1.45, specularIntensity: .7, envMapIntensity: 1.1 });

function envFor(e) {
  const s = new T.Scene(), geo = new T.SphereGeometry(30, 32, 16), col = [], a = new T.Color(e.sky), b = new T.Color(e.low), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const c = b.clone().lerp(a, clamp(p.getY(i) / 24 + .5, 0, 1)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new T.Float32BufferAttribute(col, 3)); s.add(new T.Mesh(geo, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
  for (const [x, y, z, w, h, c, i] of e.boxes) { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 2, 0); s.add(m); }
  return pmrem.fromScene(s, .015).texture;
}

/* шкала динамометра */
const faceTex = (st) => canvasTex(512, 1536, (g, w, h) => {
  g.fillStyle = st.face; g.fillRect(0, 0, w, h);
  const y0 = h * (.5 - SC / 2 / CASE) + 40, px = h / CASE, X = 236;
  g.fillStyle = st.ink; g.font = `700 60px ${st.font}`; g.textAlign = 'left'; g.fillText('Н', 392, 118);
  g.fillStyle = st.slot; g.beginPath(); g.roundRect(128, y0 - 34, 72, SC * px + 68, 36); g.fill();
  g.strokeStyle = g.fillStyle = st.ink;
  for (let i = 0; i <= 80; i++) { const y = y0 + i / 80 * SC * px, M = i % 10 === 0, m = i % 2 === 0; g.lineWidth = M ? 9 : m ? 5 : 3; g.beginPath(); g.moveTo(X, y); g.lineTo(X + (M ? 82 : m ? 52 : 34), y); g.stroke(); if (M) { g.font = `700 ${i % 20 ? 54 : 78}px ${st.font}`; g.fillText(String(i / 20).replace('.', ','), X + 96, y + (i % 20 ? 19 : 27)); } }
  O.py0 = CASE / 2 - y0 / px;
});
const menTex = (ink, font) => canvasTex(1024, 1024, (g, w, h) => { // 0..100 мл
  g.strokeStyle = g.fillStyle = ink; g.textAlign = 'left';
  for (let i = 0; i <= 50; i++) { const y = h - 24 - i / 50 * (h - 74), M = i % 10 === 0, m = i % 5 === 0; g.lineWidth = M ? 9 : 4; g.beginPath(); g.moveTo(400, y); g.lineTo(400 + (M ? 90 : m ? 66 : 44), y); g.stroke(); if (M) { g.font = `700 64px ${font}`; g.save(); g.translate(502, y + 22); g.scale(1.7, 1); g.fillText(String(i * 2), 0, 0); g.restore(); } }
});

function build(i) {
  if (scene) { scene.traverse((o) => { o.geometry?.dispose(); if (o.material && o.material.map && o.material.map !== blobTex) o.material.map.dispose(); o.material?.alphaMap?.dispose(); o.material?.dispose?.(); }); scene.environment?.dispose(); }
  vi = i; const th = V[i], clay = i === 2, studio = i === 1; O = {};
  scene = new T.Scene(); scene.background = new T.Color(th.bg); scene.environment = envFor(th.env); scene.environmentIntensity = th.envI;
  renderer.toneMappingExposure = th.exp; if (clay) renderer.toneMapping = T.NeutralToneMapping; else renderer.toneMapping = studio ? T.NeutralToneMapping : T.ACESFilmicToneMapping;
  scene.add(new T.AmbientLight('#fff', th.amb));
  const sun = new T.DirectionalLight(th.sun[0], th.sun[1]); sun.position.set(...th.sun[2]).multiplyScalar(1.6); sun.target.position.set(.5, 2.2, 0); scene.add(sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 45 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .025; sun.shadow.radius = clay ? 7 : studio ? 6 : 3.2;

  /* материалы */
  const steel = clay ? std({ color: '#ffc936', roughness: .55 }) : std({ color: studio ? '#f4f4f4' : '#c9ccce', metalness: 1, roughness: studio ? .06 : .24 });
  const dark = clay ? std({ color: '#ff6f59', roughness: .6 }) : std({ color: studio ? '#151515' : '#2c2e30', metalness: studio ? .1 : .75, roughness: studio ? .18 : .42 });
  const brass = clay ? std({ color: '#1d2b5c', roughness: .6 }) : std({ color: studio ? '#e0230f' : '#c99a4a', metalness: studio ? 0 : 1, roughness: studio ? .2 : .26 });
  const bodyM = clay ? std({ color: '#7c6cf2', roughness: .5 }) : std({ color: studio ? '#ffffff' : '#d7dadd', metalness: 1, roughness: studio ? .09 : .3 });
  if (!clay && !studio) { const br = canvasTex(8, 512, (g, w, h) => { seed = 3; for (let y = 0; y < h; y++) { const q = 110 + rnd() * 90 | 0; g.fillStyle = `rgb(${q},${q},${q})`; g.fillRect(0, y, w, 1); } }, false); br.wrapS = br.wrapT = T.RepeatWrapping; bodyM.roughnessMap = br; bodyM.roughness = .55; bodyM.bumpMap = br; bodyM.bumpScale = .25; }
  const glass = clay ? glassMat('#ffffff', .03, .5, 2.4, 0) : glassMat(studio ? '#eef4f6' : '#e6f1ee', .035, studio ? .62 : .55);

  /* окружение */
  if (i === 0) {
    const map = woodTex('#9a6236', '58,28,10'), bump = woodTex('', '', true); for (const t of [map, bump]) { t.wrapS = t.wrapT = T.RepeatWrapping; }
    const table = add(new RB(15, .34, 6.2, 4, .07), phy({ map, bumpMap: bump, bumpScale: 1.2, roughness: .42, clearcoat: .35, clearcoatRoughness: .28 }), .4, -.17, .5); table.castShadow = false;
    const plaster = canvasTex(512, 512, (g) => { g.fillStyle = '#888'; g.fillRect(0, 0, 512, 512); seed = 9; for (let k = 0; k < 2600; k++) { g.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},.05)`; g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 4 + rnd() * 22, 2 + rnd() * 7, rnd() * 3, 0, 7); g.fill(); } }, false); plaster.wrapS = plaster.wrapT = T.RepeatWrapping; plaster.repeat.set(7, 5);
    add(new T.PlaneGeometry(40, 26), std({ color: '#d8d0c1', roughness: .95, bumpMap: plaster, bumpScale: 2.2 }), 0, 4, -2.9, scene, false);
    // солнце через оконную раму: сама рама невидима, видна только тень
    const inv = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), fr = new T.Group(); fr.position.copy(sun.position).lerp(sun.target.position, .3); fr.lookAt(sun.target.position); scene.add(fr);
    for (const [x, y, w, h] of [[0, 9, 40, 9.4], [0, -9, 40, 9.4], [-9.6, 0, 14, 40], [9.6, 0, 14, 40], [0, .55, 6, .2], [-.95, 0, .2, 9], [1.35, 0, .2, 9]]) { const m = add(new T.BoxGeometry(w, h, .1), inv, x, y, 0, fr); m.receiveShadow = false; }
    // полка с реактивами
    const shelfM = phy({ map, roughness: .5, clearcoat: .2 }); add(new RB(3.6, .12, .8, 3, .03), shelfM, -3.0, 3.5, -2.45);
    LIQ.forEach((l, k) => { const x = -4.2 + k * .78, h = [.95, .75, 1.05, .8][k], r = .26; add(lathe([[0, 0], [r, 0], [r, h * .7], [r * .4, h * .88], [r * .4, h], [r * .5, h]], 40), glassMat('#e6f1ee', .12, .6), x, 3.56, -2.4); add(puck(r * .9, h * .5, .04, 32), phy({ color: l.c, roughness: .1, clearcoat: 1 }), x, 3.58, -2.4); add(puck(r * .42, .2, .04, 24), std({ color: '#3a2a1c', roughness: .7 }), x, 3.52 + h, -2.4); });
    // тетрадь и карандаш
    const page = canvasTex(512, 700, (g) => { g.fillStyle = '#fbfaf4'; g.fillRect(0, 0, 512, 700); g.strokeStyle = 'rgba(70,120,190,.35)'; for (let k = 0; k < 700; k += 24) { g.beginPath(); g.moveTo(0, k); g.lineTo(512, k); g.moveTo(k, 0); g.lineTo(k, 700); g.stroke(); } g.strokeStyle = '#2a4b9a'; g.lineWidth = 5; g.beginPath(); g.moveTo(80, 560); g.lineTo(80, 250); g.moveTo(80, 560); g.lineTo(440, 560); g.moveTo(80, 560); g.lineTo(400, 300); g.stroke(); g.fillStyle = '#2a4b9a'; g.font = 'italic 54px Georgia'; g.fillText('F = ρgV', 90, 150); });
    const nb = add(new RB(1.35, .07, 1.8, 2, .02), std({ color: '#26425e', roughness: .6 }), -2.35, .035, 1.35); nb.rotation.y = .32; const pg = add(new T.PlaneGeometry(1.27, 1.72), std({ map: page, roughness: .9 }), 0, .037, 0, nb, false); pg.rotation.x = -PI / 2;
    const pc = add(new T.CylinderGeometry(.045, .045, 1.35, 6), std({ color: '#d8a21c', roughness: .4 }), -1.35, .05, 1.75); pc.rotation.set(PI / 2, 0, .9);
  } else if (i === 1) {
    const R = 1.1, pts = [[-3, 9]]; for (let k = 0; k <= 14; k++) { const a = k / 14 * PI / 2; pts.push([-3 + R - Math.cos(a) * R, R - Math.sin(a) * R]); } pts.push([30, 0]); // циклорама
    const v = [], ix = []; pts[0][1] = 30; pts.forEach(([z, y], k) => { v.push(-40, y, z, 40, y, z); if (k) { const a = k * 2; ix.push(a - 2, a, a - 1, a - 1, a, a + 1); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); g.computeVertexNormals();
    add(g, std({ color: '#f3f3f3', roughness: .55, side: T.DoubleSide }), 0, 0, -.6, scene, false);
    const word = canvasTex(2048, 1500, (q, w) => { q.fillStyle = '#000'; q.fillRect(0, 0, 2048, 1500); q.fillStyle = '#fff'; q.textAlign = 'center'; q.font = '800 560px Unbounded,"Golos Text",sans-serif'; const fit = (s) => { q.save(); const m = q.measureText(s).width; q.translate(w / 2, 0); q.scale((w - 60) / m, 1.12); return () => q.restore(); }; let r = fit('АРХИ'); q.fillText('АРХИ', 0, 560); r(); r = fit('МЕД'); q.fillText('МЕД', 0, 1150); r(); }, false);
    const wm = add(new T.PlaneGeometry(7.4, 5.42), new T.MeshBasicMaterial({ color: '#e0230f', alphaMap: word, transparent: true, toneMapped: false }), .5, 3.35, -3.45, scene, false); wm.material.transparent = false; wm.material.alphaTest = .02; wm.material.alphaToCoverage = true; if (W < 900) { wm.scale.setScalar(.66); wm.position.set(-.62, 3.75, -3.45); } else wm.position.x = -.5;
    add(puck(3.3, .16, .03, 128), phy({ color: '#ffffff', roughness: .12, clearcoat: 1 }), .45, -.16, 0);
  } else {
    add(new T.PlaneGeometry(90, 90), std({ color: '#a9dbff', roughness: 1 }), 0, -.75, 0, scene, false).rotation.x = -PI / 2;
    const isl = add(new RB(5.9, .55, 4.3, 6, .26), std({ color: '#fff3df', roughness: .8 }), .35, -.28, .1); isl.receiveShadow = true;
    add(new RB(5.3, .1, 3.7, 4, .05), std({ color: '#ff9f7a', roughness: .8 }), .35, -.045, .1);
    const pm = (c) => std({ color: c, roughness: .65 }); // игрушечные детали
    const book = (x, z, r, y, c, w = 1) => { const b = add(new RB(w, .16, .72, 4, .06), pm(c), x, y, z); b.rotation.y = r; }; book(-1.85, 1.15, .3, .09, '#3fc4b4'); book(-1.82, 1.13, .12, .25, '#ffc936', .92); book(-1.86, 1.15, .42, .41, '#7c6cf2', .8);
    const er = add(new T.SphereGeometry(.17, 32, 20), pm('#ff6f59'), -1.85, .66, 1.15); er.castShadow = true;
    for (const [x, z, s] of [[2.55, 1.35, 1], [2.75, .95, .7]]) { add(puck(.17 * s, .2 * s, .05, 24), pm('#ffffff'), x, .005, z); add(new T.IcosahedronGeometry(.26 * s, 3), pm('#45b97c'), x, .4 * s, z); }
  }
  const fat = clay ? 1.75 : 1;

  /* штатив */
  add(new RB(1.5, .15, 2.1, 5, clay ? .07 : .04), dark, -1.42, .075, -.35); add(puck(.075 * fat, 6.35, .03, 40), steel, -1.42, .1, -.55); add(puck(.17 * fat, .14, .03, 40), brass, -1.42, .15, -.55);
  O.arm = new T.Group(); scene.add(O.arm); const ar = add(new T.CapsuleGeometry(.055 * fat, 1.62, 8, 24), steel, -.68, 0, -.55, O.arm); ar.rotation.z = PI / 2;
  add(new RB(.36, .34, .34, 5, .07), dark, -1.42, 0, -.55, O.arm); const kn = add(puck(.1, .22, .03, 24), brass, -1.42, 0, -.4, O.arm); kn.rotation.x = PI / 2;
  const br2 = add(new T.CapsuleGeometry(.05 * fat, .5, 8, 20), steel, 0, 0, -.28, O.arm); br2.rotation.x = PI / 2; add(new T.SphereGeometry(.085 * fat, 24, 16), brass, 0, 0, 0, O.arm);

  /* динамометр */
  const D = O.dyn = new T.Group(); scene.add(D); const st = clay ? { face: '#ffffff', ink: '#1d2b5c', slot: '#dfe6ff', font: 'Nunito,sans-serif' } : studio ? { face: '#ffffff', ink: '#111111', slot: '#dedede', font: '"Golos Text",sans-serif' } : { face: '#f6f1e4', ink: '#221d16', slot: '#cfc6b2', font: '"Golos Text",sans-serif' };
  add(new RB(.62, CASE + .1, .2, 6, clay ? .09 : .05), dark, 0, 0, -.03, D); const face = add(new T.PlaneGeometry(.5, CASE), phy({ map: faceTex(st), roughness: .45, clearcoat: clay ? 0 : .8, clearcoatRoughness: .08 }), 0, 0, .073, D, false);
  add(new T.TorusGeometry(.085, .02 * fat, 12, 32), steel, 0, CASE / 2 + .13, 0, D);
  const pts = []; for (let k = 0; k <= 520; k++) { const a = k / 520 * PI * 2 * 26; pts.push(new T.Vector3(Math.cos(a) * .027, -k / 520, Math.sin(a) * .02)); }
  O.spring = add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 900, .0055, 5), clay ? dark : std({ color: '#b9bdc0', metalness: 1, roughness: .25 }), -.09, O.py0 + .02, .1, D, false);
  const red = std({ color: '#e0230f', roughness: .35 }); O.ptr = new T.Group(); D.add(O.ptr); const tri = new T.Shape(); tri.moveTo(.01, 0); tri.lineTo(-.075, .038); tri.lineTo(-.075, -.038); add(new T.ExtrudeGeometry(tri, { depth: .018, bevelEnabled: false }), red, -.05, 0, .092, O.ptr, false); add(new T.BoxGeometry(.13, .0045, .008), red, 0, 0, .092, O.ptr, false);
  O.rod = add(new T.CylinderGeometry(.022 * fat, .022 * fat, 1, 20).translate(0, -.5, 0), steel, 0, -CASE / 2 - .03, 0, D);
  O.hook = add(new T.TorusGeometry(.05, .014 * fat, 12, 32), steel, 0, 0, 0, scene);
  O.str = add(new T.CylinderGeometry(.008 * fat, .008 * fat, 1, 8), std({ color: clay ? '#1d2b5c' : '#4a4036', roughness: .9 }), 0, 0, 0);

  /* тело */
  O.body = new T.Group(); scene.add(O.body); add(puck(RB0, HB, clay ? .09 : .028, 96), bodyM, 0, 0, 0, O.body); add(new T.TorusGeometry(.04, .012 * fat, 12, 28), steel, 0, HB + .03, 0, O.body);

  /* сосуд */
  const G0 = .045, top = 2.12, RO = .87;
  const can = add(lathe([[0, 0], [RO - .05, 0], [RO, .05], [RO, top - .03], [RO + .035, top], [RO + .015, top + .03], [RC + .01, top + .01], [RC + .01, .08], [0, G0]], 96), glass, 0, 0, 0, scene, false); can.renderOrder = 5; can.receiveShadow = false;
  const sp = new T.CatmullRomCurve3([[.84, 1.7, 0], [1.1, 1.72, 0], [1.4, 1.66, 0], [1.6, 1.5, 0]].map((p) => new T.Vector3(...p))); const spout = add(new T.TubeGeometry(sp, 40, .075, 20), glass, 0, 0, 0, scene, false); spout.renderOrder = 6; spout.receiveShadow = false;
  O.wm = waterMat(clay); O.wside = add(lathe([[0, 0], [RC - .04, 0], [RC, .04], [RC, 1]], 96), O.wm, 0, G0 + .02, 0, scene, false); O.wside.receiveShadow = false; O.wside.renderOrder = 2;
  const rings = 26, seg = 72, vp = [0, 0, 0], id = []; for (let r = 1; r <= rings; r++) for (let s = 0; s < seg; s++) { const a = s / seg * PI * 2; vp.push(Math.cos(a) * RC * r / rings, 0, Math.sin(a) * RC * r / rings); }
  for (let s = 0; s < seg; s++) { id.push(0, 1 + (s + 1) % seg, 1 + s); for (let r = 1; r < rings; r++) { const a = 1 + (r - 1) * seg + s, b = 1 + (r - 1) * seg + (s + 1) % seg; id.push(a, b, a + seg, b, b + seg, a + seg); } }
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(vp, 3)); sg.setIndex(id); sg.computeVertexNormals(); O.top = add(sg, O.wm, 0, L0, 0, scene, false); O.top.renderOrder = 3; O.top.receiveShadow = false;
  O.rim = add(new T.TorusGeometry(RC - .004, .009, 8, 96), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: clay ? .75 : .45, depthWrite: false }), 0, L0, 0, scene, false); O.rim.rotation.x = PI / 2; O.rim.renderOrder = 4;

  /* мензурка */
  const mz = .02, mh = 1.34; const men = add(lathe([[0, 0], [.46, 0], [.47, .04], [.44, .07], [.36, .08], [RM + .035, .12], [RM + .035, mh], [RM + .06, mh + .025], [RM + .01, mh + .02], [RM + .01, .13], [0, .12]], 72), glass, MX, 0, 0, scene, false); men.renderOrder = 7; men.receiveShadow = false;
  O.mw = add(new T.CylinderGeometry(RM, RM, 1, 56).translate(0, .5, 0), O.wm, MX, .13, 0, scene, false); O.mw.receiveShadow = false; O.mw.renderOrder = 2;
  O.mt = add(new T.TorusGeometry(RM - .004, .007, 8, 56), O.rim.material, MX, .13, 0, scene, false); O.mt.rotation.x = PI / 2; O.mt.renderOrder = 4;
  const fullH = VB / AM, geo = new T.CylinderGeometry(RM + .04, RM + .04, fullH * 1024 / 950, 60, 1, true, -.95, 1.9), sm = add(geo, new T.MeshBasicMaterial({ map: menTex(clay ? '#1d2b5c' : '#15201f', st.font), transparent: true, depthWrite: false, toneMapped: false }), MX, .13 + (.5 - 24 / 1024) * fullH * 1024 / 950, 0, scene, false); sm.renderOrder = 8; sm.rotation.y = th.yaw * .8; O.menScale = sm;

  /* струя, пузырьки, брызги */
  O.stream = add(new T.BufferGeometry(), O.wm, 0, 0, 0, scene, false); O.stream.frustumCulled = false; O.stream.receiveShadow = false; O.streamKey = 0;
  const bm = std({ color: '#ffffff', roughness: .05, metalness: clay ? 0 : .35, envMapIntensity: 1.6 }); O.bub = new T.InstancedMesh(new T.SphereGeometry(1, 12, 10), bm, 44); O.bub.frustumCulled = false; scene.add(O.bub); O.bs = Array.from({ length: 44 }, () => ({ y: 9, x: 0, z: 0, r: 0, v: 0 }));
  O.dr = new T.InstancedMesh(new T.SphereGeometry(1, 10, 8), phy({ color: liqCol, roughness: .05, clearcoat: 1 }), 16); O.dr.frustumCulled = false; scene.add(O.dr); O.ds = Array.from({ length: 16 }, () => ({ l: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 }));

  /* блики воды на столе */
  if (!clay) { const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: studio ? T.NormalBlending : T.AdditiveBlending, uniforms: { t: { value: 0 }, a: { value: studio ? .5 : .5 }, c: { value: liqCol } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;uniform float t,a;uniform vec3 c;void main(){vec2 q=(u-.5)*2.;vec2 p=q*4.2;float k=0.;for(int i=0;i<4;i++){float f=float(i)+1.;p+=vec2(sin(p.y*1.3+t*.6*f+f*2.),cos(p.x*1.2-t*.5*f+f))*.55;k+=pow(1.-abs(sin(p.x+p.y*.6+f)),7.);}k=k*.42;float m=smoothstep(1.,.25,length(q));gl_FragColor=vec4(mix(c,vec3(1.,.97,.88),${studio ? '.1' : '.6'})*(${studio ? '1.' : 'k*1.5+.05'}),m*a*${studio ? '(.25+k*.45)' : '1.'});}` });
    O.ca = add(new T.PlaneGeometry(2.6, 1.7), m, 1.25, .006, -1.15, scene, false); O.ca.rotation.set(-PI / 2, 0, .75); }
  const ba = clay ? .22 : studio ? .3 : .55; blob(0, 0, 1.18, ba); blob(MX, 0, .66, ba); blob(-1.42, -.35, 1.25, ba * .8);

  /* стрелки сил */
  const arrow = (c) => { const g = new T.Group(), m = std({ color: c, roughness: .4 }); g.s = add(new T.CylinderGeometry(.04, .04, 1, 20).translate(0, .5, 0), m, 0, 0, 0, g, false); g.h = add(new T.ConeGeometry(.105, .2, 28).translate(0, .1, 0), m, 0, 0, 0, g, false); scene.add(g); return g; };
  O.aF = arrow('#e0230f'); O.aG = arrow(clay ? '#1d2b5c' : '#1553c4'); O.aG.rotation.z = PI;
  const tag = (s, c) => { const sp = new T.Sprite(new T.SpriteMaterial({ map: canvasTex(256, 160, (g) => { g.font = 'italic 700 110px Georgia,serif'; g.textAlign = 'center'; g.lineWidth = 18; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.strokeText(s, 128, 112); g.fillStyle = c; g.fillText(s, 128, 112); }), depthTest: false, toneMapped: false })); sp.scale.set(.56, .35, 1); sp.renderOrder = 20; scene.add(sp); return sp; };
  O.tF = tag('F', '#e0230f'); O.tG = tag('mg', clay ? '#1d2b5c' : '#1553c4');
  camInit();
}

/* ---------- кадр ---------- */
const M4 = new T.Matrix4(), q0 = new T.Quaternion(), v3 = new T.Vector3(), s3 = new T.Vector3();
function sync(dt) {
  const y = caseY(), e = extNow(), t = S.t;
  liqCol.lerp(new T.Color(LIQ[S.liq].c), Math.min(1, dt * 5)); (vi === 2 ? O.wm.color : O.wm.attenuationColor).copy(liqCol); O.dr.material.color.copy(liqCol);
  O.dyn.position.y = y; O.arm.position.y = y + CASE / 2 + .23; O.ptr.position.y = O.py0 - e; O.spring.scale.y = Math.max(.05, e + .02); O.rod.scale.y = NECK + e - .05;
  const hy = y - CASE / 2 - NECK - e; O.hook.position.set(0, hy, 0); O.body.position.y = S.bot; O.str.position.y = hy - STR / 2 + .01; O.str.scale.y = STR - .02;
  O.wside.scale.y = S.level - .065; O.top.position.y = O.rim.position.y = S.level;
  const p = O.top.geometry.attributes.position; if (S.wave > .0004 || O.wavy) { for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); p.setY(i, S.wave * (Math.sin(r * 19 - t * 11) * .6 + Math.sin(x * 9 + t * 7) * .22 + Math.sin(z * 11 - t * 6) * .2)); } p.needsUpdate = true; O.top.geometry.computeVertexNormals(); O.wavy = S.wave > .0004; }
  const mh = S.spill / AM; O.mw.visible = O.mt.visible = mh > .004; O.mw.scale.y = Math.max(.001, mh); O.mt.position.y = .13 + mh;
  const fl = clamp(S.flow / .05, 0, 1); O.stream.visible = fl > .02;
  if (fl > .02) { const c = []; for (let i = 0; i <= 14; i++) { const k = i / 14, yy = 1.52 - (1.52 - .13 - mh) * k; c.push(new T.Vector3(1.55 + .19 * Math.sqrt(k) + Math.sin(k * 14 - t * 17) * .006, yy, Math.cos(k * 11 - t * 15) * .006)); } O.stream.geometry.dispose(); const g = O.stream.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(c), 30, .018 + .03 * Math.sqrt(fl), 12); const a = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < a.count; i++) { const w = Math.sin(a.getY(i) * 26 + t * 24) * .005; a.setXYZ(i, a.getX(i) + n.getX(i) * w, a.getY(i), a.getZ(i) + n.getZ(i) * w); } }
  const speed = Math.abs(S.v), f = sub();
  O.bs.forEach((b, i) => { if (b.y > S.level - .02) { b.r = 0; if (f > .05 && S.v < -.12 && Math.random() < dt * 9 * speed) { const a = Math.random() * 7; b.x = Math.cos(a) * (RB0 + .05); b.z = Math.sin(a) * (RB0 + .05); b.y = S.bot + Math.random() * HB * f; b.r = .008 + Math.random() * .02; b.v = .5 + Math.random() * .5; } } else b.y += b.v * dt; O.bub.setMatrixAt(i, M4.compose(v3.set(b.x + Math.sin(t * 7 + i) * .012, b.y, b.z), q0, s3.setScalar(b.r || 1e-5))); }); O.bub.instanceMatrix.needsUpdate = true;
  O.ds.forEach((d, i) => { if (d.l <= 0) { if (fl > .15 && Math.random() < dt * 14 * fl) { d.l = .4; d.x = MX; d.y = .14 + mh; d.z = 0; d.vx = (Math.random() - .5) * .7; d.vz = (Math.random() - .5) * .7; d.vy = .7 + Math.random() * .9; } } else { d.l -= dt; d.vy -= 5 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const r = Math.hypot(d.x - MX, d.z); if (r > .27 || d.y < .13 + mh) d.l = 0; } O.dr.setMatrixAt(i, M4.compose(v3.set(d.x, d.y, d.z), q0, s3.setScalar(d.l > 0 ? .017 : 1e-5))); }); O.dr.instanceMatrix.needsUpdate = true;
  if (O.ca) O.ca.material.uniforms.t.value = t * (.7 + S.wave * 30);
  const k = .5, Fg = P0 * k, Fa = LIQ[S.liq].r * 9.8e-4 * f * k, cy = S.bot + HB / 2, side = Math.cos(cs.yaw), sx = Math.sin(cs.yaw);
  const put = (g, tg, len, off, dir) => { const on = forces && len > .03; g.visible = tg.visible = on; if (!on) return; const x = side * off + sx * 1.02, z = -sx * off + side * 1.02, h = Math.min(1, len / .22); g.position.set(x, cy, z); g.h.scale.setScalar(h); const l = Math.max(.001, len - .2 * h); g.s.scale.set(1, l, 1); g.h.position.y = l; tg.position.set(x + side * (off < 0 ? -.27 : .3), cy + dir * len * .8, z - sx * .28); };
  put(O.aF, O.tF, Fa, -.13, 1); put(O.aG, O.tG, Fg, .13, -1);
}

/* ---------- камера ---------- */
const cs = { yaw: 0, pitch: 0, x: 0, y: 3, z: 0, h: 7, w: 5 }, cg = { yaw: 0, pitch: 0 }; let upp = .01;
function aim() {
  const wide = W >= 900;
  if (view === 'dyn') return { x: 0, y: caseY() - .02, h: 1.75, w: 1.15 };
  if (view === 'men') return { x: MX, y: .8, h: 1.75, w: 1.3 };
  return { x: wide ? .15 : .28, y: vi === 2 ? 2.85 : 3.15, h: vi === 2 ? 8 : 6.9, w: wide ? 6 : vi === 2 ? 5.6 : 4.35 };
}
function camInit() { cam.fov = V[vi].fov; cs.yaw = V[vi].yaw - .75; cs.pitch = V[vi].pitch + .12; cg.yaw = V[vi].yaw; cg.pitch = V[vi].pitch; const a = aim(); Object.assign(cs, a, { h: a.h * .72, w: a.w * .72 }); if (still || test) snap(); }
const snap = () => { Object.assign(cs, aim(), { yaw: goalYaw(), pitch: goalPitch() }); };
const goalYaw = () => view === 'all' ? cg.yaw : cg.yaw * .25, goalPitch = () => view === 'all' ? cg.pitch : Math.min(.1, cg.pitch * .3);
function camera(dt) {
  const a = aim(), k = 1 - Math.exp(-dt * 3.2); for (const n of ['x', 'y', 'h', 'w']) cs[n] += (a[n] - cs[n]) * k;
  cs.yaw += (goalYaw() - cs.yaw) * k; cs.pitch += (goalPitch() - cs.pitch) * k;
  const wide = W >= 900, pt = wide ? 24 : 98, pb = wide ? 104 : 172, fr = Math.max(.3, (H - pt - pb) / H), tn = Math.tan(cam.fov * PI / 360);
  const d = Math.max(cs.h / (2 * tn * fr), cs.w / (2 * tn * W / H)); upp = 2 * d * tn / H;
  cam.position.set(cs.x + Math.sin(cs.yaw) * Math.cos(cs.pitch) * d, cs.y + Math.sin(cs.pitch) * d, Math.cos(cs.yaw) * Math.cos(cs.pitch) * d); cam.lookAt(cs.x, cs.y, 0);
  cam.aspect = W / H; cam.near = Math.max(.1, d - 12); cam.far = d + 60; cam.setViewOffset(W, H, wide && view === 'all' ? -W * .06 : 0, (pb - pt) / 2, W, H); cam.updateProjectionMatrix();
}
function size() { W = innerWidth; H = innerHeight; renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); }

/* ---------- управление ---------- */
let auto = 0, drag = null, touched = false, hintS = '';
const setGoal = (v) => { S.goal = clamp(v, 0, TRAVEL); touched = true; auto = -1; };
const scr = (x, y, z) => { v3.set(x, y, z).project(cam); return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * H]; };
const onBody = (e) => { const [x, y1] = scr(0, S.bot, 0), [, y0] = scr(0, caseY() + CASE / 2, 0); return Math.abs(e.clientX - x) < Math.max(38, .45 / upp) && e.clientY > y0 && e.clientY < y1 + 24; };
const cv = $('cv');
cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); drag = onBody(e) ? { b: 1, y: e.clientY, g: S.goal } : { x: e.clientX, y: e.clientY, yaw: cg.yaw, p: cg.pitch }; if (drag.b) { touched = true; auto = -1; } };
cv.onpointermove = (e) => { if (!drag) { cv.style.cursor = onBody(e) ? 'grab' : 'move'; return; } if (drag.b) setGoal(drag.g + (e.clientY - drag.y) * upp * 1.05); else { cg.yaw = clamp(drag.yaw - (e.clientX - drag.x) * .006, -1.1, 1.1); cg.pitch = clamp(drag.p + (e.clientY - drag.y) * .004, .02, .75); } };
cv.onpointerup = cv.onpointercancel = () => { drag = null; };
cv.onkeydown = (e) => { const k = { ArrowDown: .1, ArrowUp: -.1 }[e.key]; if (k) { e.preventDefault(); setGoal(S.goal + k); } };
const refill = () => { S.goal = S.c = 0; S.spill = 0; S.level = L0; S.bot = 2.22; S.v = S.flow = 0; };
function ui() {
  $('liq').innerHTML = LIQ.map((l, i) => `<button data-i="${i}" aria-pressed="${i === S.liq}">${l.n}</button>`).join('');
  $('view').innerHTML = [['all', 'Жалпы'], ['dyn', 'Динамометр'], ['men', 'Мензурка'], ['f', 'Күштер']].map(([k, n]) => `<button data-k="${k}" aria-pressed="${k === 'f' ? forces : k === view}">${n}</button>`).join('');
  document.querySelectorAll('#sw button').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.i === vi)); document.body.dataset.v = vi; document.body.dataset.view = view;
}
$('liq').onclick = (e) => { const i = e.target.dataset.i; if (i == null) return; S.liq = +i; refill(); auto = still ? -1 : .3; ui(); };
$('view').onclick = (e) => { const k = e.target.dataset.k; if (!k) return; if (k === 'f') forces = !forces; else view = k; ui(); };
$('sw').onclick = (e) => { const i = e.target.dataset.i; if (i == null || +i === vi) return; $('fade').style.opacity = 1; setTimeout(() => { view = 'all'; vi = +i; ui(); start(+i); }, still ? 0 : 420); try { history.replaceState(null, '', '#' + (+i + 1)); } catch {} };
function start(i) { refill(); build(i); auto = still ? -1 : 0; if (still) S.goal = 1.3; last = performance.now(); setTimeout(() => { $('fade').style.opacity = 0; }, 80); }
function hint() { const s = !touched ? 'Цилиндрді саусақпен төмен тартыңыз' : view !== 'all' ? 'Шкаланы оқыңыз' : sub() === 0 ? 'Денені суға батырыңыз' : sub() < 1 ? 'Су мензуркаға ағып жатыр. Тереңірек!' : 'Дене толық батты'; if (s !== hintS) $('hint').textContent = hintS = s; const v = Math.round(sub() * 100); if (v !== hint.v) cv.setAttribute('aria-valuenow', hint.v = v); }
function advance(dt) { // вступление: тело само погружается
  if (auto >= 0) { auto += dt; S.goal = TRAVEL * T.MathUtils.smootherstep(auto, 1.4, 6.2); if (auto > 6.3) auto = -1; }
  const n = Math.max(1, Math.ceil(dt * 240)); for (let i = 0; i < n; i++) physics(dt / n);
}
let last = 0, slow = 0, cnt = 0;
function frame(t) {
  const raw = (t - last) / 1000; last = t; const dt = clamp(raw, .001, .05); advance(dt); sync(dt); camera(dt); hint(); renderer.render(scene, cam);
  if (raw < .5) { slow += raw; if (++cnt === 40) { const a = slow / 40; if (a > .027 && dpr > .8) { dpr = Math.max(.8, dpr * .82); size(); } slow = cnt = 0; } }
}
addEventListener('resize', () => { size(); if (still) camera(1); });
await Promise.race([Promise.all(['700 40px "Golos Text"', '600 40px "Golos Text"', '800 40px Unbounded', '700 40px Nunito'].map((f) => document.fonts.load(f, 'АРХИМЕД 0Н'))).catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
size(); vi = clamp((parseInt(location.hash.slice(1)) || 1) - 1, 0, 2); ui(); start(vi);
if (test) window.lab = { S, shot(i, sec, vw = 'all', f = false) { vi = i; view = vw; forces = f; ui(); start(i); view = vw; forces = f; for (let k = 0; k < sec * 60; k++) { advance(1 / 60); if (k > sec * 60 - 90) sync(1 / 60); } snap(); camera(0); hint(); $('fade').style.transition = 'none'; $('fade').style.opacity = 0; sync(1 / 60); renderer.render(scene, cam); return renderer.info.render; } };
else renderer.setAnimationLoop(frame);
