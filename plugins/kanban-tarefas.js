// @nome: Central de Tarefas & Decisão
// @versao: 3.0
// @icone: 📌
// @categoria: Produtividade
// @descricao: Suíte completa de execução em 5 abas: Inbox Global de checklists das notas (sincronização bidirecional), Quadro Kanban, Matriz de Eisenhower, Sprints com barra de progresso e Múltiplas Matrizes de Decisão ponderadas.
// @permissoes: notas=editar, acervo=bloqueado, workspace=atual, ia=off, busca=bloqueada, armazenamento=5mb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-ctd-modal';
  const STYLE_ID = 'sei-plg-ctd-style';
  const TOOL_ID = 'kanban-tarefas';

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('central_tarefas:')
    : null;
  const storeLegKanban = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('kanban:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .ct-card { max-width: 900px; width: 97vw; max-height: 93dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .ct-card > * { flex-shrink: 0; }',
    '.ct-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.ct-head h3 { margin: 0; font-size: 0.98rem; }',
    '.ct-tabs { display: flex; gap: 5px; overflow-x: auto; scrollbar-width: none; padding-bottom: 4px; border-bottom: 1px solid var(--border); }',
    '.ct-tabs::-webkit-scrollbar { display: none; }',
    '.ct-tabs .chip { flex-shrink: 0; padding: 5px 10px; font-size: 0.77rem; }',
    '#' + MODAL_ID + ' .ct-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.ct-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }',
    '.ct-inp { flex: 1; min-width: 140px; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.82rem; }',
    '.ct-sel { padding: 7px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.79rem; max-width: 100%; }',
    '.ct-inp:focus, .ct-sel:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.ct-cols-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; align-items: start; }',
    '.ct-cols-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; align-items: start; }',
    '.ct-col { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 8px; display: flex; flex-direction: column; gap: 7px; min-height: 170px; min-width: 0; }',
    '.ct-col-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 0.8rem; font-weight: 700; padding-bottom: 5px; border-bottom: 1px solid var(--border); }',
    '.ct-badge { font-size: 0.69rem; padding: 1px 6px; border-radius: 999px; background: var(--hover); color: var(--accent); font-weight: 600; }',
    '.ct-item { background: var(--panel); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 8px; padding: 8px; display: flex; flex-direction: column; gap: 5px; }',
    '.ct-item.p-alta { border-left-color: var(--danger); }',
    '.ct-item.p-media { border-left-color: var(--warn); }',
    '.ct-item.p-baixa { border-left-color: var(--ok); }',
    '.ct-item.done { opacity: 0.72; }',
    '.ct-item.done .ct-txt { text-decoration: line-through; }',
    '.ct-txt { font-size: 0.82rem; line-height: 1.35; word-break: break-word; }',
    '.ct-meta { display: flex; gap: 5px; flex-wrap: wrap; align-items: center; font-size: 0.7rem; color: var(--muted); }',
    '.ct-pill { padding: 1px 6px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg); font-size: 0.68rem; color: var(--muted); }',
    '.ct-pill.link { color: var(--accent); border-color: var(--accent); cursor: pointer; background: var(--hover); }',
    '.ct-acts { display: flex; gap: 4px; flex-wrap: wrap; align-items: center; justify-content: space-between; }',
    '.ct-mini { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 6px; padding: 2px 6px; font-size: 0.72rem; cursor: pointer; }',
    '.ct-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.ct-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.ct-inbox-row { display: flex; align-items: flex-start; gap: 8px; background: var(--panel); border: 1px solid var(--border); border-radius: 8px; padding: 8px 10px; }',
    '.ct-inbox-row.done { opacity: 0.68; }',
    '.ct-inbox-row.done .ct-txt { text-decoration: line-through; }',
    '.ct-inbox-row input[type="checkbox"] { width: 17px; height: 17px; margin-top: 2px; accent-color: var(--accent); cursor: pointer; flex-shrink: 0; }',
    '.ct-box { border: 1px solid var(--border); border-radius: 10px; background: var(--bg); padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.ct-prog { height: 8px; border-radius: 999px; background: var(--bg-soft); border: 1px solid var(--border); overflow: hidden; }',
    '.ct-prog-fill { height: 100%; background: var(--accent); transition: width 0.2s; }',
    '.ct-tbl-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 9px; background: var(--bg); }',
    '.ct-tbl { width: 100%; border-collapse: collapse; font-size: 0.79rem; }',
    '.ct-tbl th, .ct-tbl td { border-bottom: 1px solid var(--border); padding: 7px 8px; text-align: center; }',
    '.ct-tbl th:first-child, .ct-tbl td:first-child { text-align: left; }',
    '.ct-tbl th { background: var(--bg-soft); color: var(--muted); font-weight: 600; }',
    '.ct-num { width: 54px; padding: 4px; border-radius: 6px; border: 1px solid var(--border); background: var(--panel); color: var(--text); text-align: center; font-size: 0.8rem; }',
    '.ct-rank { display: flex; gap: 6px; flex-wrap: wrap; }',
    '.ct-rpill { padding: 5px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); font-size: 0.78rem; }',
    '.ct-rpill.top { border-color: var(--ok); background: rgba(22, 163, 74, 0.14); font-weight: 700; color: var(--ok); }',
    '.ct-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.ct-empty { text-align: center; color: var(--muted); font-size: 0.8rem; padding: 18px 8px; }',
    '@media (max-width: 720px) { .ct-cols-3, .ct-cols-2 { grid-template-columns: minmax(0, 1fr); } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  const RE_TASK = /^(\s*(?:[-*+]|\d+\.)\s*)\[([ xX])\]\s+(.+)$/;
  const uid = (p) => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function normTxt(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function hojeISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function wsKey() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.workspace === 'bloqueado') return 'ws_default';
    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    return (ws && ws.id) ? String(ws.id) : 'ws_default';
  }

  function novaMatrizModelo(tipo) {
    if (tipo === 'projeto') {
      return {
        id: uid('mat'),
        titulo: 'Priorização de Projetos',
        opcoes: [{ id: 'o1', nome: 'Projeto Alpha' }, { id: 'o2', nome: 'Projeto Beta' }, { id: 'o3', nome: 'Projeto Gama' }],
        criterios: [
          { id: 'c1', nome: 'Impacto no Resultado', peso: 5 },
          { id: 'c2', nome: 'Facilidade de Execução', peso: 4 },
          { id: 'c3', nome: 'Custo Baixo', peso: 3 },
        ],
        notas: { 'c1:o1': 8, 'c1:o2': 9, 'c1:o3': 6, 'c2:o1': 7, 'c2:o2': 5, 'c2:o3': 9, 'c3:o1': 8, 'c3:o2': 6, 'c3:o3': 9 },
        updatedAt: Date.now(),
      };
    }
    if (tipo === 'compra') {
      return {
        id: uid('mat'),
        titulo: 'Comparativo de Compra / Fornecedor',
        opcoes: [{ id: 'o1', nome: 'Fornecedor A' }, { id: 'o2', nome: 'Fornecedor B' }],
        criterios: [
          { id: 'c1', nome: 'Preço', peso: 4 },
          { id: 'c2', nome: 'Qualidade / Garantia', peso: 5 },
          { id: 'c3', nome: 'Prazo de Entrega', peso: 4 },
          { id: 'c4', nome: 'Suporte', peso: 3 },
        ],
        notas: { 'c1:o1': 8, 'c1:o2': 6, 'c2:o1': 7, 'c2:o2': 9, 'c3:o1': 8, 'c3:o2': 7, 'c4:o1': 7, 'c4:o2': 8 },
        updatedAt: Date.now(),
      };
    }
    return {
      id: uid('mat'),
      titulo: 'Escolha de Ferramenta / Solução',
      opcoes: [{ id: 'o1', nome: 'Opção A' }, { id: 'o2', nome: 'Opção B' }],
      criterios: [
        { id: 'c1', nome: 'Custo', peso: 4 },
        { id: 'c2', nome: 'Qualidade', peso: 5 },
        { id: 'c3', nome: 'Prazo', peso: 3 },
      ],
      notas: { 'c1:o1': 8, 'c1:o2': 6, 'c2:o1': 7, 'c2:o2': 9, 'c3:o1': 8, 'c3:o2': 7 },
      updatedAt: Date.now(),
    };
  }

  function estadoPadrao() {
    const m0 = novaMatrizModelo('padrao');
    return {
      tasks: [],
      sprints: [
        { id: 'sp_atual', nome: 'Sprint Atual', meta: 'Entregas prioritárias da semana', inicio: hojeISO(), fim: '', status: 'ativa' },
      ],
      matrizes: [m0],
      matrizAtivaId: m0.id,
      updatedAt: 0,
    };
  }

  let estado = estadoPadrao();
  let abaAtiva = 'inbox';
  let filtroInboxStatus = 'pendentes';
  let filtroInboxNota = '';
  let filtroInboxBusca = '';
  let filtroSprintId = 'todas';
  let sprintSelId = 'sp_atual';
  let carregado = false;

  // ---------- Persistência (SEI.storage + migração automática do Kanban v2) ----------
  function normalizarEstado(raw) {
    const o = raw && typeof raw === 'object' ? raw : {};
    const def = estadoPadrao();
    const tasks = Array.isArray(o.tasks) ? o.tasks.map((t) => ({
      id: String(t.id || uid('t')),
      texto: String(t.texto || t.text || '').trim(),
      col: ['todo', 'doing', 'done'].includes(t.col) ? t.col : (t.done ? 'done' : 'todo'),
      quad: ['q1', 'q2', 'q3', 'q4'].includes(t.quad) ? t.quad : (t.prio === 'alta' ? 'q1' : t.prio === 'baixa' ? 'q4' : 'q2'),
      prio: ['alta', 'media', 'baixa'].includes(t.prio) ? t.prio : 'media',
      prazo: String(t.prazo || ''),
      sprintId: String(t.sprintId || ''),
      noteId: String(t.noteId || ''),
      noteTitle: String(t.noteTitle || ''),
      taskLineIdx: typeof t.taskLineIdx === 'number' ? t.taskLineIdx : -1,
      createdAt: Number(t.createdAt) || Date.now(),
    })).filter((t) => t.texto) : [];

    const sprints = Array.isArray(o.sprints) && o.sprints.length ? o.sprints.map((s) => ({
      id: String(s.id || uid('sp')),
      nome: String(s.nome || 'Sprint').slice(0, 60),
      meta: String(s.meta || ''),
      inicio: String(s.inicio || ''),
      fim: String(s.fim || ''),
      status: ['ativa', 'planejada', 'concluida'].includes(s.status) ? s.status : 'ativa',
    })) : def.sprints;

    const matrizes = Array.isArray(o.matrizes) && o.matrizes.length ? o.matrizes.map((m) => ({
      id: String(m.id || uid('mat')),
      titulo: String(m.titulo || 'Matriz de Decisão'),
      opcoes: Array.isArray(m.opcoes) && m.opcoes.length ? m.opcoes : [{ id: 'o1', nome: 'Opção A' }, { id: 'o2', nome: 'Opção B' }],
      criterios: Array.isArray(m.criterios) && m.criterios.length ? m.criterios : [{ id: 'c1', nome: 'Critério 1', peso: 3 }],
      notas: m.notas && typeof m.notas === 'object' ? m.notas : {},
      updatedAt: Number(m.updatedAt) || Date.now(),
    })) : def.matrizes;

    const matrizAtivaId = matrizes.some((m) => m.id === o.matrizAtivaId) ? o.matrizAtivaId : matrizes[0].id;
    return { tasks, sprints, matrizes, matrizAtivaId, updatedAt: Number(o.updatedAt) || Date.now() };
  }

  async function carregarEstado() {
    const k = 'state:' + wsKey();
    let dados = null;
    if (store) {
      try { dados = await store.get(k, null); } catch (e) {}
    }
    if (!dados && storeLegKanban) {
      try {
        const leg = await storeLegKanban.get('state:' + wsKey(), null) || await storeLegKanban.get('cards', null);
        if (leg && Array.isArray(leg.cards || leg)) {
          const arr = Array.isArray(leg) ? leg : leg.cards;
          dados = { tasks: arr.map((c) => ({ id: c.id || uid('t'), texto: c.text || c.texto || '', col: c.col || 'todo', prio: c.prio || 'media', noteId: c.noteId || '', noteTitle: c.noteTitle || '' })) };
        }
      } catch (e) {}
    }
    estado = normalizarEstado(dados || {});
    if (!estado.sprints.some((s) => s.id === sprintSelId)) sprintSelId = estado.sprints[0].id;
    carregado = true;
  }

  async function salvarEstado() {
    estado.updatedAt = Date.now();
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') {
      setStatus('🔒 Armazenamento bloqueado — alterações ficam só nesta sessão.');
      return;
    }
    try {
      await store.set('state:' + wsKey(), estado);
    } catch (e) {
      if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) {
        setStatus('⚠️ ' + e.message);
      }
    }
  }

  // ---------- Motor de Checklists das Notas (Leitura + Sincronização Bidirecional) ----------
  function varrerChecklistsNotas() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas === 'bloqueado') return { tarefas: [], bloqueado: true, motivo: 'Notas bloqueadas' };
    const lista = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    const out = [];
    for (const n of lista) {
      if (!n || !n.content) continue;
      const linhas = String(n.content).split(/\r?\n/);
      let emCodigo = false;
      for (let i = 0; i < linhas.length; i++) {
        const l = linhas[i];
        if (/^\s*(?:```|~~~)/.test(l)) { emCodigo = !emCodigo; continue; }
        if (emCodigo) continue;
        const m = l.match(RE_TASK);
        if (!m) continue;
        const done = m[2].toLowerCase() === 'x';
        const texto = m[3].trim();
        const tags = (texto.match(/#[a-zA-Z0-9À-ÿ_-]{2,32}/g) || []).map((x) => x.toLowerCase());
        out.push({
          key: n.id + ':' + i,
          noteId: n.id,
          noteTitle: n.title || 'Sem título',
          lineIdx: i,
          done,
          texto,
          tags,
        });
      }
    }
    return { tarefas: out, bloqueado: false, motivo: '' };
  }

  async function atualizarCheckboxNaNota(noteId, lineIdx, textoAlvo, novoDone) {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas !== 'editar') {
      SEI.notify('🔒 Libere Notas = "Ler e editar" no botão 🔒 para marcar tarefas direto nas notas.');
      return false;
    }
    const lista = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    const nota = lista.find((x) => x && x.id === noteId);
    if (!nota || typeof nota.content !== 'string') return false;

    const linhas = nota.content.split(/\r?\n/);
    let alvoIdx = -1;
    if (lineIdx >= 0 && lineIdx < linhas.length && RE_TASK.test(linhas[lineIdx])) {
      alvoIdx = lineIdx;
    } else if (textoAlvo) {
      const normAlvo = normTxt(textoAlvo);
      let emCodigo = false;
      for (let i = 0; i < linhas.length; i++) {
        if (/^\s*(?:```|~~~)/.test(linhas[i])) { emCodigo = !emCodigo; continue; }
        if (emCodigo) continue;
        const m = linhas[i].match(RE_TASK);
        if (m && normTxt(m[3].trim()) === normAlvo) { alvoIdx = i; break; }
      }
    }
    if (alvoIdx < 0) return false;

    const m = linhas[alvoIdx].match(RE_TASK);
    if (!m) return false;
    linhas[alvoIdx] = m[1] + (novoDone ? '[x] ' : '[ ] ') + m[3];

    try {
      await SEI.updateNote(noteId, { content: linhas.join('\n') });
      return true;
    } catch (e) {
      if (e && e.code === 'SEI_PERM_DENIED') SEI.notify('🔒 ' + e.message);
      else SEI.notify('⚠️ Falha ao atualizar nota.');
      return false;
    }
  }

  async function abrirNotaOrigem(noteId) {
    if (!noteId || typeof SEI.openNote !== 'function') return;
    try {
      await SEI.openNote(noteId);
      modal.hidden = true;
    } catch (e) {
      SEI.notify('🔒 ' + ((e && e.message) || 'Sem permissão para abrir nota.'));
    }
  }

  async function alterarConclusaoTask(task, novoDone) {
    task.col = novoDone ? 'done' : 'todo';
    if (task.noteId) {
      await atualizarCheckboxNaNota(task.noteId, task.taskLineIdx, task.texto, novoDone);
    }
    await salvarEstado();
  }

  function importarDaNotaParaQuadro(itemInbox, destinoCol, destinoQuad) {
    const ja = estado.tasks.find((t) => t.noteId === itemInbox.noteId && normTxt(t.texto) === normTxt(itemInbox.texto));
    if (ja) {
      setStatus('ℹ️ Esta tarefa já está no seu quadro.');
      return false;
    }
    estado.tasks.unshift({
      id: uid('t'),
      texto: itemInbox.texto,
      col: itemInbox.done ? 'done' : (destinoCol || 'todo'),
      quad: destinoQuad || 'q2',
      prio: 'media',
      prazo: '',
      sprintId: '',
      noteId: itemInbox.noteId,
      noteTitle: itemInbox.noteTitle,
      taskLineIdx: itemInbox.lineIdx,
      createdAt: Date.now(),
    });
    return true;
  }

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card ct-card">' +
      '<div class="ct-head">' +
        '<h3>📌 Central de Tarefas &amp; Decisão</h3>' +
        '<button type="button" class="btn-ui" id="ct-fechar">✕</button>' +
      '</div>' +
      '<div class="ct-tabs" id="ct-tabs">' +
        '<button type="button" class="chip ativo" data-tab="inbox">📥 Inbox (Notas)</button>' +
        '<button type="button" class="chip" data-tab="kanban">📌 Kanban</button>' +
        '<button type="button" class="chip" data-tab="eisenhower">🎯 Eisenhower</button>' +
        '<button type="button" class="chip" data-tab="sprints">🏃 Sprints</button>' +
        '<button type="button" class="chip" data-tab="decisao">⚖️ Matriz de Decisão</button>' +
      '</div>' +
      '<div class="ct-body" id="ct-body"></div>' +
      '<div class="ct-foot">' +
        '<small id="ct-status" style="color:var(--muted); font-size:0.74rem;">Pronto</small>' +
        '<div class="ct-bar" id="ct-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#ct-body');
  const statusEl = modal.querySelector('#ct-status');
  const footActs = modal.querySelector('#ct-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  function renderCartaoTarefa(t, contexto) {
    const done = t.col === 'done';
    const card = document.createElement('div');
    card.className = 'ct-item p-' + t.prio + (done ? ' done' : '');

    const txtEl = document.createElement('div');
    txtEl.className = 'ct-txt';
    txtEl.textContent = t.texto;

    const meta = document.createElement('div');
    meta.className = 'ct-meta';
    const pLbl = t.prio === 'alta' ? '🔴 Alta' : t.prio === 'baixa' ? '🟢 Baixa' : '🟡 Média';
    meta.innerHTML = '<span class="ct-pill">' + pLbl + '</span>';
    if (t.prazo) meta.innerHTML += '<span class="ct-pill">📅 ' + esc(t.prazo) + '</span>';
    if (t.sprintId) {
      const sp = estado.sprints.find((s) => s.id === t.sprintId);
      if (sp) meta.innerHTML += '<span class="ct-pill">🏃 ' + esc(sp.nome) + '</span>';
    }
    if (t.noteId) {
      const nb = document.createElement('button');
      nb.type = 'button';
      nb.className = 'ct-pill link';
      nb.textContent = '📝 ' + (t.noteTitle || 'Nota').slice(0, 22);
      nb.title = 'Abrir nota original';
      nb.onclick = () => abrirNotaOrigem(t.noteId);
      meta.appendChild(nb);
    }

    const acts = document.createElement('div');
    acts.className = 'ct-acts';
    const left = document.createElement('div');
    left.className = 'ct-bar';
    const right = document.createElement('div');
    right.className = 'ct-bar';

    if (contexto === 'kanban') {
      if (t.col !== 'todo') {
        const bPrev = document.createElement('button');
        bPrev.type = 'button'; bPrev.className = 'ct-mini'; bPrev.textContent = '◀';
        bPrev.title = 'Mover para coluna anterior';
        bPrev.onclick = async () => {
          const prevCol = t.col === 'done' ? 'doing' : 'todo';
          const saiuDone = t.col === 'done';
          t.col = prevCol;
          if (saiuDone && t.noteId) await atualizarCheckboxNaNota(t.noteId, t.taskLineIdx, t.texto, false);
          await salvarEstado();
          renderAbaAtiva();
        };
        left.appendChild(bPrev);
      }
      if (t.col !== 'done') {
        const bNext = document.createElement('button');
        bNext.type = 'button'; bNext.className = 'ct-mini'; bNext.textContent = '▶';
        bNext.title = 'Avançar coluna';
        bNext.onclick = async () => {
          const nextCol = t.col === 'todo' ? 'doing' : 'done';
          t.col = nextCol;
          if (nextCol === 'done' && t.noteId) await atualizarCheckboxNaNota(t.noteId, t.taskLineIdx, t.texto, true);
          await salvarEstado();
          renderAbaAtiva();
        };
        left.appendChild(bNext);
      }
    } else {
      const bChk = document.createElement('button');
      bChk.type = 'button'; bChk.className = 'ct-mini';
      bChk.textContent = done ? '↩ Reabrir' : '✓ Concluir';
      bChk.onclick = async () => { await alterarConclusaoTask(t, !done); renderAbaAtiva(); };
      left.appendChild(bChk);

      if (contexto === 'eisenhower') {
        const selQ = document.createElement('select');
        selQ.className = 'ct-mini';
        selQ.innerHTML = '<option value="q1">Q1 Fazer</option><option value="q2">Q2 Agendar</option><option value="q3">Q3 Delegar</option><option value="q4">Q4 Eliminar</option>';
        selQ.value = t.quad;
        selQ.onchange = async () => { t.quad = selQ.value; await salvarEstado(); renderAbaAtiva(); };
        left.appendChild(selQ);
      }
    }

    const bDel = document.createElement('button');
    bDel.type = 'button'; bDel.className = 'ct-mini del'; bDel.textContent = '🗑';
    bDel.title = 'Remover do quadro';
    bDel.onclick = async () => {
      estado.tasks = estado.tasks.filter((x) => x.id !== t.id);
      await salvarEstado();
      renderAbaAtiva();
    };
    right.appendChild(bDel);

    acts.append(left, right);
    card.append(txtEl, meta, acts);
    return card;
  }

  // ---------- ABA 1: INBOX GLOBAL ----------
  function renderInbox() {
    const scan = varrerChecklistsNotas();
    footActs.innerHTML = '';

    if (scan.bloqueado) {
      bodyEl.innerHTML = '<div class="ct-empty">🔒 Permissão de Notas está bloqueada. Libere <strong>Notas = Ler e editar</strong> e <strong>Workspace = Só atual</strong> no botão 🔒 deste plugin.</div>';
      setStatus('Aguardando permissão de Notas');
      return;
    }

    const notasUnicas = new Map();
    for (const t of scan.tarefas) notasUnicas.set(t.noteId, t.noteTitle);

    const optNotas = '<option value="">Todas as notas (' + notasUnicas.size + ')</option>' +
      Array.from(notasUnicas.entries()).map(([id, tit]) => '<option value="' + esc(id) + '"' + (filtroInboxNota === id ? ' selected' : '') + '>' + esc(tit) + '</option>').join('');

    bodyEl.innerHTML =
      '<div class="ct-bar">' +
        '<input id="in-busca" class="ct-inp" type="search" placeholder="Filtrar tarefa ou #tag..." value="' + esc(filtroInboxBusca) + '" />' +
        '<select id="in-nota" class="ct-sel">' + optNotas + '</select>' +
        '<select id="in-st" class="ct-sel">' +
          '<option value="pendentes"' + (filtroInboxStatus === 'pendentes' ? ' selected' : '') + '>☐ Pendentes</option>' +
          '<option value="concluidas"' + (filtroInboxStatus === 'concluidas' ? ' selected' : '') + '>☑ Concluídas</option>' +
          '<option value="todas"' + (filtroInboxStatus === 'todas' ? ' selected' : '') + '>Todas</option>' +
        '</select>' +
      '</div>' +
      '<div id="in-lista" style="display:flex; flex-direction:column; gap:6px;"></div>';

    const q = normTxt(filtroInboxBusca).trim();
    const filtradas = scan.tarefas.filter((t) => {
      if (filtroInboxStatus === 'pendentes' && t.done) return false;
      if (filtroInboxStatus === 'concluidas' && !t.done) return false;
      if (filtroInboxNota && t.noteId !== filtroInboxNota) return false;
      if (q && !normTxt(t.texto + ' ' + t.noteTitle).includes(q)) return false;
      return true;
    });

    const listEl = bodyEl.querySelector('#in-lista');
    if (!filtradas.length) {
      listEl.innerHTML = '<div class="ct-empty">Nenhuma tarefa encontrada com este filtro. Crie checklists <code>- [ ]</code> nas suas notas para aparecerem aqui automaticamente.</div>';
    } else {
      for (const item of filtradas) {
        const row = document.createElement('div');
        row.className = 'ct-inbox-row' + (item.done ? ' done' : '');

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = item.done;
        cb.onchange = async () => {
          const ok = await atualizarCheckboxNaNota(item.noteId, item.lineIdx, item.texto, cb.checked);
          if (!ok) { cb.checked = !cb.checked; return; }
          const match = estado.tasks.find((x) => x.noteId === item.noteId && normTxt(x.texto) === normTxt(item.texto));
          if (match) { match.col = cb.checked ? 'done' : 'todo'; await salvarEstado(); }
          renderInbox();
          setStatus(cb.checked ? '☑ Tarefa marcada na nota original!' : '☐ Tarefa reaberta na nota!');
        };

        const info = document.createElement('div');
        info.style.cssText = 'flex:1; min-width:0; display:flex; flex-direction:column; gap:3px;';
        const txt = document.createElement('div');
        txt.className = 'ct-txt';
        txt.textContent = item.texto;
        const meta = document.createElement('div');
        meta.className = 'ct-meta';
        const bNota = document.createElement('button');
        bNota.type = 'button'; bNota.className = 'ct-pill link';
        bNota.textContent = '📝 ' + item.noteTitle;
        bNota.onclick = () => abrirNotaOrigem(item.noteId);
        meta.appendChild(bNota);

        const jaNoQuadro = estado.tasks.some((x) => x.noteId === item.noteId && normTxt(x.texto) === normTxt(item.texto));
        const bImp = document.createElement('button');
        bImp.type = 'button'; bImp.className = 'ct-mini';
        bImp.textContent = jaNoQuadro ? '✓ No Kanban' : '＋ Enviar p/ Kanban';
        bImp.disabled = jaNoQuadro;
        bImp.onclick = async () => {
          if (importarDaNotaParaQuadro(item, 'todo', 'q2')) {
            await salvarEstado();
            renderInbox();
            setStatus('📌 Tarefa enviada ao Kanban/Eisenhower!');
          }
        };
        meta.appendChild(bImp);
        info.append(txt, meta);
        row.append(cb, info);
        listEl.appendChild(row);
      }
    }

    bodyEl.querySelector('#in-busca').oninput = (e) => { filtroInboxBusca = e.target.value; renderInbox(); };
    bodyEl.querySelector('#in-nota').onchange = (e) => { filtroInboxNota = e.target.value; renderInbox(); };
    bodyEl.querySelector('#in-st').onchange = (e) => { filtroInboxStatus = e.target.value; renderInbox(); };

    const pend = scan.tarefas.filter((x) => !x.done).length;
    setStatus('Inbox: ' + pend + ' pendente(s) de ' + scan.tarefas.length + ' tarefa(s) em ' + notasUnicas.size + ' nota(s)');

    const bSyncAll = document.createElement('button');
    bSyncAll.type = 'button'; bSyncAll.className = 'btn-sec';
    bSyncAll.textContent = '⬇ Importar pendentes p/ Kanban';
    bSyncAll.onclick = async () => {
      let qtd = 0;
      for (const it of filtradas.filter((x) => !x.done)) {
        if (importarDaNotaParaQuadro(it, 'todo', 'q2')) qtd++;
      }
      if (qtd) { await salvarEstado(); renderInbox(); setStatus('✓ ' + qtd + ' tarefa(s) importada(s) ao Kanban!'); }
      else setStatus('Todas as pendentes filtradas já estão no Kanban.');
    };
    footActs.appendChild(bSyncAll);
  }

  // ---------- ABA 2: QUADRO KANBAN ----------
  function renderKanban() {
    footActs.innerHTML = '';
    const spOpts = '<option value="todas">Todas Sprints</option>' +
      estado.sprints.map((s) => '<option value="' + esc(s.id) + '"' + (filtroSprintId === s.id ? ' selected' : '') + '>🏃 ' + esc(s.nome) + '</option>').join('');

    bodyEl.innerHTML =
      '<form id="kb-form" class="ct-bar">' +
        '<input id="kb-txt" class="ct-inp" type="text" placeholder="Nova tarefa no Kanban..." />' +
        '<select id="kb-prio" class="ct-sel"><option value="media">🟡 Média</option><option value="alta">🔴 Alta</option><option value="baixa">🟢 Baixa</option></select>' +
        '<select id="kb-sp-add" class="ct-sel"><option value="">Sem sprint</option>' + estado.sprints.map((s) => '<option value="' + esc(s.id) + '">' + esc(s.nome) + '</option>').join('') + '</select>' +
        '<input id="kb-prazo" class="ct-sel" type="date" title="Prazo opcional" />' +
        '<button type="submit" class="btn-primary">＋ Adicionar</button>' +
      '</form>' +
      '<div class="ct-bar">' +
        '<small style="color:var(--muted);">Filtrar:</small>' +
        '<select id="kb-sp-fil" class="ct-sel">' + spOpts + '</select>' +
      '</div>' +
      '<div class="ct-cols-3">' +
        '<div class="ct-col" data-col="todo"><div class="ct-col-head"><span>📋 A Fazer</span><span class="ct-badge" id="kb-c-todo">0</span></div><div id="kb-l-todo" style="display:flex; flex-direction:column; gap:6px;"></div></div>' +
        '<div class="ct-col" data-col="doing"><div class="ct-col-head"><span>⚡ Fazendo</span><span class="ct-badge" id="kb-c-doing">0</span></div><div id="kb-l-doing" style="display:flex; flex-direction:column; gap:6px;"></div></div>' +
        '<div class="ct-col" data-col="done"><div class="ct-col-head"><span>✅ Feito</span><span class="ct-badge" id="kb-c-done">0</span></div><div id="kb-l-done" style="display:flex; flex-direction:column; gap:6px;"></div></div>' +
      '</div>';

    const visiveis = estado.tasks.filter((t) => filtroSprintId === 'todas' || t.sprintId === filtroSprintId);
    for (const col of ['todo', 'doing', 'done']) {
      const arr = visiveis.filter((t) => t.col === col);
      bodyEl.querySelector('#kb-c-' + col).textContent = String(arr.length);
      const box = bodyEl.querySelector('#kb-l-' + col);
      if (!arr.length) box.innerHTML = '<small class="ct-empty">Vazio</small>';
      else for (const t of arr) box.appendChild(renderCartaoTarefa(t, 'kanban'));
    }

    bodyEl.querySelector('#kb-sp-fil').onchange = (e) => { filtroSprintId = e.target.value; renderKanban(); };
    bodyEl.querySelector('#kb-form').onsubmit = async (e) => {
      e.preventDefault();
      const inp = bodyEl.querySelector('#kb-txt');
      const texto = inp.value.trim();
      if (!texto) return;
      const prio = bodyEl.querySelector('#kb-prio').value;
      estado.tasks.unshift({
        id: uid('t'),
        texto,
        col: 'todo',
        quad: prio === 'alta' ? 'q1' : prio === 'baixa' ? 'q4' : 'q2',
        prio,
        prazo: bodyEl.querySelector('#kb-prazo').value || '',
        sprintId: bodyEl.querySelector('#kb-sp-add').value || '',
        noteId: '',
        noteTitle: '',
        taskLineIdx: -1,
        createdAt: Date.now(),
      });
      await salvarEstado();
      renderKanban();
      setStatus('✓ Tarefa adicionada ao Kanban');
    };

    const bExp = document.createElement('button');
    bExp.type = 'button'; bExp.className = 'btn-sec'; bExp.textContent = '📝 Exportar Kanban p/ Nota';
    bExp.onclick = () => {
      const md =
        '## 📌 Quadro Kanban\n\n' +
        '### 📋 A Fazer\n' + (visiveis.filter((x) => x.col === 'todo').map((x) => '- [ ] ' + x.texto).join('\n') || '- *(vazio)*') + '\n\n' +
        '### ⚡ Fazendo\n' + (visiveis.filter((x) => x.col === 'doing').map((x) => '- [ ] ' + x.texto).join('\n') || '- *(vazio)*') + '\n\n' +
        '### ✅ Feito\n' + (visiveis.filter((x) => x.col === 'done').map((x) => '- [x] ' + x.texto).join('\n') || '- *(vazio)*') + '\n';
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + md)) {
        SEI.notify('📌 Kanban inserido na nota!');
      }
    };
    footActs.appendChild(bExp);
    setStatus('Kanban: ' + visiveis.length + ' tarefa(s) exibida(s)');
  }

  // ---------- ABA 3: MATRIZ DE EISENHOWER ----------
  function renderEisenhower() {
    footActs.innerHTML = '';
    bodyEl.innerHTML =
      '<form id="ei-form" class="ct-bar">' +
        '<input id="ei-txt" class="ct-inp" type="text" placeholder="Nova tarefa priorizada..." />' +
        '<select id="ei-quad" class="ct-sel">' +
          '<option value="q1">🔥 Q1 — Fazer Agora (Urgente + Importante)</option>' +
          '<option value="q2" selected>📅 Q2 — Agendar (Importante)</option>' +
          '<option value="q3">🤝 Q3 — Delegar (Urgente)</option>' +
          '<option value="q4">🧹 Q4 — Eliminar / Depois</option>' +
        '</select>' +
        '<button type="submit" class="btn-primary">＋ Adicionar</button>' +
      '</form>' +
      '<div class="ct-cols-2">' +
        '<div class="ct-col"><div class="ct-col-head"><span>🔥 Q1 — Fazer Agora</span><span class="ct-badge" id="ei-c-q1">0</span></div><div id="ei-l-q1" style="display:flex; flex-direction:column; gap:6px;"></div></div>' +
        '<div class="ct-col"><div class="ct-col-head"><span>📅 Q2 — Agendar</span><span class="ct-badge" id="ei-c-q2">0</span></div><div id="ei-l-q2" style="display:flex; flex-direction:column; gap:6px;"></div></div>' +
        '<div class="ct-col"><div class="ct-col-head"><span>🤝 Q3 — Delegar</span><span class="ct-badge" id="ei-c-q3">0</span></div><div id="ei-l-q3" style="display:flex; flex-direction:column; gap:6px;"></div></div>' +
        '<div class="ct-col"><div class="ct-col-head"><span>🧹 Q4 — Eliminar / Depois</span><span class="ct-badge" id="ei-c-q4">0</span></div><div id="ei-l-q4" style="display:flex; flex-direction:column; gap:6px;"></div></div>' +
      '</div>';

    for (const q of ['q1', 'q2', 'q3', 'q4']) {
      const arr = estado.tasks.filter((t) => t.quad === q);
      bodyEl.querySelector('#ei-c-' + q).textContent = String(arr.length);
      const box = bodyEl.querySelector('#ei-l-' + q);
      if (!arr.length) box.innerHTML = '<small class="ct-empty">Sem tarefas</small>';
      else for (const t of arr) box.appendChild(renderCartaoTarefa(t, 'eisenhower'));
    }

    bodyEl.querySelector('#ei-form').onsubmit = async (e) => {
      e.preventDefault();
      const texto = bodyEl.querySelector('#ei-txt').value.trim();
      if (!texto) return;
      const quad = bodyEl.querySelector('#ei-quad').value;
      estado.tasks.unshift({
        id: uid('t'),
        texto,
        col: 'todo',
        quad,
        prio: quad === 'q1' ? 'alta' : quad === 'q4' ? 'baixa' : 'media',
        prazo: '',
        sprintId: '',
        noteId: '',
        noteTitle: '',
        taskLineIdx: -1,
        createdAt: Date.now(),
      });
      await salvarEstado();
      renderEisenhower();
      setStatus('✓ Tarefa adicionada em ' + quad.toUpperCase());
    };
    setStatus('Matriz de Eisenhower sincronizada com o Kanban e as notas');
  }

  // ---------- ABA 4: SPRINTS ----------
  function renderSprints() {
    footActs.innerHTML = '';
    const spAtual = estado.sprints.find((s) => s.id === sprintSelId) || estado.sprints[0];
    sprintSelId = spAtual.id;
    const tarefasSp = estado.tasks.filter((t) => t.sprintId === spAtual.id);
    const feitas = tarefasSp.filter((t) => t.col === 'done').length;
    const pct = tarefasSp.length ? Math.round((feitas / tarefasSp.length) * 100) : 0;
    const semSprint = estado.tasks.filter((t) => !t.sprintId && t.col !== 'done');

    bodyEl.innerHTML =
      '<div class="ct-bar">' +
        '<select id="sp-sel" class="ct-sel" style="flex:1;">' +
          estado.sprints.map((s) => '<option value="' + esc(s.id) + '"' + (s.id === spAtual.id ? ' selected' : '') + '>🏃 ' + esc(s.nome) + ' (' + esc(s.status) + ')</option>').join('') +
        '</select>' +
        '<button type="button" id="sp-nova" class="btn-primary">＋ Nova Sprint</button>' +
        (estado.sprints.length > 1 ? '<button type="button" id="sp-del" class="btn-sec">🗑</button>' : '') +
      '</div>' +
      '<div class="ct-box">' +
        '<div class="ct-bar">' +
          '<input id="sp-nome" class="ct-inp" value="' + esc(spAtual.nome) + '" placeholder="Nome da Sprint" />' +
          '<select id="sp-status" class="ct-sel">' +
            '<option value="ativa"' + (spAtual.status === 'ativa' ? ' selected' : '') + '>🟢 Ativa</option>' +
            '<option value="planejada"' + (spAtual.status === 'planejada' ? ' selected' : '') + '>📋 Planejada</option>' +
            '<option value="concluida"' + (spAtual.status === 'concluida' ? ' selected' : '') + '>✅ Concluída</option>' +
          '</select>' +
        '</div>' +
        '<div class="ct-bar">' +
          '<input id="sp-meta" class="ct-inp" value="' + esc(spAtual.meta) + '" placeholder="Objetivo / Meta da sprint..." />' +
          '<input id="sp-ini" class="ct-sel" type="date" value="' + esc(spAtual.inicio) + '" title="Início" />' +
          '<input id="sp-fim" class="ct-sel" type="date" value="' + esc(spAtual.fim) + '" title="Fim" />' +
          '<button type="button" id="sp-save" class="btn-sec">💾 Salvar</button>' +
        '</div>' +
        '<div class="ct-meta" style="justify-content:space-between;"><strong>Progresso: ' + feitas + ' / ' + tarefasSp.length + ' (' + pct + '%)</strong><span>' + (spAtual.inicio || '—') + ' → ' + (spAtual.fim || '—') + '</span></div>' +
        '<div class="ct-prog"><div class="ct-prog-fill" style="width:' + pct + '%;"></div></div>' +
      '</div>' +
      '<div class="ct-bar">' +
        '<input id="sp-t-txt" class="ct-inp" type="text" placeholder="Adicionar tarefa direto nesta sprint..." />' +
        '<button type="button" id="sp-t-add" class="btn-primary">＋ Tarefa</button>' +
        (semSprint.length ? '<select id="sp-pull" class="ct-sel"><option value="">＋ Puxar do backlog (' + semSprint.length + ')</option>' + semSprint.map((t) => '<option value="' + esc(t.id) + '">' + esc(t.texto.slice(0, 42)) + '</option>').join('') + '</select>' : '') +
      '</div>' +
      '<div id="sp-tasks" style="display:flex; flex-direction:column; gap:6px;"></div>';

    const tBox = bodyEl.querySelector('#sp-tasks');
    if (!tarefasSp.length) tBox.innerHTML = '<div class="ct-empty">Nenhuma tarefa vinculada a esta sprint ainda.</div>';
    else for (const t of tarefasSp) tBox.appendChild(renderCartaoTarefa(t, 'sprint'));

    bodyEl.querySelector('#sp-sel').onchange = (e) => { sprintSelId = e.target.value; renderSprints(); };
    bodyEl.querySelector('#sp-nova').onclick = async () => {
      const nome = prompt('Nome da nova Sprint:', 'Sprint ' + (estado.sprints.length + 1));
      if (!nome || !nome.trim()) return;
      const nova = { id: uid('sp'), nome: nome.trim().slice(0, 60), meta: '', inicio: hojeISO(), fim: '', status: 'planejada' };
      estado.sprints.unshift(nova);
      sprintSelId = nova.id;
      await salvarEstado();
      renderSprints();
    };
    const bDel = bodyEl.querySelector('#sp-del');
    if (bDel) {
      bDel.onclick = async () => {
        for (const t of estado.tasks) if (t.sprintId === spAtual.id) t.sprintId = '';
        estado.sprints = estado.sprints.filter((s) => s.id !== spAtual.id);
        sprintSelId = estado.sprints[0].id;
        await salvarEstado();
        renderSprints();
      };
    }
    bodyEl.querySelector('#sp-save').onclick = async () => {
      spAtual.nome = bodyEl.querySelector('#sp-nome').value.trim() || spAtual.nome;
      spAtual.meta = bodyEl.querySelector('#sp-meta').value.trim();
      spAtual.status = bodyEl.querySelector('#sp-status').value;
      spAtual.inicio = bodyEl.querySelector('#sp-ini').value;
      spAtual.fim = bodyEl.querySelector('#sp-fim').value;
      await salvarEstado();
      renderSprints();
      setStatus('✓ Sprint atualizada');
    };
    bodyEl.querySelector('#sp-t-add').onclick = async () => {
      const txt = bodyEl.querySelector('#sp-t-txt').value.trim();
      if (!txt) return;
      estado.tasks.unshift({ id: uid('t'), texto: txt, col: 'todo', quad: 'q1', prio: 'alta', prazo: spAtual.fim || '', sprintId: spAtual.id, noteId: '', noteTitle: '', taskLineIdx: -1, createdAt: Date.now() });
      await salvarEstado();
      renderSprints();
    };
    const selPull = bodyEl.querySelector('#sp-pull');
    if (selPull) {
      selPull.onchange = async () => {
        const tid = selPull.value;
        const found = estado.tasks.find((x) => x.id === tid);
        if (found) { found.sprintId = spAtual.id; await salvarEstado(); renderSprints(); }
      };
    }

    const bRel = document.createElement('button');
    bRel.type = 'button'; bRel.className = 'btn-primary'; bRel.textContent = '📄 Gerar nota da Sprint';
    bRel.onclick = async () => {
      const md =
        '# 🏃 ' + spAtual.nome + '\n\n' +
        (spAtual.meta ? '> **Meta:** ' + spAtual.meta + '\n\n' : '') +
        '- **Status:** ' + spAtual.status + ' · **Período:** ' + (spAtual.inicio || '—') + ' → ' + (spAtual.fim || '—') + '\n' +
        '- **Progresso:** ' + feitas + '/' + tarefasSp.length + ' (' + pct + '%)\n\n' +
        '## Tarefas\n' +
        (tarefasSp.map((t) => '- [' + (t.col === 'done' ? 'x' : ' ') + '] ' + t.texto).join('\n') || '- *(nenhuma tarefa)*') + '\n';
      try {
        await SEI.createNote({ title: 'Sprint — ' + spAtual.nome, content: md, tags: ['sprint', 'tarefas'], open: true });
        modal.hidden = true;
      } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar nota.')); }
    };
    footActs.appendChild(bRel);
    setStatus('Sprint "' + spAtual.nome + '": ' + feitas + '/' + tarefasSp.length + ' concluída(s)');
  }

  // ---------- ABA 5: MATRIZ DE DECISÃO PONDERADA (MÚLTIPLAS MATRIZES) ----------
  function calcularRankingMatriz(mat) {
    const somaPesos = mat.criterios.reduce((a, c) => a + (Number(c.peso) || 1), 0) || 1;
    return mat.opcoes.map((op) => {
      let total = 0;
      for (const cr of mat.criterios) {
        const nota = Number(mat.notas[cr.id + ':' + op.id]) || 0;
        total += nota * (Number(cr.peso) || 1);
      }
      return { id: op.id, nome: op.nome, pontos: total, media: total / somaPesos };
    }).sort((a, b) => b.pontos - a.pontos);
  }

  function gerarMarkdownMatriz(mat) {
    const rank = calcularRankingMatriz(mat);
    const cols = mat.opcoes.map((o) => o.nome);
    let md = '## ⚖️ Matriz de Decisão: ' + mat.titulo + '\n\n';
    md += '| Critério | Peso | ' + cols.join(' | ') + ' |\n';
    md += '| :--- | :---: | ' + cols.map(() => ':---:').join(' | ') + ' |\n';
    for (const c of mat.criterios) {
      const vals = mat.opcoes.map((o) => String(Number(mat.notas[c.id + ':' + o.id]) || 0));
      md += '| ' + c.nome + ' | ' + c.peso + ' | ' + vals.join(' | ') + ' |\n';
    }
    const totais = mat.opcoes.map((o) => {
      const r = rank.find((x) => x.id === o.id);
      return '**' + (r ? r.pontos.toFixed(0) : '0') + '** (' + (r ? r.media.toFixed(2) : '0') + ')';
    });
    md += '| **Total (Média Pond.)** | — | ' + totais.join(' | ') + ' |\n\n';
    if (rank[0]) md += '> 🏆 **Melhor opção:** **' + rank[0].nome + '** com **' + rank[0].pontos.toFixed(0) + ' pts** (média ' + rank[0].media.toFixed(2) + '/10)\n';
    return md;
  }

  function renderDecisao() {
    footActs.innerHTML = '';
    const mat = estado.matrizes.find((m) => m.id === estado.matrizAtivaId) || estado.matrizes[0];
    estado.matrizAtivaId = mat.id;
    const rank = calcularRankingMatriz(mat);

    bodyEl.innerHTML =
      '<div class="ct-bar">' +
        '<select id="dc-sel" class="ct-sel" style="flex:1;">' +
          estado.matrizes.map((m) => '<option value="' + esc(m.id) + '"' + (m.id === mat.id ? ' selected' : '') + '>⚖️ ' + esc(m.titulo) + '</option>').join('') +
        '</select>' +
        '<select id="dc-tpl" class="ct-sel"><option value="">＋ Nova matriz...</option><option value="padrao">Modelo Geral</option><option value="compra">Fornecedor / Compra</option><option value="projeto">Priorização de Projetos</option></select>' +
        (estado.matrizes.length > 1 ? '<button type="button" id="dc-del-mat" class="btn-sec" title="Excluir esta matriz">🗑</button>' : '') +
      '</div>' +
      '<div class="ct-bar">' +
        '<input id="dc-titulo" class="ct-inp" value="' + esc(mat.titulo) + '" placeholder="Título da decisão..." />' +
        '<button type="button" id="dc-add-op" class="btn-sec">＋ Opção</button>' +
        '<button type="button" id="dc-add-cr" class="btn-sec">＋ Critério</button>' +
      '</div>' +
      '<div class="ct-rank" id="dc-rank"></div>' +
      '<div class="ct-tbl-wrap"><table class="ct-tbl" id="dc-tbl"></table></div>';

    const rankEl = bodyEl.querySelector('#dc-rank');
    rank.forEach((r, idx) => {
      const pill = document.createElement('span');
      pill.className = 'ct-rpill' + (idx === 0 ? ' top' : '');
      pill.textContent = (idx === 0 ? '🏆 ' : '#' + (idx + 1) + ' ') + r.nome + ': ' + r.pontos.toFixed(0) + ' pts (' + r.media.toFixed(2) + ')';
      rankEl.appendChild(pill);
    });

    const tbl = bodyEl.querySelector('#dc-tbl');
    const thead = document.createElement('thead');
    const trH = document.createElement('tr');
    trH.innerHTML = '<th>Critério</th><th>Peso (1–5)</th>';
    mat.opcoes.forEach((op) => {
      const th = document.createElement('th');
      const sp = document.createElement('span');
      sp.textContent = op.nome + ' ';
      th.appendChild(sp);
      if (mat.opcoes.length > 2) {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'ct-mini del'; b.textContent = '✕';
        b.onclick = async () => { mat.opcoes = mat.opcoes.filter((x) => x.id !== op.id); await salvarEstado(); renderDecisao(); };
        th.appendChild(b);
      }
      trH.appendChild(th);
    });
    thead.appendChild(trH);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    for (const cr of mat.criterios) {
      const tr = document.createElement('tr');
      const tdN = document.createElement('td');
      tdN.textContent = cr.nome + ' ';
      if (mat.criterios.length > 1) {
        const bx = document.createElement('button');
        bx.type = 'button'; bx.className = 'ct-mini del'; bx.textContent = '✕';
        bx.onclick = async () => { mat.criterios = mat.criterios.filter((x) => x.id !== cr.id); await salvarEstado(); renderDecisao(); };
        tdN.appendChild(bx);
      }
      const tdP = document.createElement('td');
      const inP = document.createElement('input');
      inP.type = 'number'; inP.min = '1'; inP.max = '5'; inP.value = String(cr.peso); inP.className = 'ct-num';
      inP.onchange = async () => { cr.peso = Math.max(1, Math.min(5, Number(inP.value) || 1)); await salvarEstado(); renderDecisao(); };
      tdP.appendChild(inP);
      tr.append(tdN, tdP);

      for (const op of mat.opcoes) {
        const tdV = document.createElement('td');
        const inV = document.createElement('input');
        inV.type = 'number'; inV.min = '0'; inV.max = '10'; inV.step = '0.5';
        inV.value = String(Number(mat.notas[cr.id + ':' + op.id]) || 0);
        inV.className = 'ct-num';
        inV.onchange = async () => {
          mat.notas[cr.id + ':' + op.id] = Math.max(0, Math.min(10, Number(inV.value) || 0));
          await salvarEstado(); renderDecisao();
        };
        tdV.appendChild(inV);
        tr.appendChild(tdV);
      }
      tbody.appendChild(tr);
    }
    tbl.appendChild(tbody);

    bodyEl.querySelector('#dc-sel').onchange = async (e) => { estado.matrizAtivaId = e.target.value; await salvarEstado(); renderDecisao(); };
    bodyEl.querySelector('#dc-tpl').onchange = async (e) => {
      if (!e.target.value) return;
      const nova = novaMatrizModelo(e.target.value);
      estado.matrizes.unshift(nova);
      estado.matrizAtivaId = nova.id;
      await salvarEstado();
      renderDecisao();
    };
    const bDelMat = bodyEl.querySelector('#dc-del-mat');
    if (bDelMat) {
      bDelMat.onclick = async () => {
        estado.matrizes = estado.matrizes.filter((x) => x.id !== mat.id);
        estado.matrizAtivaId = estado.matrizes[0].id;
        await salvarEstado(); renderDecisao();
      };
    }
    bodyEl.querySelector('#dc-titulo').onchange = async (e) => {
      mat.titulo = e.target.value.trim() || mat.titulo;
      await salvarEstado(); renderDecisao();
    };
    bodyEl.querySelector('#dc-add-op').onclick = async () => {
      const nome = prompt('Nome da nova opção:');
      if (!nome || !nome.trim()) return;
      mat.opcoes.push({ id: uid('o'), nome: nome.trim().slice(0, 35) });
      await salvarEstado(); renderDecisao();
    };
    bodyEl.querySelector('#dc-add-cr').onclick = async () => {
      const nome = prompt('Nome do novo critério:');
      if (!nome || !nome.trim()) return;
      const peso = Math.max(1, Math.min(5, Number(prompt('Peso do critério (1 a 5):', '3')) || 3));
      mat.criterios.push({ id: uid('c'), nome: nome.trim().slice(0, 35), peso });
      await salvarEstado(); renderDecisao();
    };

    const bIns = document.createElement('button');
    bIns.type = 'button'; bIns.className = 'btn-sec'; bIns.textContent = '＋ Inserir na nota';
    bIns.onclick = () => {
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + gerarMarkdownMatriz(mat) + '\n')) {
        SEI.notify('⚖️ Matriz inserida na nota!');
      }
    };
    const bNova = document.createElement('button');
    bNova.type = 'button'; bNova.className = 'btn-primary'; bNova.textContent = '📄 Criar nota';
    bNova.onclick = async () => {
      try {
        await SEI.createNote({ title: 'Decisão: ' + mat.titulo, content: gerarMarkdownMatriz(mat), tags: ['decisao'], open: true });
        modal.hidden = true;
      } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar nota.')); }
    };
    footActs.append(bIns, bNova);
    setStatus(estado.matrizes.length + ' matriz(es) salva(s) · notas de 0 a 10');
  }

  // ---------- Navegação e Ciclo de Vida ----------
  function renderAbaAtiva() {
    modal.querySelectorAll('#ct-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'inbox') renderInbox();
    else if (abaAtiva === 'kanban') renderKanban();
    else if (abaAtiva === 'eisenhower') renderEisenhower();
    else if (abaAtiva === 'sprints') renderSprints();
    else renderDecisao();
  }

  modal.querySelector('#ct-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    renderAbaAtiva();
  };
  modal.querySelector('#ct-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.on === 'function') {
    SEI.on('onWorkspaceChange', async () => {
      carregado = false;
      if (!modal.hidden) { await carregarEstado(); renderAbaAtiva(); }
    });
  }

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '📌',
      label: 'Central de Tarefas',
      title: 'Abrir Central de Tarefas & Decisão (5 abas)',
      onClick: async () => {
        if (!carregado) await carregarEstado();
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
