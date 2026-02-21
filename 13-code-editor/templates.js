// ── TEMPLATES ──
const TEMPLATES = {
  blank: { html: '', css: '', js: '' },

  hello: {
    html: `<div class="hero">
  <h1>Hello, World! 👋</h1>
  <p>Edit the code on the left to see changes here instantly.</p>
  <button onclick="greet()">Click Me!</button>
</div>`,
    css: `body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.hero {
  text-align: center;
  color: white;
  padding: 40px;
}

h1 {
  font-size: 3em;
  margin-bottom: 12px;
  text-shadow: 0 2px 20px rgba(0,0,0,0.3);
}

p { font-size: 1.2em; opacity: 0.85; margin-bottom: 28px; }

button {
  padding: 14px 32px;
  font-size: 16px;
  border: none;
  border-radius: 50px;
  background: white;
  color: #764ba2;
  cursor: pointer;
  font-weight: 700;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 24px rgba(0,0,0,0.2);
}
button:hover { transform: translateY(-3px); box-shadow: 0 8px 32px rgba(0,0,0,0.3); }`,
    js: `function greet() {
  const names = ['Developer','World','Friend','Coder'];
  const name = names[Math.floor(Math.random() * names.length)];
  document.querySelector('h1').textContent = 'Hello, ' + name + '! 🎉';
}`
  },

  card: {
    html: `<div class="scene">
  <div class="card">
    <div class="avatar">🚀</div>
    <h2>Jane Doe</h2>
    <p>Frontend Developer & UI Designer</p>
    <div class="tags">
      <span>React</span><span>CSS</span><span>Design</span>
    </div>
    <button>Connect</button>
  </div>
</div>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0; min-height: 100vh;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
  font-family: 'Segoe UI', sans-serif;
}
.scene { perspective: 1000px; }
.card {
  width: 300px;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 24px;
  padding: 36px 28px;
  text-align: center;
  color: white;
  box-shadow: 0 24px 64px rgba(0,0,0,0.4);
  transition: transform 0.3s;
}
.card:hover { transform: rotateY(6deg) rotateX(-4deg) scale(1.02); }
.avatar {
  font-size: 52px;
  background: rgba(255,255,255,0.1);
  width: 80px; height: 80px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 20px;
}
h2 { font-size: 22px; margin-bottom: 8px; }
p { opacity: 0.65; font-size: 14px; margin-bottom: 20px; }
.tags { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 24px; }
.tags span {
  background: rgba(255,255,255,0.1);
  padding: 4px 12px; border-radius: 20px;
  font-size: 12px; font-weight: 600;
}
button {
  width: 100%; padding: 12px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border: none; border-radius: 12px; color: white;
  font-size: 14px; font-weight: 700; cursor: pointer;
  transition: opacity 0.2s;
}
button:hover { opacity: 0.85; }`,
    js: `// Tilt on mousemove
const card = document.querySelector('.card');
document.addEventListener('mousemove', e => {
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left - r.width/2) / 20;
  const y = (e.clientY - r.top - r.height/2) / 20;
  card.style.transform = \`rotateY(\${x}deg) rotateX(\${-y}deg) scale(1.02)\`;
});
document.addEventListener('mouseleave', () => {
  card.style.transform = '';
});`
  },

  animation: {
    html: `<div class="stage">
  <div class="blob"></div>
  <div class="blob b2"></div>
  <div class="blob b3"></div>
  <h1>✨ CSS Magic</h1>
  <p>Pure CSS animations</p>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body {
  min-height: 100vh;
  display: flex; align-items: center; justify-content: center;
  background: #090909;
  overflow: hidden;
}
.stage { position: relative; text-align: center; z-index: 1; }
h1 { color: white; font-size: 3em; font-family: sans-serif; text-shadow: 0 0 40px rgba(120,80,255,0.8); }
p { color: rgba(255,255,255,0.5); font-family: sans-serif; margin-top: 10px; letter-spacing: 4px; }
.blob {
  position: fixed;
  width: 400px; height: 400px;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
  animation: float 8s ease-in-out infinite;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  background: radial-gradient(circle, #7c5cfc, #fc5c7d);
  z-index: 0;
}
.b2 {
  width: 300px; height: 300px;
  background: radial-gradient(circle, #5cf8c2, #264de4);
  animation: float 10s ease-in-out infinite reverse;
  animation-delay: -3s;
}
.b3 {
  width: 250px; height: 250px;
  background: radial-gradient(circle, #f7df1e, #e44d26);
  animation: float 12s ease-in-out infinite;
  animation-delay: -6s;
}
@keyframes float {
  0%, 100% { transform: translate(-50%, -50%) scale(1); }
  33% { transform: translate(-30%, -70%) scale(1.2); }
  66% { transform: translate(-70%, -30%) scale(0.9); }
}`,
    js: `// Click to burst effect
document.addEventListener('click', e => {
  const burst = document.createElement('div');
  burst.style.cssText = \`
    position:fixed;left:\${e.clientX}px;top:\${e.clientY}px;
    width:10px;height:10px;background:white;border-radius:50%;
    pointer-events:none;transform:translate(-50%,-50%);
    animation:burst 0.6s ease-out forwards;z-index:999
  \`;
  document.head.insertAdjacentHTML('beforeend',
    '<style>@keyframes burst{to{transform:translate(-50%,-50%) scale(20);opacity:0}}</style>');
  document.body.appendChild(burst);
  setTimeout(() => burst.remove(), 600);
});`
  },

  counter: {
    html: `<div class="app">
  <h1>Counter App</h1>
  <div class="counter-display" id="count">0</div>
  <div class="controls">
    <button onclick="change(-10)" class="btn-sec">-10</button>
    <button onclick="change(-1)" class="btn-sec">-1</button>
    <button onclick="reset()" class="btn-reset">Reset</button>
    <button onclick="change(1)" class="btn-prim">+1</button>
    <button onclick="change(10)" class="btn-prim">+10</button>
  </div>
  <p id="msg" class="msg"></p>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body {
  min-height: 100vh; display: flex; align-items: center; justify-content: center;
  background: #1a1a2e; font-family: 'Segoe UI', sans-serif;
}
.app { text-align: center; padding: 48px; }
h1 { color: #e8eaf6; font-size: 1.6em; margin-bottom: 32px; letter-spacing: 2px; text-transform: uppercase; opacity: 0.6; }
.counter-display {
  font-size: 7em; font-weight: 900; color: white;
  text-shadow: 0 0 60px rgba(124,92,252,0.8);
  transition: transform 0.1s, color 0.3s;
  line-height: 1;
  margin-bottom: 32px;
}
.controls { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
button {
  padding: 14px 22px; border: none; border-radius: 12px;
  font-size: 15px; font-weight: 700; cursor: pointer;
  transition: all 0.15s; min-width: 60px;
}
.btn-prim { background: #7c5cfc; color: white; }
.btn-prim:hover { background: #9070ff; transform: translateY(-2px); }
.btn-sec { background: rgba(255,255,255,0.08); color: white; }
.btn-sec:hover { background: rgba(255,255,255,0.15); }
.btn-reset { background: rgba(252,92,125,0.2); color: #fc5c7d; }
.btn-reset:hover { background: #fc5c7d; color: white; }
.msg { margin-top: 24px; font-size: 14px; color: #5cf8c2; height: 20px; letter-spacing: 1px; }`,
    js: `let n = 0;
const el = document.getElementById('count');
const msg = document.getElementById('msg');

function change(delta) {
  n += delta;
  el.textContent = n;
  el.style.transform = 'scale(1.15)';
  el.style.color = n > 0 ? '#5cf8c2' : n < 0 ? '#fc5c7d' : 'white';
  setTimeout(() => el.style.transform = '', 100);
  msg.textContent = n === 0 ? '' : n > 0 ? '↑ Positive!' : '↓ Negative!';
}

function reset() {
  n = 0; el.textContent = 0; el.style.color = 'white'; msg.textContent = 'Reset! ✓';
  setTimeout(() => msg.textContent = '', 1500);
}`
  },

  flex: {
    html: `<div class="page">
  <header class="header">
    <div class="logo">🎨 FlexDemo</div>
    <nav>
      <a href="#">Home</a><a href="#">About</a><a href="#">Work</a><a href="#">Contact</a>
    </nav>
  </header>
  <main class="grid">
    <div class="card" style="--c:#7c5cfc">🚀<h3>Launch</h3><p>Ship products faster with powerful tools.</p></div>
    <div class="card" style="--c:#fc5c7d">🎯<h3>Target</h3><p>Reach the right audience every time.</p></div>
    <div class="card" style="--c:#5cf8c2">⚡<h3>Speed</h3><p>Optimized for blazing fast performance.</p></div>
  </main>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', sans-serif; background: #0d0e14; color: #e8eaf6; min-height: 100vh; }
.header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 32px;
  background: rgba(255,255,255,0.03);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  position: sticky; top: 0; backdrop-filter: blur(12px);
}
.logo { font-size: 20px; font-weight: 800; }
nav { display: flex; gap: 24px; }
nav a { color: rgba(255,255,255,0.5); text-decoration: none; font-size: 14px; transition: color 0.2s; }
nav a:hover { color: white; }
.grid {
  display: flex; flex-wrap: wrap; gap: 24px;
  padding: 48px 32px; justify-content: center;
}
.card {
  flex: 1; min-width: 220px; max-width: 300px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 20px; padding: 32px 24px;
  text-align: center; cursor: default;
  transition: transform 0.2s, box-shadow 0.2s;
  border-top: 3px solid var(--c);
}
.card:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(0,0,0,0.4); }
.card > :first-child { font-size: 36px; display: block; margin-bottom: 16px; }
.card h3 { font-size: 18px; margin-bottom: 10px; color: var(--c); }
.card p { font-size: 14px; color: rgba(255,255,255,0.5); line-height: 1.6; }`,
    js: `// Animate cards on load
document.querySelectorAll('.card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  setTimeout(() => {
    card.style.transition = 'opacity 0.5s, transform 0.5s';
    card.style.opacity = '1';
    card.style.transform = '';
  }, 100 + i * 150);
});`
  }
};
