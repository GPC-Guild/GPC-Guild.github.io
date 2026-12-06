// Background music with a speaker (mute) button + volume slider in the header.
// Browsers block sound until the visitor interacts, so playback starts on the first click/key/tap.
// Volume, mute and the playback position carry over between pages.
(() => {
  const KEY = 'gpc-audio2'; // v2: new 20% default volume
  let st = { vol: 0.2, muted: false, t: 0 };
  try { Object.assign(st, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
  try { st.t = parseFloat(sessionStorage.getItem(KEY + '-t')) || 0; } catch (e) {}

  const au = new Audio('assets/audio/bgm.mp3');
  au.loop = true; au.preload = 'auto'; au.volume = st.vol; au.muted = st.muted;
  window.GPC_BGM = au;
  au.addEventListener('loadedmetadata', () => { if (st.t && st.t < au.duration) au.currentTime = st.t; }, { once: true });

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ vol: st.vol, muted: st.muted })); } catch (e) {} };
  const saveTime = () => { if (au.paused) return; try { sessionStorage.setItem(KEY + '-t', au.currentTime); } catch (e) {} };
  addEventListener('pagehide', saveTime);
  setInterval(saveTime, 2000);

  const ICON = {
    on: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    off: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  };

  function mount() {
    const lang = document.querySelector('.lang');
    if (!lang) return;
    const box = document.createElement('div');
    box.className = 'snd';
    box.innerHTML = '<button type="button" class="snd-btn"><svg viewBox="0 0 24 24" fill="currentColor"></svg></button>' +
      '<input class="snd-vol" type="range" min="0" max="100" step="1">';
    document.querySelector('.snd')?.remove(); lang.before(box);
    const btn = box.querySelector('button'), svg = box.querySelector('svg'), vol = box.querySelector('input');

    const render = () => {
      const silent = st.muted || st.vol === 0;
      svg.innerHTML = silent ? ICON.off : ICON.on;
      btn.setAttribute('aria-label', silent ? 'Ativar som / Unmute' : 'Silenciar / Mute');
      btn.setAttribute('aria-pressed', String(silent));
      vol.value = Math.round(st.vol * 100);
      vol.style.setProperty('--p', vol.value + '%');
      vol.setAttribute('aria-label', 'Volume');
      au.muted = st.muted; au.volume = st.vol;
    };
    btn.addEventListener('click', () => {
      st.muted = !st.muted;
      if (!st.muted && st.vol === 0) st.vol = 0.2;
      save(); render(); start();
    });
    vol.addEventListener('input', () => {
      st.vol = vol.value / 100; st.muted = st.vol === 0;
      save(); render(); start();
    });
    render();
  }

  // Browsers only allow sound after the visitor interacts with the page, so keep trying
  // on every interaction until playback actually starts, then stop listening.
  const EV = ['pointerdown', 'pointerup', 'click', 'keydown', 'touchend', 'scroll', 'wheel'];
  function start() {
    if (!au.paused) return;
    au.play().then(() => EV.forEach(e => removeEventListener(e, start, true))).catch(() => {});
  }
  EV.forEach(e => addEventListener(e, start, { capture: true, passive: true }));
  window.GPC_BGM_MOUNT = mount;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
  start(); // works right away where the browser allows autoplay
})();
