/* =====================================================
   app.js — SHELL DO APP (navegação + UI)
   ===================================================== */

var DB = {
  banners: [],
  lojas: [],
  eventos: [],
  pontos: [],
  historia: [],
  emergencia: []
};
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

/* ---------- LOGIN ---------- */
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

/* ---------- CATEGORIAS COM IMAGENS (Unsplash) ---------- */
var CATEGORIAS = [
  { nome: "Academias", emoji: "🏋️", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&q=80" },
  { nome: "Acessórios e Bijuterias", emoji: "💍", img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200&q=80" },
  { nome: "Açougues", emoji: "🥩", img: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=200&q=80" },
  { nome: "Artesão", emoji: "🎨", img: "https://images.unsplash.com/photo-1459908676235-d5f02a50184b?w=200&q=80" },
  { nome: "Assistência Técnica", emoji: "🔧", img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=200&q=80" },
  { nome: "Auto Elétricas", emoji: "🔋", img: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=200&q=80" },
  { nome: "Autoescolas", emoji: "🚗", img: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=200&q=80" },
  { nome: "Bancos", emoji: "🏦", img: "https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?w=200&q=80" },
  { nome: "Beleza e Estética", emoji: "💅", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=200&q=80" },
  { nome: "Hotéis e Pousadas", emoji: "🏨", img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&q=80" },
  { nome: "Padarias e Confeitarias", emoji: "🥐", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&q=80" },
  { nome: "Pet Shop", emoji: "🐶", img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=200&q=80" },
  { nome: "Pizzarias", emoji: "🍕", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80" },
  { nome: "Postos de Combustível", emoji: "⛽", img: "https://images.unsplash.com/photo-1545262810-77515befe149?w=200&q=80" },
  { nome: "Restaurantes", emoji: "🍽️", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200&q=80" },
  { nome: "Supermercados", emoji: "🛒", img: "https://images.unsplash.com/photo-1601599963565-b7ba29c8e3ff?w=200&q=80" }
];

function renderCategorias() {
  var el = document.getElementById('categoryList');
  if (!el) return;
  el.innerHTML = CATEGORIAS.map(function (c) {
    var imgHtml = c.img
      ? '<img src="' + c.img + '" alt="' + c.nome + '" loading="lazy" onerror="this.style.display=\'none\';this.parentElement.textContent=\'' + c.emoji + '\'">'
      : c.emoji;
    return '<div class="category-item" onclick="window.abrirCategoria(\'' + c.nome + '\')">' +
      '<div class="cat-emoji">' + imgHtml + '</div><span>' + c.nome + '</span></div>';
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

/* ---------- CARDS DE LOJA (fallback de imagem) ---------- */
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
    '<p style="font-size:13px;color:#475569;margin-bottom:12px;font-weight:500">' + l.descricao + '</p>' +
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

function eventCardHTML(e) {
  return '<div class="event-card">' +
    '<div class="event-date">' +
      '<div class="day">' + (e.dia || '') + '</div>' +
      '<div class="month">' + (e.mes || '') + '</div>' +
    '</div>' +
    '<div class="event-body">' +
      '<h4>' + (e.titulo || '') + '</h4>' +
      '<p>📍 ' + (e.local || '') + '</p>' +
    '</div></div>';
}
window.eventCardHTML = eventCardHTML;

function pontoCardHTML(p) {
  var img = p.image
    ? '<img src="' + p.image + '" alt="' + (p.titulo || '') + '" loading="lazy">'
    : '';
  return '<div class="news-card">' +
    img +
    '<div class="news-body">' +
      (p.tag ? '<span class="news-tag">' + p.tag + '</span>' : '') +
      '<h4>' + (p.titulo || '') + '</h4>' +
      '<p>' + (p.descricao || '') + '</p>' +
    '</div></div>';
}
window.pontoCardHTML = pontoCardHTML;

function emergenciaCardHTML(e) {
  var numDigits = (e.numero || '').replace(/\D/g, '');
  return '<div class="emergency-card" onclick="window.location.href=\'tel:' + numDigits + '\'">' +
    '<div class="emergency-icon">' + (e.icon || '🚨') + '</div>' +
    '<div><strong>' + (e.nome || '') + '</strong><span>' + (e.numero || '') + '</span></div>' +
  '</div>';
}
window.emergenciaCardHTML = emergenciaCardHTML;

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', function () {
  atualizarSaudacao();
  atualizarPerfilSalvo();
  renderCategorias();
});