// @nome: Quadro Kanban
// @versao: 1.0
// @icone: 📌
// @categoria: Produtividade
// @descricao: Quadro Kanban visual (A Fazer / Fazendo / Feito) sincronizado com tarefas das notas do workspace, com cartões próprios e exportação em Markdown.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-kanban-modal';
  const STYLE_ID = 'sei-plg-kanban-style';
  const STORAGE_KEY = 'sei:plg:kanban:v1';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .kb-card-wrap { max-width: 820px; width: 96vw; max-height: 92dvh; padding: 13px; gap: 9px; display: flex; flex-direction: column; }',
    '.kb-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.kb-head h3 { margin: 0; font-size: 0.98rem; }',
    '.kb-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }',
    '.kb-inp { flex: 1; min-width: 150px; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.84rem; }',
    '.kb-sel { padding: 7px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.8rem; }',
    '.kb-cols { display: grid; grid-template-columns: repeat(3, minmax(210px, 1fr)); gap: 9px; overflow-x: auto; overflow-y: auto; flex: 1; min-height: 240px; padding-bottom: 4px; }',
    '.kb-col { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 8px; display: flex; flex-direction: column; gap: 7px; min-height: 200px; }',
    '.kb-col-head { display: flex; align-items: center; justify-content: space-between; font-size: 0.8rem; font-weight: 700; padding-bottom: 4px; border-bottom: 1px solid var(--border); }',
    '.kb-badge { font-size: 0.7rem; padding: 1px 6px; border-radius: 999px; background: var(--hover); color: var(--accent); }',
    '.kb-list { display: flex; flex-direction: column; gap: 6px; overflow-y: auto; flex: 1; }',
    '.kb-item { background: var(--panel); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 8px; padding: 8px; display: flex; flex-direction: column; gap: 5px; }',
    '.kb-item.prio-alta { border-left-color: var(--danger); }',
    '.kb-item.prio-media { border-left-color: var(--warn); }',
    '.kb-item.prio-baixa { border-left-color: var(--ok); }',
    '.kb-item.feito .kb-txt { text-decoration: line-through; opacity: 0.72; }',
    '.kb-txt { font-size: 0.82rem; line-height: 1.35; word-break: break-word; color: var(--text); }',
    '.kb-meta { font-size: 0.69rem; color: var(--muted); display: flex; justify-content: space-between; gap: 4px; }',
    '.kb-acts { display: flex; gap: 4px; flex-wrap: wrap; }',
    '.kb-mini { border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); border-radius: 6px; padding: 3px 7px; font-size: 0.72rem; cursor: pointer; }',
    '.kb-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.kb-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.kb-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; }',
    '@media (max-width: 720px) { .kb-cols { grid-template-columns: 1fr; } .kb-col { min-height: auto; } }'
  ].join('\n');
  document.head.appendChild(st);

  function carregarEstado() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        cards: Array.isArray(raw.cards) ? raw.cards : [],
        statusNotas: raw.statusNotas && typeof raw.statusNotas === 'object' ? raw.statusNotas : {},
      };
    } catch (e) {
      return { cards: [], statusNotas: {} };
    }
  }

  let estado = carregarEstado();
  let fonte = 'notas_ws'; // 'notas_ws' | 'nota_atual' | 'proprio'
  let filtro = '';

  function salvarEstado() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch (e) {}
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

    const reTask = /^\s*(?:[-*+]|\d+\.)\s*\[([ xX]?)\]\s+(.+)$/;
    const out = [];
    for (const n of listaNotas) {
      const linhas = String(n.content || '').split(/\r?\n/);
      let emCode = false;
      let idx = 0;
      for (const l of linhas) {
        if (/^\s*(?:```|~~~)/.test(l)) { emCode = !emCode; continue; }
        if (emCode) continue;
        const m = l.match(reTask);
        if (!m) continue;
        const txt = m[2].trim();
        const key = chaveTarefa(n.id, idx++, txt);
        const marcadoMd = m[1].toLowerCase() === 'x';
        let col = estado.statusNotas[key];
        if (!col) {
          if (marcadoMd) col = 'feito';
          else if (/#fazendo\b/i.test(txt)) col = 'fazendo';
          else col = 'fazer';
        }
        const prio = /#alta\b|!alta/i.test(txt) ? 'alta' : /#baixa\b/i.test(txt) ? 'baixa' : 'media';
        out.push({ id: key, texto: txt, col, prio, origem: n.title || 'Nota', externo: true });
      }
    }
    return out;
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card kb-card-wrap">',
    '  <div class="kb-head">',
    '    <h3>📌 Quadro Kanban de Tarefas</h3>',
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
    '      <button type="button" id="kb-inserir" class="btn-sec">＋ Inserir resumo na nota</button>',
    '      <button type="button" id="kb-nova-nota" class="btn-primary">📄 Salvar como nova nota</button>',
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

  function moverItem(item, novaCol) {
    if (item.externo) {
      estado.statusNotas[item.id] = novaCol;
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
        meta.textContent = (it.externo ? '📝 ' + it.origem : '📌 Quadro livre');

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
          b.type = 'button'; b.className = 'kb-mini'; b.textContent = '✓ Feito';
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
    modal.querySelector('#kb-info').textContent = total + ' tarefa(s) · ' + pct + '% concluídas';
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

  function adicionarTarefa() {
    const inp = modal.querySelector('#kb-novo-txt');
    const txt = inp.value.trim();
    if (!txt) return;
    const prio = modal.querySelector('#kb-novo-prio').value;
    if (fonte === 'proprio') {
      estado.cards.unshift({ id: 'c_' + Date.now().toString(36), texto: txt, col: 'fazer', prio });
      salvarEstado();
      inp.value = '';
      render();
    } else {
      const sufixo = prio === 'alta' ? ' #alta' : prio === 'baixa' ? ' #baixa' : '';
      if (typeof SEI.insertInNote === 'function') {
        SEI.insertInNote('\n- [ ] ' + txt + sufixo);
        inp.value = '';
        SEI.notify('📌 Tarefa inserida na nota atual (clique em Salvar)');
      }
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
      SEI.notify('📌 Resumo do Kanban salvo em nova nota!');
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
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
