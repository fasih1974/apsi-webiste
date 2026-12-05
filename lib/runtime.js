/* eslint-disable */
// Client runtime for the APSI site: hash router, 3D anatomy stage (body map and Face & scalp
// pages only), body map panel and booking drawer. Started once from <SiteRuntime /> after the
// markup has mounted.
import gsap from 'gsap';
import { ScrollTrigger as ST } from 'gsap/ScrollTrigger';
import { ZONES, MAP_KEYS, ZONE_BY_ID, TREATMENTS, STOPS, VIEWS, HEAD_LABELS } from './content';

/* =========================================================
   SETTINGS — placeholder contact details only (no client data).
   Put the real details in here before launch.
   ========================================================= */
const CONTACT = {
  phoneDisplay: '0339 1115121',
  phoneLink: '+923391115121',
  // Booking requests are emailed to the clinic (alimusa@apsi.pk) through Web3Forms (free plan, 250 a month).
  // This access key is meant to be public: it can only send to that inbox.
  bookingKey: '1e288bf5-aa96-4cb6-9348-ba17eaa5135e',
  instagram: {
    pk: 'https://www.instagram.com/apsi.pk/',
    health: 'https://www.instagram.com/apsi.health/'
  }
};

export function initApp() {
gsap.registerPlugin(ST);
const ASSETS = window.APSI_ASSETS || '/assets/';
const RESEARCH = 'https://apsi-site.vercel.app/research.html';

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Two layouts (see app/layout.tsx): the fixed 1536px canvas on laptops and wider screens,
// and the phone layout on phones and upright tablets.
const isMobile = () => document.documentElement.dataset.layout === 'phone';
// Upright phones show the figure in the top half of the screen, above the text. Phones held
// sideways frame it as a laptop does, beside the text.
const phoneUpright = () => isMobile() && innerHeight > innerWidth;
// Screen pixels per canvas pixel. Mouse/touch positions and window sizes are in screen
// pixels; anything written into CSS (px, translate) is in canvas pixels.
const uiScale = () => window.UI_SCALE || 1;

$$('[data-phone-link]').forEach((a) => { a.href = 'tel:' + CONTACT.phoneLink; });
$$('[data-phone-text]').forEach((s) => { s.textContent = CONTACT.phoneDisplay; });
$$('[data-social]').forEach((a) => { const url = CONTACT.instagram[a.dataset.social]; if (url) a.href = url; });
const wireCites = (root = document) => $$('.cite[data-ref]', root).forEach((a) => {
  a.href = `${RESEARCH}#${a.dataset.ref}`; a.target = '_blank'; a.rel = 'noopener';
  a.setAttribute('aria-label', `Source ${a.textContent.replace(/[[\]]/g, '')}`);
});

/* =========================================================
   3D STAGE — BodyParts3D anatomy model (CC BY 4.0), reused from the live site
   ========================================================= */
const Stage = (() => {
  const canvas = $('#stage');
  const statusEl = $('.stage-status');
  const tipEl = $('.tip');
  const hsLayer = $('.hotspots');
  const hsEls = $$('.hs');
  const cam = { theta: 0.35, phi: 1.52, r: 4.1, tx: 0, ty: 0.92, tz: 0 };
  const view = { x: 0.2, y: 0 };
  const layers = { muscle: true, nerve: true, bone: true };
  // dirty: draw on the next frame even if nothing tracked by frameChanged() moved
  const s = { ready: false, drag: false, vel: 0, lastX: 0, moved: 0, needed: true, hover: null, onZone: null, hotspots: false, dirty: true, labelsDirty: false };
  let THREE, renderer, scene, camera, inner, uniforms, data, ring, w = 0, h = 0, v3;
  let mMuscle, mBone, mCart, mBrain, mNerve, nerveMesh, partBoxes, nervePaths;
  // Face & scalp head model (head.json/head.bin), loaded the first time the page asks for it
  const HEAD_ID = 20000, VESSEL_ID = 30000;
  const head = { mode: null, loading: null, meta: null, pos: null, index: null, mesh: null, vmesh: null, boxes: null, vpaths: null, u: null, labels: [] };
  const labelLayer = $('.mlabels');

  const hash = (k) => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };
  const webgl = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } };
  const setStatus = (p) => { $('.stage-status__bar i').style.width = `${Math.round(p * 100)}%`; $('.stage-status__pct').textContent = `${Math.round(p * 100)}%`; };
  function fail() {
    statusEl.firstElementChild.textContent = '3D view unavailable on this device';
    $('.stage-status__bar').hidden = true; $('.stage-status__pct').hidden = true;
    setTimeout(() => statusEl.classList.add('is-done'), 3500);
    $$('.layers, .hint').forEach((el) => { el.hidden = true; });
  }

  async function fetchProgress(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error('bin');
    const total = +res.headers.get('content-length') || 4844308;
    if (!res.body || !res.body.getReader) return res.arrayBuffer();
    const reader = res.body.getReader();
    const chunks = []; let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value); got += value.length; setStatus(Math.min(1, got / total));
    }
    const out = new Uint8Array(got); let o = 0;
    for (const c of chunks) { out.set(c, o); o += c.length; }
    return out.buffer;
  }
  async function load() {
    let meta, buf;
    if (window.APSI_ANATOMY) {
      meta = window.APSI_ANATOMY.meta;
      buf = window.APSI_ANATOMY.bin;
      setStatus(1);
    } else {
      [meta, buf] = await Promise.all([
        fetch(ASSETS + 'anatomy/anatomy.json').then((r) => { if (!r.ok) throw new Error('json'); return r.json(); }),
        fetchProgress(ASSETS + 'anatomy/anatomy.bin')
      ]);
    }
    const L = meta.layout;
    const q = new Uint16Array(buf, L.position[0], L.position[1] / 2);
    const pid = new Uint16Array(buf, L.partId[0], L.partId[1] / 2);
    const local = new Uint16Array(buf, L.index[0], L.index[1] / 2);
    const n = meta.vertexCount, lo = meta.bboxMin, hi = meta.bboxMax;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = lo[k] + (q[i * 3 + k] / 65535) * (hi[k] - lo[k]);
    const index = new Uint32Array(local.length);
    for (const p of meta.parts) { const [i0, ic] = p.i; const v0 = p.v[0]; for (let i = i0; i < i0 + ic; i++) index[i] = local[i] + v0; }
    return { meta, pos, pid, index };
  }

  function patch(material, kind) {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
          attribute float aZone; attribute float aSide; attribute float aPart;
          varying float vZone; varying float vSide; varying float vPart; varying vec3 vObj;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vZone = aZone; vSide = aSide; vPart = aPart; vObj = position;`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform float uZone; uniform float uFocus; uniform float uHover; uniform float uHalf;
          uniform float uScan; uniform float uScanAmt; uniform float uTime; uniform float uGhost; uniform vec3 uGhostC;
          varying float vZone; varying float vSide; varying float vPart; varying vec3 vObj;`)
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          ${kind === 'muscle' ? 'if (uHalf > 0.5 && vSide < -0.5) discard;' : ''}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          ${kind === 'muscle' ? 'float st = sin(vObj.x * 520.0 + vObj.z * 470.0 + sin(vObj.y * 60.0) * 2.0); diffuseColor.rgb *= 0.93 + 0.07 * st;' : ''}
          float inZone = 1.0 - step(0.5, abs(vZone - uZone));
          float dim = uFocus * (1.0 - inZone);
          vec3 grey = vec3(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)));
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(grey, vec3(0.55, 0.6, 0.68), 0.6), dim * 0.85);
          diffuseColor.rgb = mix(diffuseColor.rgb, uGhostC, uGhost * 0.86);
          float hov = 1.0 - step(0.5, abs(vPart - uHover));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.86, 0.55), hov * 0.45);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          totalEmissiveRadiance += vec3(0.42, 0.04, 0.05) * inZone * uFocus * ${kind === 'muscle' ? '0.85' : '0.25'};
          float sc = (1.0 - smoothstep(0.0, 0.04, abs(vObj.y - uScan))) * uScanAmt;
          totalEmissiveRadiance += vec3(1.0, 0.33, 0.32) * sc * 2.4;`);
    };
    material.customProgramCacheKey = () => kind;
  }

  function nerveGeometry(nerves) {
    const geos = [];
    for (const nv of nerves) {
      const pts = nv.p.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
      if (pts.length < 2) continue;
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      geos.push({ g: new THREE.TubeGeometry(curve, Math.max(8, Math.round(curve.getLength() * 140)), nv.r, nv.r > 0.003 ? 8 : 5, false), nv });
    }
    let nv = 0, ni = 0;
    for (const { g } of geos) { nv += g.attributes.position.count; ni += g.index.count; }
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), zone = new Float32Array(nv), part = new Float32Array(nv), idx = new Uint32Array(ni);
    let vo = 0, io = 0;
    geos.forEach(({ g, nv: n }, k) => {
      const c = g.attributes.position.count;
      pos.set(g.attributes.position.array, vo * 3); nor.set(g.attributes.normal.array, vo * 3);
      zone.fill(n.z, vo, vo + c); part.fill(10000 + k, vo, vo + c);
      for (let i = 0; i < g.index.count; i++) idx[io + i] = g.index.array[i] + vo;
      vo += c; io += g.index.count; g.dispose();
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('aZone', new THREE.BufferAttribute(zone, 1));
    geo.setAttribute('aSide', new THREE.BufferAttribute(new Float32Array(nv), 1));
    geo.setAttribute('aPart', new THREE.BufferAttribute(part, 1));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    return geo;
  }

  // A soft shadow on the floor under the figure
  function shadowTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'); const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, 'rgba(10,10,10,0.3)'); grd.addColorStop(0.5, 'rgba(10,10,10,0.12)'); grd.addColorStop(1, 'rgba(10,10,10,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }
  // The body behind the head model fades towards the page colour
  function setTheme(light) { if (uniforms) { uniforms.uGhostC.value.set(light ? '#EDEDED' : '#161616'); s.dirty = true; } }

  function build() {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(30, 1, 0.05, 30);
    inner = new THREE.Group(); inner.position.z = -0.065; scene.add(inner);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x242424, 1.25));
    const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-1.4, 2.6, 2.4); scene.add(key);
    const fill = new THREE.DirectionalLight(0xf2f2f2, 0.8); fill.position.set(2.2, 1.0, 1.2); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 1.3); rim.position.set(0.4, 1.8, -2.6); scene.add(rim);
    camera.add(new THREE.DirectionalLight(0xffffff, 0.35)); scene.add(camera);
    uniforms = { uZone: { value: -1 }, uFocus: { value: 0 }, uHover: { value: -1 }, uHalf: { value: 1 }, uScan: { value: -1 }, uScanAmt: { value: 0 }, uTime: { value: 0 }, uGhost: { value: 0 }, uGhostC: { value: new THREE.Color() } };
    setTheme(document.documentElement.dataset.theme === 'light');
    v3 = new THREE.Vector3();

    const { meta, pos, pid, index } = data;
    const parts = meta.parts, n = meta.vertexCount;
    const MUSCLE = ['#b13a33', '#c4564a', '#9c2f2b', '#bd4b40'].map((c) => new THREE.Color(c));
    const BONE = new THREE.Color('#e9e2d1'), CART = new THREE.Color('#cfdde3'), BRAIN = new THREE.Color('#e3b8b0');
    const col = new Float32Array(n * 3), zone = new Float32Array(n), side = new Float32Array(n), part = new Float32Array(n);
    const c = new THREE.Color();
    // Hip, hand and ankle are not tagged in the model file. Mark those parts so the
    // same red focus used by the original four areas can light them up.
    const regionZone = (name) => {
      const n = name.toLowerCase();
      if (/\(hand\)|pollicis|carpi|palmaris|metacarpal|finger|capitate|hamate|lunate|scaphoid|pisiform|trapezium|trapezoid|triquetral/.test(n)) return 6;
      if (/hallucis|\(foot\)|fibularis|tibialis anterior|soleus|calcaneus|talus|metatarsal|toe|navicular|cuneiform|cuboid|flexor digitorum brevis/.test(n)) return 7;
      if (/adductor|pectineus|iliacus|gluteus|tensor fasciae|hip bone/.test(n)) return 5;
      return 0;
    };
    for (let i = 0; i < n; i++) {
      const p = parts[pid[i]]; const hh = hash(pid[i] + 1);
      if (p.g === 0) c.copy(MUSCLE[Math.floor(hh * 4)]).offsetHSL(0, 0, (hh - 0.5) * 0.05);
      else if (p.g === 1) c.copy(BONE).offsetHSL(0, 0, (hh - 0.5) * 0.04);
      else if (p.g === 2) c.copy(CART); else c.copy(BRAIN);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      zone[i] = regionZone(p.n) || p.z; side[i] = p.s === 'R' ? -1 : p.s === 'L' ? 1 : 0; part[i] = pid[i];
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aZone', new THREE.BufferAttribute(zone, 1));
    geo.setAttribute('aSide', new THREE.BufferAttribute(side, 1));
    geo.setAttribute('aPart', new THREE.BufferAttribute(part, 1));
    geo.setIndex(new THREE.BufferAttribute(index, 1));
    geo.computeVertexNormals();
    const ranges = [0, 1, 2, 3].map((g) => { const ps = parts.filter((p) => p.g === g); if (!ps.length) return null; const last = ps[ps.length - 1]; return [ps[0].i[0], last.i[0] + last.i[1] - ps[0].i[0]]; });
    const mk = (kind, extra) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0, ...extra }); patch(m, kind); return m; };
    mMuscle = mk('muscle', { roughness: 0.55, side: THREE.DoubleSide }); mBone = mk('bone', { roughness: 0.72 }); mCart = mk('cart', { roughness: 0.4 }); mBrain = mk('brain', { roughness: 0.5 });
    const mats = [mMuscle, mBone, mCart, mBrain];
    mats.forEach((m, gi) => { if (ranges[gi]) geo.addGroup(ranges[gi][0], ranges[gi][1], gi); });
    const body = new THREE.Mesh(geo, mats); body.frustumCulled = false; inner.add(body);
    mNerve = new THREE.MeshStandardMaterial({ color: new THREE.Color('#e3ad24'), roughness: 0.38, emissive: new THREE.Color('#5a3c00'), emissiveIntensity: 0.5 });
    patch(mNerve, 'nerve');
    // Some leg nerve points in the data are empty (0) and sit on the floor between the feet,
    // which pulled the sciatic, tibial, femoral and saphenous nerves down into the ground.
    // Drop those points so each nerve follows the leg; a branch left with one point is not drawn.
    meta.nerves = meta.nerves
      .map((nv) => ({ ...nv, p: nv.p.filter((p) => !(p[1] < 0.01 && Math.abs(p[0]) < 0.04)) }))
      .filter((nv) => nv.p.length >= 2);
    nerveMesh =new THREE.Mesh(nerveGeometry(meta.nerves), mNerve); nerveMesh.frustumCulled = false; inner.add(nerveMesh);
    ring = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, toneMapped: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.002; scene.add(ring);
    partBoxes = parts.map((p) => new THREE.Box3(new THREE.Vector3(p.b[0], p.b[1], p.b[2]), new THREE.Vector3(p.b[3], p.b[4], p.b[5])));
    nervePaths = meta.nerves.map((nv) => ({ n: nv.n, r: nv.r, z: nv.z, pts: nv.p.map((p) => new THREE.Vector3(...p)) }));
    applyLayers();
  }

  function applyLayers() {
    $$('.layer').forEach((b) => b.setAttribute('aria-pressed', String(!!layers[b.dataset.layer])));
    if (!mMuscle) return;
    mMuscle.visible = layers.muscle; mBone.visible = layers.bone; mCart.visible = layers.bone;
    mBrain.visible = layers.nerve; nerveMesh.visible = layers.nerve;
    // The head model needs both sides of the neck: keep the body whole while it is shown
    uniforms.uHalf.value = (layers.bone || layers.nerve) && !head.mode ? 1 : 0;
  }

  function resize() {
    if (!renderer) return;
    // Layout height from layout.tsx: on phones it stays put while the address bar slides in and out
    // Width of the visible page (without the scrollbar), so labels and picking line up with the canvas
    w = document.documentElement.clientWidth || innerWidth; h = Math.round((window.STAGE_H || innerHeight / uiScale()) * uiScale());
    // Count the real device pixels per page pixel (pinch-zoom included)
    const vvScale = (window.visualViewport && visualViewport.scale) || 1;
    const pr = Math.min((devicePixelRatio || 1) * vvScale, 1.5);
    // Phones fire resize while scrolling (the address bar); only rebuild the canvas when its size changes
    if (w === s.w && h === s.h && pr === s.pr) return;
    s.w = w; s.h = h; s.pr = pr;
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Laptop framing is set for a 16:9 window. Taller windows (16:10, 4:3) widen the view
    // instead, so the figure keeps its size against the width and stays clear of the text.
    const tall = !isMobile() && h / w > 9 / 16;
    camera.fov = tall ? 2 * Math.atan(Math.tan(Math.PI / 12) * (h / w) * (16 / 9)) * (180 / Math.PI) : 30;
    camera.updateProjectionMatrix();
    // Turning a phone (or crossing between layouts) changes where the figure belongs
    const framing = phoneUpright();
    if (s.last && s.framing != null && framing !== s.framing) to(s.last.stop, s.last.viewKey, 0);
    s.framing = framing;
    remeasure();
  }
  // Label sizes are measured once and kept; measure again when the layout or font changes
  function remeasure() { hsEls.forEach((e) => { e._w = 0; }); head.labels.forEach((l) => { l.w = 0; }); s.dirty = true; }

  function draw() {
    const sp = Math.sin(cam.phi);
    camera.position.set(cam.tx + cam.r * sp * Math.sin(cam.theta), cam.ty + cam.r * Math.cos(cam.phi), cam.tz + cam.r * sp * Math.cos(cam.theta));
    camera.lookAt(cam.tx, cam.ty, cam.tz);
    camera.setViewOffset(w, h, -view.x * w, -view.y * h, w, h);
    camera.updateMatrixWorld();
    renderer.render(scene, camera);
    if (s.hotspots) placeHotspots();
    if (head.labels.length) placeLabels();
  }
  function placeHotspots() {
    // Work in canvas pixels: the labels live inside the scaled page
    const k = uiScale(), cw = w / k, ch = h / k;
    const shown = [];
    for (const el of hsEls) {
      const z = ZONES[el.dataset.zone], a = z.anchor, nn = z.normal;
      const facing = (camera.position.x - a[0]) * nn[0] + (camera.position.y - a[1]) * nn[1] + (camera.position.z - a[2]) * nn[2];
      v3.set(a[0], a[1], a[2]).project(camera);
      const x = (v3.x * 0.5 + 0.5) * cw, y = (-v3.y * 0.5 + 0.5) * ch;
      const off = x < 8 || x > cw - 8 || y < 70 || y > ch - 20;
      const hide = off || (facing < 0 && !el.classList.contains('is-active'));
      el.classList.toggle('is-behind', hide);
      if (!hide) shown.push({ el, x, y, w: el._w || (el._w = el.offsetWidth) });
    }
    // Each label sits right of its dot, or left of it when it would run off the screen or
    // into a label already placed (outermost dots choose first)
    shown.sort((p, q) => q.x - p.x);
    const boxes = [], hits = (l, r, y) => boxes.some((b) => l < b.r && r > b.l && Math.abs(y - b.y) < 32);
    // Laptops: never under the body-map panel. Its box comes in screen pixels; convert to canvas pixels.
    const avoid = s.avoid ? s.avoid().map(([L, T, R, B]) => [L / k, T / k, R / k, B / k]) : [];
    const under = (l, r, y) => avoid.some(([L, T, R, B]) => l < R && r > L && y + 16 > T && y - 16 < B);
    for (const p of shown) {
      const rl = p.x - 7, rr = p.x - 7 + p.w, ll = p.x + 7 - p.w, lr = p.x + 7;
      let flip = (rr > cw - 6 || hits(rl, rr, p.y) || under(rl, rr, p.y)) && ll > 6 && !hits(ll, lr, p.y);
      const l = flip ? ll : rl;
      if (under(l, l + p.w, p.y) || under(p.x - 7, p.x + 7, p.y)) { p.el.classList.add('is-behind'); continue; }
      boxes.push({ l, r: l + p.w, y: p.y });
      p.el.classList.toggle('is-flip', flip);
      p.el.style.transform = `translate3d(${l.toFixed(1)}px, ${(p.y - 7).toFixed(1)}px, 0)`;
    }
  }

  // The figure is only drawn when something on screen changes: the camera, a highlight, the layers,
  // the size or the labels. A still figure costs nothing, so scrolling stays smooth on laptop graphics.
  const lastFrame = [];
  function frameChanged() {
    const hu = head.u;
    const now = [cam.theta, cam.phi, cam.r, cam.tx, cam.ty, cam.tz, view.x, view.y, w, h, s.pr,
      uniforms.uZone.value, uniforms.uFocus.value, uniforms.uHover.value, uniforms.uHalf.value, uniforms.uGhost.value,
      uniforms.uScan.value, uniforms.uScanAmt.value, hu ? hu.uFaceVis.value : 0, hu ? hu.uScalpVis.value : 0,
      mMuscle.visible, mBone.visible, nerveMesh.visible, head.mesh ? head.mesh.visible : false, s.hotspots];
    let diff = now.length !== lastFrame.length;
    for (let i = 0; !diff && i < now.length; i++) diff = now[i] !== lastFrame[i];
    if (diff) { lastFrame.length = 0; lastFrame.push(...now); }
    return diff;
  }

  function tick() {
    if (!s.ready) return;
    // Keep turning for a moment after a drag is let go
    if (!s.drag && Math.abs(s.vel) > 0.0004) { cam.theta += s.vel; s.vel *= 0.93; }
    if (!s.needed || document.hidden) return;
    if (frameChanged() || s.dirty) { s.dirty = false; s.labelsDirty = false; draw(); }
    // Phones: a card scrolling over the head hides the labels under it, without redrawing the figure
    else if (s.labelsDirty) { s.labelsDirty = false; if (head.labels.length) placeLabels(); }
  }

  // ---------- picking (hover names, tap to choose an area) ----------
  function pick(clientX, clientY) {
    if (!s.ready) return null;
    const ray = new THREE.Raycaster();
    ray.setFromCamera({ x: (clientX / w) * 2 - 1, y: -(clientY / h) * 2 + 1 }, camera);
    inner.updateMatrixWorld();
    const r = ray.ray.clone().applyMatrix4(new THREE.Matrix4().copy(inner.matrixWorld).invert());
    const { meta, pos, index } = data;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), hit = new THREE.Vector3();
    let best = Infinity, bestPart = -1;
    const half = uniforms.uHalf.value > 0.5;
    meta.parts.forEach((p, pi) => {
      if (p.g === 0 && (!layers.muscle || (half && p.s === 'R'))) return;
      if ((p.g === 1 || p.g === 2) && !layers.bone) return;
      if (p.g === 3 && !layers.nerve) return;
      if (!r.intersectsBox(partBoxes[pi])) return;
      const [i0, ic] = p.i;
      for (let i = i0; i < i0 + ic; i += 3) {
        a.fromArray(pos, index[i] * 3); b.fromArray(pos, index[i + 1] * 3); c.fromArray(pos, index[i + 2] * 3);
        if (r.intersectTriangle(a, b, c, false, hit)) { const d = hit.distanceToSquared(r.origin); if (d < best) { best = d; bestPart = pi; } }
      }
    });
    // Face & scalp model: only the parts the current view shows
    let bestHead = -1;
    if (head.mode && head.mesh) {
      const hm = head.meta, hp = head.pos, hi = head.index;
      hm.parts.forEach((p, k) => {
        if (headVis(p.r) < 0.5 || !r.intersectsBox(head.boxes[k])) return;
        const [i0, ic] = p.i;
        for (let i = i0; i < i0 + ic; i += 3) {
          a.fromArray(hp, hi[i] * 3); b.fromArray(hp, hi[i + 1] * 3); c.fromArray(hp, hi[i + 2] * 3);
          if (r.intersectTriangle(a, b, c, false, hit)) { const d = hit.distanceToSquared(r.origin); if (d < best) { best = d; bestHead = k; } }
        }
      });
      const t1 = new THREE.Vector3(), t2 = new THREE.Vector3();
      for (const v of head.vpaths) {
        if (headVis(v.r) < 0.5) continue;
        for (let i = 0; i < v.pts.length - 1; i++) {
          const d2 = r.distanceSqToSegment(v.pts[i], v.pts[i + 1], t1, t2), lim = Math.max(v.rad * 2.4, 0.0025);
          if (d2 < lim * lim && t1.distanceToSquared(r.origin) < best) return { kind: v.t === 'a' ? 'Artery' : 'Vein', name: v.n, side: v.s === 'L' ? 'left side' : 'right side', part: VESSEL_ID + v.k };
        }
      }
    }
    if (bestHead >= 0) {
      const p = head.meta.parts[bestHead];
      const kind = { m: p.r === 2 ? 'Scalp muscle' : 'Face muscle', t: 'Scalp tissue', e: 'Eye', l: 'Lips', c: 'Cartilage' }[p.k];
      return { kind, name: p.n, side: p.s === 'L' ? 'left side' : p.s === 'R' ? 'right side' : '', part: HEAD_ID + bestHead };
    }
    if (layers.nerve) {
      const t1 = new THREE.Vector3(), t2 = new THREE.Vector3();
      for (const nv of nervePaths) for (let i = 0; i < nv.pts.length - 1; i++) {
        const d2 = r.distanceSqToSegment(nv.pts[i], nv.pts[i + 1], t1, t2), lim = Math.max(nv.r * 2.2, 0.006);
        if (d2 < lim * lim) { const along = t1.distanceToSquared(r.origin); if (along < best) return { kind: 'Nerve', name: nv.n, part: -1, zone: nv.z }; }
      }
    }
    if (bestPart < 0) return null;
    const p = meta.parts[bestPart];
    return { kind: ['Muscle', 'Bone', 'Cartilage', 'Brain'][p.g], name: p.n, side: p.s === 'L' ? 'left side' : p.s === 'R' ? 'right side' : '', part: bestPart, zone: p.z };
  }
  function tip(info, x, y) {
    if (!info) { tipEl.classList.remove('is-on'); return; }
    const area = info.zone ? `<em>Click for ${esc(ZONES[ZONE_BY_ID[info.zone]].name)} problems</em>` : '';
    tipEl.innerHTML = `${esc(info.name)}<small>${info.kind}${info.side ? ', ' + info.side : ''}</small>${area}`;
    const k = uiScale(), cx = x / k, cy = y / k; // mouse position in canvas pixels
    tipEl.style.transform = `translate3d(${Math.min(cx + 16, w / k - 270)}px, ${cy + 16}px, 0)`;
    tipEl.classList.add('is-on');
  }

  function bindPointer() {
    canvas.addEventListener('pointerdown', (e) => {
      if (!s.ready) return;
      s.drag = true; s.lastX = e.clientX; s.moved = 0; s.vel = 0;
      canvas.classList.add('is-dragging'); gsap.killTweensOf(cam, 'theta');
    });
    addEventListener('pointermove', (e) => {
      if (!s.drag) return;
      const dx = (e.clientX - s.lastX) / uiScale(); s.lastX = e.clientX; s.moved += Math.abs(dx);
      cam.theta -= dx * 0.008; s.vel = -dx * 0.004;
    }, { passive: true });
    addEventListener('pointerup', (e) => {
      if (!s.drag) return;
      s.drag = false; canvas.classList.remove('is-dragging');
      if (s.moved < 6 && e.target === canvas) {
        const info = pick(e.clientX, e.clientY);
        if (info && info.zone && s.onZone) { tip(null); s.onZone(ZONE_BY_ID[info.zone]); }
      }
    });
    addEventListener('pointercancel', () => { s.drag = false; canvas.classList.remove('is-dragging'); });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      // Finding the muscle under the mouse is the slow part, so it runs at most ~14 times a second
      // (and once more when the mouse stops). The name label still follows the mouse every frame.
      let queued = false, last = null, info = null, lastPick = 0, trail = 0;
      const pickNow = () => {
        if (!last || !s.ready) return;
        lastPick = performance.now();
        info = pick(last.clientX, last.clientY);
        s.hover = info ? info.part : null;
        uniforms.uHover.value = info && info.part >= 0 ? info.part : -1;
        canvas.style.cursor = info ? 'pointer' : '';
        tip(info, last.clientX, last.clientY);
      };
      canvas.addEventListener('pointermove', (e) => {
        if (s.drag) { tip(null); return; }
        last = e;
        clearTimeout(trail);
        trail = setTimeout(pickNow, 90);
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false; if (!last) return;
          if (performance.now() - lastPick > 70) pickNow();
          else tip(info, last.clientX, last.clientY);
        });
      });
      canvas.addEventListener('pointerleave', () => { clearTimeout(trail); last = null; info = null; s.hover = null; if (uniforms) uniforms.uHover.value = -1; tip(null); });
    }
  }

  // ---------- face & scalp head model ----------
  // Region 1 = face, 2 = scalp, 0 = eyes, lips and nose (shown in both views)
  const headVis = (region) => {
    if (!head.u) return 0;
    const f = head.u.uFaceVis.value, sc = head.u.uScalpVis.value;
    return region === 1 ? f : region === 2 ? sc : Math.max(f, sc);
  };
  async function loadHead() {
    const [meta, buf] = await Promise.all([
      fetch(ASSETS + 'anatomy/head.json').then((r) => { if (!r.ok) throw new Error('head.json'); return r.json(); }),
      fetch(ASSETS + 'anatomy/head.bin').then((r) => { if (!r.ok) throw new Error('head.bin'); return r.arrayBuffer(); })
    ]);
    const L = meta.layout, n = meta.vertexCount, lo = meta.bboxMin, hi = meta.bboxMax;
    const q = new Uint16Array(buf, L.position[0], L.position[1] / 2);
    const local = new Uint16Array(buf, L.index[0], L.index[1] / 2);
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) { const k = i % 3; pos[i] = lo[k] + (q[i] / 65535) * (hi[k] - lo[k]); }
    const index = new Uint32Array(local.length);
    for (const p of meta.parts) { const [i0, ic] = p.i, v0 = p.v[0]; for (let i = i0; i < i0 + ic; i++) index[i] = local[i] + v0; }
    return { meta, pos, index };
  }

  function patchHead(material, kind) {
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms, head.u);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>
          attribute float aRegion; attribute float aKind; attribute float aPart;
          varying float vRegion; varying float vKind; varying float vPart; varying vec3 vObj;`)
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          vRegion = aRegion; vKind = aKind; vPart = aPart; vObj = position;`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform float uFaceVis; uniform float uScalpVis; uniform float uHover; uniform float uTime;
          uniform float uScan; uniform float uScanAmt; uniform vec3 uEyeC;
          varying float vRegion; varying float vKind; varying float vPart; varying vec3 vObj;
          float hh3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
          float vnoise(vec3 x) {
            vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
            return mix(mix(mix(hh3(i), hh3(i + vec3(1,0,0)), f.x), mix(hh3(i + vec3(0,1,0)), hh3(i + vec3(1,1,0)), f.x), f.y),
                       mix(mix(hh3(i + vec3(0,0,1)), hh3(i + vec3(1,0,1)), f.x), mix(hh3(i + vec3(0,1,1)), hh3(i + vec3(1,1,1)), f.x), f.y), f.z);
          }`)
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
          // Dissolve: parts of the view being hidden break up into noise, edged with the scan colour
          float vis = vRegion < 0.5 ? max(uFaceVis, uScalpVis) : (vRegion < 1.5 ? uFaceVis : uScalpVis);
          float nz = vnoise(vObj * 160.0) * 0.7 + vnoise(vObj * 540.0) * 0.3;
          if (nz > vis * 1.08 - 0.04) discard;
          float edge = (1.0 - smoothstep(0.0, 0.07, vis * 1.08 - 0.04 - nz)) * step(vis, 0.995);`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          ${kind === 'vessel' ? '' : `
          if (vKind < 0.5) {
            // Muscle fibres
            float st = sin(vObj.x * 900.0 + vObj.y * 620.0 + sin(vObj.z * 140.0) * 2.5);
            diffuseColor.rgb *= 0.9 + 0.1 * st;
          } else if (vKind > 1.5 && vKind < 2.5) {
            // Eyes: iris and pupil looking straight ahead
            vec3 c = vec3(uEyeC.x * sign(vObj.x), uEyeC.y, uEyeC.z);
            float f = normalize(vObj - c).z;
            float iris = smoothstep(0.88, 0.895, f), pupil = smoothstep(0.972, 0.978, f);
            float ang = atan(vObj.y - c.y, vObj.x - c.x);
            vec3 irisCol = mix(vec3(0.22, 0.34, 0.42), vec3(0.42, 0.56, 0.62), 0.5 + 0.5 * sin(ang * 38.0));
            irisCol *= 0.7 + 0.3 * smoothstep(0.88, 0.95, f);
            diffuseColor.rgb = mix(diffuseColor.rgb, irisCol, iris);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.02), pupil);
          }`}
          float hov = 1.0 - step(0.5, abs(vPart - uHover));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.86, 0.55), hov * 0.45);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          totalEmissiveRadiance += vec3(1.0, 0.35, 0.33) * edge * 2.2;
          float sc = (1.0 - smoothstep(0.0, 0.006, abs(vObj.y - (1.5 + uScan * 0.12)))) * uScanAmt;
          totalEmissiveRadiance += vec3(1.0, 0.33, 0.32) * sc * 1.6;`);
    };
    material.customProgramCacheKey = () => 'head-' + kind;
  }

  function buildHead({ meta, pos, index }) {
    const n = meta.vertexCount;
    const MUS = ['#b9493e', '#c45a4a', '#ab3f36', '#bf5143'].map((c) => new THREE.Color(c));
    const OTHER = { t: new THREE.Color('#dcd0b6'), e: new THREE.Color('#efebe3'), l: new THREE.Color('#b7716b'), c: new THREE.Color('#bdaea8') };
    const KIND = { m: 0, t: 1, e: 2, l: 3, c: 4 };
    const col = new Float32Array(n * 3), region = new Float32Array(n), kind = new Float32Array(n), part = new Float32Array(n);
    const c = new THREE.Color();
    let eye = [0, 0, 0, 0];
    meta.parts.forEach((p, k) => {
      const hh = hash(k + 11);
      if (p.k === 'm') c.copy(MUS[Math.floor(hh * 4)]).offsetHSL(0, 0, (hh - 0.5) * 0.05); else c.copy(OTHER[p.k]);
      for (let v = p.v[0]; v < p.v[0] + p.v[1]; v++) {
        col[v * 3] = c.r; col[v * 3 + 1] = c.g; col[v * 3 + 2] = c.b;
        region[v] = p.r; kind[v] = KIND[p.k]; part[v] = HEAD_ID + k;
        // Centre of the left eye, for the iris
        if (p.k === 'e' && pos[v * 3] > 0) { eye[0] += pos[v * 3]; eye[1] += pos[v * 3 + 1]; eye[2] += pos[v * 3 + 2]; eye[3]++; }
      }
    });
    head.u.uEyeC.value.set(eye[0] / eye[3], eye[1] / eye[3], eye[2] / eye[3]);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aRegion', new THREE.BufferAttribute(region, 1));
    geo.setAttribute('aKind', new THREE.BufferAttribute(kind, 1));
    geo.setAttribute('aPart', new THREE.BufferAttribute(part, 1));
    geo.setIndex(new THREE.BufferAttribute(index, 1));
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0 });
    patchHead(mat, 'head');
    head.mesh = new THREE.Mesh(geo, mat); head.mesh.frustumCulled = false; inner.add(head.mesh);
    head.boxes = meta.parts.map((p) => new THREE.Box3(new THREE.Vector3(p.b[0], p.b[1], p.b[2]), new THREE.Vector3(p.b[3], p.b[4], p.b[5])));

    // Vessels: schematic tubes, arteries red, veins blue
    const ART = new THREE.Color('#ff2d3d'), VEIN = new THREE.Color('#3b74ff');
    const parts = [];
    meta.vessels.forEach((v, k) => {
      const curve = new THREE.CatmullRomCurve3(v.p.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
      const g = new THREE.TubeGeometry(curve, Math.max(24, v.p.length * 3), v.rad, 6, false);
      const m = g.attributes.position.count, cc = v.t === 'a' ? ART : VEIN;
      const vc = new Float32Array(m * 3);
      for (let i = 0; i < m; i++) { vc[i * 3] = cc.r; vc[i * 3 + 1] = cc.g; vc[i * 3 + 2] = cc.b; }
      g.setAttribute('color', new THREE.BufferAttribute(vc, 3));
      g.setAttribute('aRegion', new THREE.BufferAttribute(new Float32Array(m).fill(v.r), 1));
      g.setAttribute('aKind', new THREE.BufferAttribute(new Float32Array(m).fill(v.t === 'a' ? 5 : 6), 1));
      g.setAttribute('aPart', new THREE.BufferAttribute(new Float32Array(m).fill(VESSEL_ID + k), 1));
      parts.push(g);
    });
    const vg = mergeGeos(parts);
    const vmat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, emissive: new THREE.Color('#2a0a10'), emissiveIntensity: 1 });
    patchHead(vmat, 'vessel');
    head.vmesh = new THREE.Mesh(vg, vmat); head.vmesh.frustumCulled = false; inner.add(head.vmesh);
    head.vpaths = meta.vessels.map((v, k) => ({ n: v.n, t: v.t, s: v.s, r: v.r, rad: v.rad, k, pts: v.p.map((p) => new THREE.Vector3(...p)) }));
    head.meta = meta; head.pos = pos; head.index = index;
  }
  function mergeGeos(list) {
    let nv = 0, ni = 0;
    for (const g of list) { nv += g.attributes.position.count; ni += g.index.count; }
    const out = new THREE.BufferGeometry(), idx = new Uint32Array(ni);
    for (const name of ['position', 'normal', 'color', 'aRegion', 'aKind', 'aPart']) {
      const size = list[0].attributes[name].itemSize, arr = new Float32Array(nv * size);
      let o = 0;
      for (const g of list) { arr.set(g.attributes[name].array, o); o += g.attributes[name].array.length; }
      out.setAttribute(name, new THREE.BufferAttribute(arr, size));
    }
    let vo = 0, io = 0;
    for (const g of list) { for (let i = 0; i < g.index.count; i++) idx[io + i] = g.index.array[i] + vo; vo += g.attributes.position.count; io += g.index.count; g.dispose(); }
    out.setIndex(new THREE.BufferAttribute(idx, 1));
    return out;
  }

  // Callout labels: anchored on the model, laid out in a ring either side of the head
  function setLabels(mode) {
    labelLayer.innerHTML = '';
    head.labels = [];
    if (!mode || !head.meta) { labelLayer.hidden = true; return; }
    labelLayer.hidden = false;
    for (const [name, side] of HEAD_LABELS[mode] || []) {
      let a, nn;
      const p = head.meta.parts.find((x) => x.n === name && x.s === side);
      if (p && p.a) { a = p.a; nn = p.an; }
      else {
        const v = head.vpaths.find((x) => x.n === name && x.s === side);
        if (!v) continue;
        const q = v.pts[Math.floor(v.pts.length * 0.45)], cc = head.meta.center;
        a = [q.x, q.y, q.z]; nn = [q.x - cc[0], q.y - cc[1], q.z - cc[2]];
      }
      const vessel = !p;
      const el = document.createElement('div');
      el.className = 'mlabel' + (vessel ? ` mlabel--${/artery/i.test(name) ? 'art' : 'vein'}` : '');
      el.innerHTML = `<span>${esc(name.replace(' (scalp)', ''))}</span>`;
      if (!labelLayer.querySelector('svg')) labelLayer.insertAdjacentHTML('afterbegin', '<svg aria-hidden="true"></svg>');
      const svg = labelLayer.querySelector('svg'), NS = 'http://www.w3.org/2000/svg';
      const g = document.createElementNS(NS, 'g'), line = document.createElementNS(NS, 'line'), dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('r', '2.6');
      g.setAttribute('class', vessel ? (/artery/i.test(name) ? 'is-art' : 'is-vein') : '');
      g.append(line, dot); svg.appendChild(g);
      labelLayer.appendChild(el);
      head.labels.push({ el, line: g, ln: line, dot, a: new THREE.Vector3(...a), n: new THREE.Vector3(...nn).normalize(), x: 0, y: 0 });
    }
    if (!REDUCED) gsap.fromTo(labelLayer, { opacity: 0 }, { opacity: 1, duration: 0.7, delay: 0.5, overwrite: true });
    s.dirty = true;
  }
  function placeLabels() {
    const k = uiScale(), cw = w / k, ch = h / k;
    const toScreen = (v) => { v3.copy(v).applyMatrix4(inner.matrixWorld).project(camera); return [(v3.x * 0.5 + 0.5) * cw, (-v3.y * 0.5 + 0.5) * ch]; };
    const cc = head.meta.center, centre = new THREE.Vector3(cc[0], cc[1], cc[2]);
    const [hx, hy] = toScreen(centre);
    const edge = toScreen(centre.clone().add(new THREE.Vector3(0, 0.115, 0)));
    const R = Math.hypot(edge[0] - hx, edge[1] - hy) * 1.18 + 24;
    const camLocal = inner.worldToLocal(camera.position.clone());
    const sides = { L: [], R: [] }, on = [];
    for (const l of head.labels) {
      const [ax, ay] = toScreen(l.a);
      const facing = l.n.dot(camLocal.clone().sub(l.a).normalize());
      l.on = facing > 0.04;
      l.ax = ax; l.ay = ay;
      if (!l.on) continue;
      l.left = ax < hx;
      l.y = hy + (ay - hy) * 1.15;
      on.push(l);
    }
    // Upright phones: no room for a ring beside the head, so the labels (wrapped onto two
    // lines by the CSS) stand in a column at each edge of the screen, half on each side
    const cols = phoneUpright() && cw < 600;
    if (cols) { on.sort((a, b) => a.ax - b.ax); on.forEach((l, i) => { l.left = i < Math.ceil(on.length / 2); }); }
    for (const l of on) (l.left ? sides.L : sides.R).push(l);
    // Labels a card has scrolled over stay hidden (on phones the cards span the screen)
    const cover = s.labelCover ? s.labelCover() : null;
    for (const l of head.labels) if (l.on && !l.w) { const sp = l.el.firstElementChild; l.w = sp.offsetWidth + 10; l.h = sp.offsetHeight; }
    // Keep labels on the same side apart (30px, or their own height on phones, where they wrap)
    for (const list of [sides.L, sides.R]) {
      list.sort((a, b) => a.y - b.y);
      const want = list.map((l) => l.y);
      for (let i = 1; i < list.length; i++) list[i].y = Math.max(list[i].y, list[i - 1].y + (isMobile() ? (list[i - 1].h + list[i].h) / 2 + 6 : 30));
      if (cols && list.length) {
        // Spread each column evenly around its anchors (not only downwards), below the header
        const shift = list.reduce((sum, l, i) => sum + l.y - want[i], 0) / list.length;
        const under = Math.max(0, 124 - (list[0].y - shift));
        for (const l of list) l.y += under - shift;
      }
      const over = list.length ? list[list.length - 1].y - (ch - 40) : 0;
      if (over > 0) for (const l of list) l.y -= over;
    }
    for (const l of head.labels) {
      if (!l.on) { l.el.classList.add('is-off'); l.line.style.opacity = '0'; continue; }
      const dy = l.y - hy;
      let x = cols ? (l.left ? l.w + 6 : cw - l.w - 6) : hx + (l.left ? -1 : 1) * Math.sqrt(Math.max(R * R - dy * dy * 0.35, R * R * 0.45));
      // Keep the whole label on screen
      // (phones held sideways: left labels stay out of the text column on the left half)
      if (!cols) x = l.left ? Math.max(x, l.w + 12 + (isMobile() && !phoneUpright() ? cw * 0.5 : 0)) : Math.min(x, cw - l.w - 26);
      // Hidden while a card has scrolled over the label
      const x0 = l.left ? x - l.w + 2 : x + 8, x1 = l.left ? x - 8 : x + l.w - 2;
      const show = !(cover && cover.some(([L, T, Rt, B]) => x1 > L && x0 < Rt && l.y > T - 16 && l.y < B + 16));
      l.el.classList.toggle('is-off', !show);
      l.line.style.opacity = show ? '' : '0';
      l.el.classList.toggle('is-left', l.left);
      l.el.style.transform = `translate3d(${x.toFixed(1)}px, ${l.y.toFixed(1)}px, 0)`;
      l.ln.setAttribute('x1', l.ax.toFixed(1)); l.ln.setAttribute('y1', l.ay.toFixed(1));
      l.ln.setAttribute('x2', x.toFixed(1)); l.ln.setAttribute('y2', l.y.toFixed(1));
      l.dot.setAttribute('cx', l.ax.toFixed(1)); l.dot.setAttribute('cy', l.ay.toFixed(1));
    }
  }

  // mode: 'both' | 'face' | 'scalp' | null (hide the head model)
  function setHead(mode) {
    head.mode = mode || null;
    if (!s.ready) { s.pendingHead = mode; return; }
    applyLayers();
    // Darken the body behind the head model
    if (REDUCED) uniforms.uGhost.value = mode ? 1 : 0; else gsap.to(uniforms.uGhost, { value: mode ? 1 : 0, duration: 0.9, ease: "power2.out", overwrite: true });
    if (!mode) {
      setLabels(null);
      if (head.u) { gsap.killTweensOf([head.u.uFaceVis, head.u.uScalpVis]); head.u.uFaceVis.value = 0; head.u.uScalpVis.value = 0; }
      if (head.mesh) { head.mesh.visible = false; head.vmesh.visible = false; }
      return;
    }
    if (!head.loading) {
      head.u = { uFaceVis: { value: 0 }, uScalpVis: { value: 0 }, uEyeC: { value: new THREE.Vector3() } };
      head.loading = loadHead().then(buildHead)
        .then(() => renderer.compileAsync(scene, camera).catch(() => {}))
        .catch((err) => { console.warn(err); head.failed = true; });
    }
    head.loading.then(() => {
      if (head.failed || head.mode !== mode) return;
      head.mesh.visible = true; head.vmesh.visible = true;
      const f = mode === 'scalp' ? 0 : 1, sc = mode === 'face' ? 0 : 1;
      if (REDUCED) { head.u.uFaceVis.value = f; head.u.uScalpVis.value = sc; }
      else {
        gsap.to(head.u.uFaceVis, { value: f, duration: f ? 1.1 : 0.8, delay: f ? 0.25 : 0, ease: 'power2.inOut', overwrite: true });
        gsap.to(head.u.uScalpVis, { value: sc, duration: sc ? 1.1 : 0.8, delay: sc ? 0.25 : 0, ease: 'power2.inOut', overwrite: true });
      }
      setLabels(mode);
    });
  }

  // ---------- public controls ----------
  function viewFor(key) {
    const v = VIEWS[key] || VIEWS.home;
    if (phoneUpright()) return { x: v[2], y: v[3] };
    // Phones held sideways: the figure keeps to the right half, clear of the text column
    return { x: isMobile() ? Math.max(v[0], 0.25) : v[0], y: v[1] };
  }
  function to(stop, viewKey, dur = 1.5) {
    s.last = { stop, viewKey };
    // On upright phones the figure sits in the top half of the screen, above the text
    // Sideways phones step back from the head so its labels fit beside it
    const fit = phoneUpright() ? (stop.fit || 2.1) : isMobile() && stop.r < 1 ? 1.5 : 1;
    let d = (stop.theta - cam.theta) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2;
    const target = { theta: cam.theta + d, phi: stop.phi, r: stop.r * fit, tx: stop.t[0], ty: stop.t[1], tz: stop.t[2] };
    const vt = viewFor(viewKey);
    s.vel = 0;
    if (REDUCED || dur === 0) { gsap.killTweensOf([cam, view]); Object.assign(cam, target); Object.assign(view, vt); return; }
    gsap.to(cam, { ...target, duration: dur, ease: 'power3.inOut', overwrite: true });
    gsap.to(view, { ...vt, duration: dur, ease: 'power3.inOut', overwrite: true });
  }
  function focus(key) {
    if (!uniforms) { s.pendingFocus = key; return; }
    // 'head': no body area lit, so the whole body and skull are greyed behind the head model
    if (key) uniforms.uZone.value = key === 'head' ? 99 : ZONES[key].id;
    const value = key ? 1 : 0;
    if (REDUCED) uniforms.uFocus.value = value; else gsap.to(uniforms.uFocus, { value, duration: 0.9, ease: 'power2.out' });
  }
  // The page-change scan line passes down over the figure too
  function scan(dur = 1.1) {
    if (!uniforms || REDUCED) return;
    gsap.fromTo(uniforms.uScan, { value: 1.85 }, { value: -0.1, duration: dur, ease: 'power2.inOut' });
    gsap.fromTo(uniforms.uScanAmt, { value: 1 }, { value: 0, duration: dur, ease: 'power1.in' });
  }
  function setLayers(l) { Object.assign(layers, l); applyLayers(); }
  function hotspots(on) { s.hotspots = on; hsLayer.hidden = !on; }

  async function init() {
    bindPointer();
    addEventListener('resize', resize);
    // Pinch-zoom on a phone changes the real pixel density: re-render sharp
    if (window.visualViewport) visualViewport.addEventListener('resize', resize);
    if (document.fonts) document.fonts.ready.then(remeasure);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('stage-in', e.isIntersecting));
      const was = s.needed;
      s.needed = $$('[data-stage].stage-in').length > 0;
      if (s.needed && !was) s.dirty = true;
    });
    $$('[data-stage]').forEach((el) => io.observe(el));
    // Phones: head labels hide while a card scrolls over them (see placeLabels)
    addEventListener('scroll', () => { if (s.labelCover) s.labelsDirty = true; }, { passive: true });
    $$('.layer').forEach((b) => b.addEventListener('click', () => {
      const next = { ...layers, [b.dataset.layer]: !layers[b.dataset.layer] };
      if (!next.muscle && !next.nerve && !next.bone) return;
      setLayers(next);
    }));
    if (!webgl()) { fail(); return; }
    try { THREE = await import('three'); data = await load(); build(); } catch (err) { console.warn(err); fail(); return; }
    // Prepare the shaders in the background, so the page doesn't freeze on the first frame
    try { await renderer.compileAsync(scene, camera); } catch (err) { /* older browsers compile on first draw */ }
    resize();
    s.ready = true;
    if (s.pendingFocus !== undefined) focus(s.pendingFocus);
    if (s.pendingHead !== undefined) setHead(s.pendingHead);
    gsap.ticker.add(tick);
    canvas.classList.add('is-ready');
    statusEl.classList.add('is-done');
    if (!REDUCED) { gsap.from(cam, { theta: cam.theta - 0.8, duration: 1.6, ease: 'power3.out' }); scan(1.8); }
  }

  return { init, to, focus, scan, setLayers, hotspots, head: setHead, theme: setTheme, cam, view, s, layers, viewFor };
})();

/* =========================================================
   STATIC RENDERING
   ========================================================= */
const img = (f) => (window.APSI_IMAGES && window.APSI_IMAGES[f]) || `${ASSETS}img/stock/${f}`;
const imgPos = (t) => (t.pos ? ` style="object-position: ${esc(t.pos)}"` : '');
// Treatments page: six photo tabs and one treatment open at a time (every panel stays in the page, so no
// text is cut). A panel has the photo beside the name, introduction, key facts, the note before booking and
// the booking buttons. Below that, what the treatment is and what happens on the left, what it aims to do
// and the research on the right, then a button to the next treatment.
const txList = (items, cls, tag = 'ul') => `<${tag} class="${cls}" role="list">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</${tag}>`;
$('[data-txtabs]').innerHTML = TREATMENTS.map((t, i) => `
  <button type="button" role="tab" class="txtab" id="txtab-${t.id}" aria-controls="txpanel-${t.id}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">
    <span class="txtab__img"><img src="${img(t.img)}" alt=""${imgPos(t)} decoding="async"></span>
    <span class="txtab__name">${esc(t.short)}</span>
  </button>`).join('');
$('[data-txpanels]').innerHTML = TREATMENTS.map((t, i) => {
  const next = TREATMENTS[(i + 1) % TREATMENTS.length];
  const about = [...(t.body || []), ...(t.after || [])];
  const main = (about.length ? `<h3 class="txp__h">About this treatment</h3>${about.map((x) => `<p>${esc(x)}</p>`).join('')}${t.closing ? `<p class="txp__closing">${esc(t.closing)}</p>` : ''}` : '')
    + (t.steps.length ? `<h3 class="txp__h">What happens</h3>${txList(t.steps, 'numbered', 'ol')}` : '');
  const side = (t.aims ? `<div class="txp__box txp__box--aims"><h3 class="txp__h">The treatment aims to</h3>${txList(t.aims, 'ticks')}</div>` : '')
    + (t.research ? `<div class="txp__box txp__box--research"><h3 class="txp__h">What the research says</h3><p>${t.research}</p></div>` : '');
  return `
  <article class="txp" role="tabpanel" id="txpanel-${t.id}" aria-labelledby="txtab-${t.id}" data-id="${t.id}"${i ? ' hidden' : ''}>
    <div class="txp__top">
      <div class="txp__img"><img src="${img(t.img)}" alt="${esc(t.alt)}"${imgPos(t)} loading="lazy" decoding="async"></div>
      <div class="txp__intro">
        <h2 class="h3d">${esc(t.name)}</h2>
        ${t.tagline ? `<p class="txp__tagline">${esc(t.tagline)}</p>` : ''}
        <p class="txp__lead">${esc(t.lead)}</p>
        <dl class="txp__facts">${t.tags.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        ${t.caution ? `<p class="txp__caution"><b>Before you book</b><span>${esc(t.caution)}</span></p>` : ''}
        <div class="row-ctas"><button type="button" class="btn btn--red" data-book data-tx="${esc(t.name)}"${t.book ? ` data-service="${esc(t.book)}"` : ''}>${esc(t.cta)}</button><a class="btn" href="#/body-map/${t.zone}">See it on the body map</a></div>
      </div>
    </div>
    ${main || side ? `<div class="txp__more">${main ? `<div class="txp__main">${main}</div>` : ''}${side ? `<div class="txp__side">${side}</div>` : ''}</div>` : ''}
    <div class="txp__foot"><button type="button" class="btn" data-tx-next="${i + 2 > TREATMENTS.length ? 1 : i + 2}">Next treatment: ${esc(next.name)}<svg class="i i--flip" aria-hidden="true"><use href="#i-back"/></svg></button></div>
  </article>`;
}).join('');
const txPick = $('[data-txpick]');
const openTx = wireTabs(txPick);
// "Next treatment" opens the next tab and brings the tabs back into view (the button sits at the end)
$$('[data-tx-next]', txPick).forEach((b) => b.addEventListener('click', () => { openTx(Number(b.dataset.txNext)); scrollToEl(txPick, -90); }));
// Links such as #/treatments/cupping open that treatment
function showTx(id, delay = 0) {
  const n = TREATMENTS.findIndex((t) => t.id === id) + 1;
  if (!n) return;
  openTx(n);
  setTimeout(() => scrollToEl(txPick, -90), delay);
}
$('.ztabs').innerHTML = MAP_KEYS.map((k, i) => `<button type="button" class="ztab" role="tab" id="zt-${k}" data-ztab="${k}" aria-controls="zd" aria-selected="false" tabindex="${i ? -1 : 0}"><b>${esc(ZONES[k].name)}</b><span>${ZONES[k].cam ? 'On the figure' : 'Listed here'}</span></button>`).join('');
wireCites();

/* Reviews on Home. The row moves on by one review every few seconds and loops both ways: the list is
   rendered three times (an inert copy before and after the real reviews). Moves are plain smooth scrolls;
   only when a move has ended and the row has come to rest in a copy does it jump by one copy's width onto
   the matching real review, which looks identical. It waits while a mouse is over the row, a finger is on
   it, a review has keyboard focus or is opened, the row is off screen or the tab is hidden; for people who
   ask for less motion it stays still. Only the scroll position changes; the progress bar animates transform. */
const rvSec = $('[data-rv]');
const rvTrack = $('[data-rv-track]');
const rvCards = rvTrack ? $$('.rv', rvTrack) : [];
// "Read more" only on reviews that are cut short
function fitReviews() {
  rvCards.forEach((c) => {
    if (c.classList.contains('is-open')) return;
    const t = $('.rv__text', c);
    $('.rv__more', c).hidden = t.scrollHeight <= t.clientHeight + 2;
  });
}
if (rvSec && rvTrack && rvCards.length > 1) {
  const RV_DELAY = 6000;
  rvSec.style.setProperty('--rv-delay', `${RV_DELAY}ms`);
  const real = rvCards.filter((c) => !c.hasAttribute('inert')); // the middle set
  let timer = 0, endTimer = 0, moving = false, quiet = false;
  // Always on (the client asked for no pause button); only people who ask their device for less motion
  // get a still row, and it waits while someone is reading it
  const paused = REDUCED;
  let hover = false, focused = false, touching = false, inView = false;

  const step = () => real[1].offsetLeft - real[0].offsetLeft;
  const loopWidth = () => real[0].offsetLeft - rvCards[0].offsetLeft; // one copy's width
  // An instant move that swaps a copy for the matching real reviews; its scroll event isn't a swipe
  function jump(x) {
    quiet = true;
    rvTrack.scrollTo({ left: x, behavior: 'instant' });
    requestAnimationFrame(() => requestAnimationFrame(() => { quiet = false; }));
  }
  // Keep the row on the real reviews. Half a card of slack, as snapping stops a few pixels short.
  function normalize() {
    const w = loopWidth(), half = step() / 2, x = rvTrack.scrollLeft;
    if (!w) return; // the page is hidden
    if (x < w - half) jump(x + w);
    else if (x >= 2 * w - half) jump(x - w);
  }
  function go(dir) {
    moving = true;
    rvTrack.scrollBy({ left: dir * step(), behavior: REDUCED ? 'auto' : 'smooth' });
  }
  const canPlay = () => !paused && !hover && !focused && !touching && inView && !document.hidden && !$('.rv.is-open', rvTrack);
  function stop() { clearTimeout(timer); rvSec.classList.remove('is-playing'); }
  function plan() {
    stop();
    if (!canPlay()) return;
    void rvSec.offsetWidth; // restarts the progress bar from empty
    rvSec.classList.add('is-playing');
    timer = setTimeout(() => go(1), RV_DELAY);
  }
  // A move has ended (ours or the reader's): back onto the real reviews, then wait again
  function settled() {
    moving = false;
    normalize();
    plan();
  }
  rvTrack.addEventListener('scroll', () => {
    if (!moving && !quiet) stop(); // the reader is scrolling the row: wait until they finish
    if (!('onscrollend' in window)) { clearTimeout(endTimer); endTimer = setTimeout(settled, 160); }
  }, { passive: true });
  if ('onscrollend' in window) rvTrack.addEventListener('scrollend', settled);

  rvTrack.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hover = true; plan(); } });
  rvTrack.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hover = false; plan(); } });
  rvTrack.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') { touching = true; stop(); } }, { passive: true });
  const lift = () => { if (touching) { touching = false; if (!moving) plan(); } };
  rvTrack.addEventListener('pointerup', lift);
  rvTrack.addEventListener('pointercancel', lift);
  // Keyboard focus only: a mouse click on "Read more" shouldn't hold the row still after the mouse leaves
  rvTrack.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) { focused = true; plan(); } });
  rvTrack.addEventListener('focusout', (e) => { if (!rvTrack.contains(e.relatedTarget)) { focused = false; plan(); } });
  // Also the first placement: the row starts on the copy before the real reviews
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView && !moving) normalize(); plan(); }, { threshold: 0.35 }).observe(rvTrack);
  document.addEventListener('visibilitychange', plan);
  addEventListener('resize', () => { if (!moving) normalize(); });

  real.forEach((c) => {
    const more = $('.rv__more', c);
    more.addEventListener('click', () => {
      const open = c.classList.toggle('is-open');
      more.textContent = open ? 'Show less' : 'Read more';
      more.setAttribute('aria-expanded', String(open));
      plan();
    });
  });
  $('[data-rv-prev]', rvSec).addEventListener('click', () => { stop(); go(-1); });
  $('[data-rv-next]', rvSec).addEventListener('click', () => { stop(); go(1); });
}
if (rvTrack) {
  addEventListener('resize', fitReviews);
  if (document.fonts) document.fonts.ready.then(fitReviews);
}

/* =========================================================
   SCROLLING + HEADER
   ========================================================= */
// The browser's own scrolling. No script listens to the mouse wheel or to touch, so scrolling never
// waits for the page's code (a smooth-scroll library did, and made every page lag).
// Jump to a section, leaving room for the fixed header (offset in canvas pixels).
const scrollToEl = (el, offset = -110) => {
  const top = el.getBoundingClientRect().top + window.scrollY + offset * uiScale();
  window.scrollTo({ top: Math.max(0, top), behavior: REDUCED ? 'auto' : 'smooth' });
};
// The page behind the booking drawer stays put while it is open
const lockScroll = (on) => document.documentElement.classList.toggle('is-locked', on);

function movePill() {
  const a = $('.nav a[aria-current="page"]'), pill = $('.nav__pill');
  if (!a) { pill.style.width = '0px'; return; }
  pill.style.width = `${a.offsetWidth}px`;
  pill.style.transform = `translateX(${a.offsetLeft}px)`;
}
addEventListener('resize', movePill);
function navState(page) {
  $$('.nav a, .menu nav a').forEach((a) => {
    const p = (a.getAttribute('href').match(/^#\/([\w-]*)/) || [])[1] || 'home';
    if (p === page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  movePill();
}

/* =========================================================
   BODY MAP PANEL
   ========================================================= */
let bmZone = null;
function bars(z) {
  return z.problems.map(([n, a, b, label]) => {
    const left = (Math.min(a, 12) / 12) * 80, right = b > 12 ? 100 : (b / 12) * 80;
    return `<div class="bar"><span>${esc(n)}</span><span class="bar__t" aria-hidden="true"><i style="left:${left}%;width:${right - left}%"></i></span><span class="bar__v">${label}</span></div>`;
  }).join('');
}
function zoneHTML(k) {
  // The how-to ("tap an area") is in the intro beside the figure; the panel only adds what's new
  if (!k) {
    return `<h2 class="h3d">Start with the sore spot</h2>
      <p class="zd__intro">Every area starts with an assessment. Hands-on treatment is a choice after that, not the automatic plan.</p>
      <button type="button" class="btn btn--red btn--block" data-book data-service="Physiotherapy consultation" data-zone="other">Book an assessment</button>`;
  }
  const z = ZONES[k];
  const book = `<button type="button" class="btn btn--red btn--block" data-book data-service="Physiotherapy consultation" data-zone="${k}">Book an assessment</button>`;
  const check = `<p class="note note--warn"><b>Check first</b>${esc(z.warning)}</p>`;
  const ready = z.ready ? `<p class="note note--ok"><b>You’re ready when</b>${esc(z.ready)}</p>` : '';
  const evidence = z.evidence ? `<p class="zd__ev">${z.evidence}</p>` : '';
  if (z.page) {
    return `<h2 class="h3d">${esc(z.name)}</h2>
      <p class="zd__intro">${esc(z.intro)}</p>
      <h4>What the assessment looks at</h4><p class="zd__intro">${esc(z.assess)}</p>
      ${check}${ready}${evidence}
      <a class="btn btn--block" href="${z.page}">See the stages and return tests</a>
      ${book}`;
  }
  return `<h2 class="h3d">${esc(z.name)}</h2>
    <p class="zd__intro">${esc(z.intro)}</p>
    <h4>What the assessment looks at</h4><p class="zd__intro">${esc(z.assess)}</p>
    <h4>What may be involved, and a typical window</h4><div class="bars">${bars(z)}</div>
    <h4>Suitable options</h4><ul class="how-list" role="list">${z.treat.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('')}</ul>
    ${check}
    <h4>Typical recovery window</h4><div class="win"><b>${z.window}</b><span>${esc(z.note || 'A typical range. Yours is set at assessment.')}</span></div>
    ${ready}${evidence}
    ${book}`;
}
function selectZone(k, dur = 1.5) {
  bmZone = k || null;
  $$('.ztab').forEach((t, i) => {
    const on = t.dataset.ztab === bmZone;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on || (!bmZone && i === 0) ? 0 : -1;
  });
  $$('.hs').forEach((h) => h.classList.toggle('is-active', h.dataset.zone === bmZone));
  const zd = $('#zd');
  zd.innerHTML = zoneHTML(bmZone);
  wireCites(zd);
  if (!REDUCED) gsap.from(zd.children, { y: 14, opacity: 0, stagger: 0.035, duration: 0.55, ease: 'power3.out' });
  $('.bm__intro').classList.toggle('is-hidden', !!bmZone);
  const z = bmZone && ZONES[bmZone];
  if (z && z.cam) {
    Stage.focus(z.page ? null : bmZone);
    // Laptops step back a little to leave room for the panel; upright phones have the screen width
    Stage.to({ ...z.cam, r: z.cam.r * (z.page || phoneUpright() ? 1 : 1.3) }, 'body-map', dur);
  } else {
    Stage.focus(null);
    Stage.to(STOPS.full, 'body-map', dur);
  }
  if (current && current.page === 'body-map') history.replaceState(null, '', bmZone ? `#/body-map/${bmZone}` : '#/body-map');
}
$('.ztabs').addEventListener('click', (e) => { const t = e.target.closest('[data-ztab]'); if (t) selectZone(t.dataset.ztab); });
$('.ztabs').addEventListener('keydown', (e) => {
  const tabs = $$('.ztab'), i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  const n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
  if (n === undefined) return;
  e.preventDefault();
  const t = tabs[(n + tabs.length) % tabs.length];
  t.focus(); selectZone(t.dataset.ztab);
});
$('[data-reset]').addEventListener('click', () => selectZone(null));
$$('.hs').forEach((b) => b.addEventListener('click', () => {
  if (current && current.page === 'body-map') selectZone(b.dataset.zone);
  else location.hash = `#/body-map/${b.dataset.zone}`;
}));

/* Tabs (Recovery's stages and PEACE / LOVE, and the treatments): one panel open at a time, so a page reads
   in small pieces; every panel stays in the page. Arrow keys move between tabs. Returns a function that
   opens tab n. */
function wireTabs(root) {
  const tabs = $$('[role="tab"]', root);
  function open(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (!panel) return;
      const was = !panel.hidden;
      panel.hidden = !on;
      // fromTo with overwrite: a quick second click can't leave a panel stuck half-faded
      if (on && !was && !REDUCED) gsap.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out', overwrite: true, clearProps: 'opacity' });
    });
    root.dataset.active = String(tabs.indexOf(tab) + 1);
    // The caller decides about scrolling, so focusing the tab mustn't jump the page
    if (focus) tab.focus({ preventScroll: true });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => open(t));
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      open(tabs[(i + d + tabs.length) % tabs.length], true);
    });
  });
  return (n) => open(tabs[n - 1], true);
}
const stager = $('[data-stager]');
if (stager) {
  const openStage = wireTabs(stager);
  // "Next stage" opens the next tab; if the top of the stages has scrolled away (phones), bring it back
  $$('[data-stage-go]', stager).forEach((b) => b.addEventListener('click', () => {
    openStage(Number(b.dataset.stageGo));
    if (stager.getBoundingClientRect().top < 0) scrollToEl(stager);
  }));
  $$('[data-stage-jump]', stager).forEach((b) => b.addEventListener('click', () => scrollToEl($('#h-rts').closest('section'))));
}
const plTabs = $('[data-pl]');
if (plTabs) wireTabs(plTabs);
// About: Dr. Ali's story in three tabs
const storyTabs = $('[data-story]');
if (storyTabs) wireTabs(storyTabs);

// The return-to-sport checklist
const checks = $$('.check input');
checks.forEach((c) => c.addEventListener('change', () => {
  const n = checks.filter((x) => x.checked).length;
  $('[data-rts-count]').textContent = `${n}/4`;
  $('.ring .fg').style.strokeDashoffset = String(251.3 * (1 - n / 4));
  $('[data-rts-msg]').textContent = n === 4 ? 'All four met. Talk to your clinician about returning.' : 'Keep going. Each test passed lowers the risk.';
}));

/* =========================================================
   ROUTER + PAGE-CHANGE SCAN
   ========================================================= */
const PAGES = ['home', 'treatments', 'body-map', 'recovery', 'aesthetic', 'about'];
const LABELS = { home: 'APSI', treatments: 'Hands-on', 'body-map': 'Where it hurts', recovery: 'Recovery', aesthetic: 'Face & scalp', about: 'About' };
// Pages that show the 3D figure. The model (about 5 MB) only loads the first time one opens.
const STAGE_PAGES = ['body-map', 'aesthetic'];
let stageStarted = false;
const wipe = $('.wipe'), wPanel = $('.wipe__panel'), wLine = $('.wipe__line'), wLabel = $('.wipe__label');
let current = null, busy = false, pending = null, ctx = null;

function parse() {
  const m = location.hash.match(/^#\/([\w-]*)\/?([\w-]*)/);
  if (!m) return { page: 'home', sub: null };
  return { page: PAGES.includes(m[1]) ? m[1] : 'home', sub: m[2] || null };
}
// The scan: a panel sweeps down over the page with a red line on its edge and the next page's name,
// then sweeps away. Everything moves with transforms (no clipping or layout), so the graphics card
// animates it without redrawing the page. The line travels one screen height (in canvas pixels).
const screenH = () => window.STAGE_H || innerHeight;
function cover(label) {
  return new Promise((done) => {
    wLabel.textContent = label;
    gsap.set(wipe, { visibility: 'visible' });
    gsap.timeline({ onComplete: done })
      .set(wPanel, { scaleY: 0, transformOrigin: '50% 0%' })
      .set(wLine, { y: 0, opacity: 1 })
      .to(wPanel, { scaleY: 1, duration: 0.55, ease: 'power3.inOut' }, 0)
      .to(wLine, { y: screenH(), duration: 0.55, ease: 'power3.inOut' }, 0)
      .fromTo(wLabel, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, 0.15);
  });
}
function reveal() {
  return new Promise((done) => {
    Stage.scan(1.3);
    gsap.timeline({ onComplete: () => { gsap.set(wipe, { visibility: 'hidden' }); done(); } })
      .set(wPanel, { transformOrigin: '50% 100%' })
      .set(wLine, { y: 0, opacity: 1 })
      .to(wLabel, { yPercent: -30, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0)
      .to(wPanel, { scaleY: 0, duration: 0.75, ease: 'power3.inOut' }, 0.1)
      .to(wLine, { y: screenH(), duration: 0.75, ease: 'power3.inOut' }, 0.1)
      .to(wLine, { opacity: 0, duration: 0.2 }, 0.7);
  });
}

async function go(route, first = false) {
  if (busy) { pending = route; return; }
  if (current && route.page === current.page) { current = route; onSub(route); return; }
  busy = true;
  const animate = !first && !REDUCED;
  if (animate) await cover(LABELS[route.page]);
  swap(route, first);
  if (animate) await reveal();
  busy = false;
  if (pending) { const p = pending; pending = null; go(p); }
}
function swap(route, first) {
  const prev = current;
  current = route;
  if (ctx) { ctx.revert(); ctx = null; }
  Stage.hotspots(false);
  if (route.page !== 'aesthetic') Stage.head(null);
  $('.tip').classList.remove('is-on');
  Stage.s.onZone = null;
  Stage.s.labelCover = null;
  Stage.s.avoid = null;
  // The figure (and its loading bar) only shows on the 3D pages
  const staged = STAGE_PAGES.includes(route.page);
  document.documentElement.dataset.stage = staged ? 'on' : 'off';
  if (staged && !stageStarted) { stageStarted = true; Stage.init(); }
  $$('.page').forEach((p) => { p.hidden = p.dataset.page !== route.page; });
  const page = $(`.page[data-page="${route.page}"]`);
  document.title = page.dataset.title;
  scrollTo(0, 0);
  navState(route.page);
  ctx = gsap.context(() => enter(route, page, first), page);
  ST.refresh();
  if (prev) { const h1 = $('h1', page); if (h1) h1.focus({ preventScroll: true }); }
}
function onSub(route) {
  if (route.page === 'body-map') selectZone(route.sub && ZONES[route.sub] ? route.sub : null);
  if (route.page === 'treatments' && route.sub) showTx(route.sub);
  if (route.page === 'aesthetic' && route.sub) aesJump(route.sub);
  if (route.page === 'about' && route.sub) { const el = document.getElementById(route.sub); if (el) scrollToEl(el); }
}
// Crossing between the laptop and phone layouts, or turning a phone round, sets up the
// current page's scroll effects again for the new layout (the stage reframes the figure itself)
let layoutKey = `${isMobile()} ${phoneUpright()}`;
addEventListener('resize', () => {
  const k = `${isMobile()} ${phoneUpright()}`;
  if (k === layoutKey || !current || busy) return;
  layoutKey = k;
  const page = $(`.page[data-page="${current.page}"]`);
  if (ctx) { ctx.revert(); ctx = null; }
  ctx = gsap.context(() => enter(current, page, true, true), page);
  ST.refresh();
});

// Face & scalp jumps (#/aesthetic/facial, #/aesthetic/scalp). Laptops: the marks in the pinned
// panel. Phones: the card itself, stopping with its top just below the head on upright phones.
function aesJump(sub) {
  if (!isMobile()) { const el = document.getElementById(sub); if (el) scrollToEl(el, 0); return; }
  const card = $(`.aes-card[data-aes="${sub === 'scalp' ? 'scalp' : 'face'}"]`);
  if (card) scrollToEl(card, -Math.round(innerHeight * (phoneUpright() ? 0.58 : 0.2)));
}

// A short, gentle fade-in for the page title and the text under it, as the scan clears.
// Sections further down are simply there: nothing waits to appear while you scroll.
function intro(page) {
  if (REDUCED) return;
  gsap.from($$('h1', page), { y: 12, opacity: 0, duration: 0.6, ease: 'power2.out' });
  gsap.from($$('[data-in]', page), { y: 12, opacity: 0, duration: 0.6, stagger: 0.06, delay: 0.1, ease: 'power2.out' });
}

function enter(route, page, first, again = false) {
  const dur = first ? 0 : 1.6;
  if (!again) intro(page);
  const p = route.page;

  // The review cards can only be measured while Home is on screen
  if (p === 'home') fitReviews();

  // A link to one treatment (#/treatments/cupping) opens its tab
  if (p === 'treatments' && route.sub && !again) showTx(route.sub, first ? 300 : 900);

  if (p === 'body-map') {
    Stage.setLayers({ muscle: true, nerve: true, bone: true });
    Stage.hotspots(true);
    // Hide the body-area labels once the figure scrolls away (they are fixed on screen
    // and would otherwise float over the "See a doctor first if…" section), as on Home.
    // Phones: hide them once the areas panel starts covering the figure.
    ST.create({ trigger: $(isMobile() ? '.bm__panel' : '.bm', page), start: isMobile() ? 'top 62%' : 'bottom 45%', onEnter: () => Stage.hotspots(false), onLeaveBack: () => Stage.hotspots(true) });
    Stage.s.onZone = (k) => selectZone(k);
    // Laptops: area labels stay out from under the panel on the right
    const panel = $('.bm__panel', page);
    Stage.s.avoid = isMobile() ? null : () => { const r = panel.getBoundingClientRect(); return [[r.left, r.top, r.right, r.bottom]]; };
    selectZone(route.sub && ZONES[route.sub] ? route.sub : null, dur);
  }

  if (p === 'aesthetic') {
    // Head model with the face and scalp muscles. The brain (nerve layer) stays hidden.
    Stage.setLayers({ muscle: true, nerve: false, bone: true });
    Stage.focus('head');
    const cards = $$('.aes-card', page), tabs = $$('[data-aes-tab]', page);
    let mode = null;
    const show = (m, d = 1.4) => {
      if (m === mode) return;
      mode = m;
      Stage.head(m);
      Stage.to(STOPS[m === 'both' ? 'head' : m], 'aesthetic', d);
      const card = m === 'scalp' ? 'scalp' : 'face';
      cards.forEach((c) => c.classList.toggle('is-on', c.dataset.aes === card));
      tabs.forEach((t) => t.setAttribute('aria-current', String(m !== 'both' && t.dataset.aesTab === card)));
    };
    show('both', dur);
    Stage.s.labelCover = null;
    if (isMobile()) {
      // Phone layout: the two cards follow each other down the page. Each one switches the
      // head to its muscles as it comes up (on upright phones the head shows in the gap above it).
      const at = phoneUpright() ? 'top 75%' : 'top 60%';
      Stage.s.labelCover = () => cards.map((c) => { const r = c.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; });
      ST.create({ trigger: $('.aes-card[data-aes="face"]', page), start: at, onEnter: () => show('face'), onLeaveBack: () => show('both') });
      ST.create({ trigger: $('.aes-card[data-aes="scalp"]', page), start: at, onEnter: () => show('scalp'), onLeaveBack: () => show('face') });
    } else {
      // Scrolling through the pinned panel: first half face, second half scalp
      ST.create({
        trigger: $('.aes-pin', page), start: 'top 55%', end: 'bottom bottom',
        onUpdate: (self) => show(self.progress < 0.5 ? 'face' : 'scalp'),
        onLeaveBack: () => show('both')
      });
    }
    if (route.sub && !again) setTimeout(() => aesJump(route.sub), first ? 300 : 900);
  }

  if (p === 'about') {
    if (route.sub && !again) { const el = document.getElementById(route.sub); if (el) setTimeout(() => scrollToEl(el), first ? 300 : 900); }
  }
}

document.addEventListener('click', (e) => {
  // Links to a section further down Home ("Explore our approach", the reviews link on Dr. Ali's card)
  const jump = e.target.closest('a[href="#approach"], a[href="#reviews"]');
  if (jump && current && current.page === 'home') {
    const el = document.getElementById(jump.getAttribute('href').slice(1));
    if (el) { e.preventDefault(); scrollToEl(el, -90); }
  }
});
addEventListener('hashchange', () => { if (location.hash === '' || location.hash.startsWith('#/')) go(parse()); });

/* =========================================================
   BOOKING DRAWER (demo mode while CONTACT.bookingKey is empty)
   ========================================================= */
const book = $('#book'), form = $('#book-form');
const panes = $$('.pane', book), progI = $$('.prog i', book);
const btnBack = $('[data-back]', book), btnNext = $('[data-next]', book), foot = $('.book__foot', book);
const ctxEl = $('.book__ctx', book), demo = $('.demo', book);
const actions = $('.book__actions', book), sentEl = $('.book__sent', book), failEl = $('.book__fail', book);
const sendBtn = $('[data-send]', book), sendLabel = $('[data-send-label]', book);
const BOOK_ZONE = { neck: 'Neck & spine', shoulder: 'Shoulder', back: 'Lower back', knee: 'Knee & Achilles', hip: 'Hip & groin', ankle: 'Ankle & foot', hand: 'Hand & wrist', return: 'Somewhere else', other: 'Somewhere else' };
const aestheticService = () => /facial|scalp/i.test(picked('service'));
const forward = (n) => { let i = n + 1; if (aestheticService() && i < 3) i = 3; return i; };
const back = (n) => { let i = n - 1; if (aestheticService() && i > 0 && i < 3) i = 0; return Math.max(0, i); };
function stepLabel(n) {
  if (n >= 5) return 'Ready to send';
  if (!aestheticService()) return `Step ${n + 1} of 5`;
  const i = [0, 3, 4].indexOf(n);
  return i < 0 ? 'Ready to send' : `Step ${i + 1} of 3`;
}
let step = 0, txName = '';
const picked = (n) => { const el = form.querySelector(`input[name="${n}"]:checked`); return el ? el.value : ''; };
function buildDays() {
  const wrap = $('.days', book), today = new Date();
  wrap.innerHTML = '';
  for (let i = 1; i <= 7; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    const wd = d.toLocaleDateString('en-GB', { weekday: 'short' }), mo = d.toLocaleDateString('en-GB', { month: 'short' });
    wrap.insertAdjacentHTML('beforeend', `<label class="opt"><input type="radio" name="day" value="${wd} ${d.getDate()} ${mo}"><span>${wd}</span><b>${d.getDate()}</b></label>`);
  }
}
// Your details: name and phone are required; email is optional but must look right if given.
// Phone accepts local (0300 1234567) or international (+92 300 1234567) numbers: 10 to 15 digits.
const DETAIL_FIELDS = ['name', 'phone', 'email'];
function detailErrors() {
  const v = (k) => form.elements[k].value.trim();
  const digits = v('phone').replace(/\D/g, '');
  return {
    name: !v('name'),
    phone: !/^\+?[\d\s()-]+$/.test(v('phone')) || digits.length < 10 || digits.length > 15,
    email: !!v('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))
  };
}
let detailsTried = false;
const valid = (n) => [() => !!picked('service'), () => !!picked('zone'), () => !!picked('sport'), () => !!picked('day') && !!picked('slot'), () => !Object.values(detailErrors()).some(Boolean)][n]?.() ?? true;
function setErr(n, on) {
  if (n !== 4) { const e = $('.err', panes[n]); if (e) e.hidden = !on; return; }
  const errs = detailErrors();
  for (const k of DETAIL_FIELDS) {
    const bad = on && errs[k];
    $(`#f-${k}-err`).hidden = !bad;
    form.elements[k].setAttribute('aria-invalid', String(bad));
  }
}
function show(n) {
  step = n;
  panes.forEach((p, i) => { p.hidden = i !== n; });
  progI.forEach((b, i) => b.classList.toggle('on', i <= n));
  $('[data-count]', book).textContent = stepLabel(n);
  btnBack.style.visibility = n === 0 ? 'hidden' : 'visible';
  foot.hidden = n > 4;
  btnNext.textContent = n === 4 ? 'Review my request' : 'Continue';
  $('.book__body', book).scrollTop = 0;
  if (!REDUCED) gsap.from(panes[n].children, { y: 16, opacity: 0, stagger: 0.04, duration: 0.45, ease: 'power3.out' });
  $('h3', panes[n]).focus({ preventScroll: true });
}
// The answers as label/value pairs: shown to the patient to check, and sent to the clinic as the email
function details() {
  const v = (k) => form.elements[k].value.trim(), area = v('area');
  return [['Name', v('name')], ['Phone', v('phone')], ['Email', v('email')], ['Appointment', picked('service')], ['Problem area', picked('zone')], ['Getting back to', picked('sport')],
    ['Interested in', txName], ['Visit', `${picked('visit')}${area ? `, ${area}` : ''}`], ['Preferred time', `${picked('day')}, ${picked('slot').toLowerCase()}`], ['Notes', v('notes')]]
    .filter(([, value]) => value);
}
function message() { return ['Hi APSI, I’d like to book an appointment.', ...details().map(([k, value]) => `${k}: ${value}`)].join('\n'); }
function resetSend() { actions.hidden = false; sentEl.hidden = true; failEl.hidden = true; demo.hidden = true; sendBtn.disabled = false; sendLabel.textContent = 'Send request'; }
function next() {
  if (!valid(step)) {
    setErr(step, true);
    if (step === 4) { detailsTried = true; const errs = detailErrors(); form.elements[DETAIL_FIELDS.find((k) => errs[k])].focus(); }
    return;
  }
  setErr(step, false);
  if (step < 4) { show(forward(step)); return; }
  $('.bubble', book).textContent = message();
  resetSend();
  show(5);
}
function openBooking({ zone, tx, visit, service } = {}) {
  form.reset(); buildDays(); detailsTried = false; panes.forEach((_, i) => setErr(i, false)); resetSend();
  txName = tx || '';
  ctxEl.hidden = !txName; ctxEl.textContent = txName ? `For: ${txName}` : '';
  const zv = BOOK_ZONE[zone];
  if (service) { const r = $$('input[name="service"]', form).find((i) => i.value === service); if (r) r.checked = true; }
  if (zv) { const r = $$('input[name="zone"]', form).find((i) => i.value === zv); if (r) r.checked = true; }
  if (visit) { const r = $$('input[name="visit"]', form).find((i) => i.value.startsWith(visit)); if (r) r.checked = true; }
  if (menu.open) menu.close();
  book.showModal();
  requestAnimationFrame(() => book.classList.add('is-open'));
  lockScroll(true);
  show(service && /facial|scalp/i.test(service) ? 3 : service ? (zv ? 2 : 1) : 0);
}
function closeBooking() { book.classList.remove('is-open'); setTimeout(() => { if (book.open) book.close(); }, REDUCED ? 0 : 450); }
book.addEventListener('close', () => lockScroll(false));
book.addEventListener('cancel', (e) => { e.preventDefault(); closeBooking(); });
book.addEventListener('click', (e) => { if (e.target === book) closeBooking(); });
$('[data-close]', book).addEventListener('click', closeBooking);
btnBack.addEventListener('click', () => show(back(step)));
$('[data-edit]', book).addEventListener('click', () => show(0));
form.addEventListener('submit', (e) => { e.preventDefault(); next(); });
const ZONE_FROM_BOOKING = { 'Neck & spine': 'neck', Shoulder: 'shoulder', 'Lower back': 'back', 'Knee & Achilles': 'knee', 'Hip & groin': 'hip', 'Ankle & foot': 'ankle', 'Hand & wrist': 'hand' };
// After a failed attempt, update the detail errors as the person types
form.addEventListener('input', (e) => { if (detailsTried && DETAIL_FIELDS.includes(e.target.name)) setErr(4, true); });
form.addEventListener('change', (e) => {
  const i = panes.indexOf(e.target.closest('.pane')); if (i >= 0 && valid(i)) setErr(i, false);
  if (e.target.name !== 'zone') return;
  // On the body map, picking an area in the form turns the figure to it as well
  const k = ZONE_FROM_BOOKING[e.target.value];
  if (k && ZONES[k].cam && current && current.page === 'body-map') selectZone(k);
});
book.addEventListener('click', (e) => {
  const label = e.target.closest('label.opt');
  if (!label || e.target.tagName === 'INPUT') return;
  const i = panes.indexOf(label.closest('.pane'));
  if (i === 0 || i === 1 || i === 2) setTimeout(() => { if (step === i && valid(i)) { setErr(i, false); show(forward(i)); } }, 240);
});
// Send: email the request to the clinic. On success the buttons give way to a "Request sent" note;
// on failure the patient can try again or call.
sendBtn.addEventListener('click', async () => {
  if (!CONTACT.bookingKey) { demo.hidden = false; return; }
  if (sendBtn.disabled) return;
  sendBtn.disabled = true; sendLabel.textContent = 'Sending…'; failEl.hidden = true;
  const info = Object.fromEntries(details()), about = picked('zone') || picked('service');
  const payload = { access_key: CONTACT.bookingKey, subject: `New booking: ${info.Name}${about ? ` – ${about}` : ''}`, from_name: 'APSI website', ...info };
  if (info.Email) payload.replyto = info.Email;
  try {
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.success) throw new Error(out.message || `HTTP ${res.status}`);
    actions.hidden = true; sentEl.hidden = false;
    $('[data-count]', book).textContent = 'Sent';
    $('[data-done]', book).focus();
  } catch (err) {
    failEl.hidden = false;
  } finally {
    sendBtn.disabled = false; sendLabel.textContent = 'Send request';
  }
});
$('[data-done]', book).addEventListener('click', closeBooking);
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-book]');
  if (!t) return;
  e.preventDefault();
  openBooking({ zone: t.dataset.zone, tx: t.dataset.tx, visit: t.dataset.visit, service: t.dataset.service });
});

/* Mobile menu */
const menu = $('#menu');
// Dark / light mode button: switch, remember the choice, and keep the browser bar colour in step
$$('.theme-btn').forEach((b) => b.addEventListener('click', () => {
  const root = document.documentElement;
  const light = root.dataset.theme !== 'light';
  if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
  try { localStorage.setItem('apsi-theme', light ? 'light' : 'dark'); } catch (e) {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', light ? '#FFFFFF' : '#0D0D0D');
  Stage.theme(light);
}));
$('.menu-btn').addEventListener('click', () => { menu.showModal(); if (!REDUCED) gsap.from($$('nav a', menu), { yPercent: 60, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'power3.out' }); });
$('[data-menu-close]', menu).addEventListener('click', () => menu.close());
$$('[data-menu-link]', menu).forEach((a) => a.addEventListener('click', () => menu.close()));

/* =========================================================
   START
   ========================================================= */
// The 3D stage starts the first time a 3D page opens (see swap)
go(parse(), true);

}
