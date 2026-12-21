(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- projects ----------
  const projects = [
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
  const catName = { security: 'Networking and security', ai: 'AI and ML', data: 'Data and BI' };
  const PLAY = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l11-7Z"/></svg>';

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const grid = $('#pgrid');
  projects.forEach(p => {
    const card = el('button', 'pcard'); card.type = 'button'; card.dataset.cat = p.cat;
    card.setAttribute('aria-label', `Open ${p.title}`);
    const media = el('div', 'pcard__media');
    const img = el('img'); img.src = p.img; img.alt = ''; img.loading = 'lazy'; media.append(img);
    if (p.video) {
      const v = el('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.src = p.video; media.append(v);
      const tag = el('span', 'pcard__demo'); tag.insertAdjacentHTML('beforeend', PLAY); tag.append('Demo'); media.append(tag);
      card.addEventListener('mouseenter', () => { if (reduce) return; v.play().then(() => card.classList.add('is-playing')).catch(() => {}); });
      card.addEventListener('mouseleave', () => { v.pause(); card.classList.remove('is-playing'); });
    }
    const active = p.status === 'ACTIVE';
    const body = el('div', 'pcard__body');
    const meta = el('p', 'pcard__meta');
    meta.append(el('span', active ? 'dot on' : 'dot'), (active ? 'In progress' : 'Complete') + ' · ' + catName[p.cat]);
    body.append(meta, el('h3', '', p.title), el('p', '', p.short), el('p', 'tags', p.tags.slice(0, 3).join(' · ')));
    card.append(media, body);
    card.addEventListener('click', () => openModal(p));
    grid.append(card);
  });

  // filters
  $$('.chip[data-filter]').forEach(b => b.addEventListener('click', () => {
    $$('.chip[data-filter]').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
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
    $('#mCat').textContent = catName[p.cat];
    $('#mTitle').textContent = p.title;
    $('#mDesc').textContent = p.desc;
    $('#mTags').textContent = p.tags.join(' · ');
    const l = $('#mLinks'); l.replaceChildren();
    if (p.github) { const a = el('a', 'btn btn--primary', 'View on GitHub ↗'); a.href = p.github; a.target = '_blank'; a.rel = 'noopener'; l.append(a); }
    modal.hidden = false; document.body.style.overflow = 'hidden'; $('#mClose').focus();
  }
  function closeModal() {
    modal.hidden = true; document.body.style.overflow = ''; $('#mMedia').replaceChildren(); lastFocus?.focus();
  }
  $('#mClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  // ---------- terminal: real config from networking-security-labs, lab 03, Configurations/R2.txt ----------
  const P = '<span class="p">R2#</span> ';
  const lines = [
    [P, 'show running-config | section router ospf'],
    ['', '<span class="k">router ospf</span> 1'],
    ['', ' <span class="k">router-id</span> <span class="v">2.2.2.2</span>'],
    ['', ' <span class="k">passive-interface</span> GigabitEthernet0/2'],
    ['', ' <span class="k">network</span> <span class="v">10.0.12.0 0.0.0.3</span> area 0'],
    ['', ' <span class="k">network</span> <span class="v">10.0.23.0 0.0.0.3</span> area 0'],
    ['', ' <span class="k">network</span> <span class="v">192.168.2.0 0.0.0.255</span> area 0'],
    ['', '<span class="c">! G0/2 faces the LAN, so no OSPF hellos go out there</span>'],
  ];
  const term = $('#term');
  const done = () => { term.insertAdjacentHTML('beforeend', P + '<span class="cursor"></span>'); };
  if (reduce) { term.innerHTML = lines.map(([p, t]) => p + t).join('\n') + '\n'; done(); }
  else {
    let li = 0;
    const next = () => {
      if (li >= lines.length) return done();
      const [p, t] = lines[li++];
      if (!p) { term.insertAdjacentHTML('beforeend', t + '\n'); return setTimeout(next, 90); }
      term.insertAdjacentHTML('beforeend', p);
      const span = el('span'); term.append(span); let k = 0;
      const type = () => { if (k < t.length) { span.textContent += t[k++]; setTimeout(type, 32); } else { term.append('\n'); setTimeout(next, 320); } };
      type();
    };
    setTimeout(next, 600);
  }

  // ---------- nav ----------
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

  $('#year').textContent = new Date().getFullYear();
})();
