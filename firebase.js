/* =====================================================
   firebase.js — conecta no Realtime Database e renderiza
   banners + lojas no app. Carrega como módulo ES6.
   ===================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

console.log('[firebase.js] carregado');

const firebaseConfig = {
  apiKey: "AIzaSyC_sqvJvbYApi6hQXXD2CSLjvlLpnR9DLE",
  authDomain: "meu-amgatuba.firebaseapp.com",
  databaseURL: "https://meu-amgatuba-default-rtdb.firebaseio.com",
  projectId: "meu-amgatuba",
  storageBucket: "meu-amgatuba.appspot.com",
  messagingSenderId: "707183748607",
  appId: "1:707183748607:web:531c104195f79e195733ca"
};

let db;
try {
  const app = initializeApp(firebaseConfig);
  db = getDatabase(app);
  console.log('[Firebase] conectado');
} catch (err) {
  console.error('[Firebase] erro ao inicializar:', err);
}

/* ---------- BANNERS ---------- */
function renderBanners() {
  const track = document.getElementById('bannerTrack');
  const dots = document.getElementById('bannerDots');
  const carousel = document.getElementById('bannerCarousel');
  if (!track) return;

  if (!DB.banners || DB.banners.length === 0) {
    if (carousel) carousel.style.display = 'none';
    return;
  }
  if (carousel) carousel.style.display = 'block';

  track.innerHTML = DB.banners.map(b =>
    `<div class="banner-slide" style="background-image:url('${b.image}')">` +
      `<div><small>${b.tag || ''}</small><h3>${b.titulo || ''}</h3><p>${b.sub || ''}</p></div></div>`
  ).join('');

  dots.innerHTML = DB.banners.map((_, i) =>
    `<span class="${i === 0 ? 'active' : ''}"></span>`
  ).join('');

  let idx = 0;
  track.style.transform = 'translateX(0)';
  if (window._bannerTimer) clearInterval(window._bannerTimer);
  window._bannerTimer = setInterval(() => {
    idx = (idx + 1) % DB.banners.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    document.querySelectorAll('.banner-dots span').forEach((d, i) =>
      d.classList.toggle('active', i === idx)
    );
  }, 4000);
}

/* ---------- HOME LOJAS ---------- */
function renderHomeLojas() {
  const el = document.getElementById('homeLojas');
  if (!el) return;
  if (!DB.lojas || DB.lojas.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:20px;">Nenhum comércio cadastrado ainda.</p>';
    return;
  }
  let destaques = DB.lojas.filter(l => l.destaque === true);
  if (destaques.length === 0) destaques = DB.lojas.slice(0, 4);
  el.innerHTML = destaques.map(window.storeCardHTML).join('');
}

/* ---------- OUVIR DADOS ---------- */
if (db) {
  console.log('[Firebase] lendo /banners...');
  onValue(ref(db, 'banners'), snap => {
    console.log('[Firebase] snap banners:', snap.exists(), snap.val());
    if (snap.exists()) {
      const val = snap.val();
      DB.banners = Object.keys(val).map(k => val[k]);
    } else {
      DB.banners = [];
    }
    renderBanners();
  }, err => console.error('[Firebase] erro banners:', err));

  console.log('[Firebase] lendo /lojas...');
  onValue(ref(db, 'lojas'), snap => {
    console.log('[Firebase] snap lojas:', snap.exists(), snap.val());
    if (snap.exists()) {
      const val = snap.val();
      DB.lojas = Object.keys(val).map(k => val[k]);
    } else {
      DB.lojas = [];
    }
    renderHomeLojas();
    if (window.catAtiva) window.abrirCategoria(window.catAtiva);
  }, err => console.error('[Firebase] erro lojas:', err));
} else {
  console.error('[Firebase] db não inicializado');
}