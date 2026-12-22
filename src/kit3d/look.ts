// @ts-nocheck
/**
 * The finish of every model: surface grain, rounded edges, soft contact shadows and dust in
 * the sunlight. Everything here is shared, so one change improves all the labs at once.
 */
import * as T from 'three';
import { HorizontalBlurShader } from 'three/examples/jsm/shaders/HorizontalBlurShader.js';
import { VerticalBlurShader } from 'three/examples/jsm/shaders/VerticalBlurShader.js';
const { PI, sin, cos, min, max } = Math;

/* ---- surface grain ---- */
/** R fine grain, G smudges, B wood fibres along U, A brushed scratches along U. Tiles in both directions. */
let grain = null;
function grainTex() {
  if (grain) return grain;
  const N = 256, d = new Uint8Array(N * N * 4); let s = 4242; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  const field = (nx, ny) => { const g = Array.from({ length: nx * ny }, R), sm = (t) => t * t * (3 - 2 * t); return (x, y) => { const X = x / N * nx, Y = y / N * ny, i = Math.floor(X), j = Math.floor(Y), u = sm(X - i), v = sm(Y - j), q = (a, b) => g[(b % ny) * nx + a % nx]; return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v; }; };
  const f1 = field(128, 128), f2 = field(64, 64), g1 = field(7, 7), g2 = field(19, 19), g3 = field(41, 41), b1 = field(3, 26), b2 = field(6, 90), b3 = field(16, 128), a1 = field(4, 128), a2 = field(12, 128);
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i += 4) {
    d[i] = 255 * (f1(x, y) * .6 + f2(x, y) * .4); d[i + 1] = 255 * (g1(x, y) * .5 + g2(x, y) * .3 + g3(x, y) * .2);
    const w = b1(x, y); d[i + 2] = 255 * (.5 + .5 * sin(w * 19 + b2(x, y) * 1.6)) * .55 + 255 * b2(x, y) * .25 + 255 * b3(x, y) * .2; d[i + 3] = 255 * (a1(x, y) * .6 + a2(x, y) * .4);
  }
  grain = new T.DataTexture(d, N, N, T.RGBAFormat); grain.wrapS = grain.wrapT = T.RepeatWrapping; grain.magFilter = T.LinearFilter; grain.minFilter = T.LinearMipmapLinearFilter; grain.generateMipmaps = true; grain.anisotropy = 4; grain.needsUpdate = true; return grain;
}
const FINISH = {
  metal: 'vec4 gr=texture2D(uGr,gq*.62);float br=texture2D(uGr,vec2(gq.y*.35,gq.x*2.3)).a;roughnessFactor=clamp(roughnessFactor*(.72+.62*gr.g)+(br-.5)*.13,.05,1.);diffuseColor.rgb*=.93+.13*br;',
  paint: 'vec4 gr=texture2D(uGr,gq*1.9);float sm=texture2D(uGr,gq*.33).g;roughnessFactor=clamp(roughnessFactor+(gr.r-.5)*.16+(sm-.5)*.22,.04,1.);diffuseColor.rgb*=.955+.07*gr.r+.03*sm;',
  wood: 'vec3 wp=uAx<.5?vOP.xyz:uAx<1.5?vOP.yxz:vOP.zyx;float wc=wp.y+wp.z*.73;float w1=texture2D(uGr,vec2(wp.x*.16+.3,wc*.45)).b;float w2=texture2D(uGr,vec2(wp.x*.55,wc*2.6+.2)).b;float wn=texture2D(uGr,vec2(wp.x*.05,wc*.21+.6)).g;float wd=w1*.62+w2*.38;diffuseColor.rgb*=mix(vec3(.66,.58,.5),vec3(1.2,1.2,1.17),wd)*(.9+.2*wn);roughnessFactor=clamp(roughnessFactor+(.5-wd)*.24,.1,1.);',
};
/** Adds a quiet, realistic grain to a material. Kind is guessed from its colour when not given. */
export function finish(m, kind) {
  if (m.map || m.transparent || m.bumpMap || m.vertexColors || m.onBeforeCompile !== T.Material.prototype.onBeforeCompile) return m;
  if (!kind) { const q = m.color.getHSL({}, T.SRGBColorSpace), h = q.h * 360; kind = m.metalness > .5 ? 'metal' : h > 20 && h < 41 && q.s > .28 && q.s < .64 && q.l > .3 && q.l < .665 && m.roughness >= .5 && m.roughness <= .76 ? 'wood' : 'paint'; }
  const ax = { value: 0 }; m.userData.kind = kind; m.userData.ax = ax;
  m.onBeforeCompile = (s) => {
    s.uniforms.uGr = { value: grainTex() }; s.uniforms.uAx = ax;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;uniform sampler2D uGr;uniform float uAx;').replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n{vec2 gq=vec2(vOP.x+vOP.z*.71,vOP.y+vOP.z*.43);${FINISH[kind]}}`);
  };
  m.customProgramCacheKey = () => `fin-${kind}`; return m;
}
/** The grain of wood runs along the longest side of the piece. */
const woods = new WeakMap();
export function woodFor(mat, geo, shared) {
  if (mat.userData?.kind !== 'wood') return mat;
  geo.computeBoundingBox(); const b = geo.boundingBox, s = [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z], a = s.indexOf(max(...s));
  if (!shared) { mat.userData.ax.value = a; return mat; }
  let v = woods.get(mat); if (!v) woods.set(mat, v = [mat]); mat.userData.ax.value = 0;
  if (!v[a]) { const c = mat.clone(); c.onBeforeCompile = T.Material.prototype.onBeforeCompile; finish(c, 'wood'); c.userData.ax.value = a; v[a] = c; } return v[a];
}

/* ---- rounded cylinder ---- */
/** Cylinder whose rims are gently rounded, so they catch the light like a turned part. */
export function turned(rt, rb, h, seg = 56) {
  const P = [], H = h / 2, b = (r) => (r > .018 ? min(.024, r * .2, h * .24) : 0), bt = b(rt), bb = b(rb), sl = (rb - rt) / h, L = Math.hypot(1, sl), n0 = 1 / L, n1 = sl / L;
  P.push([0, -H, 0, -1], [rb - bb, -H, 0, -1]); if (bb) for (let i = 0; i <= 3; i++) { const a = i / 3 * PI / 2; P.push([rb - bb + sin(a) * bb, -H + bb - cos(a) * bb, sin(a), -cos(a)]); } P.push([rb - sl * bb, -H + bb, n0, n1], [rt + sl * bt, H - bt, n0, n1]);
  if (bt) for (let i = 0; i <= 3; i++) { const a = i / 3 * PI / 2; P.push([rt - bt + cos(a) * bt, H - bt + sin(a) * bt, cos(a), sin(a)]); } P.push([rt - bt, H, 0, 1], [0, H, 0, 1]);
  const pos = [], nor = [], uv = [], ix = [], m = P.length; for (let i = 0; i <= seg; i++) { const a = i / seg * 2 * PI, s = sin(a), c = cos(a); for (const [r, y, nr, ny] of P) { pos.push(s * r, y, c * r); nor.push(s * nr, ny, c * nr); if (nr < .01) uv.push(.5 + s * r / (2 * max(rt, rb)), .5 + c * r / (2 * max(rt, rb))); else uv.push(i / seg, y / h + .5); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j, c = a + m; ix.push(a, c, a + 1, c, c + 1, a + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g;
}

/* ---- soft shadow where things touch the table ---- */
export function contact(renderer, scene, o = {}) {
  const W = 11, D = 6.4, H = .75, N = o.size ?? 512, rt = () => { const t = new T.WebGLRenderTarget(N, Math.round(N * D / W)); t.texture.generateMipmaps = false; return t; }, A = rt(), B = rt(), g = new T.Group(); g.position.set(0, -.003, .3); scene.add(g);
  const pl = new T.Mesh(new T.PlaneGeometry(W, D).rotateX(PI / 2), new T.MeshBasicMaterial({ map: A.texture, opacity: o.opacity ?? .62, transparent: true, depthWrite: false, toneMapped: false })); pl.scale.y = -1; pl.renderOrder = -3; g.add(pl);
  const cam = new T.OrthographicCamera(-W / 2, W / 2, D / 2, -D / 2, 0, H); cam.rotation.x = PI / 2; cam.layers.set(1); g.add(cam);
  const dm = new T.MeshDepthMaterial({ side: T.DoubleSide }); dm.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );', 'float q=1.-fragCoordZ;gl_FragColor=vec4(vec3(.05,.025,.01)*0.,q*q*1.15);'); }; dm.depthTest = dm.depthWrite = false; dm.blending = T.CustomBlending; dm.blendEquation = T.MaxEquation; dm.blendSrc = T.OneFactor; dm.blendDst = T.OneFactor;
  const q = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene(), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), mk = (sh) => { const m = new T.ShaderMaterial({ ...sh, uniforms: T.UniformsUtils.clone(sh.uniforms), depthTest: false, depthWrite: false, blending: T.NoBlending }); return m; }, bh = mk(HorizontalBlurShader), bv = mk(VerticalBlurShader); qs.add(q);
  const blur = (v) => { for (const [m, a, b, u] of [[bh, A, B, 'h'], [bv, B, A, 'v']]) { q.material = m; m.uniforms.tDiffuse.value = a.texture; m.uniforms[u].value = v * (u === 'v' ? W / D : 1) / 256; renderer.setRenderTarget(b); renderer.render(qs, qc); } };
  return {
    mesh: pl,
    update() { const bg = scene.background, au = renderer.shadowMap.autoUpdate, ca = renderer.getClearAlpha(); pl.visible = false; scene.background = null; scene.overrideMaterial = dm; renderer.shadowMap.autoUpdate = false; renderer.setClearAlpha(0); renderer.setRenderTarget(A); renderer.clear(); renderer.render(scene, cam); scene.overrideMaterial = null; blur(1.5); blur(.6); renderer.setRenderTarget(null); renderer.setClearAlpha(ca); renderer.shadowMap.autoUpdate = au; scene.background = bg; pl.visible = true; },
    dispose() { A.dispose(); B.dispose(); dm.dispose(); bh.dispose(); bv.dispose(); q.geometry.dispose(); },
  };
}

/** Specks of dust drifting in the sunlight. */
export function dust(scene, dim) {
  const n = dim ? 26 : 46, c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), gr = x.createRadialGradient(16, 16, 1, 16, 16, 15); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
  const p = new Float32Array(n * 3), S = Array.from({ length: n }, (_, i) => [((i * .618) % 1) * 11 - 5.5, ((i * .377) % 1) * 5.4 + .3, ((i * .757) % 1) * 3.6 - 1.4, i * 1.7]), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3));
  const o = new T.Points(g, new T.PointsMaterial({ map: new T.CanvasTexture(c), size: .045, transparent: true, opacity: dim ? .16 : .5, depthWrite: false, color: dim ? '#cfe0ff' : '#fff4dc', blending: T.AdditiveBlending, toneMapped: false })); o.frustumCulled = false; scene.add(o);
  return (t) => { S.forEach(([a, b, d, f], i) => { p[i * 3] = a + sin(t * .11 + f) * .5; p[i * 3 + 1] = .2 + ((b + t * .03) % 5.6); p[i * 3 + 2] = d + cos(t * .09 + f * 2) * .4; }); g.attributes.position.needsUpdate = true; };
}
