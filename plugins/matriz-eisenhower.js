// @nome: Matriz de Eisenhower
// @versao: 1.0
// @icone: 🗂️
// @categoria: Produtividade
// @descricao: Priorize tarefas (das notas ou próprias) nos 4 quadrantes (Fazer Agora, Agendar, Delegar e Eliminar) e gere o plano de ação do dia na nota.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-eis-modal';
  const STYLE_ID = 'sei-plg-eis-style';
  const STORAGE_KEY = 'sei:plg:eisenhower:v1';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .eis-card { max-width: 700px; width: 96vw; max-height: 92dvh; padding: 13px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' input, #' + MODAL_ID + ' select { min-width: 0; box-sizing: border-box; }',
    '.eis-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.eis-head h3 { margin: 0; font-size: 0.96rem; }',
    '.eis-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; flex-shrink: 0; }',
    '.eis-inp { flex: 1; min-width: 140px; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.83rem; }',
    '.eis-sel { padding: 7px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.78rem; }',
    '.eis-grid { flex: 1; min-height: 220px; overflow-y: auto; overscroll-behavior: contain; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; padding-right: 2px; }',
    '.eis-quad { background: var(--bg); border: 1px solid var(--border); border-top: 3px solid var(--accent); border-radius: 10px; padding: 8px; display: flex; flex-direction: column; gap: 6px; min-height: 150px; }',
    '.eis-quad.q1 { border-top-color: var(--danger); }',
    '.eis-quad.q2 { border-top-color: var(--ok); }',
    '.eis-quad.q3 { border-top-color: var(--warn); }',
    '.eis-quad.q4 { border-top-color: var(--muted); }',
    '.eis-qhead { display: flex; justify-content: space-between; align-items: center; gap: 4px; font-size: 0.78rem; font-weight: 700; }',
    '.eis-qsub { font-size: 0.68rem; color: var(--muted); font-weight: 400; display: block; }',
    '.eis-item { background: var(--panel); border: 1px solid var(--border); border-radius: 7px; padding: 7px 8px; display: flex; flex-direction: column; gap: 5px; }',
    '.eis-txt { font-size: 0.81rem; line-height: 1.35; word-break: break-word; }',
    '.eis-acts { display: flex; gap: 3px; flex-wrap: wrap; align-items: center; }',
    '.eis-mini { border: 1px solid var(--border); background: var(--bg-soft); color: var(--text); border-radius: 5px; padding: 2px 6px; font-size: 0.7rem; cursor: pointer; }',
    '.eis-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.eis-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.eis-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; flex-shrink: 0; border-top: 1px solid var(--border); padding-top: 8px; }',
    '@media (max-width: 620px) { .eis-grid { grid-template-columns: minmax(0, 1fr); } .eis-quad { min-height: auto; } }'
  ].join('\n');
  document.head.appendChild(st);

  const QUADS = [
    { id: 'q1', tit: '🔥 1. Fazer Agora', sub: 'Urgente e Importante', badge: 'Q1' },
    { id: 'q2', tit: '📅 2. Agendar',     sub: 'Importante, não urgente', badge: 'Q2' },
    { id: 'q3', tit: '🤝 3. Delegar',     sub: 'Urgente, menos importante', badge: 'Q3' },
    { id: 'q4', tit: '🧹 4. Eliminar',    sub: 'Nem urgente nem importante', badge: 'Q4' },
  ];

  function carregar() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        itens: Array.isArray(raw.itens) ? raw.itens : [],
        mapaNotas: raw.mapaNotas && typeof raw.mapaNotas === 'object' ? raw.mapaNotas : {},
      };
    } catch (e) {
      return { itens: [], mapaNotas: {} };
    }
  }

  let estado = carregar();
  let fonte = 'proprio'; // 'proprio' | 'nota' | 'ws'

  function salvar() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch (e) {}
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
    const reTask = /^\s*(?:[-*+]|\d+\.)\s*\[\s?\]\s+(.+)$/;
    for (const n of lista) {
      let idx = 0;
      for (const l of String(n.content || '').split(/\r?\n/)) {
        const m = l.match(reTask);
        if (!m) continue;
        const txt = m[1].trim();
        const key = n.id + ':' + (idx++) + ':' + txt.slice(0, 28);
        let q = estado.mapaNotas[key];
        if (!q) {
          if (/#q1|#urgente|#alta/i.test(txt)) q = 'q1';
          else if (/#q3|#delegar/i.test(txt)) q = 'q3';
          else if (/#q4|#eliminar|#baixa/i.test(txt)) q = 'q4';
          else q = 'q2';
        }
        out.push({ id: key, texto: txt, q, origem: n.title || 'Nota', externo: true });
      }
    }
    return out;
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
    '    <h3>🗂️ Matriz de Eisenhower</h3>',
    '    <button type="button" class="btn-ui" id="eis-fechar">✕</button>',
    '  </div>',
    '  <div class="eis-bar">',
    '    <button type="button" class="chip ativo" data-esrc="proprio">📌 Minha Matriz</button>',
    '    <button type="button" class="chip" data-esrc="nota">📝 Pendentes da nota</button>',
    '    <button type="button" class="chip" data-esrc="ws">📚 Pendentes do workspace</button>',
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
    '      <button type="button" id="eis-inserir" class="btn-sec">＋ Inserir plano na nota</button>',
    '      <button type="button" id="eis-nova" class="btn-primary">📄 Salvar plano em nova nota</button>',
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
      else doQ.forEach((it) => linhas.push('- [ ] ' + it.texto + (it.externo ? ' *(' + it.origem + ')*' : '')));
    }
    return linhas.join('\n');
  }

  function render() {
    modal.querySelectorAll('[data-esrc]').forEach((b) => b.classList.toggle('ativo', b.dataset.esrc === fonte));
    modal.querySelector('#eis-add-bar').hidden = fonte !== 'proprio';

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
          card.className = 'eis-item';
          const txt = document.createElement('div');
          txt.className = 'eis-txt';
          txt.textContent = it.texto;

          const acts = document.createElement('div');
          acts.className = 'eis-acts';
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
          card.append(txt, acts);
          box.appendChild(card);
        }
      }
      grid.appendChild(box);
    }

    modal.querySelector('#eis-info').textContent = itens.length + ' tarefa(s) priorizada(s)';
  }

  function adicionar() {
    const inp = modal.querySelector('#eis-txt');
    const txt = inp.value.trim();
    if (!txt) return;
    const q = modal.querySelector('#eis-q').value;
    estado.itens.unshift({ id: 'e_' + Date.now().toString(36), texto: txt, q });
    inp.value = '';
    salvar();
    render();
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
      SEI.notify('🗂️ Plano Eisenhower criado em nova nota!');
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
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
