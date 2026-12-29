// 28.12 (owner): Ґік's face is the cat from the new landing. A living avatar for tyu.js: window.TYUCAT.make(node) puts the cat
// into the round mark (the ears stand out of the circle) and returns { set(state) }.
//   idle   looks around by itself, blinks, twitches an ear, dozes off after a while; watches the mouse when it is near
//   hover  the mouse is on the button: ears up, looks at it          listen  the field is open and empty: looks at the person
//   type   something is being typed: watches the text                think   waits for the answer: looks up, tilts the head
//   answer the answer has come: a nod and a slow blink               sorry   an error: ears down, eyes down
// One WebGL context draws every avatar of the page (nine head poses + a small motion grid, the lids and the ears are made here).
// It rests while nothing shows it. Without WebGL the logo mark simply stays.
(() => {
  if (window.TYUCAT) return;
  const ME = (document.currentScript || {}).src || `${location.origin}/js/tyu-cat.js`;
  const SRC = new URL(`../assets/tyu-cat.webp${new URL(ME).search}`, ME).href;
  const MOTION = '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';
  const W = 800, H = 840, CELL = [232, 244], GAP = 4, NX = 17, NY = 18, UNIT = 1.5;
  const CX = 390, CY = 488, R = 330, VIEW = 1.5;         // the circle in the picture's units; the canvas is VIEW times wider
  const VS = `
attribute vec2 p; attribute vec4 d0,d1,d2,d3; attribute vec2 d4; uniform float w[9]; uniform vec4 pick; uniform vec4 body; uniform vec2 ears; uniform float perk;
varying vec2 c,q,u0,u1,u2,u3;
vec2 d(float i){ if(i<.5)return d0.xy; if(i<1.5)return d0.zw; if(i<2.5)return d1.xy; if(i<3.5)return d1.zw; if(i<4.5)return d2.xy; if(i<5.5)return d2.zw; if(i<6.5)return d3.xy; if(i<7.5)return d3.zw; return d4; }
vec2 turn(vec2 v,float a){ return vec2(v.x*cos(a)-v.y*sin(a),v.x*sin(a)+v.y*cos(a)); }
void main(){
  vec2 m=vec2(0.); for(int i=0;i<9;i++) m+=w[i]*d(float(i));
  c=p; u0=p+d(pick.x); u1=p+d(pick.y); u2=p+d(pick.z); u3=p+d(pick.w); q=p+m;
  float up=smoothstep(215.,90.,p.y), l=up*smoothstep(330.,230.,p.x), r=up*smoothstep(450.,550.,p.x);
  vec2 bl=vec2(185.,205.)+m, br=vec2(600.,205.)+m;
  q=mix(q,bl+turn((q-bl)*vec2(1.,1.+perk),ears.x),l); q=mix(q,br+turn((q-br)*vec2(1.,1.+perk),ears.y),r);
  float k=smoothstep(800.,560.,p.y); vec2 n=vec2(390.,640.);
  q=mix(q,n+turn(q-n,body.x)+body.yz,k); q.y+=(q.y-800.)*body.w*k;
  gl_Position=vec4((q.x-${CX}.)/${(R * VIEW).toFixed(1)},(${CY}.-q.y)/${(R * VIEW).toFixed(1)},0.,1.);
}`;
  const FS = `
precision highp float; varying vec2 c,q,u0,u1,u2,u3; uniform vec4 pick,mixw; uniform vec2 look,lid; uniform sampler2D tex;
const vec2 E0=vec2(268.,381.), E1=vec2(496.,389.), ER=vec2(50.,39.);
vec4 pose(vec2 u,float i){ vec2 h=clamp(u/vec2(${W}.,${H}.),vec2(.002),vec2(.998)); vec2 k=vec2(mod(i,3.),floor(i/3.+.01));
  return texture2D(tex,(k*vec2(${CELL[0] + GAP}.,${CELL[1] + GAP}.)+h*vec2(${CELL[0]}.,${CELL[1]}.))/vec2(${CELL[0] * 3 + GAP * 2}.,${CELL[1] * 3 + GAP * 2}.)); }
float line=0.;
vec2 eye(vec2 e,float b){
  vec2 r=(c-e)/ER; float a=1.-r.x*r.x; vec2 s=look*(1.-smoothstep(.25,1.,length((c-e)/vec2(47.,40.))));
  if(a<=0.||b<.01) return s;
  float y=sqrt(a)*ER.y, t=e.y-y, l=t+b*y*1.8, z=e.y-ER.y*2.6;                      // the skin above the eye is pulled down over it
  if(c.y>z&&c.y<l) s=vec2(0.,c.y-(z+(c.y-z)*(t-z)/(l-z)));
  line=max(line,exp(-pow((c.y-l)/7.,2.))*smoothstep(.0,.25,a)*smoothstep(.1,.5,b)); return s;
}
void main(){
  vec2 s=eye(E0,lid.x)+eye(E1,lid.y);
  vec4 o=pose(u0-s,pick.x)*mixw.x+pose(u1-s,pick.y)*mixw.y+pose(u2-s,pick.z)*mixw.z+pose(u3-s,pick.w)*mixw.w;
  o.rgb=mix(o.rgb,vec3(.13,.09,.07)*o.a,line*.85);
  float rr=length(q-vec2(${CX}.,${CY}.)), m=max(1.-smoothstep(${R}.-9.,${R}.-1.,rr),smoothstep(${CY}.-10.,${CY}.-60.,q.y));
  gl_FragColor=o*m;
}`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let gl = null, cv = null, loc = {}, count = 0, ready = null, raf = 0;
  const cats = new Set();
  const mouse = { x: -1e4, y: -1e4, at: -1e9 };
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; mouse.at = performance.now(); } }, { passive: true });

  const start = () => ready || (ready = (async () => {
    const im = new Image(); im.src = SRC; await im.decode();
    cv = document.createElement('canvas');
    gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: true });
    if (!gl) throw new Error('no webgl');
    cv.addEventListener('webglcontextlost', () => { gl = null; });      // the last picture stays
    const pr = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(([t, s]) => {
      const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
      gl.attachShader(pr, o);
    });
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    gl.useProgram(pr);
    ['w', 'pick', 'mixw', 'body', 'ears', 'perk', 'look', 'lid'].forEach((n) => { loc[n] = gl.getUniformLocation(pr, n); });
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
    const m = Int8Array.from(atob(MOTION), (ch) => ch.charCodeAt(0)), n = NX * NY, a = new Float32Array(n * 20), idx = [];
    for (let j = 0; j < NY; j += 1) for (let i = 0; i < NX; i += 1) {
      const v = j * NX + i, o = v * 20;
      a[o] = W * i / (NX - 1); a[o + 1] = H * j / (NY - 1);
      for (let k = 0; k < 18; k += 1) a[o + 2 + k] = m[((k >> 1) * n + v) * 2 + (k & 1)] * UNIT;
      if (i < NX - 1 && j < NY - 1) idx.push(v, v + 1, v + NX, v + 1, v + NX + 1, v + NX);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
    count = idx.length;
    [['p', 2, 0], ['d0', 4, 8], ['d1', 4, 24], ['d2', 4, 40], ['d3', 4, 56], ['d4', 2, 72]].forEach(([k, s, o]) => {
      const l = gl.getAttribLocation(pr, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 80, o);
    });
    gl.clearColor(0, 0, 0, 0);
  })());

  const paint = (c) => {
    if (!gl) return;
    const px = Math.round(c.canvas.clientWidth * Math.min(devicePixelRatio || 1, 2));
    if (!px) return;
    if (c.canvas.width !== px) { c.canvas.width = px; c.canvas.height = px; }
    if (cv.width !== px) { cv.width = px; cv.height = px; }
    const s = c.now, x = clamp(s.x, -1, 1), y = clamp(s.y, -1, 1), ix = x > 0 ? 1 : 0, iy = y > 0 ? 1 : 0, u = x + 1 - ix, v = y + 1 - iy, i = iy * 3 + ix;
    const pick = [i, i + 1, i + 3, i + 4], mw = [(1 - u) * (1 - v), u * (1 - v), (1 - u) * v, u * v], w = new Float32Array(9);
    pick.forEach((k, n) => { w[k] = mw[n]; });
    gl.viewport(0, 0, px, px); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1fv(loc.w, w); gl.uniform4f(loc.pick, ...pick); gl.uniform4f(loc.mixw, ...mw);
    gl.uniform4f(loc.body, s.tilt, s.dx, s.dy, s.grow); gl.uniform2f(loc.ears, s.el, s.er); gl.uniform1f(loc.perk, s.perk);
    gl.uniform2f(loc.look, s.ex * 13, s.ey * 8); gl.uniform2f(loc.lid, clamp(s.l, 0, 1), clamp(s.r, 0, 1));
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
    const g = c.canvas.getContext('2d'); g.clearRect(0, 0, px, px); g.drawImage(cv, 0, 0);
  };

  // where the state wants the face to be; every value then glides there
  const wish = (c, t) => {
    const s = c.state, a = t - c.since, g = { x: 0, y: 0, tilt: 0, dx: 0, dy: 0, perk: 0, el: 0, er: 0, lid: 0 };
    const r = c.canvas.getBoundingClientRect(), mx = mouse.x - (r.left + r.width / 2), my = mouse.y - (r.top + r.height * .45);
    const near = t - mouse.at < 2500 && Math.hypot(mx, my) < (s === 'idle' ? 300 : 520), soft = (v, k) => v / Math.hypot(v, k) * 1.05;
    const watch = () => { g.x = soft(mx, 90); g.y = soft(my, 90); };
    if (s === 'idle' || s === 'listen') {
      if (near) { watch(); c.awake = t; } else if (t > c.next) {            // looks around: mostly at the person, sometimes aside
        c.next = t + rnd(1800, 4600); const f = Math.random() < .45; c.gx = f ? 0 : rnd(-.85, .85); c.gy = f ? 0 : rnd(-.5, .35); c.gt = Math.random() < .25 ? rnd(-.12, .12) : 0;
      }
      if (!near) { g.x = c.gx; g.y = c.gy; g.tilt = c.gt; }
      if (s === 'listen') { g.perk = .08; if (!near) { g.x *= .5; g.y *= .5; } }
      else if (t - c.awake > 26000) {                                       // dozes, and peeks with one eye now and then: he does not sleep
        g.x = -.1; g.y = .55; g.tilt = .05; g.lid = .96; g.dy = 10; if ((t - c.awake) % 9000 > 7600) g.peek = 1; if (t - c.awake > 60000) c.awake = t;
      }
    } else if (s === 'hover') { watch(); g.perk = .13; g.dy = -10; g.tilt = clamp(mx / 900, -.08, .08); }
    else if (s === 'type') {                                                // the eyes run along the line and jump back, like reading
      const k = (a % 1500) / 1500; g.x = -.55 + 1.05 * Math.min(1, k * 1.15); g.y = .85; g.perk = .05; g.tilt = .03 * Math.sin(a / 900);
    } else if (s === 'think') {
      const side = Math.floor(a / 2300) % 2 ? -1 : 1; g.x = .75 * side; g.y = -.9; g.tilt = .15 * side; g.lid = .18; g.dy = 4 * Math.sin(a / 420);
      g.el = side < 0 ? .16 : 0; g.er = side > 0 ? -.16 : 0;
    } else if (s === 'answer') {
      g.y = a < 260 ? .75 : a < 520 ? -.15 : a < 780 ? .55 : .1; g.perk = .1; if (a > 1000 && a < 2300) g.lid = .97; if (a > 3600) c.api.set(c.rest);
    } else if (s === 'sorry') { g.x = -.25; g.y = .9; g.el = -.34; g.er = .34; g.perk = -.2; g.lid = .35; g.tilt = -.07; if (a > 3800) c.api.set(c.rest); }
const nap = g.lid > .9 && s === 'idle' && !g.peek;                      // the page draws the letters of his purring while he dozes
    if (nap !== c.nap) { c.nap = nap; c.api.node.classList.toggle('is-dozing', nap); }
    return g;
  };
  const step = (c, t, dt) => {
    const g = wish(c, t), s = c.now, v = c.v;
    [['x', 42, 11.5], ['y', 42, 11.5], ['tilt', 40, 10], ['dx', 60, 12], ['dy', 60, 12], ['perk', 90, 12]].forEach(([k, a, b]) => { v[k] = (v[k] || 0) + ((g[k] - s[k]) * a - (v[k] || 0) * b) * dt; s[k] += v[k] * dt; });
    const e = 1 - Math.exp(-dt * 20); s.ex += (clamp(g.x - s.x, -.9, .9) - s.ex) * e; s.ey += (clamp(g.y - s.y, -.9, .9) - s.ey) * e;
    // an ear flicks twice, fast, on its own
    if (t > c.ear) { c.ear = t + rnd(3500, 9000); c.flick = t; c.side = Math.random() < .5; }
    const f = t - c.flick, tw = f < 420 ? Math.sin(f / 420 * Math.PI * 4) * .2 * (1 - f / 420) : 0, k = 1 - Math.exp(-dt * 11);
    s.bl += (g.el - s.bl) * k; s.br += (g.er - s.br) * k; s.el = s.bl + (c.side ? tw : 0); s.er = s.br - (c.side ? 0 : tw);
    // blinks: 0.2 s, sometimes twice
    if (t > c.blink) { c.shut = t; c.blink = t + (Math.random() < .2 ? 330 : rnd(2200, 6000)); }
    const b = (t - c.shut) / 210, bl = b >= 0 && b < 1 ? Math.sin(b * Math.PI) : 0;
    s.lid += (g.lid - s.lid) * (1 - Math.exp(-dt * 7)); s.pk += ((g.peek || 0) - s.pk) * (1 - Math.exp(-dt * 9));
    s.l = Math.max(s.lid, bl); s.r = Math.max(s.lid * (1 - .75 * s.pk), bl * (1 - s.pk));
    s.grow = .008 * Math.sin(t / (c.state === 'idle' ? 900 : 700));        // breathing
  };
  let last = 0;
  const shown = (c) => c.canvas.isConnected && c.canvas.getClientRects().length > 0;
  const loop = (t) => {
    raf = 0;
    const list = [...cats].filter(shown);
    if (!list.length || !gl) return;                                         // the observer starts it again
    raf = requestAnimationFrame(loop);
    if (t - last < 24) return;                                               // about 30 frames a second is enough
    const dt = clamp((t - last) / 1000, .001, .05); last = t;
    list.forEach((c) => { step(c, t, dt); paint(c); });
  };
  const wake = () => { if (!raf && !calm) raf = requestAnimationFrame(loop); };
  const still = (c) => {                                                     // reduced motion: the pose of the state, no movement
    const keep = c.since; c.since = -1500; const g = wish(c, 0); c.since = keep;
    Object.assign(c.now, { x: g.x, y: g.y, tilt: g.tilt, perk: g.perk, el: g.el, er: g.er, l: c.state === 'answer' ? 0 : g.lid, r: c.state === 'answer' ? 0 : g.lid }); paint(c);
  };
  const make = (node) => {
    const canvas = document.createElement('canvas'); canvas.className = 'tyu__cat'; canvas.setAttribute('aria-hidden', 'true');
    const t = performance.now();
    const c = { canvas, state: 'idle', rest: 'idle', since: t, next: t + 900, awake: t, gx: 0, gy: 0, gt: 0, ear: t + 1600, flick: -1e9, side: true, blink: t + 1300, shut: -1e9, v: {},
      now: { x: 0, y: 0, ex: 0, ey: 0, tilt: 0, dx: 0, dy: 0, perk: 0, el: 0, er: 0, bl: 0, br: 0, l: 0, r: 0, lid: 0, pk: 0, grow: 0 } };
    c.api = {
      node, canvas,
      get state() { return c.state; },
      set(s) {
        if (!['answer', 'sorry'].includes(s)) c.rest = s === 'think' ? 'listen' : s;      // the short ones go back to what was before
        if (s === c.state) return;
        c.state = s; c.since = performance.now(); c.awake = c.since; c.next = c.since + 700;
        if (calm) { if (ready) ready.then(() => still(c)).catch(() => {}); } else wake();
      },
    };
    start().then(() => {
      node.appendChild(canvas); node.classList.add('is-cat'); cats.add(c);
      if (calm) { requestAnimationFrame(() => still(c)); if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => still(c)).observe(canvas); return; }
      if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { paint(c); wake(); }).observe(canvas);
      wake();
    }).catch(() => { /* the logo mark stays */ });
    return c.api;
  };
  window.TYUCAT = { make };
})();
