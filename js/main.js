/* ─── REDUCED MOTION ──────────────────────────── */
const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─── LOADER ──────────────────────────────────── */
const loader = document.getElementById('loader');
window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('hidden'), prefersReduce ? 0 : 1400);
});

/* ─── THEME TOGGLE (persisté) ─────────────────── */
const html = document.documentElement;
const themeIcon = document.getElementById('themeIcon');
const themeBtn = document.getElementById('themeToggle');

const stored = localStorage.getItem('theme');
const initial = stored
  || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
applyTheme(initial);

themeBtn.addEventListener('click', () => {
  applyTheme(html.dataset.theme === 'dark' ? 'light' : 'dark');
});

function applyTheme(theme) {
  html.dataset.theme = theme;
  themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem('theme', theme);
}

/* ─── MOBILE NAV ──────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  hamburger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
});

mobileNav.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', closeMobileNav)
);

document.addEventListener('click', e => {
  if (!mobileNav.classList.contains('open')) return;
  if (mobileNav.contains(e.target) || hamburger.contains(e.target)) return;
  closeMobileNav();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobileNav();
});

function closeMobileNav() {
  mobileNav.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', 'Ouvrir le menu');
}

/* ─── PROJECTS MARQUEE — clone pour boucle sans coupure ── */
(function cloneProjects() {
  const track = document.getElementById('projectsTrack');
  if (!track) return;
  Array.from(track.children).forEach(node => {
    const clone = node.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
})();

/* ─── SKILLS — TINDER STACK ──────────────────── */
const SKILLS = [
  { name: 'LangGraph',   cat: 'ia',       label: 'IA / ML',       logo: 'https://cdn.simpleicons.org/langchain' },
  { name: 'LangChain',   cat: 'ia',       label: 'IA / ML',       logo: 'https://cdn.simpleicons.org/langchain' },
  { name: 'OpenAI API',  cat: 'ia',       label: 'IA / ML',       logo: 'https://cdn.simpleicons.org/openai' },
  { name: 'Ollama',      cat: 'ia',       label: 'IA / ML',       logo: 'https://cdn.simpleicons.org/ollama' },
  { name: 'NLP',         cat: 'ia',       label: 'IA / ML',       icon: '💬' },
  { name: 'MCP',         cat: 'ia',       label: 'IA / ML',       icon: '🔌' },
  { name: 'OpenCV',      cat: 'ia',       label: 'IA / ML',       logo: 'https://cdn.simpleicons.org/opencv' },
  { name: 'spaCy',       cat: 'ia',       label: 'IA / ML',       logo: 'https://cdn.simpleicons.org/spacy' },
  { name: 'Python',      cat: 'backend',  label: 'Backend',       logo: 'https://cdn.simpleicons.org/python' },
  { name: 'FastAPI',     cat: 'backend',  label: 'Backend',       logo: 'https://cdn.simpleicons.org/fastapi' },
  { name: 'REST API',    cat: 'backend',  label: 'Backend',       icon: '🌐' },
  { name: 'OAuth 2.0',   cat: 'backend',  label: 'Backend',       icon: '🔐' },
  //{ name: 'SSE',         cat: 'backend',  label: 'Backend',       icon: '📡' },
  //{ name: 'WebSockets',  cat: 'backend',  label: 'Backend',       logo: 'https://cdn.simpleicons.org/socketdotio' },
  { name: 'Java',        cat: 'backend',  label: 'Backend',       logo: 'https://cdn.simpleicons.org/openjdk' },
  { name: 'C',          cat: 'backend',  label: 'Backend',       logo: 'https://cdn.simpleicons.org/c' },
  { name: 'R',          cat: 'backend',  label: 'Backend',       logo: 'https://cdn.simpleicons.org/r' },
  { name: 'PySide6',     cat: 'backend',  label: 'Backend',       logo: 'https://cdn.simpleicons.org/qt' },
  { name: 'React',       cat: 'frontend', label: 'Frontend',      logo: 'https://cdn.simpleicons.org/react' },
  { name: 'Vite',        cat: 'frontend', label: 'Frontend',      logo: 'https://cdn.simpleicons.org/vite' },
  { name: 'ReactFlow',   cat: 'frontend', label: 'Frontend',      logo: 'https://cdn.simpleicons.org/react' },
  //Ò{ name: 'Zustand',     cat: 'frontend', label: 'Frontend',      icon: '🐻' },
  { name: 'Tailwind',    cat: 'frontend', label: 'Frontend',      logo: 'https://cdn.simpleicons.org/tailwindcss' },
  { name: 'Next.js',     cat: 'frontend', label: 'Frontend',      logo: 'https://cdn.simpleicons.org/nextdotjs' },
  { name: 'JavaFX',      cat: 'frontend', label: 'Frontend',      icon: '☕' },
  { name: 'HTML / CSS',  cat: 'frontend', label: 'Frontend',      logo: 'https://cdn.simpleicons.org/html5' },
  { name: 'Docker',      cat: 'tools',    label: 'Tools / DevOps', logo: 'https://cdn.simpleicons.org/docker' },
  { name: 'Git',         cat: 'tools',    label: 'Tools / DevOps', logo: 'https://cdn.simpleicons.org/git' },
  { name: 'GitHub Pages',cat: 'tools',    label: 'Tools / DevOps', logo: 'https://cdn.simpleicons.org/github' },
  { name: 'Render',      cat: 'tools',    label: 'Tools / DevOps', logo: 'https://cdn.simpleicons.org/render' },
  //{ name: 'Railway',     cat: 'tools',    label: 'Tools / DevOps', logo: 'https://cdn.simpleicons.org/railway' },
  { name: 'Linux',       cat: 'tools',    label: 'Tools / DevOps', logo: 'https://cdn.simpleicons.org/linux' },
  { name: 'VS Code',     cat: 'tools',    label: 'Tools / DevOps', logo: 'https://cdn.simpleicons.org/visualstudiocode' },
  { name: 'Figma',       cat: 'tools',    label: 'Tools / DevOps', logo: 'https://cdn.simpleicons.org/figma' },
];

const skillsQuad = document.getElementById('skillsQuad');

if (skillsQuad) {
  const CATS = [
    { key: 'ia',       label: 'IA / ML' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend',  label: 'Backend' },
    { key: 'tools',    label: 'Tools / DevOps' },
  ];
  const AUTO_INTERVAL = 2600;
  const AUTO_OFFSET   = 650; // décalage entre piles pour effet désynchronisé

  CATS.forEach((cat, cellIdx) => {
    const items = SKILLS.filter(s => s.cat === cat.key);

    const cell = document.createElement('div');
    cell.className = 'tinder-cell';
    cell.dataset.cat = cat.key;
    cell.innerHTML = `<div class="tinder-cell-label">${cat.label}</div>`;

    const stack = document.createElement('div');
    stack.className = 'tinder-stack';
    stack.dataset.cat = cat.key;
    cell.appendChild(stack);
    skillsQuad.appendChild(cell);

    const cards = items.map((s, i) => {
      const card = document.createElement('div');
      card.className = 'tinder-card';
      card.dataset.cat = cat.key;
      const visual = s.logo
        ? `<img class="tinder-card-logo" src="${s.logo}" alt="" loading="lazy" />`
        : `<span class="tinder-card-icon" aria-hidden="true">${s.icon}</span>`;
      card.innerHTML = `
        <div class="tinder-card-cat">${cat.label}</div>
        ${visual}
        <div class="tinder-card-name">${s.name}</div>
        <div class="tinder-card-counter">${i + 1} / ${items.length}</div>
      `;
      stack.appendChild(card);
      return card;
    });

    let current = 0;
    let busy = false;
    let autoTimer = null;
    let paused = false;

    function render() {
      cards.forEach((card, i) => {
        const offset = (i - current + cards.length) % cards.length;
        card.dataset.pos = offset === 0 ? '0'
                        : offset === 1 ? '1'
                        : offset === 2 ? '2'
                        : 'hidden';
        card.style.transform = '';
      });
    }

    function advance(dir) {
      if (busy || cards.length < 2) return;
      busy = true;
      const top = cards[current];
      top.dataset.pos = dir > 0 ? 'out-right' : 'out-left';
      setTimeout(() => {
        current = (current + dir + cards.length) % cards.length;
        render();
        busy = false;
      }, 380);
    }

    function startAuto() {
      if (prefersReduce) return;
      stopAuto();
      autoTimer = setInterval(() => {
        if (!paused && isVisible(stack)) advance(1);
      }, AUTO_INTERVAL);
    }
    function stopAuto() {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    }

    // Drag / swipe — pause auto pendant l'interaction
    let dragX = 0, dragStart = 0, dragging = false;
    function onDown(e) {
      if (busy) return;
      const top = cards[current];
      if (!top) return;
      paused = true;
      dragging = true;
      dragStart = (e.touches ? e.touches[0].clientX : e.clientX);
      dragX = 0;
      top.classList.add('dragging');
    }
    function onMove(e) {
      if (!dragging) return;
      const x = (e.touches ? e.touches[0].clientX : e.clientX);
      dragX = x - dragStart;
      const top = cards[current];
      top.style.transform = `translateX(${dragX}px) rotate(${dragX / 18}deg)`;
    }
    function onUp() {
      if (!dragging) return;
      dragging = false;
      const top = cards[current];
      top.classList.remove('dragging');
      if (Math.abs(dragX) > 90) advance(dragX > 0 ? 1 : -1);
      else top.style.transform = '';
      dragX = 0;
      // reprise auto après un délai
      setTimeout(() => { paused = false; }, 4000);
    }
    stack.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    stack.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);

    stack.addEventListener('mouseenter', () => { paused = true; });
    stack.addEventListener('mouseleave', () => { paused = false; });

    render();
    setTimeout(startAuto, cellIdx * AUTO_OFFSET);
  });

  function isVisible(el) {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  }
}

/* ─── SCROLL REVEAL ───────────────────────────── */
const STAGGER = 110;
const fadeEls = document.querySelectorAll('[data-fade], .reveal');

fadeEls.forEach(el => {
  const siblings = Array.from(el.parentElement.children).filter(
    c => c.hasAttribute('data-fade') || c.classList.contains('reveal')
  );
  const idx = siblings.indexOf(el);
  el.style.transitionDelay = (idx * STAGGER) + 'ms';
});

const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => fadeObserver.observe(el));
