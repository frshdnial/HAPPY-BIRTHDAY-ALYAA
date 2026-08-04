/* ============================================
   ALYA'S BIRTHDAY — Interaction Logic
   ============================================ */

/* ---- 1. Photo data — rename/replace files in /photos, edit captions freely ---- */
const PHOTOS = [
  { src: 'photos/alya1.jpg', caption: 'That signature smile! 😊' },
  { src: 'photos/alya2.jpg', caption: 'Unfiltered, pure happiness' },
  { src: 'photos/alya3.jpg', caption: 'Classic Alya ✨' },
  { src: 'photos/alya4.jpg', caption: 'One for the memory books' },
  { src: 'photos/alya5.jpg', caption: "Here's to many more good times ✨" },
];

/* ---- 2. Birthday message ---- */
const MESSAGE_LINES = [
  'Today is...',
  'a truly soft and beautiful day',
  'and as another year',
  'gently passes by',
  'in the blink of an eye',
  'I want to pause and remind you...',
  'just how special today really is.',
  'It is special because of you.',
  "So today...",
  "let's celebrate the incredible person you are.",
  'I wanted to share...',
  'a little piece of my heart and happiness with you,',
  'so I made this...',
  'as a small gift to brighten your day.',
  'Thank you for being in my life,',
  'for every laugh and shared moment,',
  'and for the beautiful friendship we hold so dear.',
  'Thank you for just being you.',
  'I wish you endless joy,',
  'peace in your heart,',
  'and the magic of seeing your sweet dreams come true.',
  'Always remember...',
  'you have such a gentle, brave soul,',
  'meant to soar high like a bird',
  'in the big blue sky.',
  'As new chapters unfold',
  'and your story continues to bloom,',
  'never worry for a second...',
  'because I will always be right here,',
  'cheering you on and holding your hand.',
  'This year is going to be so wonderfully kind to you.',
  'Trust me...',
  "you will find so much love and magic",
  'every step of the way.',
  'Keep shining your gorgeous light,',
  'soak in every single moment today,',
  'and wear your sweetest smile.',
  'And lastly...',
  "from the bottom of my heart,",
  'Happy Birthday, Alya! 🎂✨',
];

/* ---- 3. Scene navigation ---- */
const SCENE_ORDER = ['cover','lights','letters','cake','gallery','game','message','finale'];
let currentIndex = 0;

const dotsWrap = document.getElementById('progress-dots');
SCENE_ORDER.forEach((_, i) => {
  const d = document.createElement('span');
  if (i === 0) d.classList.add('on');
  dotsWrap.appendChild(d);
});

function goToScene(name){
  const idx = SCENE_ORDER.indexOf(name);
  if (idx === -1) return;
  currentIndex = idx;
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  document.querySelector(`.scene[data-scene="${name}"]`).classList.add('active');
  [...dotsWrap.children].forEach((d,i) => d.classList.toggle('on', i === idx));
  onSceneEnter(name);
}

function goNext(){
  const next = SCENE_ORDER[currentIndex + 1];
  if (next) goToScene(next);
}

document.querySelectorAll('[data-next]').forEach(btn => {
  btn.addEventListener('click', goNext);
});

function onSceneEnter(name){
  if (name === 'cake') document.querySelector('.cake-stage').classList.add('rise');
  if (name === 'gallery') renderGallery();
  if (name === 'game') startMemoryGame();
  if (name === 'message') { renderFloatingPhotos(); startMessage(); }
  if (name === 'finale') { renderFinaleCollage(); burstConfetti(2200); }
}

/* ---- 4. Ambient floating balloons ---- */
(function ambientBalloons(){
  const wrap = document.getElementById('ambient-balloons');
  const colors = ['#E8879E','#E3B27A','#D9AAC0','#F4CFDA','#C98CA0'];
  for (let i = 0; i < 14; i++){
    const b = document.createElement('div');
    b.className = 'ambient-balloon';
    const c = colors[i % colors.length];
    b.style.background = `radial-gradient(circle at 35% 30%, ${c}dd, ${c}88 60%, ${c}44)`;
    b.style.left = (Math.random()*100) + 'vw';
    b.style.width = b.style.height = (40 + Math.random()*40) + 'px';
    const dur = 14 + Math.random()*12;
    b.style.animationDuration = dur + 's';
    b.style.animationDelay = (-Math.random()*dur) + 's';
    wrap.appendChild(b);
  }
})();

/* ---- 5. Lights scene ---- */
(function buildLights(){
  const colors = ['#E8879E','#E3B27A','#D9AAC0','#F4CFDA','#C98CA0','#E8879E'];
  const wrap = document.getElementById('lights-string');
  colors.forEach(c => {
    const span = document.createElement('span');
    span.style.setProperty('--bulb-color', c);
    wrap.appendChild(span);
  });
})();

document.getElementById('btn-lights').addEventListener('click', function(){
  document.querySelectorAll('#lights-string span').forEach((s,i) => {
    setTimeout(() => s.classList.add('on'), i * 120);
  });
  this.disabled = true;
  setTimeout(() => goNext(), 1400);
});

/* ---- 6. 3D letters parallax ---- */
(function lettersParallax(){
  const stage = document.getElementById('letters-stage');
  function setTilt(rx, ry){
    stage.querySelectorAll('.letter-3d').forEach(l => {
      l.style.setProperty('--rx', rx + 'deg');
      l.style.setProperty('--ry', ry + 'deg');
    });
  }
  window.addEventListener('mousemove', (e) => {
    const rx = ((e.clientY / window.innerHeight) - 0.5) * -20;
    const ry = ((e.clientX / window.innerWidth) - 0.5) * 20;
    setTilt(rx.toFixed(2), ry.toFixed(2));
  });
  window.addEventListener('deviceorientation', (e) => {
    if (e.beta == null) return;
    const rx = Math.max(-20, Math.min(20, (e.beta - 45) * 0.4));
    const ry = Math.max(-20, Math.min(20, e.gamma * 0.4));
    setTilt(rx.toFixed(2), ry.toFixed(2));
  });
})();

/* ---- 7. Cake candles ---- */
(function buildCandles(){
  const wrap = document.getElementById('cake-candles');
  for (let i = 0; i < 5; i++){
    const c = document.createElement('div');
    c.className = 'candle';
    c.innerHTML = '<div class="flame"></div>';
    c.addEventListener('click', () => {
      if (c.classList.contains('lit')) return;
      c.classList.add('lit');
      const litNow = document.querySelectorAll('#cake-candles .candle.lit').length;
      document.getElementById('cake-hint').textContent =
        litNow < 5 ? `${litNow}/5 candles lit — keep going!` : 'all lit! now make your wish 🌟';
      if (litNow === 5){
        document.getElementById('btn-cake-next').disabled = false;
      }
    });
    wrap.appendChild(c);
  }
})();

document.getElementById('btn-cake-next').addEventListener('click', () => {
  burstConfetti(1400);
  setTimeout(goNext, 500);
});

/* ---- 8. Gallery ---- */
function renderGallery(){
  const wrap = document.getElementById('gallery-3d');
  if (wrap.dataset.built) return;
  wrap.dataset.built = '1';
  PHOTOS.forEach(p => {
    const card = document.createElement('div');
    card.className = 'flip-card';
    card.innerHTML = `
      <div class="flip-inner">
        <div class="flip-front"><img src="${p.src}" alt="Alya" loading="lazy"></div>
        <div class="flip-back">${p.caption}</div>
      </div>`;
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    wrap.appendChild(card);
  });
}

/* ---- 9. Memory match game ---- */
function startMemoryGame(){
  const grid = document.getElementById('memory-grid');
  if (grid.dataset.built) return;
  grid.dataset.built = '1';

  let deck = [];
  PHOTOS.forEach((p, i) => { deck.push({id:i, src:p.src}); deck.push({id:i, src:p.src}); });
  deck.sort(() => Math.random() - 0.5);

  let moves = 0, matched = 0, lock = false, first = null;
  const movesLabel = document.getElementById('moves-count');

  deck.forEach((card) => {
    const el = document.createElement('div');
    el.className = 'mem-card';
    el.innerHTML = `
      <div class="mem-inner">
        <div class="mem-face mem-back">🎈</div>
        <div class="mem-face mem-front"><img src="${card.src}" alt=""></div>
      </div>`;
    el.addEventListener('click', () => {
      if (lock || el.classList.contains('flip') || el.classList.contains('matched')) return;
      el.classList.add('flip');

      if (!first){
        first = { id: card.id, el };
        return;
      }
      moves++;
      movesLabel.textContent = `Moves: ${moves}`;

      if (first.id === card.id && first.el !== el){
        first.el.classList.add('matched');
        el.classList.add('matched');
        matched++;
        first = null;
        if (matched === PHOTOS.length){
          burstConfetti(2200);
          setTimeout(() => { document.getElementById('btn-game-next').style.display = 'inline-block'; }, 500);
        }
      } else {
        lock = true;
        const prevEl = first.el;
        setTimeout(() => {
          prevEl.classList.remove('flip');
          el.classList.remove('flip');
          lock = false;
          first = null;
        }, 700);
      }
    });
    grid.appendChild(el);
  });
}

document.getElementById('btn-game-next').addEventListener('click', goNext);

/* ---- 10. Floating photos behind the message ---- */
function renderFloatingPhotos(){
  const wrap = document.getElementById('floating-photos');
  if (wrap.dataset.built) return;
  wrap.dataset.built = '1';

  // Repeat the photo set so there's enough to scatter across the full page
  const set = [...PHOTOS, ...PHOTOS, ...PHOTOS.slice(0, 2)];

  // A loose grid spanning the full viewport (top to bottom, left to right),
  // with jitter added per-item so it doesn't look like a rigid grid.
  const spots = [
    {top:'4%',  left:'6%'},  {top:'6%',  left:'46%'}, {top:'4%',  left:'84%'},
    {top:'26%', left:'20%'}, {top:'24%', left:'66%'},
    {top:'46%', left:'4%'},  {top:'48%', left:'90%'},
    {top:'64%', left:'26%'}, {top:'66%', left:'70%'},
    {top:'86%', left:'8%'},  {top:'88%', left:'48%'}, {top:'86%', left:'86%'},
  ];

  set.forEach((p, i) => {
    const spot = spots[i % spots.length];
    const jitterY = (Math.random() * 8 - 4);
    const jitterX = (Math.random() * 6 - 3);
    const el = document.createElement('div');
    el.className = 'floating-photo';
    el.style.top = `calc(${spot.top} + ${jitterY}%)`;
    el.style.left = `calc(${spot.left} + ${jitterX}%)`;
    el.style.setProperty('--rot', (Math.random() * 16 - 8).toFixed(1) + 'deg');
    el.style.setProperty('--dur', (7 + Math.random() * 5).toFixed(1) + 's');
    el.style.setProperty('--delay', (Math.random() * 2.5).toFixed(1) + 's');
    el.innerHTML = `<img src="${p.src}" alt="">`;
    wrap.appendChild(el);
  });
}

/* ---- 11. Message reveal ---- */
function startMessage(){
  const lineEl = document.getElementById('message-line');
  let i = 0;
  function step(){
    lineEl.classList.remove('show');
    setTimeout(() => {
      lineEl.textContent = MESSAGE_LINES[i];
      void lineEl.offsetWidth;
      lineEl.classList.add('show');
      i++;
      if (i < MESSAGE_LINES.length){
        setTimeout(step, 1500);
      } else {
        setTimeout(goNext, 2200);
      }
    }, 350);
  }
  step();
}

/* ---- 12. Finale ---- */
function renderFinaleCollage(){
  const wrap = document.getElementById('finale-collage');
  if (wrap.dataset.built) return;
  wrap.dataset.built = '1';
  PHOTOS.forEach((p, i) => {
    const img = document.createElement('img');
    img.src = p.src;
    img.alt = 'Alya';
    img.style.setProperty('--rot', (i % 2 === 0 ? -6 : 6) + 'deg');
    wrap.appendChild(img);
  });
}

document.getElementById('btn-replay').addEventListener('click', () => {
  document.getElementById('memory-grid').innerHTML = '';
  document.getElementById('memory-grid').dataset.built = '';
  document.getElementById('btn-game-next').style.display = 'none';
  document.getElementById('btn-cake-next').disabled = true;
  document.getElementById('cake-hint').textContent = 'tap each candle to light it 🕯️';
  document.querySelectorAll('.candle').forEach(c => c.classList.remove('lit'));
  document.querySelectorAll('#lights-string span').forEach(s => s.classList.remove('on'));
  document.getElementById('btn-lights').disabled = false;
  goToScene('cover');
});

/* ---- 13. Music toggle ---- */
const bgm = document.getElementById('bgm');
const muteBtn = document.getElementById('mute-btn');
let musicStarted = false;
document.addEventListener('click', function tryStartMusic(){
  if (!musicStarted){
    bgm.volume = 0.6;
    bgm.play().catch(()=>{});
    musicStarted = true;
  }
}, { once: true });

muteBtn.addEventListener('click', () => {
  bgm.muted = !bgm.muted;
  muteBtn.textContent = bgm.muted ? '🔇' : '🔊';
});

/* ---- 14. Confetti (canvas) ---- */
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
function resizeCanvas(){ canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function burstConfetti(duration = 1800){
  const colors = ['#E8879E','#E3B27A','#D9AAC0','#F4CFDA','#C98CA0'];
  const pieces = [];
  const count = 140;
  for (let i = 0; i < count; i++){
    pieces.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.3,
      w: 6 + Math.random() * 6,
      h: 10 + Math.random() * 8,
      color: colors[Math.floor(Math.random()*colors.length)],
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10,
      vy: 2 + Math.random() * 3,
      vx: (Math.random() - 0.5) * 2,
    });
  }
  const start = performance.now();
  function frame(now){
    const elapsed = now - start;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      ctx.restore();
    });
    if (elapsed < duration){
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(frame);
}
