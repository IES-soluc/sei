// @nome: Agenda, Hábitos & Editorial
// @versao: 3.0
// @icone: 📅
// @categoria: Produtividade
// @descricao: Hub temporal completo em 3 abas: Calendário mensal integrado às notas diárias e compromissos, Rastreador de Hábitos com streaks/resumo mensal e Estúdio Editorial multi-canal com pipeline de produção e roteiros via SEI.askAI.
// @permissoes: notas=editar, acervo=bloqueado, workspace=atual, ia=15, busca=bloqueada, armazenamento=5mb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-cal-modal';
  const STYLE_ID = 'sei-plg-cal-style';
  const TOOL_ID = 'calendario-habitos';
  const LEGACY_LS = 'sei:plg:calhab:v1';

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('calhab:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .ca-card { max-width: 820px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .ca-card > * { flex-shrink: 0; }',
    '.ca-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.ca-head h3 { margin: 0; font-size: 0.98rem; }',
    '.ca-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; border-bottom: 1px solid var(--border); padding-bottom: 6px; }',
    '.ca-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.77rem; }',
    '#' + MODAL_ID + ' .ca-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 10px; padding-right: 2px; }',
    '.ca-split { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); gap: 10px; align-items: start; }',
    '.ca-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; min-width: 0; }',
    '.ca-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.ca-between { display: flex; gap: 6px; align-items: center; justify-content: space-between; flex-wrap: wrap; }',
    '.ca-inp, .ca-sel, .ca-ta { padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.82rem; box-sizing: border-box; min-width: 0; }',
    '.ca-inp:focus, .ca-sel:focus, .ca-ta:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.ca-ta { width: 100%; font-family: ui-monospace, Consolas, monospace; line-height: 1.45; resize: vertical; }',
    '.ca-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; text-align: center; }',
    '.ca-dow { font-size: 0.7rem; color: var(--muted); font-weight: 600; padding: 2px 0; }',
    '.ca-day { border: 1px solid var(--border); background: var(--panel); color: var(--text); border-radius: 8px; padding: 5px 2px; font-size: 0.8rem; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 42px; }',
    '.ca-day:hover { border-color: var(--accent); }',
    '.ca-day.hoje { border-color: var(--accent); font-weight: 700; }',
    '.ca-day.sel { background: var(--accent); color: var(--accent-contrast); border-color: var(--accent); }',
    '.ca-day.vazio { border-color: transparent; background: transparent; cursor: default; }',
    '.ca-dots { display: flex; gap: 3px; height: 6px; align-items: center; }',
    '.ca-dot { width: 5px; height: 5px; border-radius: 50%; }',
    '.ca-dot.nota { background: var(--accent-2); }',
    '.ca-dot.hab { background: var(--ok); }',
    '.ca-dot.evt { background: var(--warn); }',
    '.ca-dot.pub { background: var(--accent); }',
    '.ca-day.sel .ca-dot { background: var(--accent-contrast); }',
    '.ca-legend { display: flex; gap: 9px; flex-wrap: wrap; font-size: 0.7rem; color: var(--muted); justify-content: center; }',
    '.ca-legend span { display: inline-flex; align-items: center; gap: 4px; }',
    '.ca-item { display: flex; align-items: center; justify-content: space-between; gap: 7px; padding: 7px 9px; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); font-size: 0.81rem; }',
    '.ca-item.done { opacity: 0.68; }',
    '.ca-item.done .ca-it-txt { text-decoration: line-through; }',
    '.ca-it-txt { flex: 1; min-width: 0; word-break: break-word; }',
    '.ca-badge { font-size: 0.69rem; padding: 2px 7px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg); color: var(--muted); white-space: nowrap; }',
    '.ca-badge.ok { color: var(--ok); border-color: var(--ok); background: rgba(22, 163, 74, 0.1); }',
    '.ca-badge.ac { color: var(--accent); border-color: var(--accent); background: var(--hover); }',
    '.ca-prog { height: 7px; border-radius: 999px; background: var(--bg-soft); border: 1px solid var(--border); overflow: hidden; }',
    '.ca-prog-fill { height: 100%; background: var(--ok); transition: width 0.2s; }',
    '.ca-ed-card { border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 9px; background: var(--panel); padding: 9px 10px; display: flex; flex-direction: column; gap: 6px; }',
    '.ca-ed-card.st-publicado { border-left-color: var(--ok); }',
    '.ca-ed-card.st-agendado { border-left-color: var(--accent-2); }',
    '.ca-ed-card.st-producao { border-left-color: var(--warn); }',
    '.ca-mini { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 6px; padding: 3px 7px; font-size: 0.72rem; cursor: pointer; }',
    '.ca-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.ca-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.ca-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.ca-empty { text-align: center; color: var(--muted); font-size: 0.79rem; padding: 14px 8px; }',
    '@media (max-width: 680px) { .ca-split { grid-template-columns: minmax(0, 1fr); } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  const pad2 = (n) => String(n).padStart(2, '0');
  const uid = (p) => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  function hojeISO() {
    const d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function fmtDataBR(iso) {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? (m[3] + '/' + m[2] + '/' + m[1]) : (iso || '—');
  }

  function wsKey() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.workspace === 'bloqueado') return 'ws_default';
    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    return (ws && ws.id) ? String(ws.id) : 'ws_default';
  }

  const CANAIS = [
    { id: 'instagram', ico: '📸', nome: 'Instagram' },
    { id: 'youtube', ico: '🎬', nome: 'YouTube' },
    { id: 'linkedin', ico: '💼', nome: 'LinkedIn' },
    { id: 'blog', ico: '✍️', nome: 'Blog / Artigo' },
    { id: 'x', ico: '🧵', nome: 'X / Threads' },
    { id: 'newsletter', ico: '✉️', nome: 'Newsletter' },
  ];

  const ESTAGIOS = [
    { id: 'ideia', ico: '💡', nome: 'Ideia' },
    { id: 'roteiro', ico: '✍️', nome: 'Roteiro' },
    { id: 'producao', ico: '🎬', nome: 'Produção' },
    { id: 'agendado', ico: '📅', nome: 'Agendado' },
    { id: 'publicado', ico: '✅', nome: 'Publicado' },
  ];

  const canalInfo = (id) => CANAIS.find((c) => c.id === id) || CANAIS[0];
  const estagioInfo = (id) => ESTAGIOS.find((e) => e.id === id) || ESTAGIOS[0];

  // ---------- Estado e Persistência ----------
  function estadoPadrao() {
    return {
      habitos: [
        { id: 'h_estudo', nome: 'Estudar / Ler 30 min' },
        { id: 'h_exerc', nome: 'Atividade física' },
      ],
      registros: {}, // { 'YYYY-MM-DD': ['h_estudo', ...] }
      eventos: {},   // { 'YYYY-MM-DD': [{ id, hora, titulo, done }] }
      editorial: [], // [{ id, titulo, canal, estagio, data, formato, texto, noteId, createdAt }]
      updatedAt: 0,
    };
  }

  let dados = estadoPadrao();
  let abaAtiva = 'agenda';
  const agora = new Date();
  let anoView = agora.getFullYear();
  let mesView = agora.getMonth();
  let diaSel = hojeISO();
  let filtroEdCanal = 'todos';
  let filtroEdEstagio = 'todos';
  let filtroEdBusca = '';
  let edEditId = '';
  let carregado = false;
  let iaOcupada = false;

  function normalizarDados(raw) {
    const o = raw && typeof raw === 'object' ? raw : {};
    const def = estadoPadrao();
    return {
      habitos: Array.isArray(o.habitos) ? o.habitos.filter((h) => h && h.id && h.nome) : def.habitos,
      registros: o.registros && typeof o.registros === 'object' ? o.registros : {},
      eventos: o.eventos && typeof o.eventos === 'object' ? o.eventos : {},
      editorial: Array.isArray(o.editorial) ? o.editorial.map((p) => ({
        id: String(p.id || uid('ed')),
        titulo: String(p.titulo || 'Sem título').slice(0, 90),
        canal: CANAIS.some((c) => c.id === p.canal) ? p.canal : 'instagram',
        estagio: ESTAGIOS.some((e) => e.id === p.estagio) ? p.estagio : 'ideia',
        data: String(p.data || ''),
        formato: String(p.formato || ''),
        texto: String(p.texto || ''),
        noteId: String(p.noteId || ''),
        createdAt: Number(p.createdAt) || Date.now(),
      })) : [],
      updatedAt: Number(o.updatedAt) || Date.now(),
    };
  }

  async function carregarDados() {
    const key = 'state:' + wsKey();
    let salvo = null;
    if (store) {
      try {
        salvo = await store.get(key, null) || await store.get('dados', null);
      } catch (e) {}
    }
    if (!salvo) {
      try {
        const leg = JSON.parse(localStorage.getItem(LEGACY_LS) || 'null');
        if (leg && typeof leg === 'object') salvo = leg;
      } catch (e) {}
    }
    dados = normalizarDados(salvo || {});
    carregado = true;
  }

  async function salvarDados() {
    dados.updatedAt = Date.now();
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') {
      setStatus('🔒 Armazenamento bloqueado — alterações ficam só nesta sessão.');
      return;
    }
    try {
      await store.set('state:' + wsKey(), dados);
    } catch (e) {
      if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) {
        setStatus('⚠️ ' + e.message);
      }
    }
  }

  // ---------- Helpers de Notas & Streaks ----------
  function mapaNotasDiarias() {
    const mapa = new Map();
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && (perms.notas === 'bloqueado' || perms.notas === 'atual')) return mapa;
    const lista = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    for (const n of lista) {
      if (!n || !n.title) continue;
      const m = String(n.title).trim().match(/^(\d{4}-\d{2}-\d{2})$/);
      if (m) mapa.set(m[1], n);
    }
    return mapa;
  }

  async function abrirOuCriarNotaDoDia(iso) {
    const mapa = mapaNotasDiarias();
    const existente = mapa.get(iso);
    if (existente && typeof SEI.openNote === 'function') {
      try { await SEI.openNote(existente.id); modal.hidden = true; return; }
      catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Sem permissão para abrir nota.')); return; }
    }
    const evs = dados.eventos[iso] || [];
    const pubs = dados.editorial.filter((p) => p.data === iso);
    let corpo = '# 📅 ' + iso + '\n\n';
    if (evs.length) {
      corpo += '## ⏰ Compromissos\n' + evs.map((e) => '- [' + (e.done ? 'x' : ' ') + '] ' + (e.hora ? '**' + e.hora + '** · ' : '') + e.titulo).join('\n') + '\n\n';
    }
    if (pubs.length) {
      corpo += '## 📣 Publicações Previstas\n' + pubs.map((p) => '- ' + canalInfo(p.canal).ico + ' **' + p.titulo + '** _(' + estagioInfo(p.estagio).nome + ')_').join('\n') + '\n\n';
    }
    corpo += '## 📝 Anotações\n- \n\n#diario';
    try {
      await SEI.createNote({ title: iso, content: corpo, tags: ['diario'], open: true });
      modal.hidden = true;
      SEI.notify('📅 Nota diária ' + iso + ' criada!');
    } catch (e) {
      SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar nota diária.'));
    }
  }

  function calcularStreak(habId) {
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const iso = d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
      const feitos = dados.registros[iso] || [];
      if (feitos.includes(habId)) streak++;
      else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card ca-card">' +
      '<div class="ca-head">' +
        '<h3>📅 Agenda, Hábitos &amp; Editorial</h3>' +
        '<button type="button" class="btn-ui" id="ca-fechar">✕</button>' +
      '</div>' +
      '<div class="ca-tabs" id="ca-tabs">' +
        '<button type="button" class="chip ativo" data-tab="agenda">📅 Agenda &amp; Diário</button>' +
        '<button type="button" class="chip" data-tab="habitos">🔥 Hábitos</button>' +
        '<button type="button" class="chip" data-tab="editorial">📣 Estúdio Editorial</button>' +
      '</div>' +
      '<div class="ca-body" id="ca-body"></div>' +
      '<div class="ca-foot">' +
        '<small id="ca-status" style="color:var(--muted); font-size:0.74rem;">Pronto</small>' +
        '<div class="ca-row" id="ca-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#ca-body');
  const statusEl = modal.querySelector('#ca-status');
  const footActs = modal.querySelector('#ca-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  // =========================================================================
  // ABA 1: AGENDA & DIÁRIO
  // =========================================================================
  function renderAgenda() {
    footActs.innerHTML = '';
    const notasDia = mapaNotasDiarias();
    const hj = hojeISO();
    const nomeMes = new Date(anoView, mesView, 1).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    const primDow = new Date(anoView, mesView, 1).getDay();
    const totalDias = new Date(anoView, mesView + 1, 0).getDate();

    let calCells = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d) => '<div class="ca-dow">' + d + '</div>').join('');
    for (let i = 0; i < primDow; i++) calCells += '<div class="ca-day vazio"></div>';
    for (let dia = 1; dia <= totalDias; dia++) {
      const iso = anoView + '-' + pad2(mesView + 1) + '-' + pad2(dia);
      const temNota = notasDia.has(iso);
      const temHab = (dados.registros[iso] || []).length > 0;
      const temEvt = (dados.eventos[iso] || []).length > 0;
      const temPub = dados.editorial.some((p) => p.data === iso);
      const cls = 'ca-day' + (iso === hj ? ' hoje' : '') + (iso === diaSel ? ' sel' : '');
      const dots =
        (temNota ? '<span class="ca-dot nota" title="Nota diária"></span>' : '') +
        (temHab ? '<span class="ca-dot hab" title="Hábitos"></span>' : '') +
        (temEvt ? '<span class="ca-dot evt" title="Compromisso"></span>' : '') +
        (temPub ? '<span class="ca-dot pub" title="Editorial"></span>' : '');
      calCells += '<button type="button" class="' + cls + '" data-iso="' + iso + '"><span>' + dia + '</span><span class="ca-dots">' + dots + '</span></button>';
    }

    const evsDia = (dados.eventos[diaSel] || []).slice().sort((a, b) => (a.hora || '99:99').localeCompare(b.hora || '99:99'));
    const pubsDia = dados.editorial.filter((p) => p.data === diaSel);
    const temNotaDiaSel = notasDia.has(diaSel);

    bodyEl.innerHTML =
      '<div class="ca-split">' +
        '<div class="ca-box">' +
          '<div class="ca-between">' +
            '<button type="button" class="btn-sec" id="ca-prev">◀</button>' +
            '<strong style="text-transform:capitalize; font-size:0.9rem;">' + esc(nomeMes) + '</strong>' +
            '<div class="ca-row"><button type="button" class="btn-sec" id="ca-hoje">Hoje</button><button type="button" class="btn-sec" id="ca-next">▶</button></div>' +
          '</div>' +
          '<div class="ca-grid" id="ca-grid">' + calCells + '</div>' +
          '<div class="ca-legend">' +
            '<span><i class="ca-dot nota"></i> Diário</span>' +
            '<span><i class="ca-dot hab"></i> Hábito</span>' +
            '<span><i class="ca-dot evt"></i> Agenda</span>' +
            '<span><i class="ca-dot pub"></i> Editorial</span>' +
          '</div>' +
        '</div>' +
        '<div class="ca-box">' +
          '<div class="ca-between">' +
            '<strong>📌 ' + fmtDataBR(diaSel) + '</strong>' +
            '<div class="ca-row">' +
              '<button type="button" id="ca-open-day" class="btn-primary" style="padding:5px 9px; font-size:0.76rem;">' + (temNotaDiaSel ? '📝 Abrir Diário' : '＋ Criar Diário') + '</button>' +
              '<button type="button" id="ca-link-day" class="btn-sec" style="padding:5px 8px; font-size:0.76rem;" title="Inserir [[' + diaSel + ']] na nota aberta">🔗</button>' +
            '</div>' +
          '</div>' +
          '<form id="ca-ev-form" class="ca-row">' +
            '<input id="ca-ev-hora" class="ca-inp" type="time" style="width:96px;" title="Horário opcional" />' +
            '<input id="ca-ev-tit" class="ca-inp" type="text" placeholder="Novo compromisso ou lembrete..." style="flex:1;" />' +
            '<button type="submit" class="btn-primary" style="padding:6px 10px;">＋</button>' +
          '</form>' +
          '<div id="ca-ev-list" style="display:flex; flex-direction:column; gap:5px;"></div>' +
          (pubsDia.length
            ? '<div style="border-top:1px solid var(--border); padding-top:7px; display:flex; flex-direction:column; gap:5px;">' +
                '<small style="color:var(--muted); font-weight:600;">📣 Editorial previsto para este dia (' + pubsDia.length + '):</small>' +
                pubsDia.map((p) =>
                  '<div class="ca-item"><span class="ca-it-txt">' + canalInfo(p.canal).ico + ' ' + esc(p.titulo) + '</span><span class="ca-badge ac">' + estagioInfo(p.estagio).ico + ' ' + estagioInfo(p.estagio).nome + '</span></div>'
                ).join('') +
              '</div>'
            : '') +
        '</div>' +
      '</div>';

    const evList = bodyEl.querySelector('#ca-ev-list');
    if (!evsDia.length) {
      evList.innerHTML = '<div class="ca-empty">Nenhum compromisso registrado para ' + fmtDataBR(diaSel) + '.</div>';
    } else {
      for (const ev of evsDia) {
        const row = document.createElement('div');
        row.className = 'ca-item' + (ev.done ? ' done' : '');
        const chk = document.createElement('input');
        chk.type = 'checkbox'; chk.checked = !!ev.done;
        chk.style.cssText = 'width:16px; height:16px; accent-color:var(--accent); cursor:pointer;';
        chk.onchange = async () => { ev.done = chk.checked; await salvarDados(); renderAgenda(); };
        const sp = document.createElement('span');
        sp.className = 'ca-it-txt';
        sp.innerHTML = (ev.hora ? '<strong>' + esc(ev.hora) + '</strong> · ' : '') + esc(ev.titulo);
        const del = document.createElement('button');
        del.type = 'button'; del.className = 'ca-mini del'; del.textContent = '🗑';
        del.onclick = async () => {
          dados.eventos[diaSel] = (dados.eventos[diaSel] || []).filter((x) => x.id !== ev.id);
          await salvarDados(); renderAgenda();
        };
        row.append(chk, sp, del);
        evList.appendChild(row);
      }
    }

    bodyEl.querySelector('#ca-prev').onclick = () => { mesView--; if (mesView < 0) { mesView = 11; anoView--; } renderAgenda(); };
    bodyEl.querySelector('#ca-next').onclick = () => { mesView++; if (mesView > 11) { mesView = 0; anoView++; } renderAgenda(); };
    bodyEl.querySelector('#ca-hoje').onclick = () => {
      const d = new Date(); anoView = d.getFullYear(); mesView = d.getMonth(); diaSel = hojeISO(); renderAgenda();
    };
    bodyEl.querySelector('#ca-grid').onclick = (e) => {
      const b = e.target.closest('[data-iso]');
      if (!b) return;
      diaSel = b.getAttribute('data-iso');
      renderAgenda();
    };
    bodyEl.querySelector('#ca-open-day').onclick = () => abrirOuCriarNotaDoDia(diaSel);
    bodyEl.querySelector('#ca-link-day').onclick = () => {
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('[[' + diaSel + ']]')) {
        SEI.notify('🔗 Link [[' + diaSel + ']] inserido!');
        modal.hidden = true;
      }
    };
    bodyEl.querySelector('#ca-ev-form').onsubmit = async (e) => {
      e.preventDefault();
      const tit = bodyEl.querySelector('#ca-ev-tit').value.trim();
      if (!tit) return;
      if (!Array.isArray(dados.eventos[diaSel])) dados.eventos[diaSel] = [];
      dados.eventos[diaSel].push({ id: uid('ev'), hora: bodyEl.querySelector('#ca-ev-hora').value || '', titulo: tit.slice(0, 100), done: false });
      await salvarDados();
      renderAgenda();
    };

    setStatus('Dia selecionado: ' + fmtDataBR(diaSel) + ' · ' + evsDia.length + ' compromisso(s) · ' + pubsDia.length + ' publicação(ões)');
  }

  // =========================================================================
  // ABA 2: HÁBITOS & STREAKS
  // =========================================================================
  function renderHabitos() {
    footActs.innerHTML = '';
    const feitosDia = dados.registros[diaSel] || [];
    const totalHab = dados.habitos.length;
    const feitosCount = dados.habitos.filter((h) => feitosDia.includes(h.id)).length;
    const pctDia = totalHab ? Math.round((feitosCount / totalHab) * 100) : 0;
    const prefMes = anoView + '-' + pad2(mesView + 1) + '-';
    const totalDiasMes = new Date(anoView, mesView + 1, 0).getDate();

    bodyEl.innerHTML =
      '<div class="ca-box">' +
        '<div class="ca-between">' +
          '<strong>🔥 Hábitos de ' + fmtDataBR(diaSel) + ' (' + feitosCount + '/' + totalHab + ' · ' + pctDia + '%)</strong>' +
          '<input id="hb-date" class="ca-inp" type="date" value="' + esc(diaSel) + '" />' +
        '</div>' +
        '<div class="ca-prog"><div class="ca-prog-fill" style="width:' + pctDia + '%;"></div></div>' +
        '<form id="hb-form" class="ca-row">' +
          '<input id="hb-novo" class="ca-inp" type="text" placeholder="Novo hábito (ex.: Meditar 10 min, Ler 20 págs)..." style="flex:1;" />' +
          '<button type="submit" class="btn-primary">＋ Adicionar</button>' +
        '</form>' +
        '<div id="hb-list" style="display:flex; flex-direction:column; gap:6px;"></div>' +
      '</div>';

    const listEl = bodyEl.querySelector('#hb-list');
    if (!dados.habitos.length) {
      listEl.innerHTML = '<div class="ca-empty">Cadastre seu primeiro hábito acima para começar o rastreamento.</div>';
    } else {
      for (const h of dados.habitos) {
        const marcado = feitosDia.includes(h.id);
        let diasMes = 0;
        for (let d = 1; d <= totalDiasMes; d++) {
          if ((dados.registros[prefMes + pad2(d)] || []).includes(h.id)) diasMes++;
        }
        const streak = calcularStreak(h.id);

        const row = document.createElement('div');
        row.className = 'ca-item' + (marcado ? ' done' : '');
        const chk = document.createElement('input');
        chk.type = 'checkbox'; chk.checked = marcado;
        chk.style.cssText = 'width:17px; height:17px; accent-color:var(--ok); cursor:pointer;';
        chk.onchange = async () => {
          const arr = Array.isArray(dados.registros[diaSel]) ? dados.registros[diaSel] : [];
          if (chk.checked) { if (!arr.includes(h.id)) arr.push(h.id); }
          else { const ix = arr.indexOf(h.id); if (ix >= 0) arr.splice(ix, 1); }
          dados.registros[diaSel] = arr;
          await salvarDados();
          renderHabitos();
        };

        const sp = document.createElement('span');
        sp.className = 'ca-it-txt';
        sp.textContent = h.nome;

        const bStreak = document.createElement('span');
        bStreak.className = 'ca-badge' + (streak > 0 ? ' ok' : '');
        bStreak.textContent = '🔥 ' + streak + 'd · ' + diasMes + '/' + totalDiasMes + ' mês';

        const del = document.createElement('button');
        del.type = 'button'; del.className = 'ca-mini del'; del.textContent = '🗑';
        del.onclick = async () => {
          dados.habitos = dados.habitos.filter((x) => x.id !== h.id);
          await salvarDados();
          renderHabitos();
        };

        row.append(chk, sp, bStreak, del);
        listEl.appendChild(row);
      }
    }

    bodyEl.querySelector('#hb-date').onchange = (e) => {
      if (!e.target.value) return;
      diaSel = e.target.value;
      const m = diaSel.match(/^(\d{4})-(\d{2})-/);
      if (m) { anoView = Number(m[1]); mesView = Number(m[2]) - 1; }
      renderHabitos();
    };
    bodyEl.querySelector('#hb-form').onsubmit = async (e) => {
      e.preventDefault();
      const nome = bodyEl.querySelector('#hb-novo').value.trim();
      if (!nome) return;
      dados.habitos.push({ id: uid('h'), nome: nome.slice(0, 60) });
      await salvarDados();
      renderHabitos();
    };

    const bExp = document.createElement('button');
    bExp.type = 'button'; bExp.className = 'btn-primary'; bExp.textContent = '📊 Inserir resumo mensal na nota';
    bExp.onclick = () => {
      const linhas = [
        '## 🔥 Resumo de Hábitos — ' + pad2(mesView + 1) + '/' + anoView,
        '',
        '| Hábito | Dias no mês | Frequência | Sequência atual |',
        '| :--- | :---: | :---: | :---: |',
      ];
      for (const h of dados.habitos) {
        let count = 0;
        for (let d = 1; d <= totalDiasMes; d++) if ((dados.registros[prefMes + pad2(d)] || []).includes(h.id)) count++;
        linhas.push('| ' + h.nome + ' | ' + count + '/' + totalDiasMes + ' | ' + Math.round((count / totalDiasMes) * 100) + '% | 🔥 ' + calcularStreak(h.id) + 'd |');
      }
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + linhas.join('\n') + '\n')) {
        SEI.notify('🔥 Resumo de hábitos inserido!');
        modal.hidden = true;
      }
    };
    footActs.appendChild(bExp);
    setStatus('Hábitos salvos em SEI.storage (Backup Completo incluso)');
  }

  // =========================================================================
  // ABA 3: ESTÚDIO EDITORIAL (MULTI-CANAL + IA OPCIONAL)
  // =========================================================================
  function renderEditorial() {
    footActs.innerHTML = '';
    const itemEdit = edEditId ? dados.editorial.find((x) => x.id === edEditId) : null;

    if (itemEdit) {
      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      const iaOff = perms && perms.ia === 'off';

      bodyEl.innerHTML =
        '<div class="ca-box">' +
          '<div class="ca-between">' +
            '<strong>✍️ Editor de Conteúdo Editorial</strong>' +
            '<button type="button" id="ed-voltar" class="btn-sec">← Voltar à grade</button>' +
          '</div>' +
          '<div class="ca-row">' +
            '<input id="ed-tit" class="ca-inp" style="flex:2;" value="' + esc(itemEdit.titulo) + '" placeholder="Tema / Título da publicação..." />' +
            '<select id="ed-can" class="ca-sel">' + CANAIS.map((c) => '<option value="' + c.id + '"' + (c.id === itemEdit.canal ? ' selected' : '') + '>' + c.ico + ' ' + c.nome + '</option>').join('') + '</select>' +
            '<select id="ed-est" class="ca-sel">' + ESTAGIOS.map((e) => '<option value="' + e.id + '"' + (e.id === itemEdit.estagio ? ' selected' : '') + '>' + e.ico + ' ' + e.nome + '</option>').join('') + '</select>' +
          '</div>' +
          '<div class="ca-row">' +
            '<input id="ed-dt" class="ca-inp" type="date" value="' + esc(itemEdit.data) + '" title="Data prevista (aparece no Calendário)" />' +
            '<input id="ed-fmt" class="ca-inp" style="flex:1;" value="' + esc(itemEdit.formato) + '" placeholder="Formato (ex.: Reels 45s, Carrossel 7 slides, Artigo técnico)..." />' +
          '</div>' +
          '<div class="ca-between">' +
            '<small style="color:var(--muted);">Roteiro / Legenda / Ganchos</small>' +
            '<div class="ca-row">' +
              '<button type="button" id="ed-ia-rot" class="btn-sec"' + (iaOff ? ' title="IA bloqueada nas permissões"' : '') + '>✨ Gerar Roteiro (IA)</button>' +
              '<button type="button" id="ed-ia-leg" class="btn-sec"' + (iaOff ? ' title="IA bloqueada nas permissões"' : '') + '>✨ Legenda + Ganchos (IA)</button>' +
            '</div>' +
          '</div>' +
          '<textarea id="ed-txt" class="ca-ta" rows="10" placeholder="Escreva o roteiro, gancho e CTA aqui ou gere com IA usando o tema e a nota aberta como apoio..."></textarea>' +
          '<div class="ca-between">' +
            '<button type="button" id="ed-del" class="btn-sec" style="color:var(--danger);">🗑 Excluir</button>' +
            '<div class="ca-row">' +
              '<button type="button" id="ed-nota" class="btn-sec">' + (itemEdit.noteId ? '📝 Abrir nota vinculada' : '📄 Salvar como nota') + '</button>' +
              '<button type="button" id="ed-salvar" class="btn-primary">💾 Salvar item</button>' +
            '</div>' +
          '</div>' +
        '</div>';

      const ta = bodyEl.querySelector('#ed-txt');
      ta.value = itemEdit.texto || '';

      const lerCampos = () => {
        itemEdit.titulo = bodyEl.querySelector('#ed-tit').value.trim() || 'Sem título';
        itemEdit.canal = bodyEl.querySelector('#ed-can').value;
        itemEdit.estagio = bodyEl.querySelector('#ed-est').value;
        itemEdit.data = bodyEl.querySelector('#ed-dt').value || '';
        itemEdit.formato = bodyEl.querySelector('#ed-fmt').value.trim();
        itemEdit.texto = ta.value;
      };

      async function gerarComIA(tipo) {
        if (iaOcupada) return;
        const p = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
        if (p && p.ia === 'off') {
          SEI.notify('🔒 Libere IA no botão 🔒 deste plugin para gerar roteiros/legendas.');
          return;
        }
        lerCampos();
        const notaAtual = (p && p.notas !== 'bloqueado' && typeof SEI.getCurrentNote === 'function') ? SEI.getCurrentNote() : null;
        const apoio = notaAtual && notaAtual.content ? ('\n\nMaterial de apoio da nota aberta ("' + notaAtual.title + '"):\n' + notaAtual.content.slice(0, 2800)) : '';
        const cInfo = canalInfo(itemEdit.canal);
        const prompt = tipo === 'roteiro'
          ? ('Crie um roteiro direto e envolvente para ' + cInfo.nome + ' (formato: ' + (itemEdit.formato || 'livre') + ') sobre "' + itemEdit.titulo + '". Estruture em: 1) Gancho forte (3s), 2) Desenvolvimento em tópicos claros, 3) Chamada para ação (CTA).' + apoio)
          : ('Crie 3 opções de gancho inicial + 1 legenda pronta para publicação no ' + cInfo.nome + ' (formato: ' + (itemEdit.formato || 'post') + ') sobre "' + itemEdit.titulo + '", com CTA e 5 hashtags relevantes.' + apoio);

        iaOcupada = true;
        setStatus('⏳ Gerando conteúdo com IA...');
        try {
          const resp = await SEI.askAI(prompt, {
            system: 'Você é um estrategista editorial. Entregue conteúdo pronto em Markdown limpo em português, direto ao ponto.',
            temperature: 0.65,
            maxTokens: 900,
          });
          ta.value = (ta.value.trim() ? (ta.value.trimEnd() + '\n\n---\n\n') : '') + String(resp || '').trim();
          itemEdit.texto = ta.value;
          await salvarDados();
          setStatus('✓ Conteúdo gerado e salvo!');
        } catch (e) {
          if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) {
            SEI.notify('🔒 ' + e.message);
            setStatus('🔒 ' + e.message);
          } else {
            setStatus('⚠️ ' + ((e && e.message) || 'Falha na chamada de IA.'));
          }
        } finally {
          iaOcupada = false;
        }
      }

      bodyEl.querySelector('#ed-voltar').onclick = () => { edEditId = ''; renderEditorial(); };
      bodyEl.querySelector('#ed-ia-rot').onclick = () => gerarComIA('roteiro');
      bodyEl.querySelector('#ed-ia-leg').onclick = () => gerarComIA('legenda');
      bodyEl.querySelector('#ed-salvar').onclick = async () => {
        lerCampos();
        await salvarDados();
        setStatus('✓ Publicação salva!');
      };
      bodyEl.querySelector('#ed-del').onclick = async () => {
        dados.editorial = dados.editorial.filter((x) => x.id !== itemEdit.id);
        edEditId = '';
        await salvarDados();
        renderEditorial();
      };
      bodyEl.querySelector('#ed-nota').onclick = async () => {
        lerCampos();
        if (itemEdit.noteId && typeof SEI.openNote === 'function') {
          try { await SEI.openNote(itemEdit.noteId); modal.hidden = true; return; } catch (e) {}
        }
        const md = '# ' + canalInfo(itemEdit.canal).ico + ' ' + itemEdit.titulo + '\n\n' +
          '- **Canal:** ' + canalInfo(itemEdit.canal).nome + ' · **Formato:** ' + (itemEdit.formato || '—') + '\n' +
          '- **Status:** ' + estagioInfo(itemEdit.estagio).nome + ' · **Data:** ' + (itemEdit.data || '—') + '\n\n' +
          (itemEdit.texto || '');
        try {
          const criada = await SEI.createNote({ title: 'Editorial: ' + itemEdit.titulo.slice(0, 50), content: md, tags: ['editorial', itemEdit.canal], open: true });
          if (criada && criada.id) { itemEdit.noteId = criada.id; await salvarDados(); }
          modal.hidden = true;
        } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar nota.')); }
      };
      setStatus('Editando publicação · data sincronizada automaticamente no Calendário');
      return;
    }

    // Lista / Grade Editorial
    bodyEl.innerHTML =
      '<form id="ed-add-form" class="ca-row">' +
        '<input id="ed-add-tit" class="ca-inp" style="flex:2; min-width:150px;" type="text" placeholder="Nova ideia ou pauta de conteúdo..." />' +
        '<select id="ed-add-can" class="ca-sel">' + CANAIS.map((c) => '<option value="' + c.id + '">' + c.ico + ' ' + c.nome + '</option>').join('') + '</select>' +
        '<input id="ed-add-dt" class="ca-inp" type="date" value="' + esc(diaSel) + '" />' +
        '<button type="submit" class="btn-primary">＋ Criar Pauta</button>' +
      '</form>' +
      '<div class="ca-row">' +
        '<input id="ed-f-q" class="ca-inp" style="flex:1; min-width:120px;" type="search" placeholder="Filtrar pautas..." value="' + esc(filtroEdBusca) + '" />' +
        '<select id="ed-f-can" class="ca-sel"><option value="todos">Todos canais</option>' + CANAIS.map((c) => '<option value="' + c.id + '"' + (filtroEdCanal === c.id ? ' selected' : '') + '>' + c.ico + ' ' + c.nome + '</option>').join('') + '</select>' +
        '<select id="ed-f-est" class="ca-sel"><option value="todos">Todos estágios</option>' + ESTAGIOS.map((e) => '<option value="' + e.id + '"' + (filtroEdEstagio === e.id ? ' selected' : '') + '>' + e.ico + ' ' + e.nome + '</option>').join('') + '</select>' +
      '</div>' +
      '<div id="ed-list" style="display:flex; flex-direction:column; gap:7px;"></div>';

    const q = norm(filtroEdBusca).trim();
    const filtrados = dados.editorial
      .filter((p) => (filtroEdCanal === 'todos' || p.canal === filtroEdCanal) && (filtroEdEstagio === 'todos' || p.estagio === filtroEdEstagio) && (!q || norm(p.titulo + ' ' + p.formato + ' ' + p.texto).includes(q)))
      .sort((a, b) => (a.data || '9999-99-99').localeCompare(b.data || '9999-99-99'));

    const listEl = bodyEl.querySelector('#ed-list');
    if (!filtrados.length) {
      listEl.innerHTML = '<div class="ca-empty">Nenhuma pauta editorial cadastrada para este filtro. Crie acima para aparecer também no Calendário!</div>';
    } else {
      for (const p of filtrados) {
        const cI = canalInfo(p.canal);
        const eI = estagioInfo(p.estagio);
        const card = document.createElement('div');
        card.className = 'ca-ed-card st-' + p.estagio;
        card.innerHTML =
          '<div class="ca-between">' +
            '<strong style="font-size:0.86rem;">' + cI.ico + ' ' + esc(p.titulo) + '</strong>' +
            '<span class="ca-badge ac">' + eI.ico + ' ' + eI.nome + '</span>' +
          '</div>' +
          '<div class="ca-between" style="font-size:0.74rem; color:var(--muted);">' +
            '<span>' + cI.nome + (p.formato ? ' · ' + esc(p.formato) : '') + ' · 📅 ' + (p.data ? fmtDataBR(p.data) : 'Sem data') + '</span>' +
            '<div class="ca-row">' +
              '<select class="ca-mini ed-quick-st">' + ESTAGIOS.map((e) => '<option value="' + e.id + '"' + (e.id === p.estagio ? ' selected' : '') + '>' + e.nome + '</option>').join('') + '</select>' +
              '<button type="button" class="ca-mini ed-open">✍️ Editar / IA</button>' +
            '</div>' +
          '</div>';
        card.querySelector('.ed-quick-st').onchange = async (ev) => { p.estagio = ev.target.value; await salvarDados(); renderEditorial(); };
        card.querySelector('.ed-open').onclick = () => { edEditId = p.id; renderEditorial(); };
        listEl.appendChild(card);
      }
    }

    bodyEl.querySelector('#ed-add-form').onsubmit = async (e) => {
      e.preventDefault();
      const tit = bodyEl.querySelector('#ed-add-tit').value.trim();
      if (!tit) return;
      const novo = {
        id: uid('ed'),
        titulo: tit.slice(0, 90),
        canal: bodyEl.querySelector('#ed-add-can').value,
        estagio: 'ideia',
        data: bodyEl.querySelector('#ed-add-dt').value || '',
        formato: '',
        texto: '',
        noteId: '',
        createdAt: Date.now(),
      };
      dados.editorial.unshift(novo);
      await salvarDados();
      edEditId = novo.id;
      renderEditorial();
    };
    bodyEl.querySelector('#ed-f-q').oninput = (e) => { filtroEdBusca = e.target.value; renderEditorial(); };
    bodyEl.querySelector('#ed-f-can').onchange = (e) => { filtroEdCanal = e.target.value; renderEditorial(); };
    bodyEl.querySelector('#ed-f-est').onchange = (e) => { filtroEdEstagio = e.target.value; renderEditorial(); };

    const bGrade = document.createElement('button');
    bGrade.type = 'button'; bGrade.className = 'btn-sec'; bGrade.textContent = '📋 Exportar Grade p/ Nota';
    bGrade.onclick = () => {
      const md =
        '## 📣 Grade Editorial (' + filtrados.length + ' item(ns))\n\n' +
        '| Data | Canal | Título | Formato | Status |\n| :---: | :--- | :--- | :--- | :---: |\n' +
        (filtrados.map((p) => '| ' + (p.data ? fmtDataBR(p.data) : '—') + ' | ' + canalInfo(p.canal).nome + ' | ' + p.titulo + ' | ' + (p.formato || '—') + ' | ' + estagioInfo(p.estagio).nome + ' |').join('\n') || '| — | — | *(vazio)* | — | — |') + '\n';
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + md)) {
        SEI.notify('📣 Grade editorial inserida na nota!');
        modal.hidden = true;
      }
    };
    footActs.appendChild(bGrade);
    setStatus('Estúdio Editorial: ' + dados.editorial.length + ' pauta(s) · ' + dados.editorial.filter((x) => x.estagio === 'publicado').length + ' publicada(s)');
  }

  // ---------- Navegação e Ciclo de Vida ----------
  function renderAbaAtiva() {
    modal.querySelectorAll('#ca-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'agenda') renderAgenda();
    else if (abaAtiva === 'habitos') renderHabitos();
    else renderEditorial();
  }

  modal.querySelector('#ca-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    edEditId = '';
    renderAbaAtiva();
  };
  modal.querySelector('#ca-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.on === 'function') {
    SEI.on('onWorkspaceChange', async () => {
      carregado = false;
      if (!modal.hidden) { await carregarDados(); renderAbaAtiva(); }
    });
  }

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '📅',
      label: 'Agenda & Editorial',
      title: 'Abrir Agenda, Hábitos & Estúdio Editorial',
      onClick: async () => {
        if (!carregado) await carregarDados();
        modal.hidden = false;
        renderAbaAtiva();
      },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      document.removeEventListener('keydown', onEsc);
      if (modal.parentNode) modal.parentNode.removeChild(modal);
      if (st.parentNode) st.parentNode.removeChild(st);
    });
  }
})();
