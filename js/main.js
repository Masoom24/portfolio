/* ==========================================================
   Masoom Yadav — Portfolio site script
   Shared by every page: builds the navbar, footer, page
   transitions and background, then runs page-specific bits
   only if that page has the matching elements.
   ========================================================== */
(() => {
  /* ─────────── CONFIG ─────────── */
  // Paste a URL in `live` / `code` to show buttons on the Work page.
  const PROJECT_LINKS = {
    'school-erp': { live: 'https://admin.viditbuzz.com/', code: '' },
    'resuming':   { live: 'https://resuming.io/', code: '' },
    'academy':    { live: 'https://shooting.volvrit.org/', code: '' },
    'bandhan':    { live: 'https://bandhanguru.com/', code: '' },
  };
  const PAGES = [
    { id: 'home',    href: 'index.html',   label: 'Home' },
    { id: 'about',   href: 'about.html',   label: 'About' },
    { id: 'work',    href: 'work.html',    label: 'Work' },
    { id: 'contact', href: 'contact.html', label: 'Contact' },
  ];
  const EMAIL = 'masoomyadav0901@gmail.com';
  const GITHUB = 'https://github.com/Masoom24';
  const LINKEDIN = 'https://www.linkedin.com/in/masoom-yadav/';

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page || 'home';
  const html = document.documentElement;
  const fromTransition = sessionStorage.getItem("pt") === "1";
  sessionStorage.removeItem("pt");

  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    li: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/></svg>',
  };
  const socials = `
    <a class="icon-btn" href="${GITHUB}" target="_blank" rel="noopener" aria-label="GitHub">${ICON.gh}</a>
    <a class="icon-btn" href="${LINKEDIN}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICON.li}</a>
    <a class="icon-btn" href="mailto:${EMAIL}" aria-label="Email">${ICON.mail}</a>`;

  /* ─────────── SHELL: background, cursor, nav, menu, footer, curtain ─────────── */
  document.body.insertAdjacentHTML('afterbegin', `
    <div class="curtain${fromTransition && !reduce ? " cover" : ""}" id="curtain" aria-hidden="true">${'<i></i>'.repeat(5).replace(/<i>/g, (m, o) => `<i style="--i:${o / 7}">`)}</div>
    <div class="curtain-label" id="curtain-label" aria-hidden="true"></div>
    <div class="cursor" id="cursor"></div><div class="cursor-dot" id="cursor-dot"></div>
    <div class="blobs" aria-hidden="true"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div></div>
    <div class="grid-bg" aria-hidden="true"></div>
    <canvas id="net" aria-hidden="true"></canvas>
    <nav class="nav" id="nav" aria-label="Primary">
      <div class="nav-inner">
        <a href="index.html" class="logo" aria-label="Masoom Yadav, home">
          <span class="logo-mark">MY</span>
          <span class="logo-text">Masoom Yadav<small>FULL STACK DEV</small></span>
        </a>
        <ul class="nav-links" id="nav-links">
          <span class="nav-pill" id="nav-pill" aria-hidden="true"></span>
          ${PAGES.map((p, i) => `<li><a href="${p.href}" class="${p.id === page ? 'active' : ''}" ${p.id === page ? 'aria-current="page"' : ''}><span class="n">0${i + 1}</span>${p.label}</a></li>`).join('')}
        </ul>
        <div class="nav-right">
          <span class="nav-status"><span class="pulse"></span>Available <span class="nav-clock" id="nav-clock"></span></span>
          <a href="contact.html" class="btn btn-primary btn-sm" data-magnetic>Hire me ${ICON.arrow}</a>
          <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span><span></span></button>
        </div>
        <div class="nav-progress" id="nav-progress"></div>
      </div>
    </nav>
    <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
      <div class="mm-links">
        ${PAGES.map((p, i) => `<a href="${p.href}" style="--i:${i}" class="${p.id === page ? 'active' : ''}"><small>0${i + 1}</small>${p.label}</a>`).join('')}
      </div>
      <div class="mm-foot">
        <small>Get in touch</small>
        <a href="mailto:${EMAIL}">${EMAIL}</a>
        <div class="mm-social">${socials}</div>
      </div>
    </div>`);

  document.body.insertAdjacentHTML('beforeend', `
    <footer class="site-footer">
      <div class="container">
        <div class="foot-grid">
          <div class="foot-brand">
            <a href="index.html" class="logo"><span class="logo-mark">MY</span><span class="logo-text">Masoom Yadav<small>FULL STACK DEV</small></span></a>
            <p>MERN stack developer building role-based platforms, AI SaaS and real-time web apps. Based in New Delhi, India.</p>
            <div class="socials" style="margin-top:0">${socials}</div>
          </div>
          <div><h4>Pages</h4><ul>${PAGES.map(p => `<li><a href="${p.href}">${p.label}</a></li>`).join('')}</ul></div>
          <div><h4>Work</h4><ul>
            <li><a href="work.html#resuming">Resuming.io</a></li>
            <li><a href="work.html#school-erp">School ERP</a></li>
            <li><a href="work.html#academy">Shooting Academy</a></li>
            <li><a href="work.html#bandhan">Bandhan Guru</a></li>
          </ul></div>
          <div><h4>Contact</h4><ul>
            <li><a href="mailto:${EMAIL}">Email me</a></li>
            <li><a href="tel:+918878588221">+91 88785 88221</a></li>
            <li><a href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a></li>
            <li><a href="${GITHUB}" target="_blank" rel="noopener">GitHub</a></li>
          </ul></div>
        </div>
        <div class="foot-big" aria-hidden="true">Masoom Yadav</div>
        <div class="foot-bottom">
          <p>© ${new Date().getFullYear()} Masoom Yadav. Designed &amp; built from scratch.</p>
          <a href="#" class="to-top" id="to-top" aria-label="Back to top">${ICON.up}</a>
        </div>
      </div>
    </footer>`);

  /* ─────────── PAGE TRANSITIONS ─────────── */
  const curtain = $('#curtain'), cLabel = $('#curtain-label');

  let introResolve;
  const introDone = new Promise(r => (introResolve = r));

  const openCurtain = () => {
    curtain.classList.add('reveal-out');
    html.classList.remove('pt');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      curtain.classList.remove('cover');
      setTimeout(() => { curtain.classList.remove('reveal-out'); introResolve(); }, reduce ? 0 : 450);
    }));
  };

  const isInternal = a => {
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return false;
    const href = a.getAttribute('href') || '';
    if (!href || href.startsWith('#') || /^(mailto|tel|javascript):/i.test(href)) return false;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin && location.protocol !== 'file:') return false;
    if (location.protocol === 'file:' && url.protocol !== 'file:') return false;
    return url.pathname !== location.pathname || !url.hash;
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!isInternal(a) || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const target = a.href;
    const p = PAGES.find(p => new URL(p.href, location.href).pathname === new URL(target).pathname);
    setMenu(false);
    if (reduce) { location.href = target; return; }
    cLabel.textContent = p ? p.label : '';
    curtain.classList.remove('reveal-out');
    curtain.classList.add('cover');
    setTimeout(() => cLabel.classList.add('show'), 250);
    sessionStorage.setItem('pt', '1');
    setTimeout(() => { location.href = target; }, 650);
  });
  // Back/forward cache: never leave the page covered.
  addEventListener('pageshow', e => { if (e.persisted) { cLabel.classList.remove('show'); curtain.classList.remove('cover'); } });

  /* ─────────── PRELOADER (home, first visit per session) ─────────── */
  const runLoader = page === 'home' && !fromTransition && !sessionStorage.getItem('seen') && !reduce;
  sessionStorage.setItem('seen', '1');
  if (runLoader) {
    document.body.insertAdjacentHTML('afterbegin', `
      <div class="loader" id="loader" aria-hidden="true"><div class="loader-inner">
        <div class="loader-name"><span>Masoom</span> <span class="grad-text">Yadav</span></div>
        <div class="loader-bar"><i id="loader-bar"></i></div>
        <div class="loader-count"><span id="loader-count">0</span>%</div>
      </div></div>`);
    curtain.classList.remove('cover');
    html.classList.remove('pt');
    document.body.classList.add('loading');
    const loader = $('#loader'), bar = $('#loader-bar'), cnt = $('#loader-count');
    let p = 0, loaded = document.readyState === 'complete';
    addEventListener('load', () => (loaded = true));
    setTimeout(() => (loaded = true), 2500);
    const tick = () => {
      p = Math.min(100, p + (loaded ? 5 : Math.max(.4, (90 - p) * .04)));
      bar.style.width = p + '%'; cnt.textContent = Math.floor(p);
      if (p < 100) return requestAnimationFrame(tick);
      setTimeout(() => {
        loader.classList.add('done'); document.body.classList.remove('loading');
        introResolve(); setTimeout(() => loader.remove(), 1100);
      }, 200);
    };
    requestAnimationFrame(tick);
  } else if (fromTransition && !reduce) {
    cLabel.textContent = (PAGES.find(p => p.id === page) || {}).label || '';
    cLabel.classList.add('show');
    setTimeout(() => { cLabel.classList.remove('show'); openCurtain(); }, 250);
  } else {
    curtain.classList.remove('cover');
    html.classList.remove('pt');
    introResolve();
  }

  /* ─────────── NAVBAR ─────────── */
  const nav = $('#nav'), prog = $('#nav-progress'), pill = $('#nav-pill'), links = $('#nav-links');
  const movePill = a => {
    if (!a) { pill.style.opacity = 0; return; }
    pill.style.opacity = 1;
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  const activeLink = () => $('a.active', links);
  $$('a', links).forEach(a => a.addEventListener('mouseenter', () => movePill(a)));
  links.addEventListener('mouseleave', () => movePill(activeLink()));
  const placePill = () => { pill.style.transition = 'none'; movePill(activeLink()); pill.offsetWidth; pill.style.transition = ''; };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(placePill);
  addEventListener('resize', placePill);

  const clock = $('#nav-clock');
  const tickClock = () => {
    try { clock.textContent = '· ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata', hour12: false }) + ' IST'; } catch { clock.textContent = ''; }
  };
  tickClock(); setInterval(tickClock, 30000);

  let lastY = scrollY, ticking = false;
  const tl = $('#timeline'), tlFill = $('#tl-fill'), jobs = $$('.job');
  const onScroll = () => {
    const y = scrollY, h = html.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    nav.classList.toggle('scrolled', y > 30);
    const menuOpen = $('#mobile-menu').classList.contains('open');
    if (!menuOpen) nav.classList.toggle('hide', y > lastY && y > 300);
    lastY = y;
    if (tl) {
      const r = tl.getBoundingClientRect(), mid = innerHeight * .6;
      tlFill.style.height = Math.max(0, Math.min(r.height - 16, mid - r.top)) + 'px';
      jobs.forEach(j => j.classList.toggle('lit', j.getBoundingClientRect().top + 28 < mid));
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  $('#to-top').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* mobile menu */
  const burger = $('#burger'), menu = $('#mobile-menu');
  function setMenu(open) {
    burger.classList.toggle('open', open); menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open); menu.setAttribute('aria-hidden', !open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) nav.classList.remove('hide');
  }
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ─────────── TEXT: split words ─────────── */
  $$('[data-split]').forEach(el => {
    let i = 0;
    const wrap = (text, cls) => {
      const frag = document.createDocumentFragment();
      text.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(part));
        const w = document.createElement('span'); w.className = 'w';
        const s = document.createElement('span'); if (cls) s.className = cls;
        s.textContent = part; s.style.setProperty('--i', i++);
        w.appendChild(s); frag.appendChild(w);
      });
      return frag;
    };
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) n.replaceWith(wrap(n.textContent));
      else if (n.nodeType === 1 && n.tagName !== 'BR') {
        if (n.classList.contains('grad-text')) n.replaceWith(wrap(n.textContent, 'grad-text'));
        else if (n.classList.contains('hand')) {
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.style.setProperty('--i', i++);
          n.replaceWith(w); s.appendChild(n); w.appendChild(s);
        } else walk(n);
      }
    });
    walk(el);
  });

  /* ─────────── MARQUEE ─────────── */
  const track = $('#marquee');
  if (track) {
    const techs = ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Redux', 'Zustand', 'Tailwind CSS', 'shadcn/ui', 'MUI', 'Stripe', 'Razorpay', 'LLM APIs', 'JWT · RBAC'];
    const once = techs.map(t => `<span class="marquee-item">${t}</span>`).join('');
    track.innerHTML = once + once;
  }

  /* ─────────── PROJECT LINK BUTTONS ─────────── */
  $$('[data-link]').forEach(el => {
    const l = PROJECT_LINKS[el.dataset.link] || {};
    let h = '';
    if (l.live) h += `<a class="btn btn-primary btn-sm" href="${l.live}" target="_blank" rel="noopener" data-magnetic>Live demo ${ICON.out}</a>`;
    if (l.code) h += `<a class="btn btn-ghost btn-sm" href="${l.code}" target="_blank" rel="noopener" data-magnetic>${ICON.gh} Source</a>`;
    el.innerHTML = h || `<span class="private">${ICON.lock} Private client project</span>`;
  });

  /* ─────────── REVEAL + COUNTERS (start after intro) ─────────── */
  const countUp = root => $$('[data-count]', root).forEach(el => {
    const end = +el.dataset.count, fmt = el.hasAttribute('data-format');
    const t0 = performance.now(), dur = reduce ? 1 : 1800;
    const f = t => {
      const k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = fmt ? v.toLocaleString('en-US') : v;
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  });
  const atsUp = root => $$('.ats-ring', root).forEach(ring => {
    const val = $('b', ring), t0 = performance.now();
    const f = t => {
      const k = Math.min(1, (t - t0) / 1600), v = Math.round(92 * (1 - Math.pow(1 - k, 3)));
      ring.style.setProperty('--p', v); val.textContent = v;
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  });

  introDone.then(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const t = e.target;
      t.classList.add('in'); io.unobserve(t);
      if (t.querySelector('[data-count]')) countUp(t);
      if (t.querySelector('.ats-ring')) atsUp(t);
    }), { threshold: .12, rootMargin: '0px 0px -50px 0px' });
    $$('.reveal, .reveal-l, [data-split]').forEach(el => io.observe(el));
    startTyping();
    if (location.hash) { const t = $(location.hash); if (t) setTimeout(() => t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), 100); }
  });

  /* typed roles */
  function startTyping() {
    const typed = $('#typed');
    if (!typed) return;
    const roles = ['role-based platforms.', 'AI-powered SaaS.', 'real-time apps with Socket.io.', 'scalable REST APIs.', 'fast, SEO-friendly Next.js sites.'];
    if (reduce) { typed.textContent = roles[0]; return; }
    let r = 0, c = 0, del = false;
    const step = () => {
      const word = roles[r];
      typed.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(step, 1600); }
      if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
      c += del ? -1 : 1;
      setTimeout(step, del ? 35 : 70);
    };
    step();
  }

  /* ─────────── CODE CARD TYPING ─────────── */
  const codeEl = $('#code');
  if (codeEl) {
    const tokens = [
      ['c', '// hello world 👋\n'],
      ['k', 'const '], ['v', 'masoom'], ['p', ' = {\n'],
      ['p', '  role: '], ['s', "'Full Stack Developer'"], ['p', ',\n'],
      ['p', '  company: '], ['s', "'Volvrit IT Solution'"], ['p', ',\n'],
      ['p', '  location: '], ['s', "'New Delhi, India'"], ['p', ',\n'],
      ['p', '  experience: '], ['n', '2'], ['p', ', '], ['c', '// years+\n'],
      ['p', '  stack: ['], ['s', "'React'"], ['p', ', '], ['s', "'Next.js'"], ['p', ', '], ['s', "'Node'"], ['p', ',\n          '], ['s', "'Express'"], ['p', ', '], ['s', "'MongoDB'"], ['p', ', '], ['s', "'TS'"], ['p', '],\n'],
      ['p', '  loves: ['], ['s', "'RBAC'"], ['p', ', '], ['s', "'AI'"], ['p', ', '], ['s', "'real-time'"], ['p', '],\n'],
      ['p', '  openToWork: '], ['k', 'true'], ['p', ',\n};\n\n'],
      ['k', 'export default '], ['v', 'masoom'], ['p', ';'],
    ];
    const caret = document.createElement('span'); caret.className = 'caret';
    const add = (cls, txt) => { const s = document.createElement('span'); s.className = 'tk-' + cls; s.textContent = txt; codeEl.insertBefore(s, caret); return s; };
    const codeIO = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      codeIO.disconnect(); codeEl.appendChild(caret);
      if (reduce) return tokens.forEach(([c, t]) => add(c, t));
      let ti = 0, ci = 0, span = null;
      const type = () => {
        if (ti >= tokens.length) return;
        const [cls, txt] = tokens[ti];
        if (!span) span = add(cls, '');
        span.textContent += txt[ci++];
        if (ci >= txt.length) { ti++; ci = 0; span = null; }
        setTimeout(type, txt[ci - 1] === '\n' ? 90 : 18 + Math.random() * 30);
      };
      type();
    }, { threshold: .4 });
    introDone.then(() => codeIO.observe(codeEl));
  }

  /* ─────────── WORK FILTERS ─────────── */
  const filters = $$('.filter');
  if (filters.length) {
    const projects = $$('.project[data-cat]');
    filters.forEach(f => {
      const cat = f.dataset.filter;
      const n = cat === 'all' ? projects.length : projects.filter(p => p.dataset.cat.split(' ').includes(cat)).length;
      f.insertAdjacentHTML('beforeend', `<span>${n}</span>`);
      f.addEventListener('click', () => {
        filters.forEach(x => x.classList.toggle('on', x === f));
        projects.forEach(p => {
          const show = cat === 'all' || p.dataset.cat.split(' ').includes(cat);
          p.classList.toggle('hidden', !show);
          if (show) { p.classList.remove('in'); requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('in'))); }
        });
      });
    });
  }

  /* ─────────── POINTER EFFECTS (desktop) ─────────── */
  if (fine && !reduce) {
    const cur = $('#cursor'), dot = $('#cursor-dot');
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('mousemove', e => { document.body.classList.add('has-cursor'); mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`; });
    const loop = () => { cx += (mx - cx) * .18; cy += (my - cy) * .18; cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`; requestAnimationFrame(loop); };
    loop();
    document.addEventListener('mouseover', e => cur.classList.toggle('hover', !!e.target.closest('a, button, summary, .pill, .tag, [data-tilt]')));

    document.addEventListener('mousemove', e => {
      $$('[data-magnetic]').forEach(b => {
        const r = b.getBoundingClientRect(), x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        b.style.transform = Math.hypot(x, y) < 90 ? `translate(${x * .25}px, ${y * .3}px)` : '';
      });
    });
    $$('[data-tilt]').forEach(w => {
      const v = w.parentElement;
      v.addEventListener('mousemove', e => {
        const r = w.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        w.style.transform = `rotateY(${(px - .5) * 12}deg) rotateX(${(.5 - py) * 10}deg)`;
        w.style.setProperty('--mx', px * 100 + '%'); w.style.setProperty('--my', py * 100 + '%');
      });
      v.addEventListener('mouseleave', () => (w.style.transform = ''));
    });
    $$('[data-spot]').forEach(c => c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
    }));
  }

  /* ─────────── PARTICLE NETWORK ─────────── */
  if (!reduce) {
    const cv = $('#net'), ctx = cv.getContext('2d');
    let W, H, pts = [];
    const mouse = { x: -999, y: -999 }, dpr = Math.min(devicePixelRatio || 1, 2), LINK = 130 * dpr;
    const size = () => {
      W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
      cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
      const n = Math.min(70, Math.floor(innerWidth * innerHeight / 22000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3 * dpr, vy: (Math.random() - .5) * .3 * dpr }));
    };
    size(); addEventListener('resize', size);
    addEventListener('mousemove', e => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; });
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < 150 * dpr && dm > 0) { p.x += (p.x - mouse.x) / dm * .6; p.y += (p.y - mouse.y) / dm * .6; }
      }
      ctx.fillStyle = 'rgba(102,242,194,.55)'; ctx.lineWidth = dpr * .7;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        ctx.beginPath(); ctx.arc(a.x, a.y, 1.3 * dpr, 0, 7); ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) { ctx.strokeStyle = `rgba(108,140,255,${(1 - d / LINK) * .25})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
      }
      document.hidden ? setTimeout(() => requestAnimationFrame(draw), 500) : requestAnimationFrame(draw);
    };
    draw();
  }

  /* ─────────── CONTACT ─────────── */
  $$('[data-copy]').forEach(btn => btn.addEventListener('click', async e => {
    e.preventDefault(); e.stopPropagation();
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copied!'; btn.classList.add('ok');
      setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('ok'); }, 1800);
    } catch { location.href = 'mailto:' + btn.dataset.copy; }
  }));

  const form = $('#contact-form');
  if (form) {
    const note = $('#form-note');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.name.value.trim(), email = form.email.value.trim(), subject = form.subject.value.trim(), msg = form.message.value.trim();
      let ok = true;
      [[form.name, name], [form.email, /^\S+@\S+\.\S+$/.test(email) ? email : ''], [form.message, msg]].forEach(([el, v]) => { el.classList.toggle('err', !v); if (!v) ok = false; });
      if (!ok) { note.textContent = 'Please fill in your name, a valid email and a message.'; note.className = 'form-note bad'; return; }
      const body = `Hi Masoom,\n\n${msg}\n\n— ${name} (${email})`;
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject || 'Hello from your portfolio')}&body=${encodeURIComponent(body)}`;
      note.textContent = 'Opening your email app…'; note.className = 'form-note ok';
    });
  }
})();
