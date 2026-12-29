// The 3D drawing part of the lightning bolts on phones. Normally runs in a background worker, so drawing
// never holds up scrolling. If a browser can't do 3D in a worker, js/bolts3d.js runs the same file on the page.
// Built file: js/bolt-engine.js
//   npx esbuild src/bolt-engine.src.js --bundle --minify --format=esm --outfile=js/bolt-engine.js   (three@0.160.0)
import { WebGLRenderer, SRGBColorSpace, Scene, PerspectiveCamera, Shape, ExtrudeGeometry, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, BackSide, Group, Mesh, AmbientLight, DirectionalLight, PointLight, Color } from 'three';

// looks: one { fill, stroke, echo } per bolt, taken from its flat picture
export function engine(canvas, N, looks) {
  const R = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  R.setPixelRatio(1); R.setSize(N, N, false); R.outputColorSpace = SRGBColorSpace; R.setClearColor(0x000000, 0);
  const P = [[38, 2], [6, 56], [26, 56], [16, 98], [54, 38], [33, 38]], sh = new Shape();
  P.forEach(([x, y], i) => i ? sh.lineTo(x - 30, 50 - y) : sh.moveTo(x - 30, 50 - y)); sh.closePath();
  const G = new ExtrudeGeometry(sh, { depth: 9, bevelEnabled: true, bevelThickness: 2.2, bevelSize: 1.6, bevelSegments: 3 }); G.center();
  const S = new Scene(); S.add(new AmbientLight(0xffffff, .75));
  const key = new DirectionalLight(0xffffff, 2.2); key.position.set(40, 60, 90); S.add(key);
  const glint = new PointLight(0x8fd0ff, 900, 0, 1.6); glint.position.set(-40, 20, 60); S.add(glint);
  const C = new PerspectiveCamera(30, 1, 1, 2000); C.position.set(0, 0, 170 / (2 * Math.tan(15 * Math.PI / 180))); C.updateProjectionMatrix();
  const col = v => new Color(v || '#111');
  const gs = looks.map(l => {
    const g = new Group(), dark = /^#1{3,6}$/i.test(l.fill || '');
    g.add(new Mesh(G, new MeshPhysicalMaterial({ color: col(l.fill), roughness: dark ? .25 : .32, metalness: .05, clearcoat: 1, clearcoatRoughness: .15, sheen: dark ? 0 : .4, sheenColor: 0x8fd0ff })));
    if (l.stroke) { const o = new Mesh(G, new MeshBasicMaterial({ color: col(l.stroke), side: BackSide })); o.scale.setScalar(1.07); g.add(o) }
    if (l.echo) { const e = new Mesh(G, new MeshStandardMaterial({ color: col(l.echo), roughness: .5 })); e.position.set(4, -5, -9); g.add(e) }
    S.add(g); return g;
  });
  // prepare every look up front, so the first sight of a new bolt doesn't stall
  try { R.compile(S, C) } catch (e) {}
  // j: { i, r: [x, y, z rotation], y: float height, g: [glint x, y] }
  return j => {
    gs.forEach((g, i) => { g.visible = i === j.i });
    const g = gs[j.i]; g.rotation.set(j.r[0], j.r[1], j.r[2]); g.position.y = j.y;
    glint.position.x = j.g[0]; glint.position.y = j.g[1];
    R.render(S, C);
    return canvas;
  };
}

if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  let cv, draw;
  self.onmessage = e => {
    try {
      const m = e.data;
      if (m.size) { cv = new OffscreenCanvas(m.size, m.size); cv.addEventListener('webglcontextlost', () => self.postMessage({ fail: 'context lost' })); draw = engine(cv, m.size, m.looks) }
      const out = m.jobs.map(j => { draw(j); return [j.i, cv.transferToImageBitmap()] });
      self.postMessage({ out }, out.map(o => o[1]));
    } catch (err) { self.postMessage({ fail: String(err && err.message || err) }) }
  };
}
