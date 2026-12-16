{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer:fine)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }};

/* remove the old site's cached service worker for returning visitors */
if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister())).catch(() => {});

/* ---------- language-independent content ---------- */
const tools = ['Google Ads','Meta Ads','TikTok Ads','Snapchat Ads','Shopify','React','Node.js','Express','Flask','MongoDB','WordPress','AWS','Google Cloud','Azure','Firebase','Docker','Python','Git'];
const stats = [{v:326, s:'%'}, {v:310, s:'%'}, {v:8.86, s:'M', d:2}, {v:57.9, s:'K', d:1}];
const cases = ['thewayup','amassi','tikpadel-google','tikpadel-conv','snap-beauty','fb-saas','us-conv','tikpadel-shop','mena-store','titres','afaq'];
const wide = new Set([0, 1, 5, 6, 7, 8, 9, 10]);
const services = [
  {c:'#0E6BA8', tags:['Google Ads','Meta','TikTok','Snapchat','Keyword research','CRO','Tracking']},
  {c:'#A6E1FA', tags:['Shopify','WordPress','React','Node.js','Express','MongoDB']},
  {c:'#3E7BFA', tags:['AWS','Google Cloud','Azure','Firebase','Docker','Network audit']},
];
const years = ['2023 – 24','2024','2022','2022','2021','2020','2019'];
const certs = [
  {t:'Meta Certified Digital Marketing Associate', o:'Meta', u:'https://www.credly.com/badges/c7525f6f-9687-4b6f-823d-bbaefcf522b0/public_url'},
  {t:'Google Ads', o:'Google', u:'https://skillshop.exceedlms.com/student/award/H3YPTEDWf8oHC7iJkefktM95'},
  {t:'Snapchat Essentials for Advertising', o:'Snapchat', u:'https://focus.snapchat.com/student/award/n168wZBa1DLRptWrsXEiJxCQ'},
  {t:'Social Media Marketing', o:'Meta · Coursera', u:'https://coursera.org/verify/professional-cert/LFZJPS5EUPTZ'},
  {t:'Google IT Automation with Python', o:'Google · Coursera', u:'https://www.coursera.org/account/accomplishments/specialization/certificate/FPBZAZPACNXL'},
  {t:'Full Stack Development', o:'HKUST · Coursera', u:'https://www.coursera.org/account/accomplishments/certificate/NRANJA66Y2YA'},
  {t:'Front-End Web UI Frameworks', o:'HKUST · Coursera', u:'https://www.coursera.org/account/accomplishments/certificate/FCS2YFAT74BP'},
  {t:'Blockchain', o:'University at Buffalo', u:'https://www.coursera.org/account/accomplishments/specialization/certificate/FPBZAZPACNXL'},
  {t:'English for Career Development', o:'University of Pennsylvania', u:'https://www.coursera.org/account/accomplishments/certificate/UEK2J37UTADM'},
];
const LANGS = Object.keys(I18N);
let lang = (() => {
  const saved = store.get('hf-lang');
  if (saved && I18N[saved]) return saved;
  for (const l of navigator.languages || [navigator.language || 'en']) { const k = l.slice(0, 2).toLowerCase(); if (I18N[k]) return k; }
  return 'en';
})();
let L = I18N[lang];
const fmt = (v, d) => new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : lang, {minimumFractionDigits: d, maximumFractionDigits: d}).format(v);

/* ---------- render ---------- */
$('#tools').innerHTML = [...tools, ...tools].map(t => `<span>${esc(t)}</span>`).join('');
$('#certs').innerHTML = certs.map(c => `<li class="reveal"><a href="${esc(c.u)}" target="_blank" rel="noopener"><span>${esc(c.t)}<small>${esc(c.o)}</small></span><span class="arr">↗</span></a></li>`).join('');
$('#yr').textContent = new Date().getFullYear();

let rotReset = () => {};
function render(first) {
  L = I18N[lang];
  const root = document.documentElement;
  root.lang = lang; root.dir = L.dir;
  $$('[data-i]').forEach(el => { const v = L[el.dataset.i]; if (v == null) return; if (el.dataset.i === 'eduP') el.innerHTML = v; else el.textContent = v; });
  $$('[data-ip]').forEach(el => { el.placeholder = L[el.dataset.ip]; });
  if (!fine) $('#playHint').textContent = L.hintTouch;
  $('#langCode').textContent = lang.toUpperCase();
  $('#langMenu').innerHTML = LANGS.map(k => `<li role="none"><button role="menuitemradio" aria-checked="${k === lang}" data-l="${k}" lang="${k}">${esc(I18N[k].name)}</button></li>`).join('');
  const done = first ? '' : ' in';
  $('#stats').innerHTML = stats.map((s, i) => `<div class="stat reveal${done}" style="transition-delay:${i * 90}ms"><b data-n="${i}">${first ? fmt(0, s.d || 0) : fmt(s.v, s.d || 0)}${s.s}</b><p>${L.stats[i]}</p></div>`).join('');
  $('#cases').innerHTML = cases.map((img, i) => { const [tag, t, k] = L.cases[i]; return `<button class="card reveal${done} ${wide.has(i) ? 'w3' : ''}" data-i="${i}" style="transition-delay:${(i % 3) * 80}ms"><div class="shot"><img src="assets/work/${img}.webp" alt="${esc(t)}" loading="lazy"></div><div class="meta"><span class="tag">${esc(tag)}</span><h3>${esc(t)}</h3><p class="k">${esc(k)}</p></div></button>`; }).join('');
  $('#svc').innerHTML = services.map((s, i) => `<article class="s reveal${done}" style="transition-delay:${i * 100}ms"><span class="n">${i + 1}</span><h3>${esc(L.services[i][0])}</h3><p>${esc(L.services[i][1])}</p><ul>${s.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul><i class="glow" style="background:${s.c}"></i></article>`).join('');
  $('#tl').innerHTML = years.map((y, i) => `<li class="reveal${done}"><time>${esc(y)}</time><div><h3>${esc(L.journey[i][0])}</h3><p>${esc(L.journey[i][1])}</p></div></li>`).join('');
  if (!first) rotReset();
}

/* split headline letters */
{
  const h1 = $('.split');
  h1.setAttribute('aria-label', h1.textContent);
  h1.innerHTML = h1.textContent.split(' ').map((w, wi) => `<span class="word">${[...w].map((ch, i) => `<span class="ch" aria-hidden="true" style="transition-delay:${200 + (wi * 6 + i) * 45}ms">${esc(ch)}</span>`).join('')}</span>`).join(' ');
}

/* ---------- intro: logo, signature, then the bang ---------- */
let bangAt = Infinity;
{
  const intro = $('#intro'), n = $('#loadNum');
  let seen = false; try { seen = !!sessionStorage.getItem('hf-intro'); } catch {}
  if (seen) document.body.classList.add('quick');
  const dur = seen ? 1000 : 2700, t0 = performance.now();
  const bang = () => {
    if (bangAt < Infinity) return;
    n.textContent = '100'; intro.style.setProperty('--p', '100%');
    document.body.classList.add('bang');
    bangAt = performance.now() + 380;
    setTimeout(() => document.body.classList.add('ready'), reduce ? 0 : 700);
    try { sessionStorage.setItem('hf-intro', '1'); } catch {}
  };
  if (reduce) bang();
  else {
    const tick = now => {
      if (bangAt < Infinity) return;
      const k = Math.min(1, (now - t0) / dur), p = 100 * (1 - (1 - k) ** 3);
      n.textContent = Math.floor(p); intro.style.setProperty('--p', p + '%');
      if (k >= 1) bang(); else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    $('#skip').addEventListener('click', bang);
    addEventListener('keydown', bang, {once: true});
  }
}

/* ---------- typing rotator ---------- */
{
  const el = $('#rot');
  let li = 0, ci = 0, del = true, timer = 0;
  const step = () => {
    const lines = L.rot;
    if (del) { ci--; if (ci <= 0) { del = false; li = (li + 1) % lines.length; } }
    else { ci++; if (ci >= [...lines[li]].length) { del = true; el.textContent = lines[li]; timer = setTimeout(step, 2200); return; } }
    el.textContent = [...lines[li]].slice(0, Math.max(ci, 0)).join('') || '​';
    timer = setTimeout(step, del ? 24 : 50);
  };
  rotReset = () => {
    clearTimeout(timer); li = 0; ci = [...L.rot[0]].length; del = true; el.textContent = L.rot[0];
    if (reduce) return;
    const wait = () => { timer = bangAt < Infinity ? setTimeout(step, 3400) : setTimeout(wait, 200); };
    wait();
  };
}

render(true);
rotReset();

/* ---------- reveal + counters ---------- */
{
  const count = b => {
    const s = stats[+b.dataset.n], d = s.d || 0, t0 = performance.now(), dur = 1600;
    const f = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 4; b.textContent = fmt(s.v * e, d) + s.s; if (k < 1) requestAnimationFrame(f); };
    if (reduce) b.textContent = fmt(s.v, d) + s.s; else requestAnimationFrame(f);
  };
  const revIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    const b = e.target.querySelector('b[data-n]'); if (b) count(b);
    revIO.unobserve(e.target);
  }), {threshold: .15, rootMargin: '0px 0px -40px 0px'});
  $$('.reveal').forEach(el => revIO.observe(el));
}

/* ---------- header + active nav ---------- */
{
  const hd = $('#top'), links = $$('nav > a');
  const onScroll = () => hd.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, {passive: true}); onScroll();
  const spyIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), {rootMargin: '-45% 0px -50% 0px'});
  $$('main section[id]').forEach(s => spyIO.observe(s));
}

/* ---------- language menu ---------- */
const setLang = k => { if (!I18N[k] || k === lang) return; lang = k; store.set('hf-lang', k); render(false); };
{
  const btn = $('#langBtn'), menu = $('#langMenu');
  const toggle = open => { menu.hidden = !open; btn.setAttribute('aria-expanded', open); if (open) menu.querySelector('[aria-checked=true]')?.focus(); };
  btn.addEventListener('click', e => { e.stopPropagation(); toggle(menu.hidden); });
  menu.addEventListener('click', e => { const b = e.target.closest('button[data-l]'); if (!b) return; setLang(b.dataset.l); toggle(false); btn.focus(); });
  menu.addEventListener('keydown', e => {
    const items = $$('button', menu), i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { items[(i + 1) % items.length].focus(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { items[(i - 1 + items.length) % items.length].focus(); e.preventDefault(); }
    if (e.key === 'Escape') { toggle(false); btn.focus(); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.lang')) toggle(false); });
}

/* ---------- play with the star: hover repels, hold collapses, release explodes ---------- */
const play = {hold: 0, down: false, held: 0, shockAt: -1e9, shockX: 0, shockY: 0, power: 0, warp: 0, hov: 0, px: 9, py: 9, over: false};
{
  const hero = $('#home'), hint = $('#playHint');
  const pos = e => { const r = hero.getBoundingClientRect(); play.px = (e.clientX - r.left) / r.width * 2 - 1; play.py = 1 - (e.clientY - r.top) / r.height * 2; };
  const release = () => {
    if (!play.down) return;
    play.down = false;
    play.power = Math.min(1, (performance.now() - play.held) / 1400) * .85 + .15;
    play.shockAt = performance.now(); play.shockX = play.px; play.shockY = play.py;
    play.warp = play.power;
    hero.classList.remove('charging');
  };
  hero.addEventListener('pointermove', e => { pos(e); play.over = true; });
  hero.addEventListener('pointerleave', () => { play.over = false; release(); });
  hero.addEventListener('pointerdown', e => {
    if (reduce || e.button > 0 || e.target.closest('a,button,.lede,.kicker')) return;
    pos(e); play.down = true; play.held = performance.now(); play.over = true;
    hero.classList.add('charging'); hint.classList.add('gone');
    if (e.pointerType !== 'mouse') e.preventDefault();
  });
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  hero.addEventListener('contextmenu', e => { if (play.down) e.preventDefault(); });
}

/* ---------- cursor, magnetic buttons, card tilt ---------- */
const mouse = {x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0};
{
  const cur = $('#cur'), ring = $('#ring');
  let rx = mouse.x, ry = mouse.y;
  addEventListener('pointermove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.nx = e.clientX / innerWidth * 2 - 1; mouse.ny = e.clientY / innerHeight * 2 - 1;
    cur.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
  }, {passive: true});
  const loop = () => { rx += (mouse.x - rx) * .18; ry += (mouse.y - ry) * .18; ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${1 + play.hold * 1.6})`; requestAnimationFrame(loop); };
  if (fine) loop();
  document.addEventListener('pointerover', e => ring.classList.toggle('big', !!e.target.closest('a,button')));

  if (!reduce && fine) {
    $$('.mag').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    const grid = $('#cases');
    grid.addEventListener('pointermove', e => {
      const c = e.target.closest('.card'); if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = `perspective(900px) rotateY(${(x - .5) * 8}deg) rotateX(${(.5 - y) * 8}deg)`;
      c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
    });
    grid.addEventListener('pointerout', e => { const c = e.target.closest('.card'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
  }
}

/* ---------- lightbox ---------- */
{
  const lb = $('#lb');
  $('#cases').addEventListener('click', e => {
    const c = e.target.closest('.card'); if (!c) return;
    const i = +c.dataset.i, [, t, k] = L.cases[i];
    const im = lb.querySelector('img');
    im.src = `assets/work/${cases[i]}.webp`; im.alt = t;
    lb.querySelector('p').textContent = `${t} · ${k}`;
    lb.showModal();
  });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.x')) lb.close(); });
}

/* ---------- copy email + toast ---------- */
const mail = $('#mailBtn').textContent.trim();
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2200); };
const copyMail = async () => { try { await navigator.clipboard.writeText(mail); toast(L.copied); } catch { toast(mail); } };
$('#copyMail').addEventListener('click', copyMail);

/* ---------- command palette ---------- */
{
  const pal = $('#pal'), inp = $('#palIn'), list = $('#palList'), help = $('#palHelp');
  const go = id => () => document.getElementById(id).scrollIntoView({behavior: reduce ? 'auto' : 'smooth'});
  const open = u => () => { location.href = u; };
  const nextLang = () => setLang(LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length]);
  const acts = [['s', go('work')], ['s', go('proof')], ['s', go('services')], ['s', go('journey')], ['s', go('contact')], ['a', copyMail],
    ['l', open('https://www.linkedin.com/in/HamzaFakhir/')], ['l', open('https://github.com/RofixHF')], ['l', open('https://www.instagram.com/_hamza.hf/')], ['s', go('home')], ['a', nextLang]];
  let sel = 0, shown = [];
  const draw = () => {
    const q = inp.value.trim().toLowerCase();
    const all = acts.map(([k, f], i) => ({t: L.cmds[i], en: I18N.en.cmds[i], h: L.kinds[k], f}));
    shown = all.filter(c => c.t.toLowerCase().includes(q) || c.en.toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    list.innerHTML = shown.map((c, i) => `<li role="option" data-i="${i}" aria-selected="${i === sel}">${esc(c.t)}<small>${esc(c.h)}</small></li>`).join('') || `<li>${esc(L.palNone)}</li>`;
    help.textContent = L.palHelp;
  };
  const run = i => { const c = shown[i]; if (!c) return; pal.close(); c.f(); };
  const show = () => { inp.value = ''; sel = 0; draw(); pal.showModal(); inp.focus(); };
  $('#kbtn').addEventListener('click', show);
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (pal.open) pal.close(); else show(); } });
  inp.addEventListener('input', () => { sel = 0; draw(); });
  inp.addEventListener('keydown', e => {
    if (!shown.length) return;
    if (e.key === 'ArrowDown') { sel = (sel + 1) % shown.length; draw(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = (sel - 1 + shown.length) % shown.length; draw(); e.preventDefault(); }
    if (e.key === 'Enter') run(sel);
  });
  list.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) run(+li.dataset.i); });
  pal.addEventListener('click', e => { if (e.target === pal) pal.close(); });
}

/* ---------- WebGL supernova ---------- */
function nova(canvas, o) {
  const gl = canvas.getContext('webgl', {alpha: true, antialias: false});
  if (!gl) return;
  const N = o.n;
  const vs = `
    attribute vec3 d; attribute vec3 r;
    uniform float t, asp, sc, burst, grow, hold, hov, sage, spow;
    uniform vec2 m, off, mp, sp;
    varying float a; varying vec3 col;
    mat2 rot(float x){return mat2(cos(x),-sin(x),sin(x),cos(x));}
    void main(){
      float life = fract(t * r.x * 0.06 + r.y);
      float shell = r.z;
      float rad = (0.05 + pow(life, 0.55) * (0.9 + shell * 1.4)) * sc * grow * (1.0 + burst * 0.8);
      vec3 p = d * rad;
      p.y *= 0.82;
      p.xz = rot(t * 0.05 + m.x * 0.35) * p.xz;
      p.yz = rot(0.35 + m.y * 0.25) * p.yz;
      float z = p.z + 2.6;
      vec2 s = p.xy / z * 2.2;
      s.x /= asp;
      vec2 pos = s + off;
      vec2 q = pos - mp; float dd = length(vec2(q.x * asp, q.y));
      pos += normalize(q + 1e-4) * 0.10 * hov * (1.0 - hold) * exp(-dd * dd / 0.035);
      float pull = hold * (0.75 + 0.25 * r.y);
      pos = mix(pos, mp + rot(hold * 5.0 * (1.2 - min(dd, 1.2)) + r.y * 6.28 * hold) * q * (0.05 + 0.08 * r.z), pull);
      vec2 qs = pos - sp; float ds = length(vec2(qs.x * asp, qs.y));
      float ring = sage * 1.5;
      pos += normalize(qs + 1e-4) * spow * 0.32 * exp(-pow((ds - ring) * 5.0, 2.0)) * exp(-sage * 1.3);
      gl_Position = vec4(pos, 0.0, 1.0);
      gl_PointSize = (1.0 + (1.0 - life) * 2.6) * (2.6 / z) * ${o.ps.toFixed(1)} * (1.0 + hold * 0.6);
      a = (1.0 - life) * smoothstep(0.0, 0.06, life) * ${o.al.toFixed(2)} * (1.0 + hold * 1.2);
      vec3 hot = vec3(0.93, 0.98, 1.0), fire = vec3(0.65, 0.88, 0.98), ice = vec3(0.12, 0.42, 0.85);
      col = mix(mix(hot, fire, smoothstep(0.0, 0.3, life)), ice, smoothstep(0.25, 0.9, life) * (1.0 - hold * 0.8));
    }`;
  const fs = `precision mediump float; varying float a; varying vec3 col;
    void main(){ vec2 c = gl_PointCoord - 0.5; float f = smoothstep(0.5, 0.0, length(c)); if (f < 0.01) discard; gl_FragColor = vec4(col * f * a, f * a); }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const D = new Float32Array(N * 3), R = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, q = Math.sqrt(1 - u * u);
    const jet = Math.random() < 0.12;
    D.set(jet ? [q * Math.cos(th) * .25, u > 0 ? 1 : -1, q * Math.sin(th) * .25] : [q * Math.cos(th), u * (Math.random() < .5 ? .35 : 1), q * Math.sin(th)], i * 3);
    R.set([0.5 + Math.random() * 1.5, Math.random(), Math.random() ** 2], i * 3);
  }
  const buf = (arr, name) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0); };
  buf(D, 'd'); buf(R, 'r');
  const U = {}; ['t','asp','sc','burst','grow','hold','hov','sage','spow','m','off','mp','sp'].forEach(n => { U[n] = gl.getUniformLocation(pr, n); });
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
  let w = 1, h = 1, vis = true, running = false, mx = 0, my = 0, last = performance.now(), simT = 12, kick = 0;
  const size = () => { const dpr = Math.min(devicePixelRatio, 1.75); w = canvas.width = Math.max(1, canvas.clientWidth * dpr); h = canvas.height = Math.max(1, canvas.clientHeight * dpr); gl.viewport(0, 0, w, h); if (reduce) frame(performance.now()); };
  function frame(now) {
    running = false;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    mx += (mouse.nx - mx) * .04; my += (mouse.ny - my) * .04;
    const P = o.play ? play : null;
    if (P) {
      P.hold += ((P.down ? 1 : 0) - P.hold) * (P.down ? .045 : .25);
      P.hov += ((P.over && fine ? 1 : 0) - P.hov) * .08;
      if (P.warp > .001) { kick = Math.max(kick, P.warp); P.warp = 0; }
      kick *= .965;
    }
    simT += reduce ? 0 : dt * (1 + kick * 6);
    const t = reduce ? 30 : simT;
    const r = canvas.getBoundingClientRect();
    const burst = o.scroll ? Math.min(1, Math.max(0, -r.top / r.height)) : 0;
    const rtl = document.documentElement.dir === 'rtl';
    const narrow = w / h < 1;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.t, t); gl.uniform1f(U.asp, w / h); gl.uniform1f(U.sc, o.sc * (narrow ? .75 : 1)); gl.uniform2f(U.m, mx, my); gl.uniform1f(U.burst, burst);
    gl.uniform2f(U.off, narrow ? 0 : o.ox * (rtl ? -1 : 1), narrow && o.play ? .3 : o.oy);
    let grow = 1;
    if (o.scroll && !reduce) { const k = (now - bangAt) / 1800; grow = k <= 0 ? 0.03 : k >= 1 ? 1 : (1 - (1 - k) ** 4) * (1 + 0.35 * Math.sin(k * Math.PI)); }
    gl.uniform1f(U.grow, grow * (1 + kick * .45));
    gl.uniform1f(U.hold, P ? P.hold : 0); gl.uniform1f(U.hov, P ? P.hov : 0);
    gl.uniform2f(U.mp, P ? P.px : 9, P ? P.py : 9);
    gl.uniform2f(U.sp, P ? P.shockX : 9, P ? P.shockY : 9);
    gl.uniform1f(U.sage, P ? (now - P.shockAt) / 1000 : 99); gl.uniform1f(U.spow, P ? P.power : 0);
    gl.drawArrays(gl.POINTS, 0, N);
    if (vis && !reduce) { running = true; requestAnimationFrame(frame); }
  }
  const sizeRO = new ResizeObserver(size); sizeRO.observe(canvas); size();
  const visIO = new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }); visIO.observe(canvas);
}
const small = innerWidth < 700;
nova($('#nova'), {n: small ? 9000 : 22000, sc: 1.05, ox: .44, oy: .05, ps: 2.2, al: .55, scroll: true, play: true});
nova($('#nova2'), {n: small ? 5000 : 12000, sc: 1.3, ox: 0, oy: 0, ps: 1.8, al: .32});
}
