// @nome: Matriz de Eisenhower
// @versao: 2.0
// @icone: 🗂️
// @categoria: Produtividade
// @descricao: Priorize tarefas (das notas ou próprias) nos 4 quadrantes, conclua checkboxes direto nas notas (SEI.updateNote), abra a nota original (SEI.openNote) e salve em SEI.storage.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-eis-modal';
  const STYLE_ID = 'sei-plg-eis-style';
  const STORAGE_KEY = 'sei:plg:eisenhower:v1';
  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('eisenhower:')
    : null;

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .eis-card { max-width: 720px; width: 96vw; max-height: 92dvh; padding: 13px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .eis-card > * { flex-shrink: 0; }',
    '#' + MODAL_ID + ' input, #' + MODAL_ID + ' select { min-width: 0; box-sizing: border-box; }',
    '.eis-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.eis-head h3 { margin: 0; font-size: 0.96rem; }',
    '.eis-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }',
    '.eis-inp { flex: 1; min-width: 140px; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.83rem; }',
    '.eis-sel { padding: 7px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.78rem; }',
    '#' + MODAL_ID + ' .eis-grid { flex: 1 1 auto; min-height: 220px; overflow-y: auto; overscroll-behavior: contain; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; padding-right: 2px; }',
    '.eis-quad { background: var(--bg); border: 1px solid var(--border); border-top: 3px solid var(--accent); border-radius: 10px; padding: 8px; display: flex; flex-direction: column; gap: 6px; min-height: 150px; min-width: 0; }',
    '.eis-quad.q1 { border-top-color: var(--danger); }',
    '.eis-quad.q2 { border-top-color: var(--ok); }',
    '.eis-quad.q3 { border-top-color: var(--warn); }',
    '.eis-quad.q4 { border-top-color: var(--muted); }',
    '.eis-qhead { display: flex; justify-content: space-between; align-items: center; gap: 4px; font-size: 0.78rem; font-weight: 700; }',
    '.eis-qsub { font-size: 0.68rem; color: var(--muted); font-weight: 400; display: block; }',
    '.eis-item { background: var(--panel); border: 1px solid var(--border); border-radius: 7px; padding: 7px 8px; display: flex; flex-direction: column; gap: 5px; flex-shrink: 0; }',
    '.eis-item.feito .eis-txt { text-decoration: line-through; opacity: 0.65; }',
    '.eis-txt { font-size: 0.81rem; line-height: 1.35; word-break: break-word; }',
    '.eis-open-btn { border: 0; background: none; color: var(--accent); cursor: pointer; padding: 0; font-size: 0.7rem; text-align: left; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.eis-open-btn:hover { text-decoration: underline; }',
    '.eis-acts { display: flex; gap: 3px; flex-wrap: wrap; align-items: center; }',
    '.eis-mini { border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); border-radius: 5px; padding: 2px 6px; font-size: 0.7rem; cursor: pointer; }',
    '.eis-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.eis-mini.ok:hover { border-color: var(--ok); color: var(--ok); }',
    '.eis-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.eis-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '@media (max-width: 620px) { #' + MODAL_ID + ' .eis-grid { grid-template-columns: minmax(0, 1fr); } .eis-quad { min-height: auto; } }'
  ].join('\n');
  document.head.appendChild(st);

  const QUADS = [
    { id: 'q1', tit: '🔥 1. Fazer Agora', sub: 'Urgente e Importante', badge: 'Q1' },
    { id: 'q2', tit: '📅 2. Agendar',     sub: 'Importante, não urgente', badge: 'Q2' },
    { id: 'q3', tit: '🤝 3. Delegar',     sub: 'Urgente, menos importante', badge: 'Q3' },
    { id: 'q4', tit: '🧹 4. Eliminar',    sub: 'Nem urgente nem importante', badge: 'Q4' },
  ];

  const RE_OPEN_TASK = /^(\s*(?:[-*+]|\d+\.)\s*)\[\s?\](\s+.+)$/;

  function normalizarEstado(raw) {
    const obj = raw && typeof raw === 'object' ? raw : {};
    return {
      itens: Array.isArray(obj.itens) ? obj.itens : [],
      mapaNotas: obj.mapaNotas && typeof obj.mapaNotas === 'object' ? obj.mapaNotas : {},
      updatedAt: Number(obj.updatedAt) || 0,
    };
  }

  function carregarLocal() {
    try {
      return normalizarEstado(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch (e) {
      return normalizarEstado({});
    }
  }

  let estado = carregarLocal();
  let fonte = 'ws'; // 'proprio' | 'nota' | 'ws'
  let disposed = false;

  function salvar() {
    estado.updatedAt = Date.now();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch (e) {}
    if (store) store.set('state', estado).catch(() => {});
  }

  // Hidratação assíncrona via SEI.storage (IndexedDB) + migração da v1
  if (store) {
    store.get('state', null).then((dbState) => {
      if (disposed) return;
      if (dbState && typeof dbState === 'object') {
        const normDb = normalizarEstado(dbState);
        if (normDb.updatedAt >= estado.updatedAt || (!estado.itens.length && normDb.itens.length)) {
          estado = normDb;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch (e) {}
          if (!modal.hidden) render();
        }
      } else if (estado.itens.length || Object.keys(estado.mapaNotas).length) {
        salvar();
      }
    }).catch(() => {});
  }

  function lerTarefasNotas(apenasAtual) {
    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    let lista = [];
    if (apenasAtual) {
      const cur = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
      if (cur) lista = [cur];
    } else if (typeof SEI.listNotes === 'function') {
      lista = SEI.listNotes(ws ? { workspaceId: ws.id } : undefined);
    }
    const out = [];
    for (const n of lista) {
      const linhas = String(n.content || '').split(/\r?\n/);
      let emCode = false;
      let idx = 0;
      for (let lineIdx = 0; lineIdx < linhas.length; lineIdx++) {
        const l = linhas[lineIdx];
        if (/^\s*(?:```|~~~)/.test(l)) { emCode = !emCode; continue; }
        if (emCode) continue;
        const m = l.match(RE_OPEN_TASK);
        if (!m) continue;
        const txt = m[2].trim();
        const key = n.id + ':' + (idx++) + ':' + txt.slice(0, 28);
        let q = estado.mapaNotas[key];
        if (!q) {
          if (/#q1|#urgente|#alta/i.test(txt)) q = 'q1';
          else if (/#q3|#delegar/i.test(txt)) q = 'q3';
          else if (/#q4|#eliminar|#baixa/i.test(txt)) q = 'q4';
          else q = 'q2';
        }
        out.push({ id: key, notaId: n.id, lineIdx, texto: txt, q, origem: n.title || 'Nota', externo: true });
      }
    }
    return out;
  }

  async function concluirTarefaNaNota(item) {
    if (typeof SEI.updateNote !== 'function' || typeof SEI.listNotes !== 'function') return;
    const nota = SEI.listNotes().find((n) => n.id === item.notaId);
    if (!nota) return;
    const linhas = String(nota.content || '').split(/\r?\n/);
    let alvoIdx = -1;

    if (item.lineIdx >= 0 && item.lineIdx < linhas.length) {
      const m = linhas[item.lineIdx].match(RE_OPEN_TASK);
      if (m && m[2].trim() === item.texto) alvoIdx = item.lineIdx;
    }
    if (alvoIdx < 0) {
      let emCode = false;
      for (let i = 0; i < linhas.length; i++) {
        if (/^\s*(?:```|~~~)/.test(linhas[i])) { emCode = !emCode; continue; }
        if (emCode) continue;
        const m = linhas[i].match(RE_OPEN_TASK);
        if (m && m[2].trim() === item.texto) { alvoIdx = i; break; }
      }
    }
    if (alvoIdx < 0) return;

    const mAlvo = linhas[alvoIdx].match(RE_OPEN_TASK);
    if (!mAlvo) return;
    linhas[alvoIdx] = mAlvo[1] + '[x]' + mAlvo[2];
    await SEI.updateNote(nota.id, { content: linhas.join('\n'), silent: true });
    delete estado.mapaNotas[item.id];
    salvar();
    render();
    if (typeof SEI.notify === 'function') SEI.notify('✅ Concluída na nota "' + item.origem + '"');
  }

  function obterItens() {
    if (fonte === 'proprio') return estado.itens.map((x) => Object.assign({ externo: false }, x));
    return lerTarefasNotas(fonte === 'nota');
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card eis-card">',
    '  <div class="eis-head">',
    '    <h3>🗂️ Matriz de Eisenhower v2.0</h3>',
    '    <button type="button" class="btn-ui" id="eis-fechar">✕</button>',
    '  </div>',
    '  <div class="eis-bar">',
    '    <button type="button" class="chip ativo" data-esrc="ws">📚 Workspace</button>',
    '    <button type="button" class="chip" data-esrc="nota">📝 Nota atual</button>',
    '    <button type="button" class="chip" data-esrc="proprio">📌 Minha Matriz</button>',
    '  </div>',
    '  <div class="eis-bar" id="eis-add-bar">',
    '    <input type="text" id="eis-txt" class="eis-inp" placeholder="Adicionar tarefa na matriz..." />',
    '    <select id="eis-q" class="eis-sel">',
    '      <option value="q1">🔥 Q1 Fazer</option>',
    '      <option value="q2">📅 Q2 Agendar</option>',
    '      <option value="q3">🤝 Q3 Delegar</option>',
    '      <option value="q4">🧹 Q4 Eliminar</option>',
    '    </select>',
    '    <button type="button" id="eis-add" class="btn-primary">＋</button>',
    '  </div>',
    '  <div class="eis-grid" id="eis-grid"></div>',
    '  <div class="eis-foot">',
    '    <small id="eis-info" style="color:var(--muted);"></small>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="eis-inserir" class="btn-sec">＋ Inserir plano</button>',
    '      <button type="button" id="eis-nova" class="btn-primary">📄 Salvar em nota</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function mover(item, novoQ) {
    if (item.externo) estado.mapaNotas[item.id] = novoQ;
    else {
      const alvo = estado.itens.find((x) => x.id === item.id);
      if (alvo) alvo.q = novoQ;
    }
    salvar();
    render();
  }

  function gerarPlanoMarkdown() {
    const itens = obterItens();
    const linhas = ['## 🗂️ Plano de Ação — Matriz de Eisenhower (' + new Date().toLocaleDateString('pt-BR') + ')'];
    for (const q of QUADS) {
      const doQ = itens.filter((x) => x.q === q.id);
      linhas.push('', '### ' + q.tit + ' *(' + q.sub + ')*');
      if (!doQ.length) linhas.push('- *(nenhuma tarefa)*');
      else doQ.forEach((it) => linhas.push('- [' + (it.feito ? 'x' : ' ') + '] ' + it.texto + (it.externo ? ' *(' + it.origem + ')*' : '')));
    }
    return linhas.join('\n');
  }

  function render() {
    modal.querySelectorAll('[data-esrc]').forEach((b) => b.classList.toggle('ativo', b.dataset.esrc === fonte));
    const inp = modal.querySelector('#eis-txt');
    if (inp) {
      inp.placeholder = fonte === 'proprio'
        ? 'Adicionar tarefa na Minha Matriz...'
        : 'Nova tarefa na nota atual (salva com #q1..#q4)...';
    }

    const itens = obterItens();
    const grid = modal.querySelector('#eis-grid');
    grid.innerHTML = '';

    for (const q of QUADS) {
      const doQ = itens.filter((x) => x.q === q.id);
      const box = document.createElement('div');
      box.className = 'eis-quad ' + q.id;

      const head = document.createElement('div');
      head.className = 'eis-qhead';
      head.innerHTML = '<div>' + q.tit + '<span class="eis-qsub">' + q.sub + '</span></div><span>' + doQ.length + '</span>';
      box.appendChild(head);

      if (!doQ.length) {
        const emp = document.createElement('small');
        emp.style.cssText = 'color:var(--muted); padding:8px 2px;';
        emp.textContent = 'Sem tarefas neste quadrante.';
        box.appendChild(emp);
      } else {
        for (const it of doQ) {
          const card = document.createElement('div');
          card.className = 'eis-item' + (it.feito ? ' feito' : '');

          const txt = document.createElement('div');
          txt.className = 'eis-txt';
          txt.textContent = it.texto;
          card.appendChild(txt);

          if (it.externo && it.notaId && typeof SEI.openNote === 'function') {
            const openBtn = document.createElement('button');
            openBtn.type = 'button';
            openBtn.className = 'eis-open-btn';
            openBtn.title = 'Abrir nota original: ' + it.origem;
            openBtn.textContent = '📝 ' + it.origem + ' ↗';
            openBtn.onclick = async () => {
              modal.hidden = true;
              await SEI.openNote(it.notaId);
            };
            card.appendChild(openBtn);
          }

          const acts = document.createElement('div');
          acts.className = 'eis-acts';

          const bDone = document.createElement('button');
          bDone.type = 'button';
          bDone.className = 'eis-mini ok';
          bDone.textContent = it.feito ? '↩' : '✓';
          bDone.title = it.externo ? 'Concluir (- [x]) direto na nota' : 'Marcar/desmarcar concluída';
          bDone.onclick = () => {
            if (it.externo) {
              concluirTarefaNaNota(it);
            } else {
              const alvo = estado.itens.find((x) => x.id === it.id);
              if (alvo) alvo.feito = !alvo.feito;
              salvar(); render();
            }
          };
          acts.appendChild(bDone);

          for (const dest of QUADS) {
            if (dest.id === q.id) continue;
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'eis-mini'; b.textContent = '→ ' + dest.badge;
            b.title = 'Mover para ' + dest.tit;
            b.onclick = () => mover(it, dest.id);
            acts.appendChild(b);
          }
          if (!it.externo) {
            const del = document.createElement('button');
            del.type = 'button'; del.className = 'eis-mini del'; del.textContent = '🗑';
            del.onclick = () => {
              estado.itens = estado.itens.filter((x) => x.id !== it.id);
              salvar(); render();
            };
            acts.appendChild(del);
          }
          card.appendChild(acts);
          box.appendChild(card);
        }
      }
      grid.appendChild(box);
    }

    modal.querySelector('#eis-info').textContent =
      itens.length + ' tarefa(s) priorizada(s)' + (fonte !== 'proprio' ? ' · 🔄 sync ativo' : '');
  }

  async function adicionar() {
    const inp = modal.querySelector('#eis-txt');
    const txt = inp.value.trim();
    if (!txt) return;
    const q = modal.querySelector('#eis-q').value;

    if (fonte === 'proprio') {
      estado.itens.unshift({ id: 'e_' + Date.now().toString(36), texto: txt, q, feito: false });
      inp.value = '';
      salvar();
      render();
      return;
    }

    const atual = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const tagQ = ' #' + q;
    if (atual && typeof SEI.updateNote === 'function') {
      const prefixo = (atual.content || '').trimEnd() ? '\n' : '';
      await SEI.updateNote(atual.id, { append: prefixo + '- [ ] ' + txt + tagQ, silent: true });
      inp.value = '';
      render();
      if (typeof SEI.notify === 'function') SEI.notify('🗂️ Tarefa gravada em "' + (atual.title || 'Nota') + '"');
    } else if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n- [ ] ' + txt + tagQ);
      inp.value = '';
      if (typeof SEI.notify === 'function') SEI.notify('🗂️ Tarefa inserida na nota atual (clique em Salvar)');
    }
  }

  modal.querySelector('#eis-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('[data-esrc]').forEach((b) => { b.onclick = () => { fonte = b.dataset.esrc; render(); }; });
  modal.querySelector('#eis-add').onclick = adicionar;
  modal.querySelector('#eis-txt').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); adicionar(); } });

  modal.querySelector('#eis-inserir').onclick = () => {
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n' + gerarPlanoMarkdown() + '\n');
      modal.hidden = true;
    }
  };
  modal.querySelector('#eis-nova').onclick = async () => {
    if (typeof SEI.createNote === 'function') {
      await SEI.createNote({
        title: 'Plano Eisenhower ' + new Date().toISOString().slice(0, 10),
        content: gerarPlanoMarkdown(),
        tags: ['eisenhower', 'prioridades'],
        open: true,
      });
      modal.hidden = true;
      if (typeof SEI.notify === 'function') SEI.notify('🗂️ Plano Eisenhower criado em nova nota!');
    }
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'matriz-eisenhower',
      icon: '🗂️',
      label: 'Matriz de Eisenhower',
      onClick: () => { render(); modal.hidden = false; },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      disposed = true;
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
