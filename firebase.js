/* =====================================================
   firebase.js — conecta no Realtime Database e renderiza
   TODOS os dados do app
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

/* ============ RENDERIZAÇÃO ============ */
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

function renderEventosLista() {
  const el = document.getElementById('listaEventos');
  if (!el) return;
  if (!DB.eventos || DB.eventos.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:20px;">Nenhum evento cadastrado ainda.</p>';
    return;
  }
  el.innerHTML = DB.eventos.map(window.eventCardHTML).join('');
}

function renderPontos() {
  const el = document.getElementById('listaPontos');
  if (!el) return;
  if (!DB.pontos || DB.pontos.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:20px;">Nenhum ponto turístico cadastrado ainda.</p>';
    return;
  }
  el.innerHTML = DB.pontos.map(window.pontoCardHTML).join('');
}

function renderHistoria() {
  const el = document.getElementById('listaHistoria');
  if (!el) return;
  if (!DB.historia || DB.historia.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:20px;">Nenhum conteúdo cadastrado ainda.</p>';
    return;
  }
  el.innerHTML = DB.historia.map(window.pontoCardHTML).join('');
}

function renderEmergenciaLista() {
  const el = document.getElementById('listaEmergencia');
  if (!el) return;
  if (!DB.emergencia || DB.emergencia.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:20px;">Nenhum telefone cadastrado ainda.</p>';
    return;
  }
  el.innerHTML = DB.emergencia.map(window.emergenciaCardHTML).join('');
}

/* ============ OUVIR FIREBASE ============ */
if (db) {

  onValue(ref(db, 'banners'), snap => {
    if (snap.exists()) {
      const val = snap.val();
      DB.banners = Object.keys(val).map(k => val[k]);
    } else { DB.banners = []; }
    renderBanners();
  }, err => console.error('[Firebase] erro banners:', err));

  onValue(ref(db, 'lojas'), snap => {
    if (snap.exists()) {
      const val = snap.val();
      DB.lojas = Object.keys(val).map(k => val[k]);
    } else { DB.lojas = []; }
    renderHomeLojas();
    if (window.catAtiva) window.abrirCategoria(window.catAtiva);
  }, err => console.error('[Firebase] erro lojas:', err));

  onValue(ref(db, 'eventos'), snap => {
    if (snap.exists()) {
      const val = snap.val();
      DB.eventos = Object.keys(val).map(k => val[k]);
    } else { DB.eventos = []; }
    renderEventosLista();
  }, err => console.error('[Firebase] erro eventos:', err));

  onValue(ref(db, 'pontos'), snap => {
    if (snap.exists()) {
      const val = snap.val();
      DB.pontos = Object.keys(val).map(k => val[k]);
    } else { DB.pontos = []; }
    renderPontos();
  }, err => console.error('[Firebase] erro pontos:', err));

  onValue(ref(db, 'historia'), snap => {
    if (snap.exists()) {
      const val = snap.val();
      DB.historia = Object.keys(val).map(k => val[k]);
    } else { DB.historia = []; }
    renderHistoria();
  }, err => console.error('[Firebase] erro historia:', err));

  onValue(ref(db, 'emergencia'), snap => {
    if (snap.exists()) {
      const val = snap.val();
      DB.emergencia = Object.keys(val).map(k => val[k]);
    } else { DB.emergencia = []; }
    renderEmergenciaLista();
  }, err => console.error('[Firebase] erro emergencia:', err));

} else {
  console.error('[Firebase] db não inicializado');
}