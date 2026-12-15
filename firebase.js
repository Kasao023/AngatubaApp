/* =====================================================
   firebase.js — conecta no Realtime Database
   COM FALLBACK LOCAL para não travar se Firebase falhar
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

// ============ DADOS DE FALLBACK (aparecem se o Firebase falhar) ============
const FALLBACK = {
  banners: [
    { titulo: "Bem-vindo a Angatuba", sub: "A cidade na palma da mão", tag: "ANGATUBA", image: "brasaoMunicipal.png" }
  ],
  lojas: [
    { id: 1, nome: "Restaurante Sabor da Serra", categoria: "Restaurantes", emoji: "🍽️", descricao: "Comida caseira e delivery.", endereco: "Rua XV de Novembro, 250", telefone: "(15) 99999-1111", whatsapp: "5515999991111", destaque: true },
    { id: 2, nome: "Pizzaria Forno de Pedra", categoria: "Pizzarias", emoji: "🍕", descricao: "Pizzas artesanais.", endereco: "Rua Rio Branco, 90", telefone: "(15) 99999-8888", whatsapp: "5515999998888", destaque: true }
  ],
  eventos: [
    { titulo: "Festival Gastronômico", local: "Praça Central", dia: "15", mes: "MAR" },
    { titulo: "Feira do Produtor", local: "Mercado Municipal", dia: "22", mes: "FEV" }
  ],
  pontos: [],
  historia: [],
  emergencia: [
    { nome: "Polícia Militar", numero: "190", icon: "🚔" },
    { nome: "SAMU", numero: "192", icon: "🚑" },
    { nome: "Bombeiros", numero: "193", icon: "🚒" }
  ]
};

let db = null;
let firebaseOK = false;

try {
  const app = initializeApp(firebaseConfig);
  db = getDatabase(app);
  console.log('[Firebase] conectado');
  firebaseOK = true;
} catch (err) {
  console.error('[Firebase] erro ao inicializar:', err);
}

/* ============ FUNÇÕES DE RENDERIZAÇÃO ============ */

function renderBanners() {
  const track = document.getElementById('bannerTrack');
  const dots = document.getElementById('bannerDots');
  const carousel = document.getElementById('bannerCarousel');
  if (!track) return;

  const lista = (DB.banners && DB.banners.length > 0) ? DB.banners : FALLBACK.banners;
  if (!lista || lista.length === 0) {
    if (carousel) carousel.style.display = 'none';
    return;
  }
  if (carousel) carousel.style.display = 'block';

  track.innerHTML = lista.map(b =>
    `<div class="banner-slide" style="background-image:url('${b.image}')">` +
      `<div><small>${b.tag || ''}</small><h3>${b.titulo || ''}</h3><p>${b.sub || ''}</p></div></div>`
  ).join('');

  dots.innerHTML = lista.map((_, i) =>
    `<span class="${i === 0 ? 'active' : ''}"></span>`
  ).join('');

  let idx = 0;
  track.style.transform = 'translateX(0)';
  if (window._bannerTimer) clearInterval(window._bannerTimer);
  if (lista.length > 1) {
    window._bannerTimer = setInterval(() => {
      idx = (idx + 1) % lista.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      document.querySelectorAll('.banner-dots span').forEach((d, i) =>
        d.classList.toggle('active', i === idx)
      );
    }, 4000);
  }
}

function renderHomeLojas() {
  const el = document.getElementById('homeLojas');
  if (!el) return;

  const lista = (DB.lojas && DB.lojas.length > 0) ? DB.lojas : FALLBACK.lojas;
  if (!lista || lista.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:20px;">Nenhum comércio cadastrado ainda.</p>';
    return;
  }
  let destaques = lista.filter(l => l.destaque === true);
  if (destaques.length === 0) destaques = lista.slice(0, 4);
  el.innerHTML = destaques.map(window.storeCardHTML).join('');
}

function renderHomeEventos() {
  const el = document.getElementById('homeEventos');
  if (!el) return;

  const lista = (DB.eventos && DB.eventos.length > 0) ? DB.eventos : FALLBACK.eventos;
  if (!lista || lista.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:20px;">Nenhum evento cadastrado ainda.</p>';
    return;
  }
  el.innerHTML = lista.slice(0, 3).map(window.eventCardHTML).join('');
}

function renderEventosLista() {
  const el = document.getElementById('listaEventos');
  if (!el) return;

  const lista = (DB.eventos && DB.eventos.length > 0) ? DB.eventos : FALLBACK.eventos;
  if (!lista || lista.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:20px;">Nenhum evento cadastrado ainda.</p>';
    return;
  }
  el.innerHTML = lista.map(window.eventCardHTML).join('');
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

  const lista = (DB.emergencia && DB.emergencia.length > 0) ? DB.emergencia : FALLBACK.emergencia;
  if (!lista || lista.length === 0) {
    el.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:20px;">Nenhum telefone cadastrado ainda.</p>';
    return;
  }
  el.innerHTML = lista.map(window.emergenciaCardHTML).join('');
}

/* ============ RENDERIZA TUDO COM FALLBACK IMEDIATAMENTE ============ */
// Isso garante que o app NUNCA fica em "Carregando..." 
document.addEventListener('DOMContentLoaded', () => {
  console.log('[firebase.js] renderizando com fallback...');
  renderBanners();
  renderHomeLojas();
  renderHomeEventos();
  renderEventosLista();
  renderPontos();
  renderHistoria();
  renderEmergenciaLista();
});

/* ============ OUVIR FIREBASE (atualiza quando chegar) ============ */
if (db) {

  onValue(ref(db, 'banners'), snap => {
    console.log('[Firebase] banners atualizados');
    if (snap.exists()) {
      const val = snap.val();
      DB.banners = Object.keys(val).map(k => val[k]);
    } else { DB.banners = []; }
    renderBanners();
  }, err => console.error('[Firebase] erro banners:', err));

  onValue(ref(db, 'lojas'), snap => {
    console.log('[Firebase] lojas atualizadas');
    if (snap.exists()) {
      const val = snap.val();
      DB.lojas = Object.keys(val).map(k => val[k]);
    } else { DB.lojas = []; }
    renderHomeLojas();
    if (window.catAtiva) window.abrirCategoria(window.catAtiva);
  }, err => console.error('[Firebase] erro lojas:', err));

  onValue(ref(db, 'eventos'), snap => {
    console.log('[Firebase] eventos atualizados');
    if (snap.exists()) {
      const val = snap.val();
      DB.eventos = Object.keys(val).map(k => val[k]);
    } else { DB.eventos = []; }
    renderHomeEventos();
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
  console.error('[Firebase] db não inicializado — usando fallback apenas');
}