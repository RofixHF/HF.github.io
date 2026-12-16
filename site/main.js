{
const $ = (s, r = document) => r.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- content ---------- */
const tools = ['Google Ads','Meta Ads','TikTok Ads','Snapchat Ads','Shopify','React','Node.js','Express','Flask','MongoDB','WordPress','AWS','Google Cloud','Azure','Firebase','Docker','Python','Git'];

const stats = [
  {v:326, s:'%', l:'<strong>ROAS</strong> on Google Ads for Amassi Shop, Feb to Jul 2024'},
  {v:310, s:'%', l:'<strong>ROAS</strong> running SEA and CRO for The Way Up GmbH, Oct 2023 to Jul 2024'},
  {v:8.86, s:'M', d:2, l:'<strong>Impressions</strong> delivered for Amassi Shop'},
  {v:57.9, s:'K', d:1, l:'<strong>Swipe-ups</strong> on Snapchat for an e-commerce beauty brand'},
];

const cases = [
  {img:'thewayup', tag:'Google Ads · SEA / CRO', t:'The Way Up GmbH', k:'310% ROAS and €79.8K in tracked sales from €30.9K spend.', w:3},
  {img:'amassi', tag:'Google Ads', t:'Amassi Shop', k:'326% ROAS, 8.86M impressions, 148K in tracked sales.', w:3},
  {img:'tikpadel-google', tag:'Google Ads · Sport e-commerce', t:'Tik Padel traffic', k:'57.2K clicks at a 2.58% CTR and 0.20 SAR per click.'},
  {img:'tikpadel-conv', tag:'Google Ads · Conversions', t:'Tik Padel conversions', k:'945 conversions from 485K impressions.'},
  {img:'snap-beauty', tag:'Snapchat Ads · Beauty', t:'Beauty brand launch', k:'2.8M paid impressions and 57.9K swipe-ups.'},
  {w:3, img:'fb-saas', tag:'Meta Ads · SaaS', t:'SaaS acquisition', k:'Multi-campaign Facebook setup tuned for cost per result.'},
  {w:3, img:'us-conv', tag:'Google Ads · US', t:'US conversion campaign', k:'Conversion-focused search campaign for a US client.'},
  {img:'tikpadel-shop', tag:'Shopify build', t:'Tik Padel store', k:'Full e-commerce store setup for a padel retailer.', w:3},
  {img:'mena-store', tag:'Landing page', t:'MENA beauty store', k:'Arabic-first product landing page built to convert.', w:3},
  {w:3, img:'titres', tag:'Website', t:'Titres Services, Belgium', k:'Website for a cleaning services company.'},
  {w:3, img:'afaq', tag:'Website', t:'Afaq Digital LLC', k:'Agency website, designed and built remotely.'},
];

const services = [
  {t:'Performance marketing', c:'#0E6BA8', p:'From business goals to buyer personas to campaigns that scale. Google, Meta, TikTok and Snapchat, set up and optimised for return on ad spend.', tags:['Google Ads','Meta','TikTok','Snapchat','Keyword research','CRO','Tracking']},
  {t:'Web & e-commerce', c:'#A6E1FA', p:'Fast, responsive sites and stores that turn that traffic into orders. Shopify and WordPress when speed matters, React and Node when it needs to be custom.', tags:['Shopify','WordPress','React','Node.js','Express','MongoDB']},
  {t:'Cloud & infrastructure', c:'#3E7BFA', p:'Hosting, DNS, databases and the boring parts that keep everything up. Virtual machines, containers and audits across the big clouds.', tags:['AWS','Google Cloud','Azure','Firebase','Docker','Network audit']},
];

const journey = [
  {y:'2023 – 24', t:'SEA & CRO · The Way Up GmbH', p:'Ran search advertising and conversion optimisation, Oct 2023 to Jul 2024. 310% ROAS.'},
  {y:'2024', t:'Google Ads · Amassi Shop', p:'Managed Google Ads from Feb to Jul 2024. 326% ROAS on 8.86M impressions.'},
  {y:'2022', t:'Tik Padel · ads and store', p:'Google traffic and conversion campaigns plus the Shopify store for a padel retailer.'},
  {y:'2022', t:'Snapchat, Meta and new builds', p:'Beauty-brand Snapchat launch, SaaS campaigns on Meta, and websites for clients in Germany and Belgium.'},
  {y:'2021', t:'Health campaigns', p:'Paid campaigns for COVID-19 testing services.'},
  {y:'2020', t:'US conversion campaign', p:'Google Ads conversion campaign for a client in the US.'},
  {y:'2019', t:'TikTok for e-commerce', p:'First paid social campaigns, selling e-commerce products on TikTok.'},
];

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

/* ---------- render ---------- */
$('#tools').innerHTML = [...tools, ...tools].map(t => `<span>${esc(t)}</span>`).join('');
$('#stats').innerHTML = stats.map((s, i) => `<div class="stat reveal" style="transition-delay:${i * 90}ms"><b data-v="${s.v}" data-s="${s.s}" data-d="${s.d || 0}">0${s.s}</b><p>${s.l}</p></div>`).join('');
$('#cases').innerHTML = cases.map((c, i) => `<button class="card reveal ${c.w === 3 ? 'w3' : ''}" data-i="${i}" style="transition-delay:${(i % 3) * 80}ms"><div class="shot"><img src="assets/work/${c.img}.webp" alt="${esc(c.t)} dashboard screenshot" loading="lazy"></div><div class="meta"><span class="tag">${esc(c.tag)}</span><h3>${esc(c.t)}</h3><p class="k">${esc(c.k)}</p></div></button>`).join('');
$('#svc').innerHTML = services.map((s, i) => `<article class="s reveal" style="transition-delay:${i * 100}ms"><span class="n">${i + 1}</span><h3>${esc(s.t)}</h3><p>${esc(s.p)}</p><ul>${s.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul><i class="glow" style="background:${s.c}"></i></article>`).join('');
$('#tl').innerHTML = journey.map(j => `<li class="reveal"><time>${esc(j.y)}</time><div><h3>${esc(j.t)}</h3><p>${esc(j.p)}</p></div></li>`).join('');
$('#certs').innerHTML = certs.map(c => `<li class="reveal"><a href="${esc(c.u)}" target="_blank" rel="noopener"><span>${esc(c.t)}<small>${esc(c.o)}</small></span><span class="arr">↗</span></a></li>`).join('');
$('#yr').textContent = new Date().getFullYear();

/* split headline letters */
const h1 = $('.split');
h1.setAttribute('aria-label', h1.textContent);
h1.innerHTML = h1.textContent.split(' ').map((w, wi) => `<span style="display:inline-block;white-space:nowrap">${[...w].map((ch, i) => `<span class="ch" aria-hidden="true" style="transition-delay:${200 + (wi * 6 + i) * 45}ms">${esc(ch)}</span>`).join('')}</span>`).join(' ');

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
  const lines = ['grow brands with paid media', 'build the stores they sell on', 'turn ad spend into revenue', 'ship the cloud underneath'];
  let li = 0, ci = lines[0].length, del = true;
  const step = () => {
    const s = lines[li];
    if (del) { ci--; if (ci <= 0) { del = false; li = (li + 1) % lines.length; } }
    else { ci++; if (ci >= lines[li].length) { del = true; el.textContent = lines[li]; return setTimeout(step, 2200); } }
    el.textContent = lines[li].slice(0, Math.max(ci, 0)) || '​';
    setTimeout(step, del ? 28 : 55);
  };
  if (!reduce) { const wait = () => bangAt < Infinity ? setTimeout(step, 3400) : setTimeout(wait, 200); wait(); }
}

/* ---------- reveal + counters ---------- */
{
  const count = b => {
    const v = +b.dataset.v, s = b.dataset.s, d = +b.dataset.d, t0 = performance.now(), dur = 1600;
    const f = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 4; b.textContent = (v * e).toFixed(d) + s; if (k < 1) requestAnimationFrame(f); };
    if (reduce) b.textContent = v.toFixed(d) + s; else requestAnimationFrame(f);
  };
  const revIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    const b = e.target.querySelector('b[data-v]'); if (b) count(b);
    revIO.unobserve(e.target);
  }), {threshold: .15, rootMargin: '0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(el => revIO.observe(el));
}

/* ---------- header + active nav ---------- */
{
  const hd = $('#top'), links = [...document.querySelectorAll('nav a')];
  const onScroll = () => hd.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, {passive: true}); onScroll();
  const spyIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), {rootMargin: '-45% 0px -50% 0px'});
  document.querySelectorAll('main section[id]').forEach(s => spyIO.observe(s));
}

/* ---------- cursor, magnetic buttons, card tilt ---------- */
const mouse = {x: innerWidth / 2, y: innerHeight / 2, nx: 0, ny: 0};
const fine = matchMedia('(pointer:fine)').matches;
{
  const cur = $('#cur'), ring = $('#ring');
  let rx = mouse.x, ry = mouse.y;
  addEventListener('pointermove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    mouse.nx = e.clientX / innerWidth * 2 - 1; mouse.ny = e.clientY / innerHeight * 2 - 1;
    cur.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
  }, {passive: true});
  const loop = () => { rx += (mouse.x - rx) * .18; ry += (mouse.y - ry) * .18; ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`; requestAnimationFrame(loop); };
  if (fine) loop();
  document.addEventListener('pointerover', e => ring.classList.toggle('big', !!e.target.closest('a,button')));

  if (!reduce && fine) {
    document.querySelectorAll('.mag').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
    document.querySelectorAll('.card').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.transform = `perspective(900px) rotateY(${(x - .5) * 8}deg) rotateX(${(.5 - y) * 8}deg)`;
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }
}

/* ---------- lightbox ---------- */
{
  const lb = $('#lb');
  $('#cases').addEventListener('click', e => {
    const c = e.target.closest('.card'); if (!c) return;
    const d = cases[+c.dataset.i];
    const im = lb.querySelector('img');
    im.src = `assets/work/${d.img}.webp`; im.alt = d.t;
    lb.querySelector('p').textContent = `${d.t} · ${d.k}`;
    lb.showModal();
  });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.x')) lb.close(); });
}

/* ---------- copy email + toast ---------- */
const mail = $('#mailBtn').textContent.trim();
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2200); };
const copyMail = async () => { try { await navigator.clipboard.writeText(mail); toast('Email copied'); } catch { toast(mail); } };
$('#copyMail').addEventListener('click', copyMail);

/* ---------- command palette ---------- */
{
  const pal = $('#pal'), inp = $('#palIn'), list = $('#palList');
  const go = id => () => document.getElementById(id).scrollIntoView({behavior: reduce ? 'auto' : 'smooth'});
  const open = u => () => { location.href = u; };
  const cmds = [
    {t:'See selected work', h:'Section', f:go('work')},
    {t:'Results in numbers', h:'Section', f:go('proof')},
    {t:'Services', h:'Section', f:go('services')},
    {t:'Journey and certifications', h:'Section', f:go('journey')},
    {t:'Contact', h:'Section', f:go('contact')},
    {t:'Copy email address', h:'Action', f:copyMail},
    {t:'Open LinkedIn', h:'Link', f:open('https://www.linkedin.com/in/HamzaFakhir/')},
    {t:'Open GitHub', h:'Link', f:open('https://github.com/RofixHF')},
    {t:'Open Instagram', h:'Link', f:open('https://www.instagram.com/_hamza.hf/')},
    {t:'Back to top', h:'Section', f:go('home')},
  ];
  let sel = 0, shown = cmds;
  const draw = () => {
    const q = inp.value.trim().toLowerCase();
    shown = cmds.filter(c => c.t.toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    list.innerHTML = shown.map((c, i) => `<li role="option" data-i="${i}" aria-selected="${i === sel}">${esc(c.t)}<small>${esc(c.h)}</small></li>`).join('') || '<li>No matches</li>';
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
    uniform float t, asp, sc, burst, grow; uniform vec2 m;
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
      gl_Position = vec4(s + vec2(${o.ox.toFixed(2)}, ${o.oy.toFixed(2)}), 0.0, 1.0);
      gl_PointSize = (1.0 + (1.0 - life) * 2.6) * (2.6 / z) * ${o.ps.toFixed(1)};
      a = (1.0 - life) * smoothstep(0.0, 0.06, life) * ${o.al.toFixed(2)};
      vec3 hot = vec3(0.93, 0.98, 1.0), fire = vec3(0.65, 0.88, 0.98), ice = vec3(0.12, 0.42, 0.85);
      col = mix(mix(hot, fire, smoothstep(0.0, 0.3, life)), ice, smoothstep(0.25, 0.9, life));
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
  const U = n => gl.getUniformLocation(pr, n);
  const ut = U('t'), ua = U('asp'), us = U('sc'), um = U('m'), ub = U('burst'), ug = U('grow');
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
  let w = 1, h = 1, vis = true, running = false, mx = 0, my = 0;
  const size = () => { const dpr = Math.min(devicePixelRatio, 1.75); w = canvas.width = Math.max(1, canvas.clientWidth * dpr); h = canvas.height = Math.max(1, canvas.clientHeight * dpr); gl.viewport(0, 0, w, h); if (reduce) frame(performance.now()); };
  const t0 = performance.now();
  function frame(now) {
    running = false;
    const t = reduce ? 30 : (now - t0) / 1000 + 12;
    mx += (mouse.nx - mx) * .04; my += (mouse.ny - my) * .04;
    const r = canvas.getBoundingClientRect();
    const burst = o.scroll ? Math.min(1, Math.max(0, -r.top / r.height)) : 0;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(ut, t); gl.uniform1f(ua, w / h); gl.uniform1f(us, o.sc * (w / h < 1 ? .75 : 1)); gl.uniform2f(um, mx, my); gl.uniform1f(ub, burst);
    let grow = 1;
    if (o.scroll && !reduce) { const k = (now - bangAt) / 1800; grow = k <= 0 ? 0.03 : k >= 1 ? 1 : (1 - (1 - k) ** 4) * (1 + 0.35 * Math.sin(k * Math.PI)); }
    gl.uniform1f(ug, grow);
    gl.drawArrays(gl.POINTS, 0, N);
    if (vis && !reduce) { running = true; requestAnimationFrame(frame); }
  }
  const sizeRO = new ResizeObserver(size); sizeRO.observe(canvas); size();
  const visIO = new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !running) { running = true; requestAnimationFrame(frame); } }); visIO.observe(canvas);
}
const small = innerWidth < 700;
nova($('#nova'), {n: small ? 9000 : 22000, sc: 1.05, ox: small ? 0 : .38, oy: small ? .3 : .12, ps: 2.2, al: .55, scroll: true});
nova($('#nova2'), {n: small ? 5000 : 12000, sc: 1.3, ox: 0, oy: 0, ps: 1.8, al: .32});
}
