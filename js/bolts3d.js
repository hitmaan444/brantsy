// Every BRANTSY lightning bolt on the page as a real 3D bolt.
// One WebGL canvas over the page draws all of them, each on top of its flat SVG,
// so the layout, scroll animation and sliding boxes stay as they are.
// Bolts float, catch a blue glint and tilt with the mouse; on phones a finger drag
// on a hero bolt tilts them, and on iPhone a tap on a hero bolt asks to use motion.
// If 3D can't run, the flat bolts stay. Add ?b3d to the address to see a status line.
const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const svgs = [...document.querySelectorAll('svg.bolt')];
// Phones: no extra smoothing pass, fewer pixels and at most 60 frames a second, so scrolling stays smooth
const mob = matchMedia('(hover:none),(max-width:899px)').matches;
if (!rm && svgs.length) mob ? phones() : start();

async function start() {
  try {
    const T = await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js');
    const R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    R.outputColorSpace = T.SRGBColorSpace;
    R.setClearColor(0x000000, 0);
    R.autoClear = false;
    const cv = R.domElement;
    cv.id = 'b3d';
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); off('context lost') });
    cv.setAttribute('aria-hidden', 'true');

    // shared bolt shape (same outline as the SVG), centred
    const P = [[38, 2], [6, 56], [26, 56], [16, 98], [54, 38], [33, 38]], sh = new T.Shape();
    P.forEach(([x, y], i) => i ? sh.lineTo(x - 30, 50 - y) : sh.moveTo(x - 30, 50 - y));
    sh.closePath();
    const G = new T.ExtrudeGeometry(sh, { depth: 9, bevelEnabled: true, bevelThickness: 2.2, bevelSize: 1.6, bevelSegments: 3 });
    G.center();

    const S = new T.Scene();
    S.add(new T.AmbientLight(0xffffff, .75));
    const key = new T.DirectionalLight(0xffffff, 2.2); key.position.set(40, 60, 90); S.add(key);
    const glint = new T.PointLight(0x8fd0ff, 900, 0, 1.6); glint.position.set(-40, 20, 60); S.add(glint);
    const C = new T.PerspectiveCamera(30, 1, 1, 2000);
    const TAN = Math.tan(15 * Math.PI / 180);

    const col = v => new T.Color(v || '#111');
    const bolts = svgs.map((el, i) => {
      const paths = el.querySelectorAll('path'), main = paths[paths.length - 1];
      const fill = main.getAttribute('fill'), stroke = main.getAttribute('stroke');
      const g = new T.Group(); g.visible = false; S.add(g);
      const dark = /^#1{3,6}$/i.test(fill || '');
      g.add(new T.Mesh(G, new T.MeshPhysicalMaterial({
        color: col(fill), roughness: dark ? .25 : .32, metalness: .05, clearcoat: 1, clearcoatRoughness: .15,
        sheen: dark ? 0 : .4, sheenColor: 0x8fd0ff
      })));
      if (stroke) { const o = new T.Mesh(G, new T.MeshBasicMaterial({ color: col(stroke), side: T.BackSide })); o.scale.setScalar(1.07); g.add(o) }
      if (paths.length > 1) { const e = new T.Mesh(G, new T.MeshStandardMaterial({ color: col(paths[0].getAttribute('fill')), roughness: .5 })); e.position.set(4, -5, -9); g.add(e) }
      return {
        el, g, z: +el.dataset.z || 1, ph: i * 1.7,
        clip: el.closest('.door') || el.closest('.st') || document.documentElement,
        host: el.closest('[data-s]')
      };
    });

    // computers: one canvas covers the window
    document.body.appendChild(cv);
    // bolt heights only change with the window size, so read them here and not on every frame
    const size = () => { R.setSize(innerWidth, innerHeight); for (const b of bolts) b.oh = parseFloat(getComputedStyle(b.el).height) || 0 };
    size(); addEventListener('resize', size); addEventListener('load', size);

    // tilt: mouse on computers, finger drag or phone motion on phones
    let tx = 0, ty = 0, rx = 0, ry = 0;
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = (e.clientY / innerHeight - .5) * .9; ty = (e.clientX / innerWidth - .5) * 1.3 } }, { passive: true });
    const hero = svgs.filter(el => el.closest('#hero'));
    let sx = 0, sy = 0;
    hero.forEach(el => {
      el.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY });
      el.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' && e.buttons) { ty = (e.clientX - sx) / 60; tx = (e.clientY - sy) / 80 } }, { passive: true });
    });
    const tilt = e => { if (e.gamma == null) return; ty = Math.max(-1, Math.min(1, e.gamma / 30)); tx = Math.max(-.8, Math.min(.8, (e.beta - 45) / 40)) };
    const DOE = window.DeviceOrientationEvent;
    if (DOE && typeof DOE.requestPermission === 'function') { // iPhone: ask only when a hero bolt is tapped
      let asked = false;
      hero.forEach(el => el.addEventListener('click', () => {
        if (asked) return; asked = true;
        DOE.requestPermission().then(r => { if (r === 'granted') addEventListener('deviceorientation', tilt) }).catch(() => {});
      }));
    } else if (DOE && matchMedia('(pointer: coarse)').matches) addEventListener('deviceorientation', tilt);

    const t0 = performance.now();
    let raf = 0, last = 0, empty = false;
    const off = err => { cancelAnimationFrame(raf); cv.remove(); document.documentElement.classList.remove('has3d'); say('3D off: ' + (err && err.message || err)) };
    function loop(now) {
      raf = 0;
      if (document.hidden) return;
      if (now - last < 15) { raf = requestAnimationFrame(loop); return }
      last = now;
      try { draw(now) } catch (err) { off(err); return }
      raf = requestAnimationFrame(loop);
    }
    function draw(now) {
      const t = (now - t0) / 1000, W = innerWidth, H = innerHeight;
      rx += (tx - rx) * .08; ry += (ty - ry) * .08;
      glint.position.x = -40 + Math.sin(t * .8) * 70; glint.position.y = 20 + Math.cos(t * .6) * 30;
      const seen = [];
      for (const b of bolts) { const r = b.el.getBoundingClientRect(), oh = b.oh; if (oh && !(r.bottom < -oh || r.top > H + oh || r.right < -oh || r.left > W + oh)) seen.push([b, r]) }
      if (!seen.length && empty) return; // nothing on screen and already cleared
      empty = !seen.length;
      R.setScissorTest(false); R.clear();
      R.setScissorTest(true);
      for (const [b, r] of seen) {
        const oh = b.oh;
        if (!oh || r.bottom < -oh || r.top > H + oh || r.right < -oh || r.left > W + oh) continue;
        const cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
        const side = oh * b.z * 1.7;
        // clip to the box or stage the bolt lives in
        const c = b.clip.getBoundingClientRect();
        const L = Math.max(cx - side / 2, c.left, 0), Rt = Math.min(cx + side / 2, c.right, W);
        const Tp = Math.max(cy - side / 2, c.top, 0), Bt = Math.min(cy + side / 2, c.bottom, H);
        if (Rt <= L || Bt <= Tp) continue;
        // the SVG's own CSS rotation
        const m = getComputedStyle(b.el).transform; let ang = 0;
        if (m && m !== 'none') { const v = m.match(/-?[\d.e]+/g).map(Number); ang = Math.atan2(v[1], v[0]) }
        const p = b.host && b.host.__p || 0;
        const q = t + b.ph;
        b.g.visible = true;
        b.g.rotation.set(rx + Math.sin(q * .9) * .08, ry + Math.sin(q * .6) * .25 + p * 1.2, -ang + Math.sin(q * .7) * .05);
        b.g.position.y = Math.sin(q * 1.3) * 2.5;
        // camera framing: 100 bolt units = the SVG's height on screen
        const units = 170; // side = 1.7 x the bolt's drawn height
        C.aspect = 1; C.position.set(0, 0, units / (2 * TAN)); C.updateProjectionMatrix();
        R.setViewport(cx - side / 2, H - (cy + side / 2), side, side);
        R.setScissor(L, H - Bt, Rt - L, Bt - Tp);
        R.render(S, C);
        b.g.visible = false;
      }
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf) raf = requestAnimationFrame(loop) });
    raf = requestAnimationFrame(loop);
    document.documentElement.classList.add('has3d');
    say('3D on: ' + bolts.length + ' bolts');
  } catch (err) {
    document.getElementById('b3d')?.remove();
    document.documentElement.classList.remove('has3d');
    say('3D off: ' + (err && err.message || err));
  }
}

// Phones: each bolt gets its own small canvas in the page, in the bolt's own place, so it scrolls
// with the page by itself and floats 30 times a second. js/bolt-engine.js draws the pictures in the
// background, so the page never waits for 3D; the flat bolt stays until its first picture is ready.
function phones() {
  const N = 448, ENGINE = '/js/bolt-engine.js?v=1'; // N: pixels of each bolt picture
  const st = document.createElement('style');
  // the canvas is 1.7 times the bolt's height, square, centred on the bolt's own box
  st.textContent = 'canvas.b3{--s:calc(var(--w,80px)*2.8333*var(--z,1));width:var(--s);height:var(--s);margin:calc((var(--s) - var(--w,80px)*1.6667)/-2) calc((var(--s) - var(--w,80px))/-2)}#hero canvas.b3{pointer-events:auto;touch-action:pan-y;cursor:grab}';
  document.head.appendChild(st);
  const items = svgs.map((el, i) => {
    const paths = el.querySelectorAll('path'), main = paths[paths.length - 1];
    return { i, el, ph: i * 1.7, host: el.closest('[data-s]'), seen: false,
      look: { fill: main.getAttribute('fill'), stroke: main.getAttribute('stroke'), echo: paths.length > 1 ? paths[0].getAttribute('fill') : '' } };
  });
  const canvas = it => { const c = document.createElement('canvas'); c.width = c.height = N; c.setAttribute('aria-hidden', 'true'); c.setAttribute('class', it.el.getAttribute('class') + ' b3'); c.style.setProperty('--z', +it.el.dataset.z || 1); return c };
  const io = new IntersectionObserver(es => { for (const e of es) { const it = items.find(i => i.c === e.target || i.el === e.target); if (it) it.seen = e.isIntersecting } go() }, { rootMargin: '80px' });
  const lead = items.find(i => i.el.matches('#hero .bolt'));
  const put = (it, paint) => {
    if (it.c) return paint(it);
    it.c = canvas(it); paint(it);
    it.el.after(it.c); io.unobserve(it.el); it.el.style.display = 'none'; io.observe(it.c);
    if (window.BRmotion) BRmotion();
    if (it === lead) grab();
  };
  let tx = 0, ty = 0, rx = 0, ry = 0;
  const DOE = window.DeviceOrientationEvent, ask = DOE && typeof DOE.requestPermission === 'function';
  const tilt = e => { if (e.gamma == null) return; ty = Math.max(-1, Math.min(1, e.gamma / 30)); tx = Math.max(-.8, Math.min(.8, (e.beta - 45) / 40)) };
  if (lead && DOE && !ask) addEventListener('deviceorientation', tilt);
  function grab() {
    let sx = 0, sy = 0; const c = lead.c;
    c.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY });
    c.addEventListener('pointermove', e => { if (e.buttons) { ty = (e.clientX - sx) / 60; tx = (e.clientY - sy) / 80 } }, { passive: true });
    if (ask) c.addEventListener('click', () => DOE.requestPermission().then(r => { if (r === 'granted') addEventListener('deviceorientation', tilt) }).catch(() => {}), { once: true });
  }
  let raf = 0, last = 0, busy = false, send = null, first = true;
  const t0 = performance.now();
  const go = () => { if (send && !raf && !busy && !document.hidden && items.some(i => i.seen)) raf = requestAnimationFrame(loop) };
  document.addEventListener('visibilitychange', go);
  function loop(now) {
    raf = 0;
    if (document.hidden) return;
    if (now - last < 32) { raf = requestAnimationFrame(loop); return }
    last = now;
    const t = (now - t0) / 1000, jobs = [];
    rx += (tx - rx) * .15; ry += (ty - ry) * .15;
    for (const it of items) {
      if (!it.seen && it.c) continue; // off screen: rests, once it has its first picture
      const p = it.host && it.host.__p || 0, q = t + it.ph;
      jobs.push({ i: it.i, r: [rx + Math.sin(q * .9) * .08, ry + Math.sin(q * .6) * .25 + p * 1.2, Math.sin(q * .7) * .05], y: Math.sin(q * 1.3) * 2.5, g: [-40 + Math.sin(t * .8) * 70, 20 + Math.cos(t * .6) * 30] });
    }
    if (jobs.length) { busy = true; send(jobs) }
  }
  function background() {
    if (typeof OffscreenCanvas === 'undefined' || !('ImageBitmapRenderingContext' in window)) return onPage('no background 3D');
    let w; try { w = new Worker(ENGINE, { type: 'module' }) } catch (e) { return onPage(e.message) }
    let done = false; const fail = m => { if (done) return; done = true; w.terminate(); onPage(m) };
    let alive = false; setTimeout(() => { if (!alive && !document.hidden && busy) fail('no answer') }, 10000);
    w.onerror = e => { e.preventDefault && e.preventDefault(); fail('worker error') };
    w.onmessage = e => {
      if (done) return;
      if (e.data.fail) return fail(e.data.fail);
      for (const [i, bmp] of e.data.out) put(items[i], it => { (it.b = it.b || it.c.getContext('bitmaprenderer')).transferFromImageBitmap(bmp) });
      alive = true; busy = false; go();
    };
    send = jobs => { w.postMessage(first ? { size: N, looks: items.map(i => i.look), jobs } : { jobs }); first = false };
    say('3D on (phone): ' + items.length + ' bolts'); go();
  }
  // Older browsers: draw on the page itself, as before
  async function onPage(why) {
    send = null; busy = false;
    try {
      const m = await import(ENGINE), draw = m.engine(document.createElement('canvas'), N, items.map(i => i.look));
      items.forEach(it => { if (it.c) { const c = canvas(it); it.c.replaceWith(c); io.unobserve(it.c); it.c = c; it.b = null; io.observe(c); if (it === lead) grab() } });
      send = jobs => { for (const j of jobs) { const src = draw(j); put(items[j.i], it => { const x = it.x = it.x || it.c.getContext('2d'); x.clearRect(0, 0, N, N); x.drawImage(src, 0, 0) }) } busy = false; go() };
      say('3D on (phone page, ' + why + ')'); go();
    } catch (err) { say('3D off: ' + (err && err.message || err)) }
  }
  items.forEach(it => io.observe(it.el));
  // Start after the page itself is ready, so 3D never delays it
  const begin = () => (window.requestIdleCallback || (f => setTimeout(f, 200)))(background, { timeout: 1500 });
  if (document.readyState === 'complete') begin(); else addEventListener('load', begin);
}

function say(m) {
  if (!/[?&]b3d/.test(location.search)) return;
  const d = document.createElement('p');
  d.textContent = m; d.setAttribute('role', 'status');
  d.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99;background:#111;color:#fff;padding:6px 10px;font:14px monospace';
  document.body.appendChild(d);
}
