// @nome: Quadro Kanban
// @versao: 2.0
// @icone: 📌
// @categoria: Produtividade
// @descricao: Quadro Kanban visual (A Fazer / Fazendo / Feito) com sincronização bidirecional de checklists nas notas (SEI.updateNote), abertura direta (SEI.openNote) e persistência em SEI.storage.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-kanban-modal';
  const STYLE_ID = 'sei-plg-kanban-style';
  const STORAGE_KEY = 'sei:plg:kanban:v1';
  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('kanban:')
    : null;

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .kb-card-wrap { max-width: 840px; width: 96vw; max-height: 92dvh; padding: 13px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .kb-card-wrap > * { flex-shrink: 0; }',
    '.kb-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.kb-head h3 { margin: 0; font-size: 0.98rem; }',
    '.kb-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }',
    '.kb-inp { flex: 1; min-width: 140px; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.84rem; }',
    '.kb-sel { padding: 7px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.8rem; }',
    '#' + MODAL_ID + ' .kb-cols { flex: 1 1 auto; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 9px; overflow-y: auto; overscroll-behavior: contain; min-height: 220px; padding-bottom: 4px; }',
    '.kb-col { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 8px; display: flex; flex-direction: column; gap: 7px; min-height: 180px; min-width: 0; }',
    '.kb-col-head { display: flex; align-items: center; justify-content: space-between; font-size: 0.8rem; font-weight: 700; padding-bottom: 4px; border-bottom: 1px solid var(--border); flex-shrink: 0; }',
    '.kb-badge { font-size: 0.7rem; padding: 1px 6px; border-radius: 999px; background: var(--hover); color: var(--accent); }',
    '.kb-list { display: flex; flex-direction: column; gap: 6px; overflow-y: auto; flex: 1; }',
    '.kb-item { background: var(--panel); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 8px; padding: 8px; display: flex; flex-direction: column; gap: 5px; flex-shrink: 0; }',
    '.kb-item.prio-alta { border-left-color: var(--danger); }',
    '.kb-item.prio-media { border-left-color: var(--warn); }',
    '.kb-item.prio-baixa { border-left-color: var(--ok); }',
    '.kb-item.feito .kb-txt { text-decoration: line-through; opacity: 0.72; }',
    '.kb-txt { font-size: 0.82rem; line-height: 1.35; word-break: break-word; color: var(--text); }',
    '.kb-meta { font-size: 0.7rem; color: var(--muted); display: flex; justify-content: space-between; align-items: center; gap: 6px; }',
    '.kb-open-btn { border: 0; background: none; color: var(--accent); cursor: pointer; padding: 0; font-size: 0.71rem; text-align: left; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.kb-open-btn:hover { text-decoration: underline; }',
    '.kb-acts { display: flex; gap: 4px; flex-wrap: wrap; }',
    '.kb-mini { border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); border-radius: 6px; padding: 3px 7px; font-size: 0.72rem; cursor: pointer; }',
    '.kb-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.kb-mini.ok:hover { border-color: var(--ok); color: var(--ok); }',
    '.kb-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.kb-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '@media (max-width: 720px) { #' + MODAL_ID + ' .kb-cols { grid-template-columns: minmax(0, 1fr); } .kb-col { min-height: auto; } }'
  ].join('\n');
  document.head.appendChild(st);

  const RE_TASK = /^(\s*(?:[-*+]|\d+\.)\s*)\[([ xX]?)\](\s+.+)$/;

  function normalizarEstado(raw) {
    const obj = raw && typeof raw === 'object' ? raw : {};
    return {
      cards: Array.isArray(obj.cards) ? obj.cards : [],
      statusNotas: obj.statusNotas && typeof obj.statusNotas === 'object' ? obj.statusNotas : {},
      updatedAt: Number(obj.updatedAt) || 0,
    };
  }

  function carregarEstadoLocal() {
    try {
      return normalizarEstado(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch (e) {
      return normalizarEstado({});
    }
  }

  let estado = carregarEstadoLocal();
  let fonte = 'notas_ws'; // 'notas_ws' | 'nota_atual' | 'proprio'
  let filtro = '';
  let disposed = false;

  function salvarEstado() {
    estado.updatedAt = Date.now();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch (e) {}
    if (store) store.set('state', estado).catch(() => {});
  }

  // Hidratação assíncrona do IndexedDB (SEI.storage) com migração automática da v1
  if (store) {
    store.get('state', null).then((dbState) => {
      if (disposed) return;
      if (dbState && typeof dbState === 'object') {
        const normDb = normalizarEstado(dbState);
        if (normDb.updatedAt >= estado.updatedAt || (!estado.cards.length && normDb.cards.length)) {
          estado = normDb;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch (e) {}
          if (!modal.hidden) render();
        }
      } else if (estado.cards.length || Object.keys(estado.statusNotas).length) {
        salvarEstado();
      }
    }).catch(() => {});
  }

  function chaveTarefa(notaId, idx, texto) {
    return notaId + ':' + idx + ':' + texto.slice(0, 32);
  }

  function extrairTarefasDasNotas(apenasAtual) {
    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    let listaNotas = [];
    if (apenasAtual) {
      const atual = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
      if (atual) listaNotas = [atual];
    } else if (typeof SEI.listNotes === 'function') {
      listaNotas = SEI.listNotes(ws ? { workspaceId: ws.id } : undefined);
    }

    const out = [];
    for (const n of listaNotas) {
      const linhas = String(n.content || '').split(/\r?\n/);
      let emCode = false;
      let taskIdx = 0;
      for (let lineIdx = 0; lineIdx < linhas.length; lineIdx++) {
        const l = linhas[lineIdx];
        if (/^\s*(?:```|~~~)/.test(l)) { emCode = !emCode; continue; }
        if (emCode) continue;
        const m = l.match(RE_TASK);
        if (!m) continue;
        const txt = m[3].trim();
        const key = chaveTarefa(n.id, taskIdx++, txt);
        const marcadoMd = m[2].toLowerCase() === 'x';
        let col;
        if (marcadoMd) {
          col = 'feito';
        } else {
          const salvo = estado.statusNotas[key];
          if (salvo === 'fazendo') col = 'fazendo';
          else if (/#fazendo\b/i.test(txt)) col = 'fazendo';
          else col = 'fazer';
        }
        const prio = /#alta\b|!alta/i.test(txt) ? 'alta' : /#baixa\b/i.test(txt) ? 'baixa' : 'media';
        out.push({
          id: key,
          notaId: n.id,
          lineIdx,
          texto: txt,
          marcadoMd,
          col,
          prio,
          origem: n.title || 'Nota',
          externo: true,
        });
      }
    }
    return out;
  }

  async function sincronizarCheckboxNaNota(item, marcado) {
    if (typeof SEI.updateNote !== 'function' || typeof SEI.listNotes !== 'function') return false;
    const nota = SEI.listNotes().find((n) => n.id === item.notaId);
    if (!nota) return false;

    const linhas = String(nota.content || '').split(/\r?\n/);
    let alvoIdx = -1;

    if (item.lineIdx >= 0 && item.lineIdx < linhas.length) {
      const m = linhas[item.lineIdx].match(RE_TASK);
      if (m && m[3].trim() === item.texto) alvoIdx = item.lineIdx;
    }
    if (alvoIdx < 0) {
      let emCode = false;
      for (let i = 0; i < linhas.length; i++) {
        if (/^\s*(?:```|~~~)/.test(linhas[i])) { emCode = !emCode; continue; }
        if (emCode) continue;
        const m = linhas[i].match(RE_TASK);
        if (m && m[3].trim() === item.texto) { alvoIdx = i; break; }
      }
    }
    if (alvoIdx < 0) return false;

    const mAlvo = linhas[alvoIdx].match(RE_TASK);
    if (!mAlvo) return false;
    linhas[alvoIdx] = mAlvo[1] + (marcado ? '[x]' : '[ ]') + mAlvo[3];
    await SEI.updateNote(nota.id, { content: linhas.join('\n'), silent: true });
    return true;
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card kb-card-wrap">',
    '  <div class="kb-head">',
    '    <h3>📌 Quadro Kanban v2.0</h3>',
    '    <button type="button" class="btn-ui" id="kb-fechar">✕</button>',
    '  </div>',
    '  <div class="kb-bar">',
    '    <button type="button" class="chip ativo" data-kbf="notas_ws">📚 Workspace</button>',
    '    <button type="button" class="chip" data-kbf="nota_atual">📝 Nota atual</button>',
    '    <button type="button" class="chip" data-kbf="proprio">📌 Quadro livre</button>',
    '    <input type="search" id="kb-busca" class="kb-inp" placeholder="Filtrar tarefas..." />',
    '  </div>',
    '  <div class="kb-bar" id="kb-add-bar">',
    '    <input type="text" id="kb-novo-txt" class="kb-inp" placeholder="Nova tarefa rápida..." />',
    '    <select id="kb-novo-prio" class="kb-sel">',
    '      <option value="media">Média</option>',
    '      <option value="alta">Alta</option>',
    '      <option value="baixa">Baixa</option>',
    '    </select>',
    '    <button type="button" id="kb-add-btn" class="btn-primary">＋ Adicionar</button>',
    '  </div>',
    '  <div class="kb-cols">',
    '    <div class="kb-col"><div class="kb-col-head"><span>📥 A Fazer</span><span class="kb-badge" id="kb-cnt-fazer">0</span></div><div class="kb-list" id="kb-col-fazer"></div></div>',
    '    <div class="kb-col"><div class="kb-col-head"><span>⚡ Fazendo</span><span class="kb-badge" id="kb-cnt-fazendo">0</span></div><div class="kb-list" id="kb-col-fazendo"></div></div>',
    '    <div class="kb-col"><div class="kb-col-head"><span>✅ Feito</span><span class="kb-badge" id="kb-cnt-feito">0</span></div><div class="kb-list" id="kb-col-feito"></div></div>',
    '  </div>',
    '  <div class="kb-foot">',
    '    <small id="kb-info" style="color:var(--muted);"></small>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="kb-inserir" class="btn-sec">＋ Inserir resumo</button>',
    '      <button type="button" id="kb-nova-nota" class="btn-primary">📄 Salvar em nota</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function obterItensVisiveis() {
    let itens = fonte === 'proprio'
      ? estado.cards.map((c) => Object.assign({ externo: false }, c))
      : extrairTarefasDasNotas(fonte === 'nota_atual');
    const q = filtro.trim().toLowerCase();
    if (q) {
      itens = itens.filter((it) => (it.texto + ' ' + (it.origem || '')).toLowerCase().includes(q));
    }
    return itens;
  }

  async function moverItem(item, novaCol) {
    if (item.externo) {
      const querMarcado = novaCol === 'feito';
      if (querMarcado !== item.marcadoMd) {
        const ok = await sincronizarCheckboxNaNota(item, querMarcado);
        if (ok && typeof SEI.notify === 'function') {
          SEI.notify(querMarcado ? '✅ Tarefa concluída na nota "' + item.origem + '"' : '↩ Tarefa reaberta na nota "' + item.origem + '"');
        }
      }
      if (novaCol === 'fazendo') estado.statusNotas[item.id] = 'fazendo';
      else delete estado.statusNotas[item.id];
    } else {
      const alvo = estado.cards.find((c) => c.id === item.id);
      if (alvo) alvo.col = novaCol;
    }
    salvarEstado();
    render();
  }

  function removerCard(id) {
    estado.cards = estado.cards.filter((c) => c.id !== id);
    salvarEstado();
    render();
  }

  function render() {
    modal.querySelectorAll('[data-kbf]').forEach((b) => b.classList.toggle('ativo', b.dataset.kbf === fonte));
    const itens = obterItensVisiveis();
    const grupos = { fazer: [], fazendo: [], feito: [] };
    for (const it of itens) {
      (grupos[it.col] || grupos.fazer).push(it);
    }

    ['fazer', 'fazendo', 'feito'].forEach((colKey) => {
      const box = modal.querySelector('#kb-col-' + colKey);
      const cnt = modal.querySelector('#kb-cnt-' + colKey);
      box.innerHTML = '';
      cnt.textContent = String(grupos[colKey].length);

      if (!grupos[colKey].length) {
        const emp = document.createElement('small');
        emp.style.cssText = 'color:var(--muted); text-align:center; padding:12px 4px;';
        emp.textContent = 'Vazio';
        box.appendChild(emp);
        return;
      }

      for (const it of grupos[colKey]) {
        const card = document.createElement('div');
        card.className = 'kb-item prio-' + (it.prio || 'media') + (colKey === 'feito' ? ' feito' : '');

        const txt = document.createElement('div');
        txt.className = 'kb-txt';
        txt.textContent = it.texto;

        const meta = document.createElement('div');
        meta.className = 'kb-meta';
        if (it.externo && it.notaId && typeof SEI.openNote === 'function') {
          const openBtn = document.createElement('button');
          openBtn.type = 'button';
          openBtn.className = 'kb-open-btn';
          openBtn.title = 'Abrir nota original: ' + it.origem;
          openBtn.textContent = '📝 ' + it.origem + ' ↗';
          openBtn.onclick = async () => {
            modal.hidden = true;
            await SEI.openNote(it.notaId);
          };
          meta.appendChild(openBtn);
        } else {
          meta.textContent = it.externo ? ('📝 ' + it.origem) : '📌 Quadro livre';
        }

        const acts = document.createElement('div');
        acts.className = 'kb-acts';
        if (colKey !== 'fazer') {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'kb-mini'; b.textContent = '← A Fazer';
          b.onclick = () => moverItem(it, 'fazer');
          acts.appendChild(b);
        }
        if (colKey !== 'fazendo') {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'kb-mini'; b.textContent = '⚡ Fazendo';
          b.onclick = () => moverItem(it, 'fazendo');
          acts.appendChild(b);
        }
        if (colKey !== 'feito') {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'kb-mini ok'; b.textContent = '✓ Feito';
          b.onclick = () => moverItem(it, 'feito');
          acts.appendChild(b);
        }
        if (!it.externo) {
          const d = document.createElement('button');
          d.type = 'button'; d.className = 'kb-mini del'; d.textContent = '🗑';
          d.onclick = () => removerCard(it.id);
          acts.appendChild(d);
        }

        card.append(txt, meta, acts);
        box.appendChild(card);
      }
    });

    const total = itens.length;
    const pct = total ? Math.round((grupos.feito.length / total) * 100) : 0;
    modal.querySelector('#kb-info').textContent =
      total + ' tarefa(s) · ' + pct + '% concluídas' + (fonte !== 'proprio' ? ' · 🔄 sync ativo' : '');
  }

  function gerarMarkdownResumo() {
    const itens = obterItensVisiveis();
    const fmt = (col, check) => itens.filter((x) => x.col === col).map((x) => '- [' + check + '] ' + x.texto + (x.externo ? ' *(' + x.origem + ')*' : ''));
    const fazer = fmt('fazer', ' ');
    const fazendo = fmt('fazendo', ' ');
    const feito = fmt('feito', 'x');
    return [
      '## 📌 Quadro Kanban (' + new Date().toLocaleDateString('pt-BR') + ')',
      '',
      '### 📥 A Fazer (' + fazer.length + ')',
      fazer.length ? fazer.join('\n') : '- *(nenhuma)*',
      '',
      '### ⚡ Fazendo (' + fazendo.length + ')',
      fazendo.length ? fazendo.join('\n') : '- *(nenhuma)*',
      '',
      '### ✅ Feito (' + feito.length + ')',
      feito.length ? feito.join('\n') : '- *(nenhuma)*',
    ].join('\n');
  }

  async function adicionarTarefa() {
    const inp = modal.querySelector('#kb-novo-txt');
    const txt = inp.value.trim();
    if (!txt) return;
    const prio = modal.querySelector('#kb-novo-prio').value;
    if (fonte === 'proprio') {
      estado.cards.unshift({ id: 'c_' + Date.now().toString(36), texto: txt, col: 'fazer', prio });
      salvarEstado();
      inp.value = '';
      render();
      return;
    }

    const sufixo = prio === 'alta' ? ' #alta' : prio === 'baixa' ? ' #baixa' : '';
    const atual = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    if (atual && typeof SEI.updateNote === 'function') {
      const prefixo = (atual.content || '').trimEnd() ? '\n' : '';
      await SEI.updateNote(atual.id, { append: prefixo + '- [ ] ' + txt + sufixo, silent: true });
      inp.value = '';
      render();
      if (typeof SEI.notify === 'function') SEI.notify('📌 Tarefa gravada em "' + (atual.title || 'Nota') + '"');
    } else if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n- [ ] ' + txt + sufixo);
      inp.value = '';
      if (typeof SEI.notify === 'function') SEI.notify('📌 Tarefa inserida na nota atual (clique em Salvar)');
    }
  }

  modal.querySelector('#kb-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('[data-kbf]').forEach((b) => {
    b.onclick = () => { fonte = b.dataset.kbf; render(); };
  });
  modal.querySelector('#kb-busca').addEventListener('input', (e) => { filtro = e.target.value; render(); });
  modal.querySelector('#kb-add-btn').onclick = adicionarTarefa;
  modal.querySelector('#kb-novo-txt').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); adicionarTarefa(); } });

  modal.querySelector('#kb-inserir').onclick = () => {
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n' + gerarMarkdownResumo() + '\n');
      modal.hidden = true;
    }
  };
  modal.querySelector('#kb-nova-nota').onclick = async () => {
    if (typeof SEI.createNote === 'function') {
      await SEI.createNote({
        title: 'Kanban ' + new Date().toISOString().slice(0, 10),
        content: gerarMarkdownResumo(),
        tags: ['kanban', 'tarefas'],
        open: true,
      });
      modal.hidden = true;
      if (typeof SEI.notify === 'function') SEI.notify('📌 Resumo do Kanban salvo em nova nota!');
    }
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'kanban-tarefas',
      icon: '📌',
      label: 'Quadro Kanban',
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
