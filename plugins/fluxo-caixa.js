// @nome: Fluxo de Caixa
// @versao: 1.0
// @icone: 💳
// @categoria: Dados
// @descricao: Controle pessoal de entradas e saídas por mês e categoria salvo em SEI.storage, com resumo por categoria e exportação em tabela Markdown pronta para o Gerador de Gráficos.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-fc-modal';
  const STYLE_ID = 'sei-plg-fc-style';
  const STORAGE_KEY = 'sei:plg:fluxo-caixa:v1';
  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('fluxo-caixa:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .fc-card { max-width: 580px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .fc-card > * { flex-shrink: 0; }',
    '#' + MODAL_ID + ' input, #' + MODAL_ID + ' select { min-width: 0; box-sizing: border-box; }',
    '.fc-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.fc-head h3 { margin: 0; font-size: 0.96rem; }',
    '.fc-kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }',
    '.fc-kpi { background: var(--bg); border: 1px solid var(--border); border-radius: 9px; padding: 8px 6px; text-align: center; }',
    '.fc-kpi strong { display: block; font-size: 0.95rem; }',
    '.fc-kpi small { font-size: 0.69rem; color: var(--muted); }',
    '.fc-form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 9px; }',
    '.fc-inp { width: 100%; padding: 6px 8px; border-radius: 7px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.82rem; }',
    '#' + MODAL_ID + ' .fc-list { flex: 1 1 auto; min-height: 150px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 5px; }',
    '.fc-row { flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); }',
    '.fc-info { flex: 1; min-width: 0; }',
    '.fc-info strong { display: block; font-size: 0.82rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.fc-info small { font-size: 0.71rem; color: var(--muted); }',
    '.fc-val { font-weight: 700; font-size: 0.84rem; white-space: nowrap; }',
    '.fc-val.in { color: var(--ok); }',
    '.fc-val.out { color: var(--danger); }',
    '.fc-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  const CATEGORIAS = ['Alimentação', 'Moradia', 'Transporte', 'Saúde', 'Estudos', 'Lazer', 'Salário', 'Serviços', 'Outros'];
  const hojeIso = () => new Date().toISOString().slice(0, 10);
  const mesAtualIso = () => hojeIso().slice(0, 7);
  const fmtBRL = (v) => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  function normalizar(raw) {
    const obj = raw && typeof raw === 'object' ? raw : {};
    return { itens: Array.isArray(obj.itens) ? obj.itens : [], updatedAt: Number(obj.updatedAt) || 0 };
  }

  let estado = (function () {
    try { return normalizar(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')); }
    catch (e) { return normalizar({}); }
  })();
  let mesFiltro = mesAtualIso();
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
      if (n.updatedAt >= estado.updatedAt || (!estado.itens.length && n.itens.length)) {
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
    '<div class="modal-card fc-card">',
    '  <div class="fc-head">',
    '    <h3>💳 Fluxo de Caixa</h3>',
    '    <div style="display:flex; gap:6px; align-items:center;">',
    '      <input type="month" id="fc-mes" class="fc-inp" style="width:auto; padding:4px 7px;" />',
    '      <button type="button" class="btn-ui" id="fc-fechar">✕</button>',
    '    </div>',
    '  </div>',
    '  <div class="fc-kpis">',
    '    <div class="fc-kpi"><strong id="fc-in" style="color:var(--ok);">R$ 0,00</strong><small>Entradas</small></div>',
    '    <div class="fc-kpi"><strong id="fc-out" style="color:var(--danger);">R$ 0,00</strong><small>Saídas</small></div>',
    '    <div class="fc-kpi"><strong id="fc-bal">R$ 0,00</strong><small>Saldo do mês</small></div>',
    '  </div>',
    '  <div class="fc-form">',
    '    <input type="text" id="fc-desc" class="fc-inp" placeholder="Descrição (ex.: Mercado)..." style="grid-column:span 2;" />',
    '    <input type="number" id="fc-val" class="fc-inp" placeholder="Valor (R$)" step="0.01" min="0" />',
    '    <select id="fc-tipo" class="fc-inp"><option value="out">➖ Saída</option><option value="in">➕ Entrada</option></select>',
    '    <select id="fc-cat" class="fc-inp">' + CATEGORIAS.map((c) => '<option value="' + c + '">' + c + '</option>').join('') + '</select>',
    '    <div style="display:flex; gap:5px;">',
    '      <input type="date" id="fc-data" class="fc-inp" />',
    '      <button type="button" id="fc-add" class="btn-primary" style="padding:6px 11px;">＋</button>',
    '    </div>',
    '  </div>',
    '  <div id="fc-list" class="fc-list"></div>',
    '  <div class="fc-foot">',
    '    <small id="fc-cnt" style="color:var(--muted);"></small>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="fc-inserir" class="btn-sec">＋ Inserir tabela</button>',
    '      <button type="button" id="fc-nova" class="btn-primary">📄 Relatório mensal</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  modal.querySelector('#fc-mes').value = mesFiltro;
  modal.querySelector('#fc-data').value = hojeIso();

  function itensDoMes() {
    return estado.itens
      .filter((x) => !mesFiltro || String(x.data || '').startsWith(mesFiltro))
      .sort((a, b) => String(b.data || '').localeCompare(String(a.data || '')) || (b.ts || 0) - (a.ts || 0));
  }

  function render() {
    const lista = itensDoMes();
    let totIn = 0, totOut = 0;
    for (const it of lista) {
      if (it.tipo === 'in') totIn += Number(it.valor) || 0;
      else totOut += Number(it.valor) || 0;
    }
    const saldo = totIn - totOut;
    modal.querySelector('#fc-in').textContent = fmtBRL(totIn);
    modal.querySelector('#fc-out').textContent = fmtBRL(totOut);
    const balEl = modal.querySelector('#fc-bal');
    balEl.textContent = fmtBRL(saldo);
    balEl.style.color = saldo >= 0 ? 'var(--ok)' : 'var(--danger)';
    modal.querySelector('#fc-cnt').textContent = lista.length + ' lançamento(s) em ' + (mesFiltro || 'todos');

    const box = modal.querySelector('#fc-list');
    box.innerHTML = '';
    if (!lista.length) {
      box.innerHTML = '<small style="color:var(--muted); text-align:center; padding:18px;">Nenhum lançamento neste mês.</small>';
      return;
    }
    for (const it of lista) {
      const row = document.createElement('div');
      row.className = 'fc-row';
      const info = document.createElement('div');
      info.className = 'fc-info';
      const stg = document.createElement('strong');
      stg.textContent = it.desc;
      const sm = document.createElement('small');
      sm.textContent = it.cat + ' · ' + String(it.data || '').split('-').reverse().join('/');
      info.append(stg, sm);
      const val = document.createElement('span');
      val.className = 'fc-val ' + (it.tipo === 'in' ? 'in' : 'out');
      val.textContent = (it.tipo === 'in' ? '+ ' : '− ') + fmtBRL(it.valor);
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'btn-mini del'; del.style.opacity = '1'; del.textContent = '🗑';
      del.onclick = () => { estado.itens = estado.itens.filter((x) => x.id !== it.id); salvar(); render(); };
      row.append(info, val, del);
      box.appendChild(row);
    }
  }

  function gerarMarkdownRelatorio() {
    const lista = itensDoMes();
    let totIn = 0, totOut = 0;
    const porCat = new Map();
    for (const it of lista) {
      const v = Number(it.valor) || 0;
      if (it.tipo === 'in') totIn += v;
      else {
        totOut += v;
        porCat.set(it.cat, (porCat.get(it.cat) || 0) + v);
      }
    }
    const linhas = [
      '## 💳 Fluxo de Caixa — ' + (mesFiltro || 'Geral'),
      '',
      '- **Entradas:** ' + fmtBRL(totIn) + ' · **Saídas:** ' + fmtBRL(totOut) + ' · **Saldo:** ' + fmtBRL(totIn - totOut),
      '',
      '### 📊 Saídas por Categoria *(pronto para o Gerador de Gráficos)*',
      '| Categoria | Total (R$) |',
      '| :--- | ---: |',
    ];
    if (!porCat.size) linhas.push('| Nenhuma saída | 0.00 |');
    else {
      Array.from(porCat.entries()).sort((a, b) => b[1] - a[1]).forEach(([c, v]) => {
        linhas.push('| ' + c + ' | ' + v.toFixed(2) + ' |');
      });
    }
    linhas.push('', '### 🧾 Lançamentos', '| Data | Descrição | Categoria | Tipo | Valor |', '| :--- | :--- | :--- | :---: | ---: |');
    for (const it of lista) {
      linhas.push('| ' + it.data + ' | ' + it.desc.replace(/\|/g, '/') + ' | ' + it.cat + ' | ' + (it.tipo === 'in' ? 'Entrada' : 'Saída') + ' | ' + fmtBRL(it.valor) + ' |');
    }
    return linhas.join('\n');
  }

  function adicionar() {
    const desc = modal.querySelector('#fc-desc').value.trim();
    const val = parseFloat(modal.querySelector('#fc-val').value);
    if (!desc || !Number.isFinite(val) || val <= 0) return;
    const tipo = modal.querySelector('#fc-tipo').value;
    const cat = modal.querySelector('#fc-cat').value;
    const data = modal.querySelector('#fc-data').value || hojeIso();
    estado.itens.unshift({ id: 'fc_' + Date.now().toString(36), desc: desc.slice(0, 60), valor: Math.round(val * 100) / 100, tipo, cat, data, ts: Date.now() });
    modal.querySelector('#fc-desc').value = '';
    modal.querySelector('#fc-val').value = '';
    if (mesFiltro && !data.startsWith(mesFiltro)) { mesFiltro = data.slice(0, 7); modal.querySelector('#fc-mes').value = mesFiltro; }
    salvar();
    render();
  }

  modal.querySelector('#fc-add').onclick = adicionar;
  modal.querySelector('#fc-val').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); adicionar(); } });
  modal.querySelector('#fc-mes').onchange = (e) => { mesFiltro = e.target.value; render(); };
  modal.querySelector('#fc-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelector('#fc-inserir').onclick = () => {
    if (typeof SEI.insertInNote === 'function') { SEI.insertInNote('\n' + gerarMarkdownRelatorio() + '\n'); modal.hidden = true; }
  };
  modal.querySelector('#fc-nova').onclick = async () => {
    if (typeof SEI.createNote === 'function') {
      await SEI.createNote({ title: 'Fluxo de Caixa ' + (mesFiltro || hojeIso()), content: gerarMarkdownRelatorio(), tags: ['financas', 'fluxo-caixa'], open: true });
      modal.hidden = true;
    }
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'fluxo-caixa',
      icon: '💳',
      label: 'Fluxo de Caixa',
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
