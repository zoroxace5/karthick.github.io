/* ============================================================
   KARTHIK — PORTFOLIO JAVASCRIPT
   script.js
   ============================================================ */

/* ── CURSOR ── */
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
document.querySelectorAll(
  'a, button, .project-flashcard, .hobby-teaser, .skill-logo, .connect-logo'
).forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovered'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovered'));
});

function animCursor() {
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
  rx += (mx - rx) * 0.14;
  ry += (my - ry) * 0.14;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

/* ── LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 1600);
});

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => obs.observe(el));

/* ── HERO 3D TILT ── */
const heroName = document.getElementById('heroName');
document.addEventListener('mousemove', e => {
  const cx = window.innerWidth  / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  heroName.style.transform = `perspective(800px) rotateY(${dx * 6}deg) rotateX(${-dy * 4}deg) translateZ(10px)`;
});

/* ── HERO PHOTO — set manually in code below ── */
/* ====================================================
   TO SET YOUR PROFILE PHOTO:
   Replace the empty string with your image path or URL.
   Examples:
     const HERO_PHOTO = 'images/karthick.jpg';
     const HERO_PHOTO = 'https://example.com/my-photo.jpg';
   Leave empty ('') to show the placeholder.
   ==================================================== */
const HERO_PHOTO = './assets/profilepic.jpeg';   // ← PASTE YOUR PHOTO PATH HERE

(function () {
  if (!HERO_PHOTO) return;
  const img = document.getElementById('heroPhotoImg');
  const ph  = document.getElementById('heroPhotoPlaceholder');
  img.src = HERO_PHOTO;
  img.style.display = 'block';
  ph.style.display  = 'none';
})();

/* ── EXPERIENCE COVER SLIDESHOWS (edit URLs here) ── */
const EXP_PHOTOS = {
  /* Psiog — add as many images as you like */
  0: [
    './assets/psiog1.jpeg',
    './assets/psiog2.jpeg',
    './assets/psiog3.jpeg'
  ],
  /* CODSOFT — Python / coding vibes */
  1: [
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop'
  ],
  /* Altruisty — AI / research vibes */
  2: [
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?w=800&auto=format&fit=crop'
  ]
};

function startExpSlideshow(idx) {
  const photos = EXP_PHOTOS[idx];
  if (!photos || photos.length === 0) return;
  const slideA = document.getElementById('expCover' + idx + 'a');
  const slideB = document.getElementById('expCover' + idx + 'b');
  if (!slideA || !slideB) return;

  let current = 0;
  let useA = true;
  slideA.style.backgroundImage = `url('${photos[0]}')`;

  setInterval(() => {
    current = (current + 1) % photos.length;
    if (useA) {
      slideB.style.backgroundImage = `url('${photos[current]}')`;
      slideA.classList.remove('bg-a'); slideA.classList.add('bg-b');
      slideB.classList.remove('bg-b'); slideB.classList.add('bg-a');
    } else {
      slideA.style.backgroundImage = `url('${photos[current]}')`;
      slideB.classList.remove('bg-a'); slideB.classList.add('bg-b');
      slideA.classList.remove('bg-b'); slideA.classList.add('bg-a');
    }
    useA = !useA;
  }, 3500 + idx * 800); // stagger start times per card
}

[0, 1, 2].forEach(i => startExpSlideshow(i));

/* ── HOBBY CARD SLIDESHOWS (edit URLs here) ── */
const HOBBY_PHOTOS = [
  /* 0 — Trekking */
  [
    './assets/trek1.jpeg',
    './assets/trek2.jpeg',
    './assets/trek3.jpeg'
  ],
  /* 1 — Anime */
  [
    './assets/anime1.jpeg',
    './assets/anime2.jpeg',
    './assets/anime3.jpeg'
  ],
  /* 2 — Music */
  [
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop'
  ],
  /* 3 — Hanging Out */
  [
    'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1543269664-56d93c1b41a6?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1482275548304-a58859dc31b7?w=800&auto=format&fit=crop'
  ],
  /* 4 — Travelling */
  [
    './assets/travel1.jpeg',
    './assets/travel4.jpeg',
    './assets/travel3.jpeg'
  ],
  /* 5 — Theatre */
  [
    './assets/theatre1.jpeg',
    'https://image.unsplash.com/photo-1503095396549-807759245b35?w=800&auto=format&fit=crop'
  ]
];

function startHobbySlideshow(idx) {
  const photos = HOBBY_PHOTOS[idx];
  if (!photos || photos.length === 0) return;
  const slideA = document.getElementById('hobby' + idx + 'a');
  const slideB = document.getElementById('hobby' + idx + 'b');
  if (!slideA || !slideB) return;

  let current = 0;
  let useA = true;
  slideA.style.backgroundImage = `url('${photos[0]}')`;

  setInterval(() => {
    current = (current + 1) % photos.length;
    if (useA) {
      slideB.style.backgroundImage = `url('${photos[current]}')`;
      slideA.classList.remove('bg-a'); slideA.classList.add('bg-b');
      slideB.classList.remove('bg-b'); slideB.classList.add('bg-a');
    } else {
      slideA.style.backgroundImage = `url('${photos[current]}')`;
      slideB.classList.remove('bg-a'); slideB.classList.add('bg-b');
      slideA.classList.remove('bg-b'); slideA.classList.add('bg-a');
    }
    useA = !useA;
  }, 4000 + idx * 700); // stagger each card
}

[0, 1, 2, 3, 4, 5].forEach(i => startHobbySlideshow(i));

/* ── PROJECT DATA ── */
const projects = [
  {
    num:  '01',
    title:'AI-Powered Voice Assistant',
    desc: 'A voice-activated assistant integrating Google Gemini AI for real-time natural language understanding, alarm scheduling, and live weather updates via speech recognition APIs. Designed with a modular architecture that makes adding new skills effortless — just drop in a command handler.',
    tags: ['Python','Gemini AI','Speech Recognition API','Real-Time NLP','Alarm Scheduler']
  },
  {
    num:  '02',
    title:'Personal Expense Tracker',
    desc: 'A command-line expense tracking system with multi-category daily logging, automated summaries, and visual spending trends using Pandas and Matplotlib. Turns raw spending data into clear insights — weekly breakdowns, category heatmaps, and budget alerts.',
    tags: ['Python','Pandas','Matplotlib','CLI','Data Visualization','CSV Storage']
  },
  {
    num:  '03',
    title:'Mental Health Support Bot',
    desc: "Built during the Altruisty internship — a conversational mental health support bot powered by LSTM architectures. Features crisis detection that escalates to resources when needed, sentiment tracking across sessions, and context-aware journaling prompts that remember what you've shared.",
    tags: ['Python','LSTM','NLP','Sentiment Analysis','Crisis Detection','Journaling AI']
  },
  {
    num:  '04',
    title:'Secure Real-Time Patient Behavior Detection',
    desc: 'Final year project at Misrimal Navajee Munoth Jain Engineering College under Anna University. A hospital security system that detects risk-prone patient behavior in real time using computer vision — helping nursing staff respond faster to falls, self-harm indicators, or unauthorized zone breaches.',
    tags: ['Computer Vision','Real-Time Detection','Python','Deep Learning','Hospital Security','Anna University Project']
  }
];

function openProject(i) {
  const p = projects[i];
  document.getElementById('mNum').textContent   = p.num;
  document.getElementById('mTitle').textContent = p.title;
  document.getElementById('mDesc').textContent  = p.desc;
  const tc = document.getElementById('mTags');
  tc.innerHTML = p.tags.map(t => `<span class="tag">${t}</span>`).join('');
  document.getElementById('projectModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeProject(e) {
  if (e.target === document.getElementById('projectModal')) closeProjectBtn();
}
function closeProjectBtn() {
  document.getElementById('projectModal').classList.remove('active');
  document.body.style.overflow = '';
}

/* ── HOBBY DATA — 6 entries ── */
const hobbies = [
  {
    icon: '🏔️',
    title:'Trekking & Mountaineering',
    bgUrl: HOBBY_PHOTOS[0][0],
    body: "Summit chaser. There's something about altitude that strips away everything unnecessary — no notifications, no noise, just the mountain and the next step. I chase that clarity. The best views never come easy, and that's exactly the point."
  },
  {
    icon: '🎌',
    title:'Anime',
    bgUrl: HOBBY_PHOTOS[1][0],
    body: "A good story is a good story — regardless of the format it comes in. Anime taught me that. Whether it's the slow burn of a character arc, the weight of a single frame, or a score that hits at exactly the right moment, I'm all in. Some of my most vivid thinking moments have come from episodes, not textbooks."
  },
  {
    icon: '🎵',
    title:'Music',
    bgUrl: HOBBY_PHOTOS[2][0],
    body: "Always something playing. Music is the background score to literally everything — I code to it, think to it, decompress with it. Genre is irrelevant; if it hits, it hits. It's the fastest way to shift a mood, reframe a headspace, or just get lost for a bit."
  },
  {
    icon: '🤝',
    title:'Hanging Out',
    bgUrl: HOBBY_PHOTOS[3][0],
    body: "Good company over everything. Life becomes exponentially better when you're around people you can actually be yourself with. Whether it's a long drive, a random 2am conversation, or just doing nothing together — those moments are the ones that actually stick."
  },
  {
    icon: '✈️',
    title:'Travelling',
    bgUrl: HOBBY_PHOTOS[4][0],
    body: "Every new place rewires how I think. Travelling isn't just about the destination — it's about the food you didn't expect to love, the stranger who gave the best directions, and the version of yourself you meet when everything familiar is miles away. The world is the best classroom I've ever stepped into."
  },
  {
    icon: '🎭',
    title:'Theatre Play',
    bgUrl: HOBBY_PHOTOS[5][0],
    body: "Theatre taught me that every human story deserves to be heard — and that the most powerful moments happen live, unrepeatable, between people in a room. Whether performing or watching, the energy of a stage is unlike anything else. It's where vulnerability becomes art, and silence can be the loudest thing in the building."
  }
];

let activeHobbyIndex = null;

function openHobby(i) {
  activeHobbyIndex = i;
  const h    = hobbies[i];
  const wrap = document.getElementById('hImgWrap');

  wrap.style.backgroundImage = `url('${h.bgUrl}')`;
  wrap.style.backgroundSize  = 'cover';
  wrap.style.backgroundPosition = 'center';
  wrap.innerHTML = `<span style="font-size:4rem; position:relative; z-index:1; filter: drop-shadow(0 2px 8px rgba(0,0,0,0.4))">${h.icon}</span>`;
  if (!wrap.querySelector('.hobby-modal-img-overlay')) {
    const ov = document.createElement('div');
    ov.className = 'hobby-modal-img-overlay';
    ov.style.cssText = 'position:absolute;inset:0;background:linear-gradient(180deg,rgba(74,55,40,0.2) 0%,rgba(74,55,40,0.5) 100%);';
    wrap.prepend(ov);
  }
  wrap.className = 'hobby-modal-img-placeholder';

  document.getElementById('hIcon').textContent  = h.icon;
  document.getElementById('hTitle').textContent = h.title;
  document.getElementById('hBody').textContent  = h.body;

  document.getElementById('hobbyModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeHobby(e) {
  if (e.target === document.getElementById('hobbyModal')) closeHobbyBtn();
}
function closeHobbyBtn() {
  document.getElementById('hobbyModal').classList.remove('active');
  document.body.style.overflow = '';
}

/* ── SPHERE LAYOUT + 3D MOUSE TILT ── */
(function () {
  const sphere = document.getElementById('skillsSphere');
  if (!sphere) return;
  const logos = [...sphere.querySelectorAll('.skill-logo')];
  const n = logos.length, r = 170;
  const phi = Math.PI * (3 - Math.sqrt(5));

  // Store original positions
  const positions = logos.map((el, i) => {
    const y   = 1 - ((i / (n - 1)) * 2);
    const rad = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const x = Math.cos(theta) * rad;
    const z = Math.sin(theta) * rad;
    el.style.transform = `translate3d(${x * r}px,${y * r}px,${z * r}px)`;
    return { x: x * r, y: y * r, z: z * r };
  });

  // Subtle mouse parallax on the whole sphere wrap
  const wrap = sphere.parentElement;
  document.addEventListener('mousemove', e => {
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (window.innerWidth  / 2);
    const dy = (e.clientY - cy) / (window.innerHeight / 2);
    // Only apply when the sphere is in viewport
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      sphere.style.animationPlayState = 'running';
    }
  });
})();

/* ── EXP drag-scroll ── */
(function () {
  const el = document.querySelector('.exp-list');
  if (!el) return;
  let down = false, startX, scrollL;
  el.addEventListener('mousedown', e  => { down = true; startX = e.pageX - el.offsetLeft; scrollL = el.scrollLeft; });
  el.addEventListener('mouseleave', () => down = false);
  el.addEventListener('mouseup',    () => down = false);
  el.addEventListener('mousemove', e => {
    if (!down) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    el.scrollLeft = scrollL - (x - startX);
  });
})();

/* ── ESC to close modals ── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeProjectBtn();
    closeHobbyBtn();
  }
});
