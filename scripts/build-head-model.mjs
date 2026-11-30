// Builds public/assets/anatomy/head.{json,bin}: the face and scalp muscles, eyes, lips and
// nasal cartilage for the Face & Scalp page, from BodyParts3D (CC BY 4.0).
//
//   node scripts/build-head-model.mjs <cache-dir>
//
// <cache-dir> holds the downloaded STL files (fetched on first run). The parts are mapped
// into the coordinate space of anatomy.bin by fitting bounding boxes of parts that exist in
// both, simplified with meshoptimizer, and written as quantised positions + indices.
// The superficial vessels are schematic paths snapped onto the surface, like the nerves
// in anatomy.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { MeshoptSimplifier } from 'meshoptimizer';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public/assets/anatomy');
const CACHE = path.resolve(process.argv[2] || path.join(ROOT, '.cache/bp3d'));
const SRC = 'https://raw.githubusercontent.com/Kevin-Mattheus-Moerman/BodyParts3D/main/assets/BodyParts3D_data/stl/';

// Indices are stored per part (uint16, relative to the part's first vertex), as in anatomy.bin.
// [file id, display name, side, kind, region]
// kind: m = muscle, t = aponeurosis, e = eye, l = lips, c = cartilage
// region: 1 = face, 2 = scalp, 0 = shown in both (the eyes)
const PARTS = [
  ['46759', 'Frontalis', 'R', 'm', 2], ['46760', 'Frontalis', 'L', 'm', 2],
  ['46761', 'Occipitalis', 'R', 'm', 2], ['46762', 'Occipitalis', 'L', 'm', 2],
  ['46768', 'Galea aponeurotica (scalp)', 'M', 't', 2],
  ['49007', 'Temporalis', 'R', 'm', 2], ['49008', 'Temporalis', 'L', 'm', 2],
  ['46782', 'Orbicularis oculi', 'R', 'm', 1], ['46783', 'Orbicularis oculi', 'L', 'm', 1],
  ['46785', 'Orbicularis oculi, eyelid part', 'R', 'm', 1], ['46786', 'Orbicularis oculi, eyelid part', 'L', 'm', 1],
  ['46796', 'Corrugator supercilii', 'R', 'm', 1], ['46797', 'Corrugator supercilii', 'L', 'm', 1],
  ['55610', 'Procerus', 'R', 'm', 1], ['55611', 'Procerus', 'L', 'm', 1],
  ['55606', 'Nasalis', 'R', 'm', 1], ['55607', 'Nasalis', 'L', 'm', 1],
  ['55608', 'Depressor septi nasi', 'R', 'm', 1], ['55609', 'Depressor septi nasi', 'L', 'm', 1],
  ['46803', 'Levator labii superioris alaeque nasi', 'R', 'm', 1], ['46804', 'Levator labii superioris alaeque nasi', 'L', 'm', 1],
  ['46806', 'Levator labii superioris', 'R', 'm', 1], ['46807', 'Levator labii superioris', 'L', 'm', 1],
  ['46812', 'Zygomaticus major', 'R', 'm', 1], ['46813', 'Zygomaticus major', 'L', 'm', 1],
  ['46814', 'Zygomaticus minor', 'R', 'm', 1], ['46815', 'Zygomaticus minor', 'L', 'm', 1],
  ['46823', 'Levator anguli oris', 'R', 'm', 1], ['46824', 'Levator anguli oris', 'L', 'm', 1],
  ['46839', 'Risorius', 'R', 'm', 1], ['46840', 'Risorius', 'L', 'm', 1],
  ['46835', 'Buccinator', 'R', 'm', 1], ['46836', 'Buccinator', 'L', 'm', 1],
  ['46841', 'Orbicularis oris', 'M', 'm', 1],
  ['46829', 'Depressor anguli oris', 'R', 'm', 1], ['46830', 'Depressor anguli oris', 'L', 'm', 1],
  ['46817', 'Depressor labii inferioris', 'R', 'm', 1], ['46818', 'Depressor labii inferioris', 'L', 'm', 1],
  ['46826', 'Mentalis', 'R', 'm', 1], ['46827', 'Mentalis', 'L', 'm', 1],
  ['49001', 'Masseter', 'R', 'm', 1], ['49002', 'Masseter', 'L', 'm', 1],
  ['49004', 'Masseter, deep part', 'R', 'm', 1], ['49005', 'Masseter, deep part', 'L', 'm', 1],
  ['12513', 'Eye', 'M', 'e', 0],
  ['59815nsn', 'Lips', 'M', 'l', 1],
  ['71704', 'Nasal cartilage', 'M', 'c', 1]
];
// Parts found in both datasets, used only to fit the coordinate transform
const FIT = [['52893', 'Zygomatic bone', 'L'], ['52892', 'Zygomatic bone', 'R'], ['52734', 'Frontal bone', 'M'],
  ['52735', 'Occipital bone', 'M'], ['13409', 'Sternocleidomastoid', 'L'], ['45740', 'Platysma', 'L'], ['45739', 'Platysma', 'R']];

async function fetchStl(id) {
  const file = path.join(CACHE, `FMA${id}.stl`);
  if (fs.existsSync(file) && fs.statSync(file).size > 84) return file;
  fs.mkdirSync(CACHE, { recursive: true });
  const res = await fetch(`${SRC}FMA${id}.stl`);
  if (!res.ok) throw new Error(`download FMA${id}: ${res.status}`);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  return file;
}
function readStl(file) {
  const b = fs.readFileSync(file);
  const n = b.readUInt32LE(80);
  if (84 + n * 50 !== b.length) throw new Error(`${file}: not a binary STL`);
  const pos = new Float32Array(n * 9);
  for (let i = 0; i < n; i++) for (let k = 0; k < 9; k++) pos[i * 9 + k] = b.readFloatLE(84 + i * 50 + 12 + k * 4);
  return pos;
}
function bbox(pos) {
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], pos[i + k]); hi[k] = Math.max(hi[k], pos[i + k]); }
  return [lo, hi];
}

// ---------- coordinate transform: BodyParts3D mm (z up, -y forward) -> model metres (y up, +z forward)
const meta = JSON.parse(fs.readFileSync(path.join(OUT, 'anatomy.json'), 'utf8'));
const src = (p) => [p[0], p[2], -p[1]];
const xs = [[], [], []], ys = [[], [], []];
for (const [id, name, side] of FIT) {
  const [lo, hi] = bbox(readStl(await fetchStl(id)));
  const p = meta.parts.find((q) => q.n === name && q.s === side);
  const a = src(lo), b = src(hi);
  for (let k = 0; k < 3; k++) { xs[k].push(Math.min(a[k], b[k]), Math.max(a[k], b[k])); ys[k].push(p.b[k], p.b[k + 3]); }
}
const fit = xs.map((x, k) => {
  const y = ys[k], n = x.length, mx = x.reduce((s, v) => s + v) / n, my = y.reduce((s, v) => s + v) / n;
  let sxy = 0, sxx = 0;
  for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; }
  const scale = sxy / sxx;
  const res = Math.max(...x.map((v, i) => Math.abs(v * scale + my - scale * mx - y[i])));
  console.log(`axis ${k}: scale ${scale.toExponential(4)}, worst fit ${(res * 1000).toFixed(1)} mm`);
  return [scale, my - scale * mx];
});
const toModel = (x, y, z) => { const s = src([x, y, z]); return s.map((v, k) => v * fit[k][0] + fit[k][1]); };

// ---------- weld, simplify, collect
await MeshoptSimplifier.ready;
const targetTris = (n) => Math.min(n, Math.round(500 + Math.sqrt(n) * 13));
const allPos = [], allIdx = [], parts = [];
let vBase = 0;
for (const [id, name, side, kind, region] of PARTS) {
  const soup = readStl(await fetchStl(id));
  const map = new Map(), verts = [], idx = new Uint32Array(soup.length / 3);
  for (let i = 0; i < soup.length / 3; i++) {
    const p = toModel(soup[i * 3], soup[i * 3 + 1], soup[i * 3 + 2]);
    const key = p.map((v) => Math.round(v * 2e5)).join(',');
    let vi = map.get(key);
    if (vi === undefined) { vi = verts.length / 3; map.set(key, vi); verts.push(...p); }
    idx[i] = vi;
  }
  const vpos = new Float32Array(verts);
  const tris = idx.length / 3, want = targetTris(tris);
  let out = idx;
  if (want < tris) [out] = MeshoptSimplifier.simplify(idx, vpos, 3, want * 3, 0.02);
  // Drop vertices the simplifier no longer uses
  const remap = new Int32Array(vpos.length / 3).fill(-1), keep = [];
  const outIdx = new Uint32Array(out.length);
  for (let i = 0; i < out.length; i++) {
    let r = remap[out[i]];
    if (r < 0) { r = remap[out[i]] = keep.length / 3; keep.push(vpos[out[i] * 3], vpos[out[i] * 3 + 1], vpos[out[i] * 3 + 2]); }
    outIdx[i] = r;
  }
  const [lo, hi] = bbox(keep);
  parts.push({ n: name, s: side, k: kind, r: region, i: [allIdx.length, outIdx.length], v: [vBase, keep.length / 3], b: [...lo, ...hi].map((v) => +v.toFixed(4)) });
  allPos.push(...keep); for (const i of outIdx) allIdx.push(i);
  vBase += keep.length / 3;
  console.log(`${name} ${side}: ${tris} -> ${outIdx.length / 3} triangles`);
}

// ---------- surface snapping for anchors and schematic vessels
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(allPos), 3));
geo.setIndex(parts.flatMap((p) => allIdx.slice(p.i[0], p.i[0] + p.i[1]).map((i) => i + p.v[0])));
geo.computeVertexNormals();
const skullNames = /Frontal bone|Parietal bone|Occipital bone|Temporal bone|Zygomatic bone|Maxilla|Mandible|Nasal bone|Sphenoid/;
const skull = (() => {
  // Rays that miss the muscles (gaps between them) land on the skull from anatomy.bin
  const bin = fs.readFileSync(path.join(OUT, 'anatomy.bin'));
  const buf = bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.byteLength);
  const L = meta.layout, q = new Uint16Array(buf, L.position[0], L.position[1] / 2), local = new Uint16Array(buf, L.index[0], L.index[1] / 2);
  const pos = [], index = [];
  for (const p of meta.parts) {
    if (p.g !== 1 || !skullNames.test(p.n)) continue;
    const [i0, ic] = p.i, v0 = p.v[0];
    for (let i = i0; i < i0 + ic; i++) {
      const vi = local[i] + v0;
      index.push(pos.length / 3);
      for (let k = 0; k < 3; k++) pos.push(meta.bboxMin[k] + (q[vi * 3 + k] / 65535) * (meta.bboxMax[k] - meta.bboxMin[k]));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  g.setIndex(index); g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
})();
const head = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
const targets = [head, skull];
const P = (name, side) => parts.find((p) => p.n === name && p.s === side);
const mid = (p) => [(p.b[0] + p.b[3]) / 2, (p.b[1] + p.b[4]) / 2, (p.b[2] + p.b[5]) / 2];
const gal = P('Galea aponeurotica (scalp)', 'M');
const C = new THREE.Vector3((gal.b[0] + gal.b[3]) / 2, mid(P('Temporalis', 'L'))[1] + 0.01, (gal.b[2] + gal.b[5]) / 2 + 0.01);
const ray = new THREE.Raycaster();
function snap(p, lift = 0) {
  const d = new THREE.Vector3(...p).sub(C).normalize();
  ray.set(C.clone().addScaledVector(d, 0.4), d.clone().negate());
  const hit = ray.intersectObjects(targets, false)[0];
  if (!hit) return null;
  const n = hit.face.normal.clone();
  if (n.dot(d) < 0) n.negate();
  return { p: hit.point.addScaledVector(d, lift), n: n.lerp(d, 0.5).normalize() };
}
const r4 = (v) => +v.toFixed(4);

// Label anchor for each muscle: the outermost surface point in the direction of its centre
for (const p of parts) {
  if (p.k === 'e' || p.k === 'c') continue;
  const s = snap(mid(p));
  if (s) { p.a = s.p.toArray().map(r4); p.an = s.n.toArray().map(r4); }
}

// ---------- schematic superficial vessels (left side, mirrored to the right)
const eyeL = (() => { const e = P('Eye', 'M'); return [e.b[3] - (e.b[3] - e.b[0]) * 0.22, (e.b[1] + e.b[4]) / 2, e.b[5]]; })();
const lips = mid(P('Lips', 'M')), lipsB = P('Lips', 'M').b;
const nose = P('Nasal cartilage', 'M').b;
const mas = P('Masseter', 'L').b, tem = P('Temporalis', 'L').b, fro = P('Frontalis', 'L').b, occ = P('Occipitalis', 'L').b;
const lerp = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
// Just in front of the ear: level with the top of the masseter, behind its back edge
const tragus = [tem[3] - 0.004, mas[4] - 0.002, mas[2] + 0.004];
const VESSELS = [
  // Face
  { n: 'Facial artery', t: 'a', r: 1, rad: 0.0011, wave: 0.0018, pts: [
    [mas[3] - 0.004, mas[1] + 0.002, mas[5] + 0.004], [mas[3] - 0.012, lips[1] - 0.012, lipsB[5] - 0.02],
    [lipsB[3] + 0.006, lips[1], lipsB[5] - 0.006], [nose[3] + 0.006, nose[1] + 0.012, nose[5] - 0.012],
    [nose[3] + 0.002, eyeL[1] - 0.012, eyeL[2] - 0.004], [eyeL[0] - 0.016, eyeL[1] + 0.002, eyeL[2] - 0.002]] },
  { n: 'Facial vein', t: 'v', r: 1, rad: 0.0013, wave: 0.0008, pts: [
    [mas[3] - 0.001, mas[1] + 0.004, mas[5] + 0.001], [mas[3] - 0.006, lips[1] - 0.004, lipsB[5] - 0.024],
    [lipsB[3] + 0.014, lips[1] + 0.014, lipsB[5] - 0.012], [nose[3] + 0.012, eyeL[1] - 0.018, eyeL[2] - 0.006],
    [eyeL[0] - 0.013, eyeL[1] + 0.006, eyeL[2] - 0.002]] },
  // Scalp
  { n: 'Superficial temporal artery', t: 'a', r: 2, rad: 0.0011, wave: 0.003, pts: [
    tragus, [tragus[0], tem[1] + 0.03, tragus[2] + 0.004], [tem[3], tem[1] + 0.055, (tem[2] + tem[5]) / 2 + 0.01],
    [tem[3] - 0.004, tem[4] - 0.012, (tem[2] + tem[5]) / 2 + 0.03], [fro[3] - 0.012, fro[4] - 0.004, fro[5] - 0.012]] },
  { n: 'Superficial temporal artery, parietal branch', t: 'a', r: 2, rad: 0.0009, wave: 0.003, pts: [
    [tem[3], tem[1] + 0.055, (tem[2] + tem[5]) / 2 + 0.01], [tem[3] - 0.004, tem[4] - 0.005, (tem[2] + tem[5]) / 2 - 0.004],
    [tem[3] - 0.025, gal.b[4] - 0.004, (tem[2] + tem[5]) / 2 - 0.02]] },
  { n: 'Superficial temporal vein', t: 'v', r: 2, rad: 0.0013, wave: 0.0008, pts: [
    [tragus[0] + 0.001, tragus[1], tragus[2] - 0.006], [tragus[0], tem[1] + 0.032, tragus[2] - 0.003],
    [tem[3] + 0.001, tem[1] + 0.058, (tem[2] + tem[5]) / 2 - 0.002], [tem[3] - 0.006, tem[4] - 0.004, (tem[2] + tem[5]) / 2 - 0.016],
    [tem[3] - 0.03, gal.b[4] - 0.002, (tem[2] + tem[5]) / 2 - 0.036]] },
  { n: 'Supraorbital artery', t: 'a', r: 2, rad: 0.0008, wave: 0.002, pts: [
    [eyeL[0] - 0.002, eyeL[1] + 0.016, eyeL[2] + 0.004], [eyeL[0] - 0.001, fro[1] + (fro[4] - fro[1]) * 0.5, fro[5]],
    [eyeL[0] + 0.004, fro[4] + 0.004, fro[5] - 0.02]] },
  { n: 'Supraorbital vein', t: 'v', r: 2, rad: 0.001, wave: 0.0006, pts: [
    [eyeL[0] - 0.009, eyeL[1] + 0.016, eyeL[2] + 0.004], [eyeL[0] - 0.009, fro[1] + (fro[4] - fro[1]) * 0.5, fro[5]],
    [eyeL[0] - 0.005, fro[4] + 0.004, fro[5] - 0.02]] },
  { n: 'Occipital artery', t: 'a', r: 2, rad: 0.001, wave: 0.003, pts: [
    [occ[3] - 0.004, occ[1] - 0.004, occ[2] + 0.012], [occ[3] - 0.012, occ[4], occ[2] + 0.004],
    [occ[3] - 0.022, gal.b[4] - 0.03, gal.b[2] + 0.03]] }
];
const vessels = [];
for (const v of VESSELS) {
  // Smooth the control points, add the tortuous wave arteries have, then snap to the surface
  const curve = new THREE.CatmullRomCurve3(v.pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
  const N = Math.max(12, Math.round(curve.getLength() * 500));
  const side = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, p = curve.getPoint(t), tan = curve.getTangent(t);
    const out = p.clone().sub(C).normalize(), perp = new THREE.Vector3().crossVectors(tan, out).normalize();
    p.addScaledVector(perp, Math.sin(t * curve.getLength() * 260) * v.wave);
    const s = snap(p.toArray(), 0.0012 + v.rad);
    if (s) side.push(s.p.toArray().map(r4));
  }
  for (const mirror of [false, true]) {
    vessels.push({ n: v.n, t: v.t, r: v.r, rad: v.rad, s: mirror ? 'R' : 'L', p: side.map((p) => mirror ? [r4(-p[0]), p[1], p[2]] : p) });
  }
}

// ---------- write
const pos = new Float32Array(allPos);
const [lo, hi] = bbox(pos);
const qpos = new Uint16Array(pos.length);
for (let i = 0; i < pos.length; i++) { const k = i % 3; qpos[i] = Math.round(((pos[i] - lo[k]) / (hi[k] - lo[k])) * 65535); }
const idx = new Uint16Array(allIdx);
const bin = Buffer.concat([Buffer.from(qpos.buffer), Buffer.alloc((4 - (qpos.byteLength % 4)) % 4), Buffer.from(idx.buffer)]);
const idxOffset = qpos.byteLength + ((4 - (qpos.byteLength % 4)) % 4);
const json = {
  source: 'BodyParts3D, (c) The Database Center for Life Science, licensed under CC Attribution 4.0 International. Simplified for the web; vessel paths are schematic.',
  vertexCount: pos.length / 3, indexCount: idx.length, bboxMin: lo.map(r4), bboxMax: hi.map(r4), center: C.toArray().map(r4),
  eye: eyeL.map(r4),
  layout: { position: [0, qpos.byteLength], index: [idxOffset, idx.byteLength] }, indexLocal: true,
  parts, vessels
};
fs.writeFileSync(path.join(OUT, 'head.bin'), bin);
fs.writeFileSync(path.join(OUT, 'head.json'), JSON.stringify(json));
console.log(`head.bin ${(bin.length / 1024) | 0} KB, ${json.vertexCount} vertices, ${idx.length / 3} triangles, ${vessels.length} vessels`);
