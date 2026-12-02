/* ============ DADOS ============ */
var DATA = {
  banners: [
    { titulo: "Festival Gastronômico 2026", sub: "15 a 17 de março · Praça Central", tag: "EVENTO", bg: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" },
    { titulo: "Cupons de até 30% OFF", sub: "Nas lojas parceiras do app", tag: "PROMOÇÃO", bg: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80" },
    { titulo: "Represa de Jurumirim", sub: "Um dos cartões-postais da cidade", tag: "TURISMO", bg: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80" }
  ],
  categorias: ["Todos", "Restaurantes", "Comércio", "Serviços", "Saúde", "Beleza", "Automotivo", "Petshop"],
  lojas: [
    { id: 1, nome: "Restaurante Sabor da Serra", categoria: "Restaurantes", emoji: "🍽️", descricao: "Comida caseira, self-service e delivery.", endereco: "Rua XV de Novembro, 250 - Centro", telefone: "(15) 99999-1111", whatsapp: "5515999991111", rating: 4.8, destaque: true },
    { id: 2, nome: "Farmácia Saúde Já", categoria: "Saúde", emoji: "💊", descricao: "Medicamentos, perfumaria e entrega grátis.", endereco: "Av. Brasil, 1200 - Centro", telefone: "(15) 99999-2222", whatsapp: "5515999992222", rating: 4.6, destaque: true },
    { id: 3, nome: "Salão Bela Vida", categoria: "Beleza", emoji: "💅", descricao: "Corte, escova, unha e maquiagem.", endereco: "Rua José Bonifácio, 88", telefone: "(15) 99999-3333", whatsapp: "5515999993333", rating: 4.9, destaque: true },
    { id: 4, nome: "Auto Center Angatuba", categoria: "Automotivo", emoji: "🚗", descricao: "Troca de óleo, alinhamento e revisão.", endereco: "Av. Marginal, 450", telefone: "(15) 99999-4444", whatsapp: "5515999994444", rating: 4.5, destaque: true },
    { id: 5, nome: "Mercado Bom Preço", categoria: "Comércio", emoji: "🛒", descricao: "Hortifruti, açougue e mercearia.", endereco: "Rua das Palmeiras, 320", telefone: "(15) 99999-5555", whatsapp: "5515999995555", rating: 4.4, destaque: false },
    { id: 6, nome: "Pet Shop Amigo Fiel", categoria: "Petshop", emoji: "🐶", descricao: "Banho, tosa, ração e acessórios.", endereco: "Rua Amazonas, 40", telefone: "(15) 99999-6666", whatsapp: "5515999996666", rating: 4.7, destaque: false },
    { id: 7, nome: "Chaveiro & Assistência 24h", categoria: "Serviços", emoji: "🔧", descricao: "Chaveiro, eletricista e hidráulica.", endereco: "Rua São Paulo, 500", telefone: "(15) 99999-7777", whatsapp: "5515999997777", rating: 4.3, destaque: false },
    { id: 8, nome: "Pizzaria Forno de Pedra", categoria: "Restaurantes", emoji: "🍕", descricao: "Pizzas artesanais e delivery rápido.", endereco: "Rua Rio Branco, 90", telefone: "(15) 99999-8888", whatsapp: "5515999998888", rating: 4.9, destaque: true }
  ],
  noticias: [
    { id: 1, tag: "Cidade", titulo: "Angatuba inaugura novo parque municipal", resumo: "Espaço conta com trilhas, playground e área de piquenique.", data: "12/02/2026", img: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&q=80" },
    { id: 2, tag: "Eventos", titulo: "Festival Gastronômico movimenta o comércio local", resumo: "Mais de 40 barracas atraem visitantes de toda a região.", data: "08/02/2026", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80" },
    { id: 3, tag: "Economia", titulo: "Feira do Produtor Rural é ampliada", resumo: "Novos horários e mais produtores participam da feira.", data: "01/02/2026", img: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80" }
  ],
  eventos: [
    { id: 1, titulo: "Festival Gastronômico", local: "Praça Central", dia: "15", mes: "MAR" },
    { id: 2, titulo: "Feira do Produtor", local: "Mercado Municipal", dia: "22", mes: "FEV" },
    { id: 3, titulo: "Aniversário da Cidade", local: "Centro", dia: "20", mes: "MAI" },
    { id: 4, titulo: "Cavalgada Rural", local: "Estrada do Caju", dia: "05", mes: "ABR" }
  ],
  turismo: [
    { id: 1, tag: "Turismo", titulo: "Represa de Jurumirim", resumo: "Esportes náuticos, pesca e pôr do sol incrível.", data: "Ponto turístico", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80" },
    { id: 2, tag: "Lazer", titulo: "Parque Municipal", resumo: "Trilhas, lago, playground e áreas para piquenique.", data: "Lazer", img: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&q=80" }
  ],
  cupons: [
    { id: 1, titulo: "10% OFF em qualquer prato", parceiro: "Restaurante Sabor da Serra", codigo: "ANG10", validade: "31/12/2026" },
    { id: 2, titulo: "R$ 15 de desconto acima de R$ 80", parceiro: "Farmácia Saúde Já", codigo: "FARM15", validade: "30/06/2026" },
    { id: 3, titulo: "Corte + escova por R$ 60", parceiro: "Salão Bela Vida", codigo: "BELEZA60", validade: "31/03/2026" },
    { id: 4, titulo: "Pizza grande + refri grátis", parceiro: "Pizzaria Forno de Pedra", codigo: "PIZZAOFF", validade: "15/04/2026" }
  ],
  sorteios: [
    { id: 1, titulo: "Jantar para 2 pessoas", parceiro: "Restaurante Sabor da Serra", descricao: "Concorra a um jantar completo para 2 pessoas.", validade: "10/04/2026" },
    { id: 2, titulo: "Kit de beleza premium", parceiro: "Salão Bela Vida", descricao: "Kit com produtos de cabelo e maquiagem.", validade: "20/03/2026" }
  ],
  emergencia: [
    { nome: "Polícia Militar", numero: "190", icon: "🚔" },
    { nome: "SAMU", numero: "192", icon: "🚑" },
    { nome: "Bombeiros", numero: "193", icon: "🚒" },
    { nome: "Defesa Civil", numero: "199", icon: "🛡️" },
    { nome: "Delegacia", numero: "(15) 3331-1234", icon: "👮" }
  ]
};

var catAtiva = 'Todos';
var bannerIndex = 0;
var bannerTimer = null;
var toastTimer = null;

/* ============ NAVEGAÇÃO ============ */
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

/* ============ SAUDAÇÃO ============ */
function atualizarSaudacao() {
  try {
    var h = new Date().getHours();
    var g = 'Olá';
    if (h < 12) g = 'Bom dia';
    else if (h < 18) g = 'Boa tarde';
    else g = 'Boa noite';
    var nome = localStorage.getItem('user_nome');
    var el = document.getElementById('greetingText');
    if (el) el.textContent = nome
      ? g + ', ' + nome.split(' ')[0] + ' 👋'
      : g + ', bem-vindo 👋';
  } catch (e) { console.warn(e); }
}

/* ============ BANNER ============ */
function renderBanners() {
  var track = document.getElementById('bannerTrack');
  var dots = document.getElementById('bannerDots');
  if (!track || !dots) return;

  track.innerHTML = DATA.banners.map(function (b) {
    return '<div class="banner-slide" style="background-image:url(\'' + b.bg + '\')">' +
      '<div><small>' + b.tag + '</small><h3>' + b.titulo + '</h3><p>' + b.sub + '</p></div></div>';
  }).join('');

  dots.innerHTML = DATA.banners.map(function (_, i) {
    return '<span class="' + (i === 0 ? 'active' : '') + '"></span>';
  }).join('');

  if (bannerTimer) clearInterval(bannerTimer);
  bannerTimer = setInterval(function () {
    bannerIndex = (bannerIndex + 1) % DATA.banners.length;
    track.style.transform = 'translateX(-' + (bannerIndex * 100) + '%)';
    document.querySelectorAll('.banner-dots span').forEach(function (d, i) {
      d.classList.toggle('active', i === bannerIndex);
    });
  }, 4500);
}

/* ============ LOJAS ============ */
function storeCardHTML(loja) {
  return '<div class="store-card" onclick="window.abrirLoja(' + loja.id + ')">' +
    '<div class="store-thumb">' + loja.emoji + '</div>' +
    '<div class="store-body">' +
      '<h4>' + loja.nome + '</h4>' +
      '<span class="cat-tag">' + loja.categoria + '</span>' +
      '<p>' + loja.descricao + '</p>' +
      '<div class="rating">★ ' + loja.rating.toFixed(1) + '</div>' +
    '</div></div>';
}

function renderHomeLojas() {
  var el = document.getElementById('homeLojas');
  if (!el) return;
  el.innerHTML = DATA.lojas.filter(function (l) { return l.destaque; })
    .slice(0, 4).map(storeCardHTML).join('');
}

window.renderGuia = function () {
  var lista = DATA.lojas.slice();
  var buscaEl = document.getElementById('searchGuia');
  var busca = buscaEl ? buscaEl.value.toLowerCase() : '';

  if (catAtiva !== 'Todos') {
    lista = lista.filter(function (l) { return l.categoria === catAtiva; });
  }
  if (busca) {
    lista = lista.filter(function (l) {
      return l.nome.toLowerCase().indexOf(busca) > -1 ||
        l.descricao.toLowerCase().indexOf(busca) > -1 ||
        l.categoria.toLowerCase().indexOf(busca) > -1;
    });
  }

  var el = document.getElementById('listaGuia');
  if (!el) return;
  el.innerHTML = lista.length
    ? lista.map(storeCardHTML).join('')
    : '<p style="text-align:center;color:#94a3b8;padding:40px 20px;font-size:14px;font-weight:600">Nenhum resultado encontrado 😕</p>';
};

function renderCatChips() {
  var el = document.getElementById('catChips');
  if (!el) return;
  el.innerHTML = DATA.categorias.map(function (c) {
    return '<button class="cat-chip ' + (c === catAtiva ? 'active' : '') +
      '" onclick="window.filtrarCat(\'' + c + '\')">' + c + '</button>';
  }).join('');
}

window.filtrarCat = function (cat) {
  catAtiva = cat;
  renderCatChips();
  window.renderGuia();
};

/* ============ NOTÍCIAS ============ */
function newsCardHTML(n) {
  return '<div class="news-card">' +
    '<img src="' + n.img + '" alt="' + n.titulo + '" loading="lazy">' +
    '<div class="news-body">' +
      '<span class="news-tag">' + n.tag + '</span>' +
      '<h4>' + n.titulo + '</h4>' +
      '<p>' + n.resumo + '</p>' +
      '<div class="date">📅 ' + n.data + '</div>' +
    '</div></div>';
}
function renderHomeNoticias() {
  var el = document.getElementById('homeNoticias');
  if (!el) return;
  el.innerHTML = DATA.noticias.slice(0, 2).map(newsCardHTML).join('');
}
function renderNoticias() {
  var el = document.getElementById('listaNoticias');
  if (!el) return;
  el.innerHTML = DATA.noticias.map(newsCardHTML).join('');
}
function renderTurismo() {
  var el = document.getElementById('listaTurismo');
  if (!el) return;
  el.innerHTML = DATA.turismo.map(newsCardHTML).join('');
}

/* ============ EVENTOS ============ */
function eventCardHTML(e) {
  return '<div class="event-card">' +
    '<div class="event-date"><div class="day">' + e.dia + '</div>' +
    '<div class="month">' + e.mes + '</div></div>' +
    '<div class="event-body"><h4>' + e.titulo + '</h4>' +
    '<p>📍 ' + e.local + '</p></div></div>';
}
function renderHomeEventos() {
  var el = document.getElementById('homeEventos');
  if (!el) return;
  el.innerHTML = DATA.eventos.slice(0, 2).map(eventCardHTML).join('');
}
function renderEventos() {
  var el = document.getElementById('listaEventos');
  if (!el) return;
  el.innerHTML = DATA.eventos.map(eventCardHTML).join('');
}

/* ============ CUPONS ============ */
function cupomCardHTML(c) {
  return '<div class="coupon-card"><div class="coupon-side"></div>' +
    '<div class="coupon-content">' +
      '<span class="badge-promo">🎟️ Cupom</span>' +
      '<h4>' + c.titulo + '</h4>' +
      '<p class="partner">📍 ' + c.parceiro + '</p>' +
      '<div class="coupon-code-row">' +
        '<div class="coupon-code">' + c.codigo + '</div>' +
        '<button class="btn-copy" onclick="window.copiarCupom(\'' + c.codigo + '\')">Copiar</button>' +
      '</div>' +
      '<p class="coupon-valid">Válido até ' + c.validade + '</p>' +
    '</div></div>';
}
function renderCupons() {
  var el = document.getElementById('listaCupons');
  if (!el) return;
  el.innerHTML = DATA.cupons.map(cupomCardHTML).join('');
}

/* ============ SORTEIOS ============ */
function sorteioCardHTML(s) {
  return '<div class="coupon-card"><div class="coupon-side green"></div>' +
    '<div class="coupon-content">' +
      '<span class="badge-promo">🎁 Sorteio</span>' +
      '<h4>' + s.titulo + '</h4>' +
      '<p class="partner">📍 ' + s.parceiro + '</p>' +
      '<p style="font-size:12px;color:#475569;margin:4px 0 12px;font-weight:500">' + s.descricao + '</p>' +
      '<button class="btn-copy" style="background:linear-gradient(135deg,#10b981,#059669);width:100%;padding:12px" onclick="window.participar(\'' + s.titulo + '\')">Participar grátis</button>' +
      '<p class="coupon-valid">Sorteio em ' + s.validade + '</p>' +
    '</div></div>';
}
function renderSorteios() {
  var el = document.getElementById('listaSorteios');
  if (!el) return;
  el.innerHTML = DATA.sorteios.map(sorteioCardHTML).join('');
}

/* ============ EMERGÊNCIA ============ */
function renderEmergencia() {
  var el = document.getElementById('listaEmergencia');
  if (!el) return;
  el.innerHTML = DATA.emergencia.map(function (e) {
    return '<div class="emergency-card" onclick="window.location.href=\'tel:' + e.numero.replace(/\D/g, '') + '\'">' +
      '<div class="emergency-icon">' + e.icon + '</div>' +
      '<div><strong>' + e.nome + '</strong><span>' + e.numero + '</span></div></div>';
  }).join('');
}

/* ============ MODAL LOJA ============ */
window.abrirLoja = function (id) {
  var l = DATA.lojas.find(function (x) { return x.id === id; });
  if (!l) return;
  var conteudo = document.getElementById('modalConteudo');
  if (!conteudo) return;

  conteudo.innerHTML =
    '<div class="detail-thumb">' + l.emoji + '</div>' +
    '<span class="detail-cat">' + l.categoria + '</span>' +
    '<h2 class="detail-title">' + l.nome + '</h2>' +
    '<div class="detail-rating">★ ' + l.rating.toFixed(1) + ' · Excelente</div>' +
    '<p style="font-size:13px;color:#475569;margin-bottom:8px;font-weight:500">' + l.descricao + '</p>' +
    '<div class="detail-info-row"><strong>📍 Endereço</strong><span>' + l.endereco + '</span></div>' +
    '<div class="detail-info-row"><strong>📞 Telefone</strong><span>' + l.telefone + '</span></div>' +
    '<div class="detail-actions">' +
      '<button class="btn-call" onclick="window.location.href=\'tel:' + l.telefone.replace(/\D/g, '') + '\'">📞 Ligar</button>' +
      '<button class="btn-wpp" onclick="window.open(\'https://wa.me/' + l.whatsapp + '\',\'_blank\')">💬 WhatsApp</button>' +
    '</div>';

  document.getElementById('modalDetalhe').classList.add('open');
};

window.fecharModal = function () {
  var m = document.getElementById('modalDetalhe');
  if (m) m.classList.remove('open');
};

/* ============ AÇÕES ============ */
window.copiarCupom = function (codigo) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(codigo).then(function () {
      window.toast('Cupom copiado: ' + codigo);
    });
  } else {
    window.toast('Cupom: ' + codigo);
  }
};

window.participar = function (titulo) {
  window.toast('🎉 Você participou: ' + titulo);
  var s = document.getElementById('statSorteios');
  if (s) s.textContent = (+s.textContent || 0) + 1;
};

window.fazerLogin = function () {
  var nome = prompt('Digite seu nome:');
  if (!nome) return;
  localStorage.setItem('user_nome', nome);
  atualizarPerfil();
  atualizarSaudacao();
  window.toast('Bem-vindo(a), ' + nome + '!');
};

function atualizarPerfil() {
  var nome = localStorage.getItem('user_nome');
  if (nome) {
    var pn = document.getElementById('perfilNome');
    var pi = document.getElementById('perfilInfo');
    var bl = document.getElementById('btnLogin');
    if (pn) pn.textContent = nome;
    if (pi) pi.textContent = 'Cadastro ativo · participe dos sorteios';
    if (bl) bl.textContent = 'Editar perfil';
  }
}

/* ============ TOAST ============ */
window.toast = function (msg) {
  var t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
};

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', function () {
  try { renderBanners(); } catch (e) { console.warn('banners', e); }
  try { renderHomeLojas(); } catch (e) { console.warn('lojas', e); }
  try { renderHomeNoticias(); } catch (e) { console.warn('noticias', e); }
  try { renderHomeEventos(); } catch (e) { console.warn('eventos', e); }
  try { renderCatChips(); } catch (e) { console.warn('chips', e); }
  try { window.renderGuia(); } catch (e) { console.warn('guia', e); }
  try { renderNoticias(); } catch (e) { console.warn('lista noticias', e); }
  try { renderTurismo(); } catch (e) { console.warn('turismo', e); }
  try { renderEventos(); } catch (e) { console.warn('lista eventos', e); }
  try { renderCupons(); } catch (e) { console.warn('cupons', e); }
  try { renderSorteios(); } catch (e) { console.warn('sorteios', e); }
  try { renderEmergencia(); } catch (e) { console.warn('emergencia', e); }
  try { atualizarPerfil(); } catch (e) { console.warn('perfil', e); }
  try { atualizarSaudacao(); } catch (e) { console.warn('saudacao', e); }

  setTimeout(function () {
    var s = document.getElementById('splash');
    if (s) s.classList.add('hide');
  }, 800);

  var m = document.getElementById('modalDetalhe');
  if (m) {
    m.addEventListener('click', function (e) {
      if (e.target.id === 'modalDetalhe') window.fecharModal();
    });
  }
});