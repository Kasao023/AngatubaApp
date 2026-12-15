/* =====================================================
   app.js — SHELL DO APP (navegação + UI)
   NÃO usa Firebase. Carrega como script comum.
   Todas as funções em window para funcionar no onclick
   ===================================================== */

var DB = { banners: [], lojas: [] };  // será preenchido pelo firebase.js
var catAtiva = null;
var toastTimer = null;

/* ---------- NAVEGAÇÃO ---------- */
window.goTo = function (page) {
  document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); });
  var target = document.getElementById('page-' + page);
  if (!target) return;

  target.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(function (b) {
    b.classList.toggle('active', b.dataset.page === page);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  window.closeDrawer();
};

window.toggleDrawer = function () {
  var d = document.getElementById('drawer');
  var o = document.getElementById('overlay');
  if (d) d.classList.toggle('open');
  if (o) o.classList.toggle('show');
};

window.closeDrawer = function () {
  var d = document.getElementById('drawer');
  var o = document.getElementById('overlay');
  if (d) d.classList.remove('open');
  if (o) o.classList.remove('show');
};

/* ---------- TOAST ---------- */
window.toast = function (msg) {
  var t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
};

/* ---------- LOGIN SIMPLES ---------- */
window.fazerLogin = function () {
  var nome = prompt('Digite seu nome:');
  if (!nome) return;
  localStorage.setItem('user_nome', nome);
  var pn = document.getElementById('perfilNome');
  var pi = document.getElementById('perfilInfo');
  var bl = document.getElementById('btnLogin');
  if (pn) pn.textContent = nome;
  if (pi) pi.textContent = 'Cadastro ativo';
  if (bl) bl.textContent = 'Editar perfil';
  atualizarSaudacao();
  window.toast('Bem-vindo(a), ' + nome + '!');
};

function atualizarSaudacao() {
  var h = new Date().getHours();
  var g = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  var nome = localStorage.getItem('user_nome');
  var el = document.getElementById('greetingText');
  if (el) el.textContent = nome ? g + ', ' + nome.split(' ')[0] + ' 👋' : g + ', bem-vindo 👋';
}

function atualizarPerfilSalvo() {
  var nome = localStorage.getItem('user_nome');
  if (!nome) return;
  var pn = document.getElementById('perfilNome');
  var pi = document.getElementById('perfilInfo');
  var bl = document.getElementById('btnLogin');
  if (pn) pn.textContent = nome;
  if (pi) pi.textContent = 'Cadastro ativo';
  if (bl) bl.textContent = 'Editar perfil';
}

/* ---------- CATEGORIAS (fixas) ---------- */
var CATEGORIAS = [
  { nome: "Academias", emoji: "🏋️" },
  { nome: "Acessórios e Bijuterias", emoji: "💍" },
  { nome: "Açougues", emoji: "🥩" },
  { nome: "Artesão", emoji: "🎨" },
  { nome: "Assistência Técnica", emoji: "🔧" },
  { nome: "Auto Elétricas", emoji: "🔋" },
  { nome: "Autoescolas", emoji: "🚗" },
  { nome: "Bancos", emoji: "🏦" },
  { nome: "Beleza e Estética", emoji: "💅" },
  { nome: "Padarias e Confeitarias", emoji: "🥐" },
  { nome: "Pet Shop", emoji: "🐶" },
  { nome: "Pizzarias", emoji: "🍕" },
  { nome: "Restaurantes", emoji: "🍽️" },
  { nome: "Supermercados", emoji: "🛒" }
];

function renderCategorias() {
  var el = document.getElementById('categoryList');
  if (!el) return;
  el.innerHTML = CATEGORIAS.map(function (c) {
    return '<div class="category-item" onclick="window.abrirCategoria(\'' + c.nome + '\')">' +
      '<div class="cat-emoji">' + c.emoji + '</div><span>' + c.nome + '</span></div>';
  }).join('');
}

window.abrirCategoria = function (nomeCat) {
  catAtiva = nomeCat;
  var lista = DB.lojas.filter(function (l) { return l.categoria === nomeCat; });
  var html = lista.length
    ? lista.map(storeCardHTML).join('')
    : '<p style="text-align:center;padding:20px;color:#94a3b8">Nenhuma loja cadastrada aqui ainda.</p>';
  document.getElementById('listaGuia').innerHTML = html;
  document.getElementById('categoryList').style.display = 'none';
  document.getElementById('guiaLojasContainer').style.display = 'block';
};

window.voltarCategorias = function () {
  catAtiva = null;
  var inp = document.getElementById('searchGuia');
  if (inp) inp.value = '';
  document.getElementById('guiaLojasContainer').style.display = 'none';
  document.getElementById('categoryList').style.display = 'flex';
};

window.buscarNoGuia = function () {
  var inp = document.getElementById('searchGuia');
  var busca = (inp && inp.value || '').toLowerCase();
  if (busca.length > 0) {
    var lista = DB.lojas.filter(function (l) {
      return (l.nome || '').toLowerCase().indexOf(busca) > -1 ||
             (l.categoria || '').toLowerCase().indexOf(busca) > -1 ||
             (l.descricao || '').toLowerCase().indexOf(busca) > -1;
    });
    var html = lista.length
      ? lista.map(storeCardHTML).join('')
      : '<p style="text-align:center;padding:20px;color:#94a3b8">Nenhuma loja encontrada.</p>';
    document.getElementById('listaGuia').innerHTML = html;
    document.getElementById('categoryList').style.display = 'none';
    document.getElementById('guiaLojasContainer').style.display = 'block';
  } else {
    window.voltarCategorias();
  }
};

window.abrirCategoriaTurismo = function (nomeCat) {
  window.goTo('guia');
  setTimeout(function () { window.abrirCategoria(nomeCat); }, 100);
};

/* ---------- CARD DE LOJA (usado pelo firebase.js também) ---------- */
function storeCardHTML(loja) {
  var thumb = loja.image
    ? '<div class="store-thumb" style="background-image:url(\'' + loja.image + '\');"></div>'
    : '<div class="store-thumb">' + (loja.emoji || '🏪') + '</div>';

  return '<div class="store-card" onclick="window.abrirLoja(\'' + (loja.id || '') + '\')">' +
    thumb +
    '<div class="store-body">' +
      '<h4>' + (loja.nome || '') + '</h4>' +
      '<span class="cat-tag">' + (loja.categoria || '') + '</span>' +
      '<p>' + (loja.descricao || '') + '</p>' +
    '</div></div>';
}
window.storeCardHTML = storeCardHTML;

window.abrirLoja = function (id) {
  var l = DB.lojas.find(function (x) { return String(x.id) === String(id); });
  if (!l) return;

  var topo = l.image
    ? '<div class="detail-thumb" style="background-image:url(\'' + l.image + '\');"></div>'
    : '<div class="detail-thumb">' + (l.emoji || '🏪') + '</div>';

  var telDigits = (l.telefone || '').replace(/\D/g, '');

  document.getElementById('modalConteudo').innerHTML =
    topo +
    '<span class="detail-cat">' + l.categoria + '</span>' +
    '<h2 class="detail-title">' + l.nome + '</h2>' +
    '<p style="font-size:13px;color:#475569;margin-bottom:8px;font-weight:500">' + l.descricao + '</p>' +
    '<div class="detail-info-row"><strong>📍 Endereço</strong><span>' + l.endereco + '</span></div>' +
    '<div class="detail-info-row"><strong>📞 Telefone</strong><span>' + l.telefone + '</span></div>' +
    '<div class="detail-actions">' +
      '<button class="btn-call" onclick="window.location.href=\'tel:' + telDigits + '\'">📞 Ligar</button>' +
      '<button class="btn-wpp" onclick="window.open(\'https://wa.me/' + l.whatsapp + '\',\'_blank\')">💬 WhatsApp</button>' +
    '</div>';
  document.getElementById('modalDetalhe').classList.add('open');
};

window.fecharModal = function () {
  document.getElementById('modalDetalhe').classList.remove('open');
};

/* ---------- EVENTOS E EMERGÊNCIA (fixos) ---------- */
var EVENTOS = [
  { id: 1, titulo: "Festival Gastronômico", local: "Praça Central", dia: "15", mes: "MAR" },
  { id: 2, titulo: "Feira do Produtor", local: "Mercado Municipal", dia: "22", mes: "FEV" },
  { id: 3, titulo: "Aniversário da Cidade", local: "Centro", dia: "20", mes: "MAI" }
];

var EMERGENCIA = [
  { nome: "Polícia Militar", numero: "190", icon: "🚔" },
  { nome: "SAMU", numero: "192", icon: "🚑" },
  { nome: "Bombeiros", numero: "193", icon: "🚒" },
  { nome: "Defesa Civil", numero: "199", icon: "🛡️" }
];

function renderEventos() {
  var el = document.getElementById('listaEventos');
  if (!el) return;
  el.innerHTML = EVENTOS.map(function (e) {
    return '<div class="event-card"><div class="event-date"><div class="day">' + e.dia +
      '</div><div class="month">' + e.mes + '</div></div><div class="event-body">' +
      '<h4>' + e.titulo + '</h4><p>📍 ' + e.local + '</p></div></div>';
  }).join('');
}

function renderEmergencia() {
  var el = document.getElementById('listaEmergencia');
  if (!el) return;
  el.innerHTML = EMERGENCIA.map(function (e) {
    return '<div class="emergency-card" onclick="window.location.href=\'tel:' + e.numero.replace(/\D/g, '') + '\'">' +
      '<div class="emergency-icon">' + e.icon + '</div>' +
      '<div><strong>' + e.nome + '</strong><span>' + e.numero + '</span></div></div>';
  }).join('');
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', function () {
  atualizarSaudacao();
  atualizarPerfilSalvo();
  renderCategorias();
  renderEventos();
  renderEmergencia();
});