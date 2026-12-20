/**
 * Nossa viagem a Viena — App Logic
 * Checklist compartilhado via Google Apps Script + Drive JSON
 */

// ============================================================
// CONFIGURAÇÃO — SUBSTITUA PELA URL DO SEU GOOGLE APPS SCRIPT
// ============================================================
const API_URL = 'https://script.google.com/macros/s/AKfycbxuvYm3trfabj4fkS1lY-IAwgF9Ma2pJMEGU1yS_JxfkwOT2_8ZysXGyr1GXA342S_H/exec'; // Ex: 'https://script.google.com/macros/s/AKfycb.../exec'
// Se deixar vazio, o app funciona em modo local (localStorage) para testes.
// ============================================================

const DAYS = [
  {
    id: '22',
    dayNum: 1,
    date: 'Terça-feira · 22/12/2026',
    title: 'Chegada a Viena e Prater',
    short: 'Voo, check-in e passeio leve pelo Prater e Wintermarkt.',
    img: 'https://images.unsplash.com/photo-1761273075425-da3642c4f83a?w=800&q=80&auto=format&fit=crop',
    tags: [{ label: 'Chegada', type: '' }, { label: 'Gratuito', type: 'free' }],
    period: 'Tarde / Noite',
    attractions: ['Prater', 'Wintermarkt am Riesenradplatz'],
    timeline: [
      { time: '≈ 09h00', event: 'Saída de Mutxamel', detail: 'Saiam de casa por volta das 09h00. O aeroporto de Alicante-Elche fica a cerca de 30–40 min de carro. Cheguem com pelo menos 2h de antecedência.', maps: 'https://www.google.com/maps/dir/Mutxamel/Alicante-Elche+Airport' },
      { time: 'Antes do voo', event: 'Estacionamento Arena Park', detail: 'Deixem o carro no Arena Park e sigam para o terminal.', maps: 'https://www.google.com/maps/search/?api=1&query=Arena+Park+Alicante+Airport' },
      { time: '12h40 – 15h30', event: 'Voo Alicante → Viena', detail: 'Horário do voo. Confirmar terminal e portão no dia.' },
      { time: '≈ 16h00–17h00', event: 'Aeroporto → Hotel', detail: 'Railjet/REX até Wien Hauptbahnhof (~15–20 min) → U1 até Praterstern → U2 até Messe-Prater → 3 min a pé até ao Motel One.', maps: 'https://www.google.com/maps/dir/Vienna+Airport/Motel+One+Wien-Prater' },
      { time: 'Check-in', event: 'Motel One Wien-Prater', detail: 'Ausstellungsstraße 40, 1020 Wien. Check-in a partir das 15h.' },
      { time: 'Final da tarde', event: 'Passeio leve pelo Prater', detail: 'Ideal para a criança após o voo. Sem pressa. A 5–10 min a pé do hotel.', maps: 'https://www.google.com/maps/dir/Motel+One+Wien-Prater/Wiener+Prater' },
      { time: 'Noite', event: 'Wintermarkt am Riesenradplatz', detail: 'Mercado de Natal junto à roda-gigante. Ambiente festivo e muito perto do hotel.', maps: 'https://www.google.com/maps/search/?api=1&query=Wintermarkt+Riesenradplatz+Vienna' },
      { time: 'Jantar', event: 'Proximidades do hotel', detail: 'Opções casuais na zona do Prater. Dia tranquilo.' }
    ]
  },
  {
    id: '23',
    dayNum: 2,
    date: 'Quarta-feira · 23/12/2026',
    title: 'Centro histórico e mercados de Natal',
    short: 'Stephansdom, Graben, Hofburg, Rathausplatz e caminhadas pelo centro.',
    img: 'https://images.unsplash.com/photo-1795352513672-40087c754dff?w=800&q=80&auto=format&fit=crop',
    tags: [{ label: 'Caminhada', type: '' }, { label: 'Gratuito (exteriores)', type: 'free' }],
    period: 'Dia inteiro',
    attractions: ['Stephansdom', 'Graben', 'Kohlmarkt', 'Hofburg', 'Heldenplatz', 'Maria-Theresien-Platz', 'Rathausplatz'],
    timeline: [
      { time: '≈ 09h30', event: 'Saída do hotel', detail: 'U2 Messe-Prater → U1 até Stephansplatz (cerca de 10–12 min).', maps: 'https://www.google.com/maps/dir/Motel+One+Wien-Prater/Stephansdom+Vienna' },
      { time: 'Manhã', event: 'Stephansdom', detail: 'Catedral de Santo Estêvão. Exterior gratuito; interior pago se quiserem entrar.' },
      { time: 'Manhã', event: 'Graben e Kohlmarkt', detail: 'Ruas comerciais e de passeio. Sequência geográfica natural a pé.', maps: 'https://www.google.com/maps/dir/Stephansdom/Hofburg+Vienna' },
      { time: 'Meio-dia', event: 'Hofburg e Heldenplatz', detail: 'Palácio imperial — jardins e praças exteriores (gratuitos).' },
      { time: 'Tarde', event: 'Maria-Theresien-Platz', detail: 'Praça entre os museus. Ótima para fotos e pausa.', maps: 'https://www.google.com/maps/dir/Hofburg+Vienna/Maria-Theresien-Platz' },
      { time: 'Tarde / Noite', event: 'Mercado de Natal da Rathausplatz', detail: 'Um dos mais icónicos de Viena. Luzes, comida e ambiente natalício. Volta ao hotel de metro (U2).', maps: 'https://www.google.com/maps/dir/Maria-Theresien-Platz/Rathausplatz+Vienna' }
    ]
  },
  {
    id: '24',
    dayNum: 3,
    date: 'Quinta-feira · 24/12/2026',
    title: 'Palácio de Schönbrunn e Natal',
    short: 'Jardins de Schönbrunn, Gloriette (se o tempo permitir) e mercado de Natal.',
    img: 'https://images.unsplash.com/photo-1765053729143-7edc95e3a0ec?w=800&q=80&auto=format&fit=crop',
    tags: [{ label: 'Palácio', type: '' }, { label: 'Jardins gratuitos', type: 'free' }],
    period: 'Manhã / Tarde',
    attractions: ['Schönbrunn gardens', 'Gloriette', 'Mercado de Natal de Schönbrunn'],
    timeline: [
      { time: '≈ 09h00–09h30', event: 'Saída do hotel → Schönbrunn', detail: 'U2 até Karlsplatz → U4 até Schönbrunn (cerca de 25–30 min no total).', maps: 'https://www.google.com/maps/dir/Motel+One+Wien-Prater/Schönbrunn+Palace' },
      { time: 'Manhã', event: 'Jardins externos de Schönbrunn', detail: 'Os jardins são gratuitos. Ideal para caminhar com a criança.' },
      { time: 'Meio-dia', event: 'Gloriette', detail: 'Se as condições climáticas permitirem. Vista sobre o palácio e a cidade.' },
      { time: 'Tarde', event: 'Mercado de Natal de Schönbrunn', detail: 'Um dos mercados mais bonitos. Ambiente elegante.', maps: 'https://www.google.com/maps/search/?api=1&query=Christmas+Market+Schönbrunn' },
      { time: 'Nota', event: 'Véspera de Natal', detail: 'Muitos restaurantes fecham cedo. Planeiem o jantar com antecedência e voltem ao hotel com margem.' }
    ]
  },
  {
    id: '25',
    dayNum: 4,
    date: 'Sexta-feira · 25/12/2026',
    title: 'Hundertwasserhaus e Belvedere',
    short: 'Arquitetura colorida, jardins do Belvedere e dia mais calmo de Natal.',
    img: 'https://images.unsplash.com/photo-1766335501162-6a95997760c0?w=800&q=80&auto=format&fit=crop',
    tags: [{ label: 'Dia calmo', type: '' }, { label: 'Exteriores', type: 'free' }],
    period: 'Manhã / Tarde',
    attractions: ['Hundertwasserhaus', 'Belvedere gardens'],
    timeline: [
      { time: '≈ 10h00', event: 'Saída do hotel → Hundertwasserhaus', detail: 'U1 ou combinação de metro + caminhada (cerca de 20–25 min). Dia mais leve.', maps: 'https://www.google.com/maps/dir/Motel+One+Wien-Prater/Hundertwasserhaus+Vienna' },
      { time: 'Manhã', event: 'Hundertwasserhaus', detail: 'Visita pelo exterior (a casa é residencial). Arquitetura única e colorida.' },
      { time: 'Tarde', event: 'Jardins do Belvedere', detail: 'Passeio pelos jardins e fotografias do exterior do palácio.', maps: 'https://www.google.com/maps/dir/Hundertwasserhaus+Vienna/Belvedere+Palace+Vienna' },
      { time: 'Nota', event: 'Dia de Natal', detail: 'Verificar funcionamento de mercados e restaurantes. Dia sem programação excessiva.' }
    ]
  },
  {
    id: '26',
    dayNum: 5,
    date: 'Sábado · 26/12/2026',
    title: 'Bate-volta a Bratislava',
    short: 'Trem para a Eslováquia, centro histórico, castelo e mercados de Natal.',
    img: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=800&q=80&auto=format&fit=crop',
    tags: [{ label: 'Eslováquia', type: '' }, { label: 'Trem', type: 'paid' }],
    period: 'Dia inteiro',
    attractions: ['Hlavné námestie', "Michael's Gate", 'Centro histórico', 'Castelo de Bratislava'],
    timeline: [
      { time: '≈ 08h30–09h00', event: 'Saída do hotel → Estação', detail: 'Vão até Wien Hauptbahnhof (U1 desde Praterstern ou combinação). Cheguem com margem.', maps: 'https://www.google.com/maps/dir/Motel+One+Wien-Prater/Wien+Hauptbahnhof' },
      { time: 'Manhã', event: 'Trem para Bratislava', detail: 'REX ou Os com Bratislava-Ticket ÖBB (~1h). Destino: Bratislava hlavná stanica. Confirmar horário no app ÖBB na véspera.', maps: 'https://www.google.com/maps/dir/Wien+Hauptbahnhof/Bratislava+hlavná+stanica' },
      { time: 'Manhã / Tarde', event: 'Centro histórico', detail: 'Hlavné námestie, Michael\'s Gate e ruas do casco antigo (cerca de 15–20 min a pé da estação).', maps: 'https://www.google.com/maps/dir/Bratislava+hlavná+stanica/Hlavné+námestie+Bratislava' },
      { time: 'Tarde', event: 'Castelo de Bratislava', detail: 'Jardins e áreas externas. Vista sobre o Danúbio.', maps: 'https://www.google.com/maps/dir/Hlavné+námestie+Bratislava/Bratislava+Castle' },
      { time: 'Tarde', event: 'Mercados de Natal', detail: 'Ambiente festivo no centro. 26/12 é feriado de Santo Estêvão.' },
      { time: '≈ 17h00–18h00', event: 'Regresso a Viena', detail: 'Voltem com margem de segurança. Confirmem o horário do último comboio no app ÖBB.' }
    ]
  },
  {
    id: '27',
    dayNum: 6,
    date: 'Domingo · 27/12/2026',
    title: 'Regresso a Alicante',
    short: 'Saída de madrugada, voo e regresso de carro a Mutxamel.',
    img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80&auto=format&fit=crop',
    tags: [{ label: 'Partida', type: '' }],
    period: 'Madrugada / Manhã',
    attractions: [],
    timeline: [
      { time: '≈ 03h30–04h00', event: 'Acordar e preparar', detail: 'Voo às 06h15. Saiam do hotel por volta das 04h00–04h15 no máximo.' },
      { time: '≈ 04h00–04h15', event: 'Saída do hotel → Aeroporto', detail: 'Plano A: Uber/Bolt direto (simulação diurna ~€26, pode subir na madrugada). Plano B: caminhada até Praterstern (~10–12 min) + autocarro VAB5.', maps: 'https://www.google.com/maps/dir/Motel+One+Wien-Prater/Vienna+Airport' },
      { time: '06h15 – 09h15', event: 'Voo Viena → Alicante', detail: 'Confirmar terminal e portão. Cheguem com pelo menos 1h30–2h de antecedência.' },
      { time: 'Manhã', event: 'Retirada do carro + regresso', detail: 'Arena Park → carro → Mutxamel (cerca de 30–40 min).', maps: 'https://www.google.com/maps/dir/Alicante-Elche+Airport/Mutxamel' }
    ]
  }
];

// ---------- State ----------
let tasks = [];
let lastServerUpdated = null;
let isSyncing = false;
let useLocalOnly = !API_URL;

// ---------- DOM ----------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ---------- Navigation ----------
function initNav() {
  const links = $$('[data-section]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.dataset.section;
      showSection(section);
      // Update active states
      links.forEach(l => l.classList.toggle('active', l.dataset.section === section));
      // Scroll to top of main
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function showSection(id) {
  $$('.section').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

// ---------- Day Cards / Carousel ----------
function renderDayCards(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = DAYS.map((day, i) => `
    <article class="day-card" data-day="${day.id}" role="listitem" tabindex="0">
      <div class="day-card-img-wrap">
        <img class="day-card-img" src="${day.img}" alt="${day.title}" loading="${i < 2 ? 'eager' : 'lazy'}" />
        <span class="day-badge">DIA ${day.dayNum}</span>
      </div>
      <div class="day-card-body">
        <div class="day-date">${day.date}</div>
        <h3>${day.title}</h3>
        <p>${day.short}</p>
        <div class="day-tags">
          ${day.tags.map(t => `<span class="tag ${t.type}">${t.label}</span>`).join('')}
          <span class="tag">${day.period}</span>
        </div>
        <button class="day-btn" data-day="${day.id}">Ver detalhes →</button>
      </div>
    </article>
  `).join('');

  container.querySelectorAll('.day-card, .day-btn').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = el.dataset.day || el.closest('.day-card')?.dataset.day;
      if (id) openDayModal(id);
    });
  });
}

function initCarousel() {
  const carousel = $('#dayCarousel');
  const dots = $('#carouselDots');
  if (!carousel || !dots) return;

  dots.innerHTML = DAYS.map((_, i) =>
    `<button class="carousel-dot ${i === 0 ? 'active' : ''}" data-i="${i}" aria-label="Dia ${i + 1}"></button>`
  ).join('');

  const updateDots = () => {
    const scrollLeft = carousel.scrollLeft;
    const cardWidth = carousel.querySelector('.day-card')?.offsetWidth || 300;
    const idx = Math.round(scrollLeft / (cardWidth + 16));
    dots.querySelectorAll('.carousel-dot').forEach((d, i) => {
      d.classList.toggle('active', i === idx);
    });
  };

  carousel.addEventListener('scroll', updateDots, { passive: true });

  dots.querySelectorAll('.carousel-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const i = +dot.dataset.i;
      const card = carousel.querySelectorAll('.day-card')[i];
      if (card) card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    });
  });

  $('#carouselPrev')?.addEventListener('click', () => {
    carousel.scrollBy({ left: -320, behavior: 'smooth' });
  });
  $('#carouselNext')?.addEventListener('click', () => {
    carousel.scrollBy({ left: 320, behavior: 'smooth' });
  });
}

// ---------- Day Modal ----------
function openDayModal(dayId) {
  const day = DAYS.find(d => d.id === dayId);
  if (!day) return;

  $('#modalTitle').textContent = day.title;
  $('#modalImg').src = day.img;
  $('#modalImg').alt = day.title;

  const body = $('#modalBody');
  body.innerHTML = `
    <div class="modal-meta">
      <span class="tag">DIA ${day.dayNum}</span>
      <span class="tag">${day.date}</span>
      <span class="tag">${day.period}</span>
      ${day.tags.map(t => `<span class="tag ${t.type}">${t.label}</span>`).join('')}
    </div>
    ${day.attractions.length ? `
      <p class="text-sm text-muted mb-2"><strong>Principais atrações:</strong> ${day.attractions.join(' · ')}</p>
    ` : ''}
    <ul class="timeline">
      ${day.timeline.map(item => `
        <li>
          <div class="time">${item.time}</div>
          <div class="event">${item.event}</div>
          <div class="detail">${item.detail}</div>
          ${item.maps ? `<a class="maps-link" href="${item.maps}" target="_blank" rel="noopener">📍 Ver trajeto no Google Maps</a>` : ''}
        </li>
      `).join('')}
    </ul>
  `;

  $('#dayModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDayModal() {
  $('#dayModal').classList.remove('open');
  document.body.style.overflow = '';
}

// ---------- Checklist ----------
function loadLocalTasks() {
  try {
    const raw = localStorage.getItem('viena-checklist');
    if (raw) {
      const data = JSON.parse(raw);
      tasks = data.tasks || [];
      lastServerUpdated = data.lastUpdated || null;
      return true;
    }
  } catch (_) {}
  return false;
}

function saveLocalTasks() {
  localStorage.setItem('viena-checklist', JSON.stringify({
    lastUpdated: new Date().toISOString(),
    tasks
  }));
}

async function fetchTasks() {
  if (useLocalOnly) {
    if (!loadLocalTasks()) {
      // Load initial from embedded default
      tasks = getDefaultTasks();
      saveLocalTasks();
    }
    renderChecklist();
    updateSyncStatus('local');
    return;
  }

  setSyncing(true);
  try {
    const res = await fetch(API_URL + (API_URL.includes('?') ? '&' : '?') + '_=' + Date.now());
    const json = await res.json();
    if (json.success && json.data) {
      tasks = json.data.tasks || [];
      lastServerUpdated = json.data.lastUpdated;
      saveLocalTasks(); // cache
      renderChecklist();
      updateSyncStatus('synced');
    } else {
      throw new Error(json.error || 'Erro desconhecido');
    }
  } catch (err) {
    console.warn('Falha ao carregar do servidor, usando cache local:', err);
    if (!loadLocalTasks()) {
      tasks = getDefaultTasks();
    }
    renderChecklist();
    updateSyncStatus('error');
    showToast('Sem ligação ao servidor. Modo offline.');
  } finally {
    setSyncing(false);
  }
}

async function saveTasks(showFeedback = true) {
  // Always save locally first
  saveLocalTasks();
  renderChecklist();

  if (useLocalOnly) {
    if (showFeedback) showToast('Guardado localmente');
    updateSyncStatus('local');
    return;
  }

  setSyncing(true);
  try {
    const payload = {
      tasks,
      lastUpdated: lastServerUpdated,
      updatedBy: 'web-' + (navigator.userAgent.includes('Mobile') ? 'mobile' : 'desktop')
    };

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' }, // Apps Script reads postData
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (json.success) {
      lastServerUpdated = json.data?.lastUpdated || new Date().toISOString();
      updateSyncStatus('synced');
      if (showFeedback) showToast('Sincronizado ✓');
    } else {
      throw new Error(json.error || 'Erro ao guardar');
    }
  } catch (err) {
    console.error(err);
    updateSyncStatus('error');
    showToast('Erro ao sincronizar. Dados guardados localmente.');
  } finally {
    setSyncing(false);
  }
}

function getDefaultTasks() {
  return [
    { id: 'task-001', text: 'Reservar o estacionamento Arena Park no aeroporto de Alicante-Elche (entrada 22/12, saída 27/12)', done: false, category: 'Antes da viagem' },
    { id: 'task-002', text: 'Comprar o passe semanal de Viena para os dois adultos', done: false, category: 'Antes da viagem' },
    { id: 'task-003', text: 'Comprar Bratislava-Ticket da ÖBB para os dois adultos', done: false, category: 'Antes da viagem' },
    { id: 'task-004', text: 'Confirmar as condições de gratuidade da criança de 4 anos (transporte e atrações)', done: false, category: 'Antes da viagem' },
    { id: 'task-005', text: 'Verificar se é necessário imprimir ou retirar o Bratislava-Ticket', done: false, category: 'Antes da viagem' },
    { id: 'task-006', text: 'Conferir horários de ida e volta para Bratislava (trem REX/Os)', done: false, category: 'Antes da viagem' },
    { id: 'task-007', text: 'Conferir os horários do ônibus VAB5 para o aeroporto (madrugada 27/12)', done: false, category: 'Antes da viagem' },
    { id: 'task-008', text: 'Verificar preço de Uber e Bolt para a madrugada de retorno', done: false, category: 'Antes da viagem' },
    { id: 'task-009', text: 'Separar documentos e cartões de embarque', done: false, category: 'Antes da viagem' },
    { id: 'task-010', text: 'Conferir previsão do tempo para Viena e Bratislava', done: false, category: 'Antes da viagem' },
    { id: 'task-011', text: 'Separar roupas de inverno (casacos, luvas, gorros, calçado impermeável)', done: false, category: 'Antes da viagem' },
    { id: 'task-012', text: 'Planejar alimentação e restaurantes para 24 e 25/12 (véspera e Natal)', done: false, category: 'Antes da viagem' }
  ];
}

function renderChecklist() {
  const container = $('#checklistContainer');
  if (!container) return;

  // Group by category
  const categories = {};
  tasks.forEach(t => {
    const cat = t.category || 'Geral';
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(t);
  });

  container.innerHTML = Object.entries(categories).map(([cat, items]) => `
    <div class="checklist-category">
      <h3>${cat}</h3>
      <ul class="task-list">
        ${items.map(t => `
          <li class="task-item ${t.done ? 'done' : ''}" data-id="${t.id}">
            <button class="task-check ${t.done ? 'checked' : ''}" aria-label="${t.done ? 'Desmarcar' : 'Marcar'} tarefa" data-id="${t.id}">
              ${t.done ? '✓' : ''}
            </button>
            <span class="task-text">${escapeHtml(t.text)}</span>
            <button class="task-delete" data-id="${t.id}" aria-label="Eliminar tarefa">✕</button>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');

  // Progress
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  $('#progressText').textContent = `${done}/${total}`;
  $('#progressFill').style.width = pct + '%';
  $('#pendingCount').textContent = (total - done);

  // Bind events
  container.querySelectorAll('.task-check').forEach(btn => {
    btn.addEventListener('click', () => toggleTask(btn.dataset.id));
  });
  container.querySelectorAll('.task-delete').forEach(btn => {
    btn.addEventListener('click', () => deleteTask(btn.dataset.id));
  });
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.done = !task.done;
  saveTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  showToast('Tarefa eliminada');
}

function addTask(text) {
  if (!text.trim()) return;
  const id = 'task-' + Date.now();
  tasks.push({
    id,
    text: text.trim(),
    done: false,
    category: 'Antes da viagem'
  });
  saveTasks();
  showToast('Tarefa adicionada');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ---------- Sync UI ----------
function setSyncing(val) {
  isSyncing = val;
  if (val) updateSyncStatus('syncing');
}

function updateSyncStatus(state) {
  const el = $('#syncStatus');
  if (!el) return;
  el.className = 'sync-status ' + state;
  const text = el.querySelector('.sync-text');
  const labels = {
    synced: 'Sincronizado',
    syncing: 'Sincronizando…',
    error: 'Erro de sync',
    local: 'Modo local'
  };
  if (text) text.textContent = labels[state] || state;
}

// ---------- Budget ----------
function initBudget() {
  const inputs = $$('[data-budget]');
  const recalc = () => {
    let est = 0, real = 0;
    inputs.forEach(inp => {
      const val = parseFloat(inp.value) || 0;
      if (inp.dataset.budget === 'estimado') est += val;
      else real += val;
    });
    $('#totalEstimado').textContent = '€' + est.toFixed(0);
    $('#totalReal').textContent = '€' + real.toFixed(0);
    $('#totalDiff').textContent = '€' + (est - real).toFixed(0);
  };
  inputs.forEach(inp => inp.addEventListener('input', recalc));
  recalc();

  // Persist budget locally
  const saved = localStorage.getItem('viena-budget');
  if (saved) {
    try {
      const data = JSON.parse(saved);
      inputs.forEach(inp => {
        const key = inp.dataset.budget + '-' + inp.dataset.cat;
        if (data[key] !== undefined) inp.value = data[key];
      });
      recalc();
    } catch (_) {}
  }
  inputs.forEach(inp => {
    inp.addEventListener('change', () => {
      const data = {};
      inputs.forEach(i => {
        data[i.dataset.budget + '-' + i.dataset.cat] = i.value;
      });
      localStorage.setItem('viena-budget', JSON.stringify(data));
    });
  });
}

// ---------- Toast ----------
let toastTimer;
function showToast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

// ---------- Periodic sync ----------
function startPolling() {
  if (useLocalOnly) return;
  setInterval(() => {
    if (!isSyncing && document.visibilityState === 'visible') {
      fetchTasks();
    }
  }, 30000); // 30s
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  renderDayCards('dayCarousel');
  renderDayCards('dayCarouselFull');
  initCarousel();
  initBudget();

  // Modal
  $('#modalClose')?.addEventListener('click', closeDayModal);
  $('#dayModal')?.addEventListener('click', (e) => {
    if (e.target === $('#dayModal')) closeDayModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDayModal();
  });

  // Checklist buttons
  $('#btnRefresh')?.addEventListener('click', () => {
    fetchTasks();
    showToast('Atualizando…');
  });

  $('#btnAddTask')?.addEventListener('click', () => {
    $('#addTaskForm').style.display = 'flex';
    $('#newTaskInput').focus();
  });

  $('#btnCancelTask')?.addEventListener('click', () => {
    $('#addTaskForm').style.display = 'none';
    $('#newTaskInput').value = '';
  });

  $('#btnSaveTask')?.addEventListener('click', () => {
    const text = $('#newTaskInput').value;
    addTask(text);
    $('#newTaskInput').value = '';
    $('#addTaskForm').style.display = 'none';
  });

  $('#newTaskInput')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      addTask(e.target.value);
      e.target.value = '';
      $('#addTaskForm').style.display = 'none';
    }
  });

  // Load checklist
  fetchTasks();
  startPolling();

  // Show mode info
  if (useLocalOnly) {
    console.info('%c[Viena App] Modo local ativo. Configure API_URL em app.js para sincronização entre dispositivos.', 'color:#C9A227');
  }
});
