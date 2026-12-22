// @ts-nocheck
/**
 * The layer the eye cannot see: electrons in the wires, forces on bodies, molecules, field lines,
 * sound waves, the direction of light. A lab gets it from the rule below or, when its scene has
 * wires or light beams, from the general ones. Everything is drawn over the picture and stays
 * hidden until the student asks for it.
 */
const { PI, sin, cos, min, max, abs, sqrt, hypot, tan, sign, random } = Math, RAD = PI / 180, lim = (v, a, b) => max(a, min(b, v));
const RED = '#e0230f', BLUE = '#1f5fe0', ORG = '#e07a00', GRN = '#1a9440', VIO = '#7a2fd0';

/** Tools shared by the rules; H = { k, get, kids, veil }. */
const kit = (H) => {
  const { k, get, kids, veil } = H, T = k.T, box = new T.Box3(), v = new T.Vector3();
  const shown = (o) => { for (; o && o !== k.scene; o = o.parent) if (!o.visible) return false; return true; };
  const over = (o, op = 1) => { o.traverse((q) => { q.castShadow = q.receiveShadow = false; q.layers.disable(1); if (q.material) { q.material.depthTest = false; q.material.transparent = true; q.material.toneMapped = false; if (op < 1) q.material.opacity = op; q.renderOrder = 40; q.frustumCulled = false; } }); veil.add(o); return o; };
  const has = (o, id) => { const p = o.userData.part; return p === id || (id instanceof RegExp && typeof p === 'object' && id.test(p.n)); };
  /** '#3' is the fourth object of the scene, '#3.1' its second child, a name finds the first part called so. */
  const ref = (r) => { if (typeof r !== 'string') return r; if (r[0] === '#') return r.slice(1).split('.').reduce((o, i) => (o ? o.children[+i] : kids[+i]), null); let f = null; k.scene.traverse((o) => { if (!f && has(o, r)) f = o; }); return f; };
  const every = (id) => { const L = []; k.scene.traverse((o) => { if (has(o, id) && !(o.parent && has(o.parent, id))) L.push(o); }); return L; };
  const bounds = (o) => { box.setFromObject(o); return box; };
  const mid = (o) => { bounds(o).getCenter(v); return [v.x, v.y, v.z]; };
  const say = (kk, en) => { veil.userData.note = k.t(kk, en); };
  /** Force arrows from the middle of a body: fn(s) → [[label, [dx,dy,dz], colour, [ox,oy,oz]?], …]. */
  const forces = (r, fn, o = {}) => {
    const A = []; let body = ref(r);
    return () => {
      body ??= ref(r); const on = body && shown(body) && bounds(body).max.y > -1, L = on ? fn(get(), body).filter(Boolean) : [], c = on ? (o.at ? o.at(get(), body) : mid(body)) : null;
      L.forEach(([txt, d, col, off = [0, 0, 0]], i) => {
        const q = A[i] ??= { a: over(k.arrow(col, .038)), t: over(k.tag('', 0, 0, 0, .3, col)) }, n = hypot(...d) || 1, z = (o.z ?? .35), p = [c[0] + off[0], c[1] + off[1], c[2] + off[2] + z];
        q.a.put(p, [p[0] + d[0], p[1] + d[1], p[2] + (d[2] ?? 0)]); q.t.visible = n > .08; q.t.text(txt, col); q.t.position.set(p[0] + d[0] + d[0] / n * .2 + (abs(d[0]) < .1 ? .28 : 0), p[1] + d[1] + d[1] / n * .16, p[2] + (d[2] ?? 0));
      });
      for (let i = L.length; i < A.length; i++) { A[i].a.visible = false; A[i].t.visible = false; }
    };
  };
  /** Molecules inside a part: temp(s) in °C, how = 'gas' | 'liquid' | 'solid' or a function of the state. */
  const molecules = (r, temp, how = 'liquid', o = {}) => {
    const n = o.n ?? 64, D = over(k.dots(n, k.glow('#fff'), null, 10)), P = Array.from({ length: n }, (_, i) => [(i * .618) % 1, (i * .7549) % 1, (i * .5698) % 1, i * 2.4, 0, 0, 0]), V = P.map(() => { const a = random() * 6.28, b = random() * 2 - 1; return [cos(a) * sqrt(1 - b * b), b, sin(a) * sqrt(1 - b * b)]; }), cold = new T.Color('#2f7fff'), hot = new T.Color('#ff4a1a'), C = new T.Color(); let b = ref(r);
    return (dt, t) => {
      b ??= ref(r); const s = get(); if (!b || !shown(b) || (o.on && !o.on(s))) { for (let i = 0; i < n; i++) D.set(i, 0, -9, 0, 0); D.flush(); return; }
      const B = o.box ? o.box(s) : (() => { const q = bounds(b), sx = (q.max.x - q.min.x) * (o.k ?? .4), sz = (q.max.z - q.min.z) * (o.k ?? .4), h = q.max.y - q.min.y, cx = (q.max.x + q.min.x) / 2, cz = (q.max.z + q.min.z) / 2; return [cx - sx, q.min.y + h * (o.lo ?? .1), cz - sz, cx + sx, q.min.y + h * (o.hi ?? .75), cz + sz]; })();
      const Tc = temp(s), h = typeof how === 'function' ? how(s) : how, sp = sqrt(max(1, Tc + 273) / 293), [x0, y0, z0, x1, y1, z1] = B, w = x1 - x0, H2 = y1 - y0, d = z1 - z0; C.copy(cold).lerp(hot, lim((Tc + 10) / 110, 0, 1)); const m = Math.ceil(Math.cbrt(n)), r0 = o.r ?? .05;
      P.forEach((p, i) => {
        if (h === 'solid') { const gx = i % m, gy = Math.floor(i / m) % m, gz = Math.floor(i / m / m), a = .035 * sp * sp; D.set(i, x0 + (gx + .5) / m * w + sin(t * 17 + p[3]) * a, y0 + (gy + .5) / m * H2 * .7 + sin(t * 19 + p[3] * 2) * a, z0 + (gz + .5) / m * d + sin(t * 15 + p[3] * 3) * a, r0, C); return; }
        const q = (h === 'gas' ? 1.5 : .38) * sp * dt, u = V[i]; p[0] += u[0] * q / max(.2, w); p[1] += u[1] * q / max(.2, H2); p[2] += u[2] * q / max(.2, d); for (let j = 0; j < 3; j++) { if (p[j] < 0) { p[j] = -p[j]; u[j] = abs(u[j]); } if (p[j] > 1) { p[j] = max(0, 2 - p[j]); u[j] = -abs(u[j]); } } if (h !== 'gas' && random() < dt * 2.5) { const a = random() * 6.28; u[0] = cos(a); u[1] = random() * 2 - 1; u[2] = sin(a); }
        D.set(i, x0 + p[0] * w, y0 + p[1] * H2, z0 + p[2] * d, h === 'gas' && i % 2 ? 0 : r0, C);
      }); D.flush();
    };
  };
  const line = (n, c, op = .85) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); const l = new T.Line(g, new T.LineBasicMaterial({ color: c, transparent: true, opacity: op, depthTest: false, toneMapped: false })); l.renderOrder = 38; l.frustumCulled = false; veil.add(l); l.put = (pts) => { const a = g.attributes.position; for (let i = 0; i < n; i++) { const p = pts[min(i, pts.length - 1)] ?? [0, -9, 0]; a.setXYZ(i, p[0], p[1], p[2]); } a.needsUpdate = true; g.setDrawRange(0, max(0, min(n, pts.length))); }; return l; };
  /** Lines of the magnetic field of a bar or a coil lying along the x axis of the part, with dots running from N to S. */
  const magnetic = (r, len, str = () => 1, o = {}) => {
    const L = [], D = over(k.dots(48, k.glow(VIO), null, 8)); let b = ref(r); const N = 60, A = [.35, .7, 1.2];
    for (let i = 0; i < 6; i++) L.push(line(N, VIO));
    return (dt, t) => {
      b ??= ref(r); const f = b && shown(b) ? str(get()) : 0; if (!f) { L.forEach((l) => l.put([])); for (let i = 0; i < 48; i++) D.set(i, 0, -9, 0, 0); D.flush(); return; }
      const c = o.at ? o.at(get(), b) : mid(b), a = o.ang?.(get()) ?? 0, dir = sign(f), op = lim(abs(f), .25, 1); let n = 0;
      L.forEach((l, i) => { const up = i % 2 ? -1 : 1, R = A[i >> 1] * (o.R ?? 1), P = []; for (let j = 0; j < N; j++) { const u = j / (N - 1) * PI, x = cos(u) * (len / 2 + R * .75), y = up * (.1 + sin(u) * R); P.push([c[0] + x * cos(a) - y * sin(a), c[1] + (o.flat ? .05 : x * sin(a) + y * cos(a)), c[2] + (o.flat ? -(x * sin(a) + y * cos(a)) : (o.z ?? .3))]); } l.material.opacity = .9 * op; l.put(P); for (let j = 0; j < 8; j++) { const q = (((j / 8 + t * .12) % 1) + 1) % 1, p = P[Math.floor((dir > 0 ? q : 1 - q) * (N - 1))]; D.set(n++, ...p, .042); } }); D.flush();
    };
  };
  /** Lines of the electric field of point charges in the plane they stand in: ch() → [[x, y, z, q], …]; flat = the plane of the table. */
  const electric = (ch, o = {}) => {
    const M = o.n ?? 12, L = Array.from({ length: M * 2 }, () => line(90, ORG, .8)), D = over(k.dots(M * 2 * 2, k.glow(ORG), null, 8)); let key = '', paths = [];
    return (dt, t) => {
      const Q = ch(get()).filter((q) => q[3]), kk = Q.map((q) => q.map((v) => v.toFixed(2)).join()).join('|');
      if (kk !== key) { key = kk; paths = []; const j = o.flat ? 2 : 1, src = Q.some((q) => q[3] > 0) ? Q.filter((q) => q[3] > 0) : Q; for (const c of src.slice(0, 2)) for (let i = 0; i < M; i++) { const a = (i + .5) / M * 2 * PI, g = sign(c[3]); let x = c[0] + cos(a) * .3, y = c[j] + sin(a) * .3; const P = []; for (let m = 0; m < 90; m++) { P.push(o.flat ? [x, c[1], y] : [x, y, c[2]]); let ex = 0, ey = 0, stop = false; for (const q of Q) { const dx = x - q[0], dy = y - q[j], d = hypot(dx, dy); if (d < .26 && m > 3) stop = true; ex += q[3] * dx / d ** 3; ey += q[3] * dy / d ** 3; } if (stop || abs(x) > 6 || (!o.flat && (y < .1 || y > 6)) || (o.flat && abs(y) > 3)) break; const e = hypot(ex, ey) || 1; x += ex / e * .055 * g; y += ey / e * .055 * g; } if (g < 0) P.reverse(); paths.push(P); } L.forEach((l, i) => l.put(paths[i] ?? [])); }
      let n = 0; for (let i = 0; i < M * 2; i++) for (let m = 0; m < 2; m++) { const P = paths[i]; if (P?.length > 4) { const p = P[Math.floor((((t * .25 + m / 2 + i * .13) % 1) * (P.length - 1)))]; D.set(n++, ...p, .045); } else D.set(n++, 0, -9, 0, 0); } D.flush();
    };
  };
  /** Air pushed into denser and thinner layers between a and b by a sound of the given pace. */
  const sound = (a, b, pace = () => 1, on = () => true, o = {}) => { const nx = 46, ny = 7, D = over(k.dots(nx * ny, k.glow(o.c ?? '#2f7fff'), null, 6), .8); return (dt, t) => { const s = get(), live = on(s), p = pace(s), A = typeof a === 'function' ? a(s) : a, B = typeof b === 'function' ? b(s) : b, L = B[0] - A[0]; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const u = (i + .5 + sin(j * 7.3 + i * 3.1) * .3) / nx, w = live ? sin(u * abs(L) * 3.4 * p - t * 7) * .13 : 0, spread = o.spread ?? .55; D.set(i * ny + j, A[0] + L * u + w * sign(L), A[1] + (B[1] - A[1]) * u + ((j + .5) / ny - .5) * 2 * spread, A[2] + .2 + sin(i * 5.1 + j * 2.7) * .15, .026); } D.flush(); }; };
  return { ...H, T, ref, every, mid, bounds, over, shown, say, forces, molecules, magnetic, electric, sound, line };
};

const all = (...f) => (dt, t) => { for (const q of f) q?.(dt, t); };
const N = (k) => k.t('Н', 'N');

/* ---- electrons: the direction comes from the circuit itself (every lead and every part as one resistor) ---- */
const electrons = (X, amps) => {
  const { k, get, every, over, say } = X, W = every('wire').filter((o) => o.isMesh && o.geometry?.parameters?.path); if (!W.length) return null;
  const P = []; k.scene.traverse((o) => { if (o.userData.part && o.userData.part !== 'wire' && !(o.parent && o.parent.userData.part === o.userData.part) && !['base', 'flow', 'board', 'stand', 'foot', 'ruler', 'thermo', 'column'].includes(o.userData.part)) { const b = new k.T.Box3().setFromObject(o); if (!b.isEmpty() && b.max.y > 0 && b.max.x - b.min.x < 5) P.push({ o, b, id: o.userData.part }); } });
  const isSrc = (p) => p.id === 'battery' || (typeof p.id === 'object' && /supply|source|көз|қорек/i.test(p.id.n)), near = (q) => { let best = -1, bd = .75; P.forEach((p, i) => { const dx = max(p.b.min.x - q.x, 0, q.x - p.b.max.x), dz = max(p.b.min.z - q.z, 0, q.z - p.b.max.z), d = hypot(dx, dz); if (d < bd) { bd = d; best = i; } }); return best; };
  /* nodes: the two sides of every part; a lead joins the side it is nearer to */
  const cv = W.map((o) => o.geometry.parameters.path), E = cv.map((c) => [c.getPoint(0), c.getPoint(1)].map((q) => ({ q, p: near(q) }))), side = {}, src = P.findIndex(isSrc); if (src < 0 || !E.some((e) => e.some((q) => q.p === src))) return null;
  E.forEach((e, i) => e.forEach((q) => { if (q.p >= 0) (side[q.p] ??= []).push(q); }));
  const red = (i) => { const c = W[i].material.color; return c.r > c.b; }; let id = 0; const plus = id++, minus = id++;
  for (const [pi, L] of Object.entries(side)) { if (+pi === src) { L.forEach((q) => { const i = E.findIndex((e) => e.includes(q)); q.n = red(i) ? plus : minus; }); if (L.every((q) => q.n === L[0].n) && L.length > 1) { L.sort((a, b) => a.q.x - b.q.x); L.forEach((q, i) => { q.n = i < L.length / 2 ? minus : plus; }); } continue; } const c = L.reduce((s, q) => s + q.q.x, 0) / L.length, a = id++, b = id++; L.forEach((q) => { q.n = q.q.x < c || (q.q.x === c && q === L[0]) ? a : b; }); L.a = a; L.b = b; L.g = /voltmeter/.test(String(P[pi].id)) ? 1e-5 : 1; }
  E.forEach((e) => e.forEach((q) => { q.n ??= id++; })); const V = Array(id).fill(.5), G = Array.from({ length: id }, () => []), link = (a, b, g) => { G[a].push([b, g]); G[b].push([a, g]); }; E.forEach((e) => link(e[0].n, e[1].n, 2)); for (const [pi, L] of Object.entries(side)) if (+pi !== src) link(L.a, L.b, L.g);
  V[plus] = 1; V[minus] = 0; for (let it = 0; it < 1500; it++) for (let i = 2; i < id; i++) { let a = 0, b = 0; for (const [j, g] of G[i]) { a += V[j] * g; b += g; } if (b) V[i] = a / b; }
  const I = E.map((e) => (V[e[0].n] - V[e[1].n]) * 2), top = max(...I.map(abs)); if (top < 1e-3) return null;
  const live = I.map((q) => abs(q) > top * .04), n = 12, D = over(k.dots(W.length * n, k.glow('#1f6fff'), null, 10)), ph = I.map(() => 0); say('Көк нүктелер — электрондар. Олар «−» полюстен «+» полюске қарай қозғалады, яғни токтың шартты бағытына қарсы.', 'The blue dots are electrons. They drift from “−” to “+”, against the conventional direction of the current.');
  const ac = P.some((p) => isSrc(p) && typeof p.id === 'object' && /\bAC\b|айнымалы/i.test(p.id.n)); if (ac) say('Көк нүктелер — электрондар. Айнымалы токта олар бір орында алға-артқа тербеледі.', 'The blue dots are electrons. In an alternating current they only swing to and fro.'); X.veil.userData.hide = every('flow');
  return (dt, t) => { const s = get(), i0 = abs(amps ? amps(s) : s.closed === false || s.on === false || s.run === false ? 0 : s.I ?? s.I1 ?? s.i0 ?? 0), sp = i0 > 1e-6 ? (.05 + min(.4, sqrt(i0) * .3)) * (ac ? cos(t * 5) : 1) : 0; let j = 0; I.forEach((q, w) => { ph[w] = (((ph[w] - sign(q) * sp * dt * (.4 + .6 * abs(q) / top)) % 1) + 1) % 1; for (let m = 0; m < n; m++, j++) { if (!live[w]) { D.set(j, 0, -9, 0, 0); continue; } const p = cv[w].getPointAt((ph[w] + m / n) % 1); D.set(j, p.x, p.y + .03 + (sp ? 0 : sin(t * 9 + j * 3) * .008), p.z, .045); } }); D.flush(); };
};

/** Small lights that run along every beam the way the light goes. */
const light = (X) => {
  const { k, every, over, shown, say } = X, B = every('beam').filter((o) => o.put); if (!B.length) return null; const n = 6, D = over(k.dots(B.length * n, k.glow('#fff'), null, 8)), a = new k.T.Vector3(), b = new k.T.Vector3(); say('Ақ нүктелер жарықтың таралу бағытын көрсетеді. Нақты жарық мұндай қысқа жолды секундтың миллиардтан бір бөлігіндей уақытта өтеді.', 'The white dots show which way the light travels. Real light covers this path in about a billionth of a second.');
  return (dt, t) => { let j = 0; for (const o of B) { const on = shown(o); o.updateMatrixWorld(); a.set(0, 0, 0).applyMatrix4(o.matrixWorld); b.set(0, 1, 0).applyMatrix4(o.matrixWorld); const L = a.distanceTo(b); for (let m = 0; m < n; m++, j++) { const u = (t * 1.1 / max(.3, L) + m / n) % 1; on && L > .1 && m / n < max(.2, L / 3) ? D.set(j, a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u, a.z + (b.z - a.z) * u, .04) : D.set(j, 0, -9, 0, 0); } } D.flush(); };
};

/* ---- rules by lab ---- */
const heat = (r, temp, how, o) => (X) => { X.say('Нүктелер — молекулалар. Температура жоғары болса, олар жылдамырақ қозғалады: көк — суық, қызыл — ыстық.', 'The dots are molecules. The hotter the substance, the faster they move: blue is cold, red is hot.'); return X.molecules(r, temp, how, o); };
const say = (X, what) => X.say(...({ f: ['Көрсеткілер — денеге әрекет ететін күштер. Ұзындығы күштің шамасына сәйкес.', 'The arrows are the forces on the body. The longer the arrow, the larger the force.'], v: ['Көрсеткілер — күштер мен жылдамдық бағыты.', 'The arrows show the forces and the direction of the velocity.'], b: ['Күлгін сызықтар — магнит өрісі. Магнит сыртында олар N полюстен S полюске бағытталады.', 'The violet lines are the magnetic field. Outside the magnet they run from N to S.'], e: ['Қызғылт сары сызықтар — электр өрісі: «+» зарядтан шығып, «−» зарядқа кіреді.', 'The orange lines are the electric field: they leave “+” and end on “−”.'], s: ['Нүктелер — ауа қабаттары. Дыбыс толқынында олар кезек тығыздалып, сирейді.', 'The dots are layers of air. In a sound wave they are squeezed and stretched in turn.'], g: ['Көрсеткілер — тартылыс күші мен жылдамдық. Күш планетаны орталық денеге тартып, жолын иеді.', 'The arrows are gravity and velocity. Gravity pulls the planet inwards and bends its path.'] })[what]);
/** Weight and the pull of a spring or a thread on a hanging body. */
const hang = (r, lift, up = ['Fс', 'Fs'], mass = () => 1, on = () => true) => (X) => { say(X, 'f'); return X.forces(r, (s) => { if (!on(s)) return []; const g = lim(mass(s), .25, 1.25), u = lift ? lim(lift(s) * g, 0, 1.8) : g; return [['mg', [0, -g], RED], [X.k.t(...up), [0, u], BLUE]]; }); };
/** A body on a slope: finds the sliding body, then mg, N and friction. */
const slope = (fr = () => .35) => (X) => { say(X, 'f'); const { k, every } = X, R = every('ramp').find((o) => o.set) ?? X.ref('ramp'), v = new k.T.Vector3(); return X.forces(R, (s) => { const a = s.ang * RAD; return [['mg', [0, -1], RED], ['N', [-sin(a) * cos(a), cos(a) * cos(a)], BLUE], [k.t('Fүйк', 'Ff'), [cos(a) * fr(s), sin(a) * fr(s)], ORG]]; }, { at: (s) => { const x = R.top - .28 - (s.x ?? min(s.s, (s.a ?? 0) * s.t * s.t / 2)) * R.U; v.set(x, .3, 0); R.localToWorld(v); return [v.x, v.y, v.z]; } }); };
/** A pendulum: weight, tension and velocity. */
const swing = (bob, th, L = (s) => s.l) => (X) => { say(X, 'v'); let was = 0; return X.forces(bob, (s) => { const a = th(s), w = a - was; was = a; const T = cos(a) + .25 * (1 - abs(a)); return [['mg', [0, -.9], RED], [X.k.t('Fк', 'T'), [-sin(a) * T, cos(a) * T], BLUE], abs(w) > 1e-4 && ['v', [sign(w) * cos(a) * min(.9, abs(w) * 40), sign(w) * sin(a) * min(.9, abs(w) * 40)], GRN]]; }); };
const onTrack = (r, vel, o = {}) => (X) => { say(X, 'v'); return X.forces(r, (s) => { const v = vel(s), F = o.F?.(s) ?? 0, f = o.f?.(s) ?? 0; return [['mg', [0, -.8], RED], ['N', [0, .8], BLUE], F && ['F', [lim(F, -1.6, 1.6), 0], VIO, [0, .12, 0]], f && [X.k.t('Fүйк', 'Ff'), [lim(f, -1.4, 1.4), 0], ORG, [0, -.12, 0]], abs(v) > .02 && ['v', [lim(v, -1.4, 1.4), 0], GRN, [0, .5, 0]]]; }); };
const coilB = (r, len, i, o) => (X) => all((say(X, 'b'), X.magnetic(r, len, i, o)), null);

const RULES = {
  /* grade 7 */
  '7-1-2': (X) => { const s = swing(X.ref('pend')?.children?.[1] ?? 'pend', (s) => s.th ?? 0)(X); return s; },
  '7-5-1': hang('#3', (s) => (s.n ? 1 : 0), ['Fс', 'Fs'], (s) => s.n * .25, (s) => s.n > 0), '7-5-2': (X) => { say(X, 'f'); return X.forces('block', (s) => { const F = min(1.5, s.F * .8); return [['mg', [0, -.8], RED], ['N', [0, .8], BLUE], F > .02 && ['F', [F, 0], VIO, [0, .1, 0]], F > .02 && [X.k.t('Fүйк', 'Ff'), [-F, 0], ORG, [0, -.15, 0]]]; }); },
  '7-5-3': hang('#3', () => 1, ['Fс', 'Fs'], (s) => s.F / 2.5), '7-5-4': hang('weights', () => 1, ['Fс', 'Fs'], (s) => s.m / 600), '7-5-5': null, '7-5-7': onTrack('toycar', (s) => s.vc * .7), '7-5-8': hang('weights', () => 1, ['Fс', 'Fs'], (s) => s.F / 6),
  '7-6-1': (X) => { say(X, 'f'); return X.forces('cylbody', (s) => { const g = 1, A = .55 * s.frac; return [['mg', [0, -g], RED], [X.k.t('Fс', 'Fs'), [0, g - A], BLUE], A > .03 && [X.k.t('F_A', 'F_b').replace('_', ''), [.0, A], ORG, [.42, 0, 0]]]; }); },
  '7-6-2': null,
  '7-6-5': (X) => { say(X, 'f'); return X.forces('brick', (s) => { const P = min(1.3, .35 + s.n * .3); return [-.8, -.4, 0, .4, .8].map((x, i) => [i === 2 ? 'F = mg' : '', [0, -P * .8], RED, [x * (s.fi ? .5 : .7), -.05, 0]]); }); },
  '7-6-6': (X) => { X.say('Көрсеткілер — сұйық қысымы. Бір тереңдікте ол барлық бағытта бірдей.', 'The arrows are the pressure of the liquid. At one depth it is the same in every direction.'); return X.forces('pressprobe', (s) => { const L = .12 + s.h / 20 * .7; return [0, 1, 2, 3, 4, 5].map((i) => { const a = i * PI / 3; return [i ? '' : 'p', [-cos(a) * L, -sin(a) * L], ORG, [cos(a) * (L + .22), sin(a) * (L + .22), 0]]; }); }, { at: (s, o) => { const b = X.bounds(o); return [(b.min.x + b.max.x) / 2, b.min.y + .2, 0]; } }); },
  '7-6-7': (X) => { X.say('Қысым сұйықтың барлық нүктесіне бірдей беріледі (Паскаль заңы), сондықтан үлкен поршеньде күш үлкен.', 'The pressure is passed on equally to every point of the liquid (Pascal’s law), so the large piston gets the larger force.'); return all(X.forces('smallpiston', (s) => [['F1', [0, -.45 - s.F1 / 250], RED]], { z: .5 }), X.forces('bigpiston', (s) => [['F2', [0, 1.3], BLUE]], { z: .8 }), X.molecules('pipe', () => 20, 'liquid', { n: 40, lo: .1, hi: .9, k: .48 })); },
  '7-6-4': (X) => { X.say('Нүктелер — ауа молекулалары. Олар поршеньді сырттан соғып, қысым түсіреді.', 'The dots are air molecules. They strike the piston from outside and press on it.'); return X.molecules('syringe', () => 20, 'gas', { n: 120, box: () => [-4.6, .3, -.5, -.8, 2.2, .6] }); },
  '7-6-8': (X) => { X.say('Нүктелер — ауа молекулалары. Биіктеген сайын ауа сирейді.', 'The dots are air molecules. The air gets thinner with height.'); const D = X.over(X.k.dots(160, X.k.glow('#2f7fff'), null, 8)); return (dt, t) => { for (let i = 0; i < 160; i++) { const u = (i * .618) % 1, h = -Math.log(1 - .93 * ((i * .7549) % 1)) / 2.66; D.set(i, -4 + 4.6 * u + sin(t * 2 + i) * .06, .3 + h * 3.4 + cos(t * 2.3 + i * 2) * .06, .6 + ((i * .57) % 1) * .8, .035); } D.flush(); }; },
  '7-7-1': (X) => { say(X, 'f'); return X.forces('block', (s) => { const F = min(1.5, s.F * .3); return [['mg', [0, -.8], RED], ['N', [0, .8], BLUE], F > .02 && [X.k.t('Fүйк', 'Ff'), [-F, 0], ORG, [0, -.1, 0]]]; }); },
  '7-1-1': null, '7-3-2': null, '7-7-3': null, '8-1-6': null, '10-3b-2': null, '10-3b-4': null, '9-3b-10': null, '7-7-4': hang('weights', (s) => 1, ['F', 'F'], (s) => s.m / 250), '7-8-1': (X) => { say(X, 'v'); let y = 0; return X.forces('#2', (s, o) => { const v = o.position.y - y; y = o.position.y; return [['mg', [0, -.7], RED], abs(v) > .004 && ['v', [0, lim(v * 12, -1.4, 1.4)], GRN, [.3, 0, 0]]]; }); },
  '7-8-2': (X) => { say(X, 'f'); return X.forces(X.kids.find((o) => o.geometry?.type === 'SphereGeometry'), (s) => { const m = 2.4 * s.x, n = sqrt(1 + m * m), N1 = .8 / n + .25 * abs(s.u) / 4; return [['mg', [0, -.8], RED], ['N', [-m / n * N1, N1 / n], BLUE]]; }); },
  '7-8-3': (X) => { say(X, 'f'); return X.forces('#5', (s) => [['mg', [0, -.5], RED], !s.flying && s.comp > .02 && [X.k.t('Fс', 'Fs'), [0, .5 + s.xc * s.comp * .25], BLUE]]); }, '7-8-4': (X) => swing(X.ref('pend')?.children[1], (s) => s.th)(X),
  '7-9-3': null, '7-9-5': hang('#12', () => 1, ['Fк', 'T'], (s) => s.m * 3),
  '7-10-1': (X) => orbitForce(X, 'planet', 'star', 6), 
  /* grade 8 */
  '8-1-1': (X) => { heat('beaker', (s) => 20)(X); const B = X.every('beaker'); return all(B[0] && X.molecules(B[0], (s) => s.hot.t, 'liquid', { n: 60, hi: .6 }), B[1] && X.molecules(B[1], (s) => s.cold.t, 'liquid', { n: 60, hi: .6 }), X.molecules('calorimeter', (s) => s.cal.T, 'liquid', { n: 80, hi: .6, on: (s) => s.cal.V > .05 })); },
  '8-1-2': (X) => { heat('beaker', () => 20)(X); return all(X.molecules('beaker', (s) => (s.phase === 'boil' ? 100 : 22), 'liquid', { n: 70, hi: .6 }), X.molecules('calorimeter', (s) => s.Tc, 'liquid', { n: 70, hi: .6 }), X.molecules('metalblock', (s) => s.tb, 'solid', { n: 64, lo: .05, hi: 1.3, r: .035 })); },
  '8-1-3': heat('beaker', (s) => s.T, 'liquid', { hi: .65 }), '8-1-4': heat('beaker', (s) => s.T, 'liquid', { hi: .65 }), '8-1-5': heat('watercan', (s) => s.T, 'liquid', { hi: .8 }),
  '8-2-1': (X) => all(heat('calorimeter', (s) => s.tw, 'liquid', { hi: .65 })(X)), '8-2-2': heat('beaker', (s) => s.st.t, (s) => (s.st.phase === 'solid' ? 'solid' : s.st.gas > .6 ? 'gas' : 'liquid'), { hi: .65 }), '8-2-3': heat('beaker', (s) => s.Tth, (s) => (s.mix.ice > .1 ? 'solid' : 'liquid'), { hi: .65 }), '8-2-4': (X) => { X.say('Нүктелер — судан ұшып шыққан молекулалар. Жел оларды алып кетеді, сондықтан булану жылдамдайды.', 'The dots are molecules leaving the liquid. Wind carries them away, so evaporation speeds up.'); const D = X.over(X.k.dots(70, X.k.glow('#2f7fff'), null, 8)); return (dt, t) => { const s = X.get(), r = lim(.25 + (s.tl - 20) / 60, .2, 1) * (1.1 - s.phi / 100); for (let i = 0; i < 70; i++) { const u = (t * .22 * (1 + s.tl / 60) + i * .618) % 1, on = (i * .37) % 1 < r + .15; D.set(i, -.6 + ((i * .755) % 1 - .5) * 1.5 + u * u * s.v * 1.1, 1.15 + u * 1.7, ((i * .57) % 1 - .5) * 1.4, on ? .04 : 0); } D.flush(); }; },
  '8-2-6': null, '8-2-7': heat('flaskw', (s) => s.T, (s) => 'liquid', { lo: .22, hi: .45, k: .3 }), '8-3-2': heat('calorimeter', (s) => (s.phase === 'done' ? s.fin : s.tc), 'liquid', { hi: .65 }), '8-3-1': heat('testtube', (s) => s.t, 'gas', { n: 70, k: .25, lo: .3, hi: 1 }), '8-5-10': heat('calorimeter', (s) => s.T, 'liquid', { hi: .75 }),
  '8-1-8': null, '8-3-3': (X) => { X.say('Нүктелер — цилиндрдегі газ молекулалары. Сығылғанда олар жиі соқтығысады, жанғанда қызады.', 'The dots are gas molecules in the cylinder. Squeezed, they collide more often; burning heats them.'); return X.molecules('engine', (s) => (s.st === 'power' ? 900 : s.st === 'compression' ? 250 : 60), 'gas', { n: 80, k: .22, lo: .58, hi: .8 }); },
  '8-4-1': (X) => { say(X, 'e'); const f = X.electric((s) => X.kids.slice(3, 5).map((o, i) => { const c = o.children.find((q) => q.geometry?.type === 'SphereGeometry') ?? o, v = new X.T.Vector3(); c.getWorldPosition(v); return [v.x, v.y, v.z, s[i ? 'q2' : 'q1'] ? sign(s[i ? 'q2' : 'q1']) : 0]; })); return f; },
  '8-4-4': (X) => { say(X, 'e'); return X.electric((s) => [[-2.9, 1.6, 0, s.q1 / 30], [-2.9 + s.r * .25, 1.6, 0, s.q2 / 30]]); }, '8-4-5': null,
  '8-6-1': null, '8-6-2': (X) => all(electrons(X, (s) => (s.on ? s.I : 0)), X.magnetic(X.ref('winding') ?? X.every('coil').at(-1), 1.4, (s) => (s.on ? s.I * s.N / 100 * (s.core ? 1 : .4) * s.dir : 0), { ang: () => PI / 2 }), (say(X, 'b'), null)), '8-6-4': (X) => (say(X, 'b'), X.magnetic('magnet', 1, () => 1, { ang: () => -PI / 2 })), '8-6-5': (X) => (say(X, 'b'), X.magnetic('magnet', 2.2)), '8-6-6': (X) => (say(X, 'b'), X.magnetic('magnet', 1.2, () => 1, { R: .8 })), '8-6-9': (X) => { const e = electrons(X, (s) => abs(s.I) * 2e4); say(X, 'b'); return all(e, X.magnetic(X.every('magnet').at(-1), 1.8, (s) => s.pole)); },
  '8-6-7': (X) => (say(X, 'b'), X.magnetic('magnet', .8, (s) => s.B / 40, { R: .7 })), '8-6-8': (X) => { const e = electrons(X); say(X, 'f'); return all(e, X.forces('armature', (s) => { const F = lim(s.I * 1.1, -1.3, 1.3), c = cos(s.th) * .55, d = sin(s.th) * .55; return abs(F) > .03 ? [['F', [0, F], RED, [c, d, 0]], ['F', [0, -F], BLUE, [-c, -d, 0]]] : []; }, { z: .9 })); },
  /* grade 9 */
  '9-1a-1': slope(() => .12), '9-1a-2': (X) => { say(X, 'v'); let p = null; return X.forces('#3', (s, o) => { const q = o.position, d = p ? [q.x - p[0], q.y - p[1]] : [0, 0]; p = [q.x, q.y]; return [['mg', [0, -.7], RED], hypot(...d) > .003 && ['v', d.map((v) => lim(v * 14, -1.4, 1.4)), GRN]]; }); }, '9-1a-6': (X) => { say(X, 'v'); return X.forces('#6', (s) => [['mg', [0, -.8], RED], s.falling && ['v', [0, -min(1.5, .15 + s.g * s.t * .4)], GRN, [.35, 0, 0]]]); }, '9-2a-1': hang('#3', () => 1), '9-2a-2': (X) => { say(X, 'v'); let p = null; return X.forces('#3', (s, o) => { const q = o.position, d = p ? [q.x - p[0], q.y - p[1]] : [0, 0]; p = [q.x, q.y]; return [['mg', [0, -.7], RED], hypot(...d) > .003 && ['v', d.map((v) => lim(v * 12, -1.4, 1.4)), GRN]]; }); },
  '9-2a-3': (X) => swing(X.ref('pend')?.children?.[1], (s) => X.ref('pend').rotation.z)(X), '9-2a-4': (X) => all(onTrack('cart', (s) => s.v, { F: (s) => .3 + s.m * 9 })(X), X.forces('#10', (s) => [['mg', [0, -.3 - s.m * 6], RED], [X.k.t('Fк', 'T'), [0, .3 + s.m * 6 * (s.state === 'run' ? s.M / (s.M + s.m) : 1)], BLUE]])), '9-2a-5': null,
  '9-2a-7': (X) => { say(X, 'f'); return X.forces(X.kids[12]?.children.filter((o) => o.isGroup).at(-1), (s) => { const g = lim(s.m * .22 + .3, .4, 1.3), T = max(0, g * (1 + s.a / 9.81)); return [['mg', [0, -g], RED], [X.k.t('Fс', 'Fs'), [0, T], BLUE, [.12, 0, 0]]]; }, { z: .5 }); },
  '9-3a-2': (X) => onTrack(X.kids[30], (s) => s.v * .8, { F: (s) => (s.phase === 'pull' ? s.F * .6 : 0) })(X), '9-3a-5': null, '9-3b-1': (X) => swing(X.ref('pend')?.children?.[1], (s) => X.ref('pend').rotation.z)(X), '9-3b-3': (X) => swing(X.every('pend')[0]?.children?.[1], (s) => X.every('pend')[0].rotation.z)(X), '9-3b-8': (X) => { say(X, 'f'); return X.forces('#3', (s) => { const g = lim(.3 + s.m * 1.5, .4, 1.1), d = lim(s.x * 12, -.9, .9); return [['mg', [0, -g], RED], [X.k.t('Fс', 'Fs'), [0, max(.05, g - d)], BLUE, [.1, 0, 0]]]; }); }, '9-3b-4': (X) => { say(X, 'f'); return X.forces('weights', (s) => { const g = .8, d = lim(s.x * 5, -.7, .7); return [['mg', [0, -g], RED], [X.k.t('Fс', 'Fs'), [0, g - d], BLUE, [.1, 0, 0]]]; }); },
  '9-3b-9': (X) => (say(X, 's'), X.sound([-2.6, 1.4, .2], (s) => [-2 + min(1.7, s.r * .55) - .2, 1.4, .2], (s) => lim(s.f / 440, .5, 3), (s) => s.sound, { spread: .4 })), '9-1b-3': (X) => orbitForce(X, 'planet', 'star', 1), '9-2a-8': null,
  /* grade 10 */
  '10-1b-1': slope(() => .1), '10-1c-1': null, '10-1c-2': slope(() => .25), '10-1a-1': null, '10-1c-3': (X) => { say(X, 'f'); return X.forces('#3', (s, o) => { const d = [-1.8 - o.position.x, 0, -.3 - o.position.z], R = hypot(...d) || 1, a = Math.atan2(R, 3); return [['mg', [0, -.8], RED], [X.k.t('Fк', 'T'), [d[0] / R * tan(a) * .8, .8, d[2] / R * tan(a) * .8], BLUE]]; }, { z: 0 }); },
  '10-1c-5': (X) => { say(X, 'f'); return X.forces(X.kids[1]?.children[0], (s) => [['mg', [0, -min(1.2, s.Nf * .35)], RED], ['N', [0, min(1.2, s.Nf * .35)], BLUE], s.F > .02 && ['F', [s.F * .5, 0], VIO, [.2, 0, 0]]], { z: .6 }); }, '10-1c-4': hang('weights', () => 1, ['Fс', 'Fs'], (s) => .2 + s.m / 500, (s) => s.m > 0), '10-1d-2': (X) => { say(X, 'f'); return X.forces('#2', (s) => { const st = s.cs.type === 'stable' ? 1 : s.cs.type === 'unstable' ? -1 : 0, m = lim(s.q * 1.2 * st, -.6, .6), n = sqrt(1 + m * m); return [['mg', [0, -.8], RED], ['N', [-m / n * .8, .8 / n], BLUE]]; }); },
  '10-1e-1': (X) => onTrack('cart', (s) => s.v, { F: (s) => (s.s < 0 ? -s.s * s.k * .2 : 0) })(X), '10-1f-1': (X) => { say(X, 'f'); return X.forces('#3', (s) => { const m = s.y >= 0 && s.y < 1; return [['mg', [0, -.9], RED], m && [X.k.t('F A', 'F b').replace(' ', ''), [0, .22], ORG, [-.18, 0, 0]], m && [X.k.t('Fкед', 'Fd'), [0, .68], BLUE, [.12, 0, 0]]]; }); }, '10-1f-4': (X) => { X.say('Қанат үстінде ауа жылдамырақ ағып, қысым кішірек болады. Қысым айырмасы көтеру күшін тудырады.', 'The air moves faster over the wing, so the pressure there is lower. The difference gives the lift.'); return X.forces('#6', (s) => { const F = lim(s.F / 12, -1.2, 1.2); return [-.6, -.2, .2, .6].flatMap((x, i) => [[i === 1 ? 'p₁' : '', [0, -.28 - .12 * (1 - min(1, abs(F)))], ORG, [x, .75, 0]], [i === 1 ? 'p₂' : '', [0, .3 + .35 * max(0, F)], RED, [x, -.95, 0]]]); }, { z: .7 }); },
  '10-2b-2': (X) => heat('beaker', (s) => (s.stage ? s.t2 : s.t1), 'liquid', { hi: .6 })(X), '10-2b-4': heat('beaker', (s) => s.Tw, 'liquid', { hi: .6 }), '10-2c-1': heat('metalblock', (s) => s.T, 'solid', { n: 125, hi: 1.35, r: .045 }), '10-2c-2': (X) => { const h = heat('calorimeter', (s) => s.Tw, 'liquid', { hi: .6 })(X); return all(h, X.molecules(X.every('beaker').sort((a, b) => X.mid(a)[0] - X.mid(b)[0])[0], () => 99, 'liquid', { n: 60, hi: .6 })); }, '10-2d-4': heat('testtube', (s) => s.T, (s) => (s.T < (s.sub.tm ?? 80) - .5 ? 'solid' : 'liquid'), { n: 64, lo: .08, hi: .4, k: .3, r: .035 }), '10-3c-6': heat('beaker', (s) => s.T, 'liquid', { hi: .7 }), '10-2c-3': heat('piston', (s) => 20 + s.f * 200, 'gas', { n: 90, lo: .1, hi: .34, k: .3 }), '10-2d-1': null,
  '10-3a-1': (X) => { say(X, 'e'); return X.electric((s) => { const x = s.r * .1; return [[-.3 - x, 1.6, 0, s.q1 / 20], [-.3 + x, 1.6, 0, s.q2 / 20]]; }); }, '10-3c-5': null,
  '10-4b-2': (X) => { X.say('Магнит өтіп бара жатқанда түтікте сақиналы ток пайда болып, оны баяулатады (Ленц ережесі).', 'The passing magnet sets up ring currents in the tube, and they slow it down (Lenz’s rule).'); return X.forces(X.every('magnet').at(-1), (s) => [['mg', [0, -.8], RED], s.state === 'run' && s.tube?.sigma > 0 && ['F', [0, .8], BLUE, [.12, 0, 0]]]); }, '10-4a-7': (X) => (say(X, 'b'), null), '10-4a-2': (X) => { say(X, 'f'); return X.forces('frameI', (s) => { const F = lim(s.I * .25, 0, 1.2) * (s.dir ?? 1); return abs(F) > .02 ? [['F', [0, -F], RED]] : []; }, { z: .5 }); },
  /* grade 11 */
  '11-1a-1': (X) => { say(X, 'f'); return X.forces('#4', (s) => { const g = lim(.35 + s.m * 1.5, .4, 1.1), d = lim(s.x * .16, -.9, .9); return [['mg', [0, -g], RED], [X.k.t('Fс', 'Fs'), [0, max(.05, g - d)], BLUE, [.12, 0, 0]]]; }, { z: .5 }); }, '11-1a-3': (X) => { say(X, 'f'); let y = 0; return X.forces(X.kids.find((o, i) => i > 2 && o.isGroup), (s, o) => { const c = X.mid(o)[1], v = c - y; y = c; const g = .7; return [['mg', [0, -g], RED], [X.k.t('Fс', 'Fs'), [0, g], BLUE, [.12, 0, 0]], abs(v) > .003 && [X.k.t('Fкед', 'Fd'), [0, lim(-v * 14 * (.4 + s.b), -.9, .9)], ORG, [-.2, 0, 0]]]; }, { z: .5 }); },
  '11-1a-2': (X) => (say(X, 's'), X.sound([0, 0, 0], [0, 0, 0], () => 1, () => false)), '11-1a-5': (X) => { say(X, 's'); return all(X.sound([-2.6, 1.4, 0], [0, 1.4, 0], () => 1, () => true, { spread: .4 }), X.sound([2.6, 1.4, 0], [0, 1.4, 0], () => 1.12, () => true, { spread: .4, c: '#e07a00' })); },
  '11-1a-6': null,
};
RULES['11-1a-2'] = null;
RULES['10-4a-7'] = null;

/** Gravity towards the centre and the velocity along the path. */
function orbitForce(X, planet, sun, n) {
  say(X, 'g'); const S = X.every(sun)[0], L = X.every(planet).slice(0, n); if (!S || !L.length) return null; const w = new Map(), a = new X.T.Vector3(), c = new X.T.Vector3();
  return all(...L.map((o) => X.forces(o, () => { o.getWorldPosition(a); S.getWorldPosition(c); const d = [c.x - a.x, c.y - a.y, c.z - a.z], R = hypot(...d) || 1, was = w.get(o), v = was ? [a.x - was[0], 0, a.z - was[2]] : [0, 0, 0]; w.set(o, [a.x, a.y, a.z]); const m = hypot(...v), F = lim(1.6 / (R * R + .6), .25, 1.1); return [['F', d.map((q) => q / R * min(F, R * .8)), RED], m > 1e-5 && ['v', v.map((q) => q / m * lim(m * 60, .3, .9)), GRN]]; }, { z: 0 })));
}

export function unseenFor(slug) {
  return (k, get, kids, veil) => {
    const X = kit({ k, get, kids, veil }); if (slug in RULES) return RULES[slug]?.(X) ?? null;
    const f = electrons(X) ?? light(X);
    if (f && /^11-(3c-4|3b-3)$/.test(slug)) X.say('Ақ нүктелер бөлшектер шоғының қозғалу бағытын көрсетеді.', 'The white dots show which way the beam of particles moves.');
    return f;
  };
}
