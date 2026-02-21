// ── STATE ──
let runTimer = null;
let currentTab = 'html';

// ── INIT ──
function init() {
  // Load from URL hash if present
  const hash = location.hash.slice(1);
  if (hash) {
    try {
      const data = JSON.parse(decodeURIComponent(atob(hash)));
      document.getElementById('htmlEditor').value = data.html || '';
      document.getElementById('cssEditor').value  = data.css  || '';
      document.getElementById('jsEditor').value   = data.js   || '';
      showToast('Snippet loaded from URL! 🎉');
    } catch (e) {
      loadTemplate('hello');
    }
  } else {
    loadTemplate('hello');
  }

  updateTime();
  setInterval(updateTime, 1000);
}

// ── TABS ──
function switchTab(tab) {
  currentTab = tab;
  ['html', 'css', 'js'].forEach(t => {
    document.getElementById('tab-' + t).classList.toggle('active', t === tab);
    document.getElementById('pane-' + t).classList.toggle('active', t === tab);
  });
  updateStatus();
}

// ── RUN / LIVE PREVIEW ──
function scheduleRun() {
  clearTimeout(runTimer);
  runTimer = setTimeout(runCode, 400);
  updateCharCount();
}

function runCode() {
  const html = document.getElementById('htmlEditor').value;
  const css  = document.getElementById('cssEditor').value;
  const js   = document.getElementById('jsEditor').value;

  const full = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>${css}</style>
</head>
<body>
${html}
<script>
try {
  ${js}
} catch(e) {
  document.body.insertAdjacentHTML('beforeend',
    '<div style="position:fixed;bottom:0;left:0;right:0;background:#ff5555;color:white;' +
    'padding:10px;font:13px monospace;z-index:9999">⚠️ JS Error: ' + e.message + '</div>'
  );
}
<\/script>
</body>
</html>`;

  const iframe = document.getElementById('preview');
  iframe.srcdoc = full;
  updateStatus('Updated ✓');
}

// ── TEMPLATES ──
function loadTemplate(name) {
  const t = TEMPLATES[name];
  if (!t) return;
  document.getElementById('htmlEditor').value = t.html;
  document.getElementById('cssEditor').value  = t.css;
  document.getElementById('jsEditor').value   = t.js;
  runCode();
  closeDropdown();
  showToast('Template loaded!');
}

// ── LAYOUT SWITCHER ──
function setLayout(mode) {
  document.body.className = mode === 'split' ? '' : 'layout-' + mode;
  document.querySelectorAll('.layout-btn').forEach((b, i) => {
    b.classList.toggle('active',
      (i === 0 && mode === 'full-editor') ||
      (i === 1 && mode === 'split') ||
      (i === 2 && mode === 'full-preview')
    );
  });
}

// ── CLEAR ──
function clearAll() {
  if (!confirm('Clear all code? This cannot be undone.')) return;
  ['htmlEditor', 'cssEditor', 'jsEditor'].forEach(id => {
    document.getElementById(id).value = '';
  });
  runCode();
  showToast('Cleared!');
}

// ── SHARE (URL encoding) ──
function openShare() {
  const data = {
    html: document.getElementById('htmlEditor').value,
    css:  document.getElementById('cssEditor').value,
    js:   document.getElementById('jsEditor').value,
  };
  const encoded = btoa(encodeURIComponent(JSON.stringify(data)));
  const url = location.href.split('#')[0] + '#' + encoded;
  document.getElementById('shareUrl').value = url;
  document.getElementById('shareModal').classList.add('open');
}

function closeShare() {
  document.getElementById('shareModal').classList.remove('open');
}

function copyShareUrl() {
  navigator.clipboard.writeText(document.getElementById('shareUrl').value).then(() => {
    showToast('Link copied! 🔗');
    closeShare();
  });
}

// ── DROPDOWN ──
function toggleDropdown() {
  document.getElementById('templateDropdown').classList.toggle('open');
}
function closeDropdown() {
  document.getElementById('templateDropdown').classList.remove('open');
}

// Close dropdown when clicking outside
document.addEventListener('click', e => {
  if (!e.target.closest('#templateDropdown')) closeDropdown();
});

// Close modal when clicking overlay
document.getElementById('shareModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeShare();
});

// ── STATUS BAR ──
function updateStatus(msg) {
  if (msg) document.getElementById('statusMsg').textContent = msg;
  updateCharCount();
}

function updateCharCount() {
  const total = ['htmlEditor', 'cssEditor', 'jsEditor']
    .reduce((sum, id) => sum + document.getElementById(id).value.length, 0);
  document.getElementById('charCount').textContent = total + ' chars';
}

function updateTime() {
  const now = new Date();
  document.getElementById('statusTime').textContent =
    now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ── TOAST NOTIFICATION ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

// ── KEYBOARD SHORTCUTS ──
document.addEventListener('keydown', e => {
  // Tab key in textarea → insert 2 spaces
  if (e.key === 'Tab' && document.activeElement.tagName === 'TEXTAREA') {
    e.preventDefault();
    const ta = document.activeElement;
    const start = ta.selectionStart;
    ta.value = ta.value.substring(0, start) + '  ' + ta.value.substring(ta.selectionEnd);
    ta.selectionStart = ta.selectionEnd = start + 2;
    scheduleRun();
  }

  // Ctrl+Enter or Cmd+Enter → Run
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    runCode();
    showToast('Running! ▶');
  }

  // Ctrl+S or Cmd+S → Save & Run
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    runCode();
    showToast('Saved & Running! ✓');
  }
});

// ── START ──
init();
