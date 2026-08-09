// ---------- Utility ----------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function showScene(id){
  $$('.scene').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

// ---------- Floating balloons ----------
const balloonColors = ['#ff6f91', '#ffc857', '#4ecdc4', '#a78bfa', '#ff9770'];

function spawnBalloon(){
  const el = document.createElement('div');
  el.className = 'balloon';
  const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];
  el.style.background = color;
  el.style.left = Math.random() * 100 + 'vw';
  const duration = 10 + Math.random() * 8;
  el.style.animationDuration = duration + 's';
  el.style.width = (44 + Math.random() * 24) + 'px';
  el.style.height = (56 + Math.random() * 28) + 'px';
  $('#balloons').appendChild(el);
  setTimeout(() => el.remove(), duration * 1000);
}

setInterval(spawnBalloon, 900);
for (let i = 0; i < 8; i++) setTimeout(spawnBalloon, i * 300);

// ---------- Confetti ----------
const canvas = $('#confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiPieces = [];

function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function burstConfetti(count = 160){
  const colors = ['#ff6f91', '#ffc857', '#4ecdc4', '#a78bfa', '#fff7ea'];
  for (let i = 0; i < count; i++){
    confettiPieces.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height / 2 + (Math.random() - 0.5) * 100,
      vx: (Math.random() - 0.5) * 12,
      vy: -Math.random() * 14 - 4,
      size: 5 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      spin: (Math.random() - 0.5) * 20,
      gravity: 0.35 + Math.random() * 0.15,
      life: 0
    });
  }
}

function animateConfetti(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiPieces.forEach(p => {
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.spin;
    p.life++;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });
  confettiPieces = confettiPieces.filter(p => p.y < canvas.height + 40 && p.life < 400);
  requestAnimationFrame(animateConfetti);
}
animateConfetti();

// ---------- Scene: hero -> cake ----------
$('#startBtn').addEventListener('click', () => {
  showScene('#scene-cake');
});

// ---------- Candles ----------
const candleCount = 5;
const candlesEl = $('#candles');
let blownOut = 0;

function buildCandles(){
  candlesEl.innerHTML = '';
  blownOut = 0;
  $('#candleHint').textContent = `0 / ${candleCount} candles blown out`;
  for (let i = 0; i < candleCount; i++){
    const c = document.createElement('div');
    c.className = 'candle';
    c.innerHTML = '<div class="flame"></div>';
    c.addEventListener('click', () => blowOutCandle(c));
    candlesEl.appendChild(c);
  }
}

function blowOutCandle(candleEl){
  if (candleEl.classList.contains('out')) return;
  candleEl.classList.add('out');
  const smoke = document.createElement('div');
  smoke.className = 'smoke';
  candleEl.appendChild(smoke);
  blownOut++;
  $('#candleHint').textContent = `${blownOut} / ${candleCount} candles blown out`;

  if (blownOut === candleCount){
    setTimeout(() => {
      showScene('#scene-reveal');
      burstConfetti(220);
    }, 500);
  }
}

buildCandles();

// ---------- Replay ----------
$('#replayBtn').addEventListener('click', () => {
  buildCandles();
  showScene('#scene-cake');
});

// ---------- Keep name editable clean (plain text only) ----------
const nameField = $('#nameField');
nameField.addEventListener('paste', (e) => {
  e.preventDefault();
  const text = (e.clipboardData || window.clipboardData).getData('text/plain');
  document.execCommand('insertText', false, text);
});
nameField.addEventListener('blur', () => {
  if (!nameField.textContent.trim()) nameField.textContent = 'Friend';
});
