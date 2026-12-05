// @nome: Editor de Planilha
// @versao: 1.0
// @icone: 📊
// @categoria: Dados
// @descricao: Planilha offline com fórmulas (=SOMA, =MEDIA, =MIN, =MAX, =CONT, operações entre células), importar/exportar CSV e inserir como tabela Markdown na nota.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-sheet-modal';
  const STYLE_ID = 'sei-plg-sheet-style';
  const STORAGE_KEY = 'sei:plg:planilha:dados';

  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '#' + MODAL_ID + ' .sh-card { max-width: 780px; width: 96vw; max-height: 92vh; padding: 12px; gap: 8px; display: flex; flex-direction: column; }',
      '.sh-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
      '.sh-head h3 { margin: 0; font-size: 0.96rem; }',
      '.sh-bar { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
      '.sh-fx-ref { font-family: ui-monospace, Consolas, monospace; font-size: 0.78rem; padding: 5px 8px; border-radius: 6px; background: var(--bg-soft); border: 1px solid var(--border); min-width: 46px; text-align: center; }',
      '.sh-fx-inp { flex: 1; min-width: 140px; padding: 5px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-family: ui-monospace, Consolas, monospace; font-size: 0.82rem; }',
      '.sh-wrap { flex: 1; overflow: auto; max-height: 54vh; border: 1px solid var(--border); border-radius: 8px; background: var(--bg); }',
      '.sh-tbl { border-collapse: collapse; width: 100%; font-size: 0.82rem; }',
      '.sh-tbl th, .sh-tbl td { border: 1px solid var(--border); padding: 0; min-width: 82px; }',
      '.sh-tbl th { background: var(--bg-soft); color: var(--muted); font-weight: 600; padding: 5px 6px; text-align: center; position: sticky; top: 0; z-index: 2; }',
      '.sh-tbl th.sh-rh { min-width: 34px; width: 34px; left: 0; z-index: 3; }',
      '.sh-cell { width: 100%; border: 0; background: transparent; color: var(--text); padding: 6px 7px; font-size: 0.82rem; outline: none; box-sizing: border-box; }',
      '.sh-cell:focus { background: var(--hover); box-shadow: inset 0 0 0 2px var(--accent); }',
      '.sh-cell.sh-num { text-align: right; font-family: ui-monospace, Consolas, monospace; }',
      '.sh-foot { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }',
    ].join('\n');
    document.head.appendChild(st);
  }

  function colLetra(idx) {
    let s = '', n = idx + 1;
    while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); }
    return s;
  }
  function letraParaCol(letras) {
    let n = 0; const up = String(letras || '').toUpperCase();
    for (let i = 0; i < up.length; i++) n = n * 26 + (up.charCodeAt(i) - 64);
    return n - 1;
  }
  function criarGradeVazia(linhas, cols) {
    const m = []; for (let r = 0; r < linhas; r++) m.push(new Array(cols).fill('')); return m;
  }

  let dados = criarGradeVazia(6, 4);
  try {
    const salvo = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (Array.isArray(salvo) && salvo.length && Array.isArray(salvo[0])) dados = salvo;
  } catch (e) {}
  function salvarLocal() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(dados)); } catch (e) {} }
  function paraNumero(val) {
    const s = String(val === undefined || val === null ? '' : val).trim().replace(',', '.');
    if (!s) return 0; const n = Number(s); return Number.isFinite(n) ? n : 0;
  }

  function expandirIntervalo(refIni, refFim, visitados) {
    const m1 = refIni.match(/^([A-Z]+)(\d+)$/i), m2 = refFim.match(/^([A-Z]+)(\d+)$/i);
    if (!m1 || !m2) return [];
    const c1 = letraParaCol(m1[1]), r1 = parseInt(m1[2], 10) - 1;
    const c2 = letraParaCol(m2[1]), r2 = parseInt(m2[2], 10) - 1;
    const vals = [];
    for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
      for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
        if (r >= 0 && r < dados.length && c >= 0 && c < dados[0].length) {
          const v = avaliarCelula(r, c, new Set(visitados));
          if (String(v).trim() !== '') vals.push(paraNumero(v));
        }
      }
    }
    return vals;
  }

  function avaliarCelula(r, c, visitados) {
    const bruto = (dados[r] && dados[r][c] !== undefined) ? String(dados[r][c]) : '';
    const chave = r + ':' + c;
    if (!bruto.startsWith('=')) return bruto;
    if (visitados.has(chave)) return '#CICLO!';
    visitados.add(chave);
    try {
      let expr = bruto.slice(1).trim();
      expr = expr.replace(/\b(SOMA|SUM|MEDIA|AVG|MIN|MAX|CONT|COUNT)\s*\(\s*([A-Z]+\d+)\s*:\s*([A-Z]+\d+)\s*\)/gi, (_all, fn, a, b) => {
        const vals = expandirIntervalo(a, b, visitados);
        const f = fn.toUpperCase();
        if (f === 'CONT' || f === 'COUNT') return String(vals.length);
        if (!vals.length) return '0';
        if (f === 'SOMA' || f === 'SUM') return String(vals.reduce((acc, x) => acc + x, 0));
        if (f === 'MEDIA' || f === 'AVG') return String(vals.reduce((acc, x) => acc + x, 0) / vals.length);
        if (f === 'MIN') return String(Math.min(...vals));
        if (f === 'MAX') return String(Math.max(...vals));
        return '0';
      });
      expr = expr.replace(/\b([A-Z]+)(\d+)\b/gi, (_all, col, lin) => {
        const ci = letraParaCol(col), ri = parseInt(lin, 10) - 1;
        if (ri < 0 || ri >= dados.length || ci < 0 || ci >= dados[0].length) return '0';
        return '(' + paraNumero(avaliarCelula(ri, ci, new Set(visitados))) + ')';
      });
      expr = expr.replace(/,/g, '.');
      if (/[^0-9+\-*/().\s]/.test(expr)) return '#ERRO!';
      const res = new Function('"use strict"; return (' + expr + ');')();
      if (typeof res !== 'number' || !Number.isFinite(res)) return '#ERRO!';
      return String(Number(res.toPrecision(10)));
    } catch (e) { return '#ERRO!'; }
  }

  let modal = document.getElementById(MODAL_ID);
  if (modal) modal.remove();
  modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card sh-card">' +
      '<div class="sh-head">' +
        '<h3>📊 Editor de Planilha</h3>' +
        '<div style="display:flex; gap:5px;">' +
          '<button type="button" id="sh-add-row" class="btn-ui">+Lin</button>' +
          '<button type="button" id="sh-add-col" class="btn-ui">+Col</button>' +
          '<button type="button" id="sh-del-row" class="btn-ui">-Lin</button>' +
          '<button type="button" id="sh-del-col" class="btn-ui">-Col</button>' +
          '<button type="button" id="sh-clear" class="btn-ui">🗑</button>' +
          '<button type="button" id="sh-close" class="btn-ui">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="sh-bar">' +
        '<span id="sh-fx-ref" class="sh-fx-ref">A1</span>' +
        '<input id="sh-fx-inp" class="sh-fx-inp" type="text" placeholder="Valor ou fórmula (ex.: =SOMA(B2:B5) ou =A2*B2)" />' +
      '</div>' +
      '<div class="sh-wrap"><table id="sh-tbl" class="sh-tbl"></table></div>' +
      '<div class="sh-foot">' +
        '<input id="sh-csv-file" type="file" accept=".csv,text/csv" hidden />' +
        '<button type="button" id="sh-imp-csv" class="btn-sec">⬆ Importar CSV</button>' +
        '<button type="button" id="sh-exp-csv" class="btn-sec">⬇ Baixar CSV</button>' +
        '<button type="button" id="sh-nova-nota" class="btn-sec">✨ Nova nota</button>' +
        '<button type="button" id="sh-insert" class="btn-primary">📎 Inserir tabela na nota</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const tblEl = modal.querySelector('#sh-tbl');
  const fxRef = modal.querySelector('#sh-fx-ref');
  const fxInp = modal.querySelector('#sh-fx-inp');
  const csvFileInp = modal.querySelector('#sh-csv-file');
  let celulaAtiva = { r: 0, c: 0 };

  function renderTabela() {
    const linhas = dados.length, cols = dados[0].length;
    tblEl.innerHTML = '';
    const thead = document.createElement('thead'), trH = document.createElement('tr');
    const th0 = document.createElement('th'); th0.className = 'sh-rh'; th0.textContent = '#'; trH.appendChild(th0);
    for (let c = 0; c < cols; c++) { const th = document.createElement('th'); th.textContent = colLetra(c); trH.appendChild(th); }
    thead.appendChild(trH); tblEl.appendChild(thead);

    const tbody = document.createElement('tbody');
    for (let r = 0; r < linhas; r++) {
      const tr = document.createElement('tr');
      const thR = document.createElement('th'); thR.className = 'sh-rh'; thR.textContent = String(r + 1); tr.appendChild(thR);
      for (let c = 0; c < cols; c++) {
        const td = document.createElement('td');
        const inp = document.createElement('input');
        inp.type = 'text'; inp.className = 'sh-cell';
        const avaliado = avaliarCelula(r, c, new Set());
        inp.value = avaliado;
        if (avaliado !== '' && !Number.isNaN(Number(avaliado.replace(',', '.')))) inp.classList.add('sh-num');
        inp.addEventListener('focus', () => { celulaAtiva = { r, c }; fxRef.textContent = colLetra(c) + (r + 1); inp.value = dados[r][c] || ''; fxInp.value = dados[r][c] || ''; });
        inp.addEventListener('input', () => { dados[r][c] = inp.value; fxInp.value = inp.value; salvarLocal(); });
        inp.addEventListener('blur', () => { dados[r][c] = inp.value; salvarLocal(); atualizarValoresVisuais(); });
        inp.dataset.r = String(r); inp.dataset.c = String(c);
        td.appendChild(inp); tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    tblEl.appendChild(tbody);
  }

  function atualizarValoresVisuais() {
    tblEl.querySelectorAll('input.sh-cell').forEach((inp) => {
      if (document.activeElement === inp) return;
      const val = avaliarCelula(parseInt(inp.dataset.r, 10), parseInt(inp.dataset.c, 10), new Set());
      inp.value = val;
      inp.classList.toggle('sh-num', val !== '' && !Number.isNaN(Number(val.replace(',', '.'))));
    });
  }

  fxInp.addEventListener('input', () => {
    const { r, c } = celulaAtiva;
    if (!dados[r]) return;
    dados[r][c] = fxInp.value; salvarLocal(); atualizarValoresVisuais();
  });

  function gerarMarkdownTabela() {
    const linhas = dados.map((row, r) => row.map((_v, c) => String(avaliarCelula(r, c, new Set()) || '').replace(/\|/g, '\\|')));
    while (linhas.length > 1 && linhas[linhas.length - 1].every((v) => !v.trim())) linhas.pop();
    const cols = linhas[0].length;
    const cab = linhas[0].map((v, c) => v.trim() || ('Col ' + colLetra(c)));
    const out = ['| ' + cab.join(' | ') + ' |', '| ' + new Array(cols).fill('---').join(' | ') + ' |'];
    for (const r of linhas.slice(1)) out.push('| ' + r.join(' | ') + ' |');
    return out.join('\n');
  }

  modal.querySelector('#sh-add-row').onclick = () => { dados.push(new Array(dados[0].length).fill('')); salvarLocal(); renderTabela(); };
  modal.querySelector('#sh-add-col').onclick = () => { dados.forEach((row) => row.push('')); salvarLocal(); renderTabela(); };
  modal.querySelector('#sh-del-row').onclick = () => { if (dados.length > 1) { dados.pop(); salvarLocal(); renderTabela(); } };
  modal.querySelector('#sh-del-col').onclick = () => { if (dados[0].length > 1) { dados.forEach((row) => row.pop()); salvarLocal(); renderTabela(); } };
  modal.querySelector('#sh-clear').onclick = () => { dados = criarGradeVazia(6, 4); salvarLocal(); renderTabela(); SEI.notify('📊 Planilha limpa'); };

  modal.querySelector('#sh-exp-csv').onclick = () => {
    const linhas = dados.map((row, r) => row.map((_v, c) => '"' + String(avaliarCelula(r, c, new Set()) || '').replace(/"/g, '""') + '"').join(';'));
    const blob = new Blob(['\ufeff' + linhas.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'sei-planilha-' + Date.now() + '.csv'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    SEI.notify('⬇ CSV baixado');
  };

  modal.querySelector('#sh-imp-csv').onclick = () => csvFileInp.click();
  csvFileInp.onchange = () => {
    const arq = csvFileInp.files && csvFileInp.files[0]; if (!arq) return;
    const reader = new FileReader();
    reader.onload = () => {
      const txt = String(reader.result || '').replace(/^\ufeff/, '').trim(); if (!txt) return;
      const sep = txt.includes(';') ? ';' : ',';
      const rows = txt.split(/\r?\n/).map((l) => l.split(sep).map((v) => v.replace(/^"|"$/g, '').replace(/""/g, '"')));
      const maxCols = Math.max(1, ...rows.map((r) => r.length));
      dados = rows.map((r) => { while (r.length < maxCols) r.push(''); return r; });
      salvarLocal(); renderTabela(); SEI.notify('✓ CSV importado (' + dados.length + ' linhas)');
    };
    reader.readAsText(arq, 'utf-8'); csvFileInp.value = '';
  };

  modal.querySelector('#sh-insert').onclick = () => {
    if (typeof SEI.insertInNote === 'function') { SEI.insertInNote('\n' + gerarMarkdownTabela() + '\n'); modal.hidden = true; }
  };
  modal.querySelector('#sh-nova-nota').onclick = async () => {
    if (typeof SEI.createNote !== 'function') { SEI.notify('⚠️ SEI.createNote indisponível'); return; }
    await SEI.createNote({ title: 'Planilha — ' + new Date().toLocaleDateString('pt-BR'), content: '## 📊 Planilha\n\n' + gerarMarkdownTabela() + '\n', tags: ['planilha', 'tabela'], open: true });
    modal.hidden = true; SEI.notify('✓ Planilha salva em nova nota!');
  };

  modal.querySelector('#sh-close').onclick = () => { modal.hidden = true; };
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
  const onKey = (e) => { if (!modal.hidden && e.key === 'Escape') { e.stopPropagation(); modal.hidden = true; } };
  document.addEventListener('keydown', onKey);

  renderTabela();
  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({ id: 'editor-planilha', icon: '📊', label: 'Editor de Planilha', onClick: () => { renderTabela(); modal.hidden = !modal.hidden; } });
  }
  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => { document.removeEventListener('keydown', onKey); if (modal.parentNode) modal.remove(); const s = document.getElementById(STYLE_ID); if (s) s.remove(); });
  }
})();
