(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- projects ----------
  const projects = [
    { title: 'Mneti: ISP & Wi-Fi Billing', cat: 'data', status: 'ACTIVE',
      img: 'assets/mneti.png',
      short: 'Multi-tenant billing and network automation for Wi-Fi and internet providers in Kenya.',
      desc: 'A multi-tenant SaaS where each ISP or hotspot business gets its own isolated workspace, enforced by PostgreSQL row-level security. It covers customers, hotspot and PPPoE packages, printable vouchers, invoices and a payments ledger, and billing automation that renews, cuts off and reconnects customers on its own. A MikroTik RouterOS adapter, built on its own API client with certificate pinning, pushes speed profiles, PPPoE logins and hotspot limits to the router; it is tested on RouterOS 7 and 6 virtual routers with real clients. Customers buy hotspot time through M-Pesa STK push, paid straight to the business\'s own till. FastAPI, Celery and Redis on the backend, Next.js on the frontend. The source code is private; the GitHub link opens a public overview.',
      tags: ['FastAPI', 'Next.js', 'PostgreSQL', 'MikroTik', 'M-Pesa'],
      github: 'https://github.com/mahaba254002/mneti-showcase' },
    { title: 'Skynet: School Management System', cat: 'data', status: 'ACTIVE',
      img: 'assets/skynet.png',
      short: 'Multi-tenant platform for schools, colleges and universities in Kenya.',
      desc: 'A multi-tenant learning and school management system used by students, teachers, institution admins and platform admins, each with role-checked access on the server. It covers classes and staff, attendance with timetable-aware lateness rules, marks, grading and marksheets, coursework, quizzes and file submissions, parent SMS through Africa\'s Talking, and M-Pesa subscription billing. React frontend on Cloudflare Workers, FastAPI on Render, PostgreSQL on Neon, files on Cloudflare R2.',
      tags: ['React', 'FastAPI', 'PostgreSQL', 'Cloudflare', 'M-Pesa'],
      live: 'https://skynet.mahaba955.workers.dev/',
      github: 'https://github.com/mahaba254002/Learning-Management-System' },
    { title: 'Networking & Security Labs', cat: 'security', status: 'ACTIVE',
      img: 'assets/networking.svg',
      short: 'Documented labs: VLANs, OSPF, ACLs, NAT, SSH hardening, Nmap and Wireshark.',
      desc: 'A series of hands-on networking and security labs. Each lab has a topology, an addressing table, full Cisco IOS configurations, verification steps and troubleshooting notes. Topics: subnetting, VLANs and inter-VLAN routing, DHCP and DNS, static and OSPF routing, ACLs, NAT and PAT, SSH device hardening, Nmap reconnaissance in an isolated lab, and Wireshark traffic analysis.',
      tags: ['Cisco IOS', 'Packet Tracer', 'OSPF', 'ACLs', 'Nmap', 'Wireshark'],
      github: 'https://github.com/mahaba254002/networking-security-labs' },
    { title: 'QuantBench', cat: 'ai', status: 'ACTIVE',
      img: 'assets/quantbench.svg',
      short: 'Research workbench to generate, backtest and track quantitative trading signals.',
      desc: 'A local research workbench for quantitative trading signals. It generates candidate signals, runs simulations, checks them against quality and correlation rules, and tracks each one from idea to submission. FastAPI backend, React frontend, and machine learning models that predict which ideas are worth testing.',
      tags: ['Python', 'FastAPI', 'React', 'Machine Learning'],
      github: 'https://github.com/mahaba254002/QuantBench' },
    { title: 'African Credit Scoring', cat: 'ai', status: 'DONE',
      img: 'assets/credit-scoring.svg',
      short: 'Predicts loan default for borrowers in Kenya and Ghana who have no formal credit history.',
      desc: 'A cross-country machine learning pipeline that predicts loan default in African micro-lending markets, built for a Zindi competition. It handles extreme class imbalance and uses more than 40 engineered features covering repayment timing, loan finances and macroeconomic conditions, with LightGBM and XGBoost models.',
      tags: ['LightGBM', 'XGBoost', 'scikit-learn', 'Feature Engineering'],
      github: 'https://github.com/mahaba254002/African-Credit-Scoring' },
    { title: 'Funded Masters Finder', cat: 'data', status: 'ACTIVE',
      img: 'assets/scholarships.svg',
      short: 'Searchable directory of fully funded master\'s scholarships open to Kenyan applicants.',
      desc: 'A single-page directory of more than 120 fully funded master\'s scholarships for the 2027 intake. Each entry shows the deadline, what the award covers, the English test rule and the official link, with filters by region, country, funder and status and a deadline timeline.',
      tags: ['JavaScript', 'HTML', 'CSS'],
      live: 'https://mahaba254002.github.io/scholarships/',
      github: 'https://github.com/mahaba254002/scholarships' },
    { title: 'RasaVision: Malaysian Food Recognition', cat: 'ai', status: 'DONE',
      img: 'assets/malaysianFood.webp', video: 'assets/Demo_Malaysian_Food_Detection.mp4',
      short: 'Recognises 17 traditional Malaysian dishes in real time with YOLO.',
      desc: 'A food recognition system that identifies 17 traditional Malaysian dishes in real time. It uses YOLO object detection models trained on a Roboflow dataset, for fast and accurate classification.',
      tags: ['YOLOv11', 'YOLOv12', 'PyTorch', 'Roboflow', 'Python'],
      github: 'https://github.com/mahaba254002/rasavision-food-recognition' },
    { title: 'Automated Data Entry System', cat: 'data', status: 'DONE',
      img: 'assets/qaf.webp', video: 'assets/QA_evaluation.mp4',
      short: 'Reads Excel data, cleans it and fills it into a client platform automatically.',
      desc: 'An automation that fetches data from Excel sheets, cleans and reshapes it, and fills it into the client platform. It removes repetitive manual input, reduces errors and speeds up the workflow.',
      tags: ['Automation', 'Python', 'Data Wrangling'] },
    { title: 'Watchify: AI Movie Recommendation', cat: 'ai', status: 'DONE',
      img: 'assets/movieRec.webp', video: 'assets/movie-recommendation.mp4',
      short: 'Full-stack movie recommender using content-based filtering.',
      desc: 'A full-stack recommendation platform. A Next.js and TypeScript frontend talks to a FastAPI backend that computes cosine similarity across plots, genres and cast with scikit-learn and pandas. Features real-time search and a responsive interface.',
      tags: ['Next.js', 'FastAPI', 'scikit-learn', 'pandas'],
      github: 'https://github.com/mahaba254002/Movie-Recommendation-System' },
    { title: 'European Real Estate Dashboard', cat: 'data', status: 'DONE',
      img: 'assets/realEstate.webp',
      short: 'Multi-page Power BI analysis with Random Forest price drivers.',
      desc: 'A multi-page Power BI dashboard for the European real estate market: listings, regional price per square metre and rental yields. Includes a Random Forest model to find the main price drivers.',
      tags: ['Power BI', 'Data Modeling', 'Random Forest'],
      github: 'https://github.com/mahaba254002/FP36-Real-Estate-Challenge-Data-Analytics' },
    { title: 'Sales Performance Dashboard', cat: 'data', status: 'DONE',
      img: 'assets/dashboard.webp',
      short: 'Power BI dashboard tracking retail sales KPIs and trends.',
      desc: 'A Power BI sales dashboard with a 360-degree view of retail performance. A star-schema model links products, customers, geography and time to track KPIs and trends.',
      tags: ['Power BI', 'DAX', 'Power Query', 'Star Schema'],
      github: 'https://github.com/mahaba254002/Sales-Dashboard-Power-BI' },
  ];
  const catName = { security: 'networking & security', ai: 'ai & ml', data: 'data & bi' };

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const grid = $('#pgrid');
  projects.forEach((p, i) => {
    const card = el('button', 'pcard reveal'); card.type = 'button'; card.dataset.cat = p.cat; card.dataset.i = i;
    card.setAttribute('aria-label', `Open ${p.title}`);
    const media = el('div', 'pcard__media');
    const img = el('img'); img.src = p.img; img.alt = ''; img.loading = 'lazy'; media.append(img);
    if (p.video) {
      const v = el('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.src = p.video; media.append(v);
      media.append(el('span', 'pcard__play', '▶ DEMO'));
      card.addEventListener('mouseenter', () => { if (reduce) return; v.play().then(() => card.classList.add('is-playing')).catch(() => {}); });
      card.addEventListener('mouseleave', () => { v.pause(); card.classList.remove('is-playing'); });
    }
    const st = el('span', 'pcard__status', '● ' + p.status); st.style.color = p.status === 'ACTIVE' ? 'var(--green)' : 'var(--cyan)'; media.append(st);
    const body = el('div', 'pcard__body');
    body.append(el('h3', '', p.title), el('p', '', p.short));
    const chips = el('div', 'chips'); p.tags.slice(0, 3).forEach(t => chips.append(el('span', '', t))); body.append(chips);
    card.append(media, body);
    card.addEventListener('click', () => openModal(p));
    grid.append(card);
  });

  // filters
  $$('.chip[data-filter]').forEach(b => b.addEventListener('click', () => {
    $$('.chip[data-filter]').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.filter;
    $$('.pcard').forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
  }));

  // modal
  const modal = $('#modal'); let lastFocus = null;
  function openModal(p) {
    lastFocus = document.activeElement;
    const m = $('#mMedia'); m.replaceChildren();
    if (p.video) {
      const v = el('video'); v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.poster = p.img; v.src = p.video;
      v.setAttribute('controlsList', 'nodownload'); m.append(v);
    } else { const i = el('img'); i.src = p.img; i.alt = p.title; m.append(i); }
    $('#mCat').textContent = '// ' + catName[p.cat];
    $('#mTitle').textContent = p.title;
    $('#mDesc').textContent = p.desc;
    const t = $('#mTags'); t.replaceChildren(...p.tags.map(x => el('span', '', x)));
    const l = $('#mLinks'); l.replaceChildren();
    if (p.live) { const a = el('a', 'btn btn--fill', 'open_live_site ↗'); a.href = p.live; a.target = '_blank'; a.rel = 'noopener'; l.append(a); }
    if (p.github) { const a = el('a', 'btn btn--fill', 'view_on_github ↗'); a.href = p.github; a.target = '_blank'; a.rel = 'noopener'; l.append(a); }
    modal.hidden = false; document.body.style.overflow = 'hidden'; $('#mClose').focus();
  }
  function closeModal() {
    modal.hidden = true; document.body.style.overflow = ''; $('#mMedia').replaceChildren(); lastFocus?.focus();
  }
  $('#mClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  // ---------- terminal typing ----------
  const P = '<span class="g">mahaba@kali</span>:<span class="c">~</span>$ ';
  const lines = [
    [P, 'whoami'], ['', 'Bakari Salim Mahaba'],
    [P, 'cat focus.txt'],
    ['', '<span class="m">[+]</span> networking : VLANs, OSPF, ACLs, NAT'],
    ['', '<span class="m">[+]</span> security   : Nmap, Wireshark, hardening'],
    ['', '<span class="m">[+]</span> cloud      : AWS, Azure, Linux'],
    ['', '<span class="m">[+]</span> data &amp; ai  : Python, ML, SQL'],
    [P, 'nmap -sV career'],
    ['', '<span class="d">PORT     STATE  SERVICE</span>'],
    ['', '443/tcp  <span class="g">open</span>   opportunities'],
  ];
  const term = $('#term');
  const done = () => { term.insertAdjacentHTML('beforeend', P + '<span class="cursor"></span>'); };
  if (reduce) { term.innerHTML = lines.map(([p, t]) => p + t).join('\n') + '\n'; done(); }
  else {
    let li = 0;
    const next = () => {
      if (li >= lines.length) return done();
      const [p, t] = lines[li++];
      if (!p) { term.insertAdjacentHTML('beforeend', t + '\n'); return setTimeout(next, 120); }
      term.insertAdjacentHTML('beforeend', p);
      const span = el('span'); term.append(span); let k = 0;
      const type = () => { if (k < t.length) { span.textContent += t[k++]; setTimeout(type, 45); } else { term.append('\n'); setTimeout(next, 280); } };
      type();
    };
    setTimeout(next, 500);
  }

  // ---------- counters + reveal ----------
  $$('.sec, .stats, .paper').forEach(s => s.classList.add('reveal'));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    $$('[data-count]', e.target).forEach(n => {
      const to = +n.dataset.count; let v = 0;
      const step = () => { v++; n.textContent = String(v).padStart(2, '0'); if (v < to) setTimeout(step, 90); };
      if (!n.dataset.done) { n.dataset.done = 1; reduce ? n.textContent = String(to).padStart(2, '0') : step(); }
    });
    io.unobserve(e.target);
  }), { threshold: .12 });
  $$('.reveal').forEach(n => io.observe(n));

  // ---------- nav ----------
  const nav = $('#nav'); let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY; nav.classList.toggle('is-hidden', y > lastY && y > 200); lastY = y;
  }, { passive: true });
  const links = $$('.nav__links a');
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => secObs.observe(s));
  const tog = $('#navToggle'), menu = $('#navLinks');
  tog.addEventListener('click', () => { const o = menu.classList.toggle('is-open'); tog.setAttribute('aria-expanded', o); });
  links.forEach(a => a.addEventListener('click', () => { menu.classList.remove('is-open'); tog.setAttribute('aria-expanded', false); }));

  // ---------- theme ----------
  const root = document.documentElement, tbtn = $('#themeBtn');
  const syncBtn = () => tbtn.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
  syncBtn();
  tbtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next; syncBtn();
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  const toTop = $('#toTop');
  addEventListener('scroll', () => { toTop.hidden = scrollY < 600; }, { passive: true });
  toTop.addEventListener('click', () => scrollTo({ top: 0 }));

  $('#year').textContent = new Date().getFullYear();
})();
