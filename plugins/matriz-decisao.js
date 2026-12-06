// @nome: Matriz de Decisão
// @versao: 1.0
// @icone: ⚖️
// @categoria: Produtividade
// @descricao: Compare opções com critérios ponderados (peso 1 a 5), calcule o ranking automático offline e exporte a tabela de decisão em Markdown para sua nota.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-dec-modal';
  const STYLE_ID = 'sei-plg-dec-style';
  const STORAGE_KEY = 'sei:plg:decisao:v1';
  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('decisao:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .dc-card { max-width: 720px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .dc-card > * { flex-shrink: 0; }',
    '.dc-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.dc-head h3 { margin: 0; font-size: 0.96rem; }',
    '.dc-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }',
    '.dc-inp { flex: 1; min-width: 130px; padding: 6px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.82rem; }',
    '#' + MODAL_ID + ' .dc-wrap { flex: 1 1 auto; min-height: 170px; overflow: auto; border: 1px solid var(--border); border-radius: 9px; background: var(--bg); }',
    '.dc-tbl { width: 100%; border-collapse: collapse; font-size: 0.8rem; }',
    '.dc-tbl th, .dc-tbl td { border-bottom: 1px solid var(--border); padding: 7px 8px; text-align: center; }',
    '.dc-tbl th:first-child, .dc-tbl td:first-child { text-align: left; }',
    '.dc-tbl th { background: var(--bg-soft); position: sticky; top: 0; }',
    '.dc-num { width: 54px; padding: 4px; border-radius: 6px; border: 1px solid var(--border); background: var(--panel); color: var(--text); text-align: center; font-size: 0.8rem; }',
    '.dc-rank { display: flex; gap: 6px; flex-wrap: wrap; }',
    '.dc-pill { padding: 5px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); font-size: 0.78rem; }',
    '.dc-pill.top { border-color: var(--ok); background: rgba(22,163,74,0.14); font-weight: 700; }',
    '.dc-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  const PADRAO = {
    titulo: 'Escolha de Ferramenta / Projeto',
    opcoes: [{ id: 'o1', nome: 'Opção A' }, { id: 'o2', nome: 'Opção B' }],
    criterios: [
      { id: 'c1', nome: 'Custo', peso: 4 },
      { id: 'c2', nome: 'Qualidade', peso: 5 },
      { id: 'c3', nome: 'Prazo', peso: 3 },
    ],
    notas: { 'c1:o1': 8, 'c1:o2': 6, 'c2:o1': 7, 'c2:o2': 9, 'c3:o1': 8, 'c3:o2': 7 },
    updatedAt: 0,
  };

  function normalizar(raw) {
    const o = raw && typeof raw === 'object' ? raw : {};
    return {
      titulo: typeof o.titulo === 'string' ? o.titulo : PADRAO.titulo,
      opcoes: Array.isArray(o.opcoes) && o.opcoes.length ? o.opcoes : PADRAO.opcoes.map((x) => Object.assign({}, x)),
      criterios: Array.isArray(o.criterios) && o.criterios.length ? o.criterios : PADRAO.criterios.map((x) => Object.assign({}, x)),
      notas: o.notas && typeof o.notas === 'object' ? o.notas : Object.assign({}, PADRAO.notas),
      updatedAt: Number(o.updatedAt) || 0,
    };
  }

  let estado = (function () {
    try { return normalizar(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')); }
    catch (e) { return normalizar({}); }
  })();
  let disposed = false;

  function salvar() {
    estado.updatedAt = Date.now();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch (e) {}
    if (store) store.set('state', estado).catch(() => {});
  }

  if (store) {
    store.get('state', null).then((dbS) => {
      if (disposed || !dbS) return;
      const n = normalizar(dbS);
      if (n.updatedAt >= estado.updatedAt) {
        estado = n;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch (e) {}
        if (!modal.hidden) render();
      }
    }).catch(() => {});
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card dc-card">',
    '  <div class="dc-head">',
    '    <h3>⚖️ Matriz de Decisão Ponderada</h3>',
    '    <button type="button" class="btn-ui" id="dc-fechar">✕</button>',
    '  </div>',
    '  <div class="dc-bar">',
    '    <input type="text" id="dc-titulo" class="dc-inp" placeholder="Assunto da decisão..." />',
    '    <button type="button" id="dc-add-opt" class="btn-sec">＋ Opção</button>',
    '    <button type="button" id="dc-add-crit" class="btn-sec">＋ Critério</button>',
    '  </div>',
    '  <div id="dc-rank" class="dc-rank"></div>',
    '  <div class="dc-wrap"><table class="dc-tbl" id="dc-tbl"></table></div>',
    '  <div class="dc-foot">',
    '    <small style="color:var(--muted);">Pesos: 1 a 5 · Notas: 0 a 10</small>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="dc-inserir" class="btn-sec">＋ Inserir na nota</button>',
    '      <button type="button" id="dc-nova" class="btn-primary">📄 Salvar decisão</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function calcularRanking() {
    const somaPesos = estado.criterios.reduce((acc, c) => acc + Math.max(1, Number(c.peso) || 1), 0) || 1;
    return estado.opcoes.map((o) => {
      let pts = 0;
      for (const c of estado.criterios) {
        const peso = Math.max(1, Math.min(5, Number(c.peso) || 1));
        const nota = Math.max(0, Math.min(10, Number(estado.notas[c.id + ':' + o.id]) || 0));
        pts += peso * nota;
      }
      return { id: o.id, nome: o.nome, pts, media: pts / somaPesos };
    }).sort((a, b) => b.media - a.media);
  }

  function renderRanking() {
    const rank = calcularRanking();
    const box = modal.querySelector('#dc-rank');
    box.innerHTML = '';
    rank.forEach((r, idx) => {
      const p = document.createElement('div');
      p.className = 'dc-pill' + (idx === 0 ? ' top' : '');
      p.textContent = (idx === 0 ? '🏆 ' : '#' + (idx + 1) + ' ') + r.nome + ': ' + r.media.toFixed(2) + '/10';
      box.appendChild(p);
    });
  }

  function render() {
    modal.querySelector('#dc-titulo').value = estado.titulo;
    renderRanking();

    const tbl = modal.querySelector('#dc-tbl');
    tbl.innerHTML = '';

    const thead = document.createElement('thead');
    const trH = document.createElement('tr');
    const thC = document.createElement('th'); thC.textContent = 'Critério';
    const thP = document.createElement('th'); thP.textContent = 'Peso';
    trH.append(thC, thP);
    for (const o of estado.opcoes) {
      const th = document.createElement('th');
      const sp = document.createElement('span'); sp.textContent = o.nome + ' ';
      th.appendChild(sp);
      if (estado.opcoes.length > 2) {
        const x = document.createElement('button');
        x.type = 'button'; x.className = 'btn-mini del'; x.style.opacity = '1'; x.textContent = '✕';
        x.onclick = () => { estado.opcoes = estado.opcoes.filter((k) => k.id !== o.id); salvar(); render(); };
        th.appendChild(x);
      }
      trH.appendChild(th);
    }
    thead.appendChild(trH);
    tbl.appendChild(thead);

    const tbody = document.createElement('tbody');
    for (const c of estado.criterios) {
      const tr = document.createElement('tr');
      const tdN = document.createElement('td');
      tdN.textContent = c.nome + ' ';
      if (estado.criterios.length > 1) {
        const x = document.createElement('button');
        x.type = 'button'; x.className = 'btn-mini del'; x.style.opacity = '1'; x.textContent = '✕';
        x.onclick = () => { estado.criterios = estado.criterios.filter((k) => k.id !== c.id); salvar(); render(); };
        tdN.appendChild(x);
      }
      const tdP = document.createElement('td');
      const inpP = document.createElement('input');
      inpP.type = 'number'; inpP.min = '1'; inpP.max = '5'; inpP.value = String(c.peso); inpP.className = 'dc-num';
      inpP.oninput = () => { c.peso = Math.max(1, Math.min(5, Number(inpP.value) || 1)); salvar(); renderRanking(); };
      tdP.appendChild(inpP);
      tr.append(tdN, tdP);

      for (const o of estado.opcoes) {
        const td = document.createElement('td');
        const key = c.id + ':' + o.id;
        const inp = document.createElement('input');
        inp.type = 'number'; inp.min = '0'; inp.max = '10'; inp.step = '0.5';
        inp.value = String(estado.notas[key] != null ? estado.notas[key] : 5);
        inp.className = 'dc-num';
        inp.oninput = () => { estado.notas[key] = Math.max(0, Math.min(10, parseFloat(inp.value) || 0)); salvar(); renderRanking(); };
        td.appendChild(inp);
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    tbl.appendChild(tbody);
  }

  function gerarMarkdownDecisao() {
    const rank = calcularRanking();
    const cols = estado.opcoes.map((o) => o.nome.replace(/\|/g, '/'));
    const linhas = [
      '## ⚖️ ' + (estado.titulo || 'Matriz de Decisão'),
      '',
      '**Ranking:** ' + rank.map((r, i) => (i === 0 ? '🏆 ' : (i + 1) + 'º ') + '**' + r.nome + '** (' + r.media.toFixed(2) + '/10)').join(' · '),
      '',
      '| Critério | Peso | ' + cols.join(' | ') + ' |',
      '| :--- | :---: | ' + cols.map(() => ':---:').join(' | ') + ' |',
    ];
    for (const c of estado.criterios) {
      const vals = estado.opcoes.map((o) => String(estado.notas[c.id + ':' + o.id] != null ? estado.notas[c.id + ':' + o.id] : 0));
      linhas.push('| ' + c.nome.replace(/\|/g, '/') + ' | ' + c.peso + ' | ' + vals.join(' | ') + ' |');
    }
    const medias = estado.opcoes.map((o) => {
      const r = rank.find((x) => x.id === o.id);
      return '**' + (r ? r.media.toFixed(2) : '0.00') + '**';
    });
    linhas.push('| **Média Ponderada** | — | ' + medias.join(' | ') + ' |');
    return linhas.join('\n');
  }

  modal.querySelector('#dc-titulo').oninput = (e) => { estado.titulo = e.target.value; salvar(); };
  modal.querySelector('#dc-add-opt').onclick = () => {
    const nome = prompt('Nome da nova opção:');
    if (!nome || !nome.trim()) return;
    estado.opcoes.push({ id: 'o_' + Date.now().toString(36), nome: nome.trim().slice(0, 30) });
    salvar(); render();
  };
  modal.querySelector('#dc-add-crit').onclick = () => {
    const nome = prompt('Nome do novo critério:');
    if (!nome || !nome.trim()) return;
    estado.criterios.push({ id: 'c_' + Date.now().toString(36), nome: nome.trim().slice(0, 32), peso: 3 });
    salvar(); render();
  };
  modal.querySelector('#dc-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelector('#dc-inserir').onclick = () => {
    if (typeof SEI.insertInNote === 'function') { SEI.insertInNote('\n' + gerarMarkdownDecisao() + '\n'); modal.hidden = true; }
  };
  modal.querySelector('#dc-nova').onclick = async () => {
    if (typeof SEI.createNote === 'function') {
      await SEI.createNote({ title: 'Decisão — ' + (estado.titulo || 'Matriz').slice(0, 40), content: gerarMarkdownDecisao(), tags: ['decisao'], open: true });
      modal.hidden = true;
    }
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'matriz-decisao',
      icon: '⚖️',
      label: 'Matriz de Decisão',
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
