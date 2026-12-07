// @nome: Planilhas & Gráficos
// @versao: 2.0
// @icone: 📊
// @categoria: Dados
// @descricao: Suíte de dados offline em 2 abas: Planilha com fórmulas (=SOMA, =MEDIA, =MIN, =MAX, =CONT e operações entre células), importação de tabelas Markdown da nota ou CSV do Acervo, e Gerador de Gráficos Canvas (Barras, Linha, Pizza e Rosca) em PNG ou direto na nota.
// @permissoes: notas=atual, acervo=ler, workspace=atual, ia=off, busca=bloqueada, armazenamento=5mb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-pg-modal';
  const STYLE_ID = 'sei-plg-pg-style';
  const TOOL_ID = 'editor-planilha';
  const LEGACY_LS = 'sei:plg:planilha:dados';

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('planilha:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .pg-card { max-width: 900px; width: 97vw; max-height: 93dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .pg-card > * { flex-shrink: 0; }',
    '.pg-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.pg-head h3 { margin: 0; font-size: 0.98rem; }',
    '.pg-tabs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; border-bottom: 1px solid var(--border); padding-bottom: 6px; }',
    '.pg-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.78rem; }',
    '#' + MODAL_ID + ' .pg-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.pg-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.pg-between { display: flex; gap: 6px; align-items: center; justify-content: space-between; flex-wrap: wrap; }',
    '.pg-inp, .pg-sel { padding: 6px 8px; border-radius: 7px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.81rem; box-sizing: border-box; min-width: 0; }',
    '.pg-inp:focus, .pg-sel:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.pg-fx-bar { display: flex; gap: 6px; align-items: center; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 5px 8px; }',
    '.pg-fx-ref { font-family: ui-monospace, Consolas, monospace; font-size: 0.78rem; font-weight: 700; color: var(--accent); min-width: 34px; text-align: center; }',
    '.pg-fx-inp { flex: 1; min-width: 0; border: 0; background: transparent; color: var(--text); font-family: ui-monospace, Consolas, monospace; font-size: 0.83rem; outline: none; }',
    '.pg-tbl-wrap { overflow: auto; border: 1px solid var(--border); border-radius: 9px; background: var(--bg); max-height: 360px; }',
    '.pg-tbl { border-collapse: collapse; width: max-content; min-width: 100%; font-size: 0.8rem; }',
    '.pg-tbl th, .pg-tbl td { border: 1px solid var(--border); padding: 0; min-width: 86px; }',
    '.pg-tbl th { background: var(--bg-soft); color: var(--muted); font-weight: 600; font-size: 0.72rem; padding: 5px 6px; text-align: center; position: sticky; top: 0; z-index: 2; }',
    '.pg-tbl th.pg-rnum { min-width: 34px; width: 34px; position: sticky; left: 0; z-index: 3; }',
    '.pg-tbl td.pg-rnum { background: var(--bg-soft); color: var(--muted); font-size: 0.72rem; text-align: center; min-width: 34px; width: 34px; position: sticky; left: 0; z-index: 1; user-select: none; }',
    '.pg-cell { width: 100%; border: 0; background: transparent; color: var(--text); padding: 6px 7px; font-size: 0.8rem; outline: none; box-sizing: border-box; font-family: inherit; }',
    '.pg-cell.num { text-align: right; font-family: ui-monospace, Consolas, monospace; }',
    '.pg-cell.sel { background: var(--hover); box-shadow: inset 0 0 0 1.5px var(--accent); }',
    '.pg-cell.hdr { font-weight: 700; background: rgba(128,128,128,0.06); }',
    '.pg-box { border: 1px solid var(--border); border-radius: 10px; background: var(--bg); padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.pg-canvas-wrap { display: flex; justify-content: center; align-items: center; background: var(--panel); border: 1px solid var(--border); border-radius: 10px; padding: 10px; overflow: auto; }',
    '#pg-canvas { max-width: 100%; height: auto; display: block; border-radius: 6px; }',
    '.pg-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function colLetra(idx) {
    let s = '', n = idx + 1;
    while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); }
    return s;
  }

  function letraParaCol(str) {
    let n = 0;
    const up = String(str || '').toUpperCase();
    for (let i = 0; i < up.length; i++) n = n * 26 + (up.charCodeAt(i) - 64);
    return n - 1;
  }

  function parseNum(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : NaN;
    const s = String(v || '').trim().replace(/^R\$\s*/i, '').replace(/%$/, '').replace(/\s+/g, '');
    if (!s) return NaN;
    let norm = s;
    if (s.includes(',') && s.includes('.')) {
      norm = s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    } else if (s.includes(',')) {
      norm = s.replace(',', '.');
    }
    const n = Number(norm);
    return Number.isFinite(n) ? n : NaN;
  }

  function fmtVal(v) {
    if (typeof v === 'number') {
      if (!Number.isFinite(v)) return '#ERRO';
      return v.toLocaleString('pt-BR', { maximumFractionDigits: 4 });
    }
    return String(v === null || v === undefined ? '' : v);
  }

  function wsKey() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.workspace === 'bloqueado') return 'ws_default';
    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    return (ws && ws.id) ? String(ws.id) : 'ws_default';
  }

  // ---------- Avaliador Seguro de Fórmulas (Recursive Descent — zero eval/Function) ----------
  function avaliarCelula(grid, r, c, visitados) {
    const key = r + ':' + c;
    if (visitados.has(key)) return '#CICLO';
    const raw = (grid[r] && grid[r][c] !== undefined) ? String(grid[r][c]) : '';
    const tr = raw.trim();
    if (!tr.startsWith('=')) {
      const n = parseNum(tr);
      return Number.isFinite(n) && tr !== '' ? n : raw;
    }

    const nextVis = new Set(visitados);
    nextVis.add(key);

    const getValRef = (ref) => {
      const m = String(ref).toUpperCase().match(/^([A-Z]+)(\d+)$/);
      if (!m) return 0;
      const cc = letraParaCol(m[1]), rr = parseInt(m[2], 10) - 1;
      if (rr < 0 || cc < 0 || rr >= grid.length || !grid[rr] || cc >= grid[rr].length) return 0;
      const v = avaliarCelula(grid, rr, cc, nextVis);
      return typeof v === 'number' && Number.isFinite(v) ? v : (parseNum(v) || 0);
    };

    const expandirIntervalo = (aRef, bRef) => {
      const m1 = String(aRef).toUpperCase().match(/^([A-Z]+)(\d+)$/);
      const m2 = String(bRef).toUpperCase().match(/^([A-Z]+)(\d+)$/);
      if (!m1 || !m2) return [];
      const c1 = letraParaCol(m1[1]), r1 = parseInt(m1[2], 10) - 1;
      const c2 = letraParaCol(m2[1]), r2 = parseInt(m2[2], 10) - 1;
      const out = [];
      for (let rr = Math.min(r1, r2); rr <= Math.max(r1, r2); rr++) {
        for (let cc = Math.min(c1, c2); cc <= Math.max(c1, c2); cc++) {
          if (rr < 0 || cc < 0 || rr >= grid.length || !grid[rr] || cc >= grid[rr].length) continue;
          const v = avaliarCelula(grid, rr, cc, nextVis);
          const n = typeof v === 'number' ? v : parseNum(v);
          if (Number.isFinite(n)) out.push(n);
        }
      }
      return out;
    };

    try {
      let expr = tr.slice(1).trim();
      expr = expr.replace(/\b(SOMA|SUM|MEDIA|MÉDIA|AVG|MIN|MAX|CONT|COUNT)\s*\(([^()]+)\)/gi, (m, fn, argsStr) => {
        const nums = [];
        for (const p of argsStr.split(/[;,]+/)) {
          const item = p.trim();
          if (!item) continue;
          if (item.includes(':')) {
            const [a, b] = item.split(':');
            nums.push(...expandirIntervalo(a.trim(), b.trim()));
          } else if (/^[A-Za-z]+\d+$/.test(item)) {
            nums.push(getValRef(item));
          } else {
            const n = parseNum(item);
            if (Number.isFinite(n)) nums.push(n);
          }
        }
        const fUp = fn.toUpperCase();
        if (fUp === 'CONT' || fUp === 'COUNT') return String(nums.length);
        if (!nums.length) return '0';
        if (fUp === 'SOMA' || fUp === 'SUM') return String(nums.reduce((a, b) => a + b, 0));
        if (fUp === 'MEDIA' || fUp === 'MÉDIA' || fUp === 'AVG') return String(nums.reduce((a, b) => a + b, 0) / nums.length);
        if (fUp === 'MIN') return String(Math.min.apply(null, nums));
        if (fUp === 'MAX') return String(Math.max.apply(null, nums));
        return '0';
      });

      expr = expr.replace(/\b([A-Za-z]{1,2}\d+)\b/g, (m, ref) => String(getValRef(ref)));

      const res = avaliarAritmetica(expr);
      return Number.isFinite(res) ? res : '#ERRO';
    } catch (e) {
      return '#ERRO';
    }
  }

  function avaliarAritmetica(src) {
    const s = String(src || '').replace(/,/g, '.');
    const tokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if ((ch >= '0' && ch <= '9') || ch === '.') {
        let j = i;
        while (j < s.length && ((s[j] >= '0' && s[j] <= '9') || s[j] === '.')) j++;
        tokens.push({ t: 'num', v: Number(s.slice(i, j)) });
        i = j;
        continue;
      }
      if ('+-*/^()'.indexOf(ch) >= 0) { tokens.push({ t: 'op', v: ch }); i++; continue; }
      throw new Error('Token inválido');
    }
    let pos = 0;
    const peek = () => tokens[pos] || null;
    const next = () => tokens[pos++] || null;
    function parseAdd() {
      let l = parseMul();
      while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        const op = next().v; l = op === '+' ? l + parseMul() : l - parseMul();
      }
      return l;
    }
    function parseMul() {
      let l = parseUn();
      while (peek() && peek().t === 'op' && (peek().v === '*' || peek().v === '/')) {
        const op = next().v; const r = parseUn();
        if (op === '/' && r === 0) throw new Error('Div0');
        l = op === '*' ? l * r : l / r;
      }
      return l;
    }
    function parseUn() {
      if (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        const op = next().v; const v = parseUn(); return op === '-' ? -v : v;
      }
      return parsePow();
    }
    function parsePow() {
      let b = parsePrim();
      if (peek() && peek().t === 'op' && peek().v === '^') { next(); b = Math.pow(b, parseUn()); }
      return b;
    }
    function parsePrim() {
      const tk = peek();
      if (!tk) throw new Error('Incompleto');
      if (tk.t === 'num') { next(); return tk.v; }
      if (tk.t === 'op' && tk.v === '(') {
        next(); const v = parseAdd();
        if (!peek() || peek().v !== ')') throw new Error('Parêntese');
        next(); return v;
      }
      throw new Error('Sintaxe');
    }
    const r = parseAdd();
    if (pos < tokens.length) throw new Error('Extra');
    return r;
  }

  // ---------- Parsers: CSV e Tabela Markdown ----------
  function parseCSV(texto) {
    const linhas = String(texto || '').replace(/\r\n/g, '\n').split('\n').filter((l) => l.trim().length > 0);
    if (!linhas.length) return [];
    const sep = (linhas[0].split(';').length > linhas[0].split(',').length) ? ';' : ',';
    const out = [];
    for (const l of linhas) {
      const row = [];
      let cur = '', inQ = false;
      for (let i = 0; i < l.length; i++) {
        const c = l[i];
        if (c === '"') {
          if (inQ && l[i + 1] === '"') { cur += '"'; i++; }
          else inQ = !inQ;
        } else if (c === sep && !inQ) {
          row.push(cur.trim()); cur = '';
        } else {
          cur += c;
        }
      }
      row.push(cur.trim());
      out.push(row);
    }
    const maxCols = Math.max.apply(null, out.map((r) => r.length));
    return out.map((r) => { while (r.length < maxCols) r.push(''); return r; });
  }

  function extrairTabelaMarkdown(md) {
    const linhas = String(md || '').split(/\r?\n/);
    const rows = [];
    let dentro = false;
    for (const l of linhas) {
      const tr = l.trim();
      if (tr.startsWith('|') && tr.endsWith('|') && tr.length > 2) {
        dentro = true;
        const cells = tr.slice(1, -1).split('|').map((c) => c.trim());
        if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
        rows.push(cells);
      } else if (dentro && rows.length) {
        break;
      }
    }
    if (!rows.length) return [];
    const maxC = Math.max.apply(null, rows.map((r) => r.length));
    return rows.map((r) => { while (r.length < maxC) r.push(''); return r; });
  }

  // ---------- Estado ----------
  function gridPadrao() {
    return [
      ['Mês', 'Receita', 'Custo', 'Lucro'],
      ['Jan', '12000', '7500', '=B2-C2'],
      ['Fev', '14500', '8200', '=B3-C3'],
      ['Mar', '16200', '9100', '=B4-C4'],
      ['Abr', '15800', '8600', '=B5-C5'],
      ['Total', '=SOMA(B2:B5)', '=SOMA(C2:C5)', '=SOMA(D2:D5)'],
    ];
  }

  let grid = gridPadrao();
  let abaAtiva = 'planilha';
  let selR = 0, selC = 0;
  let carregado = false;

  let chartTipo = 'bar';
  let chartTitulo = 'Resumo dos Dados';
  let chartColRotulo = 0;
  let chartColValor = 1;
  let chartIgnorarTotal = true;

  async function carregarDados() {
    let salvo = null;
    if (store) {
      try { salvo = await store.get('grid:' + wsKey(), null); } catch (e) {}
    }
    if (!salvo) {
      try {
        const leg = JSON.parse(localStorage.getItem(LEGACY_LS) || 'null');
        if (Array.isArray(leg) && leg.length) salvo = leg;
      } catch (e) {}
    }
    if (Array.isArray(salvo) && salvo.length && Array.isArray(salvo[0])) {
      grid = salvo;
    } else {
      grid = gridPadrao();
    }
    carregado = true;
  }

  async function salvarDados() {
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') return;
    try { await store.set('grid:' + wsKey(), grid); } catch (e) {}
  }

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card pg-card">' +
      '<div class="pg-head">' +
        '<h3>📊 Planilhas &amp; Gráficos</h3>' +
        '<button type="button" class="btn-ui" id="pg-fechar">✕</button>' +
      '</div>' +
      '<div class="pg-tabs" id="pg-tabs">' +
        '<button type="button" class="chip ativo" data-tab="planilha">📋 Planilha &amp; Fórmulas</button>' +
        '<button type="button" class="chip" data-tab="grafico">📈 Gerador de Gráficos</button>' +
      '</div>' +
      '<div class="pg-body" id="pg-body"></div>' +
      '<div class="pg-foot">' +
        '<small id="pg-status" style="color:var(--muted); font-size:0.74rem;">Pronto</small>' +
        '<div class="pg-row" id="pg-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#pg-body');
  const statusEl = modal.querySelector('#pg-status');
  const footActs = modal.querySelector('#pg-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  function gerarMarkdownPlanilha() {
    const linhas = [];
    for (let r = 0; r < grid.length; r++) {
      const vals = grid[r].map((_, c) => fmtVal(avaliarCelula(grid, r, c, new Set())).replace(/\|/g, '\\|'));
      linhas.push('| ' + vals.join(' | ') + ' |');
      if (r === 0) linhas.push('| ' + vals.map(() => '---').join(' | ') + ' |');
    }
    return linhas.join('\n');
  }

  function gerarCSVPlanilha() {
    const reCsv = /[;"\n]/;
    return grid.map((row, r) => row.map((_, c) => {
      const v = fmtVal(avaliarCelula(grid, r, c, new Set()));
      return reCsv.test(v) ? ('"' + v.replace(/"/g, '""') + '"') : v;
    }).join(';')).join('\n');
  }

  // =========================================================================
  // ABA 1: PLANILHA & FÓRMULAS
  // =========================================================================
  function renderPlanilha() {
    footActs.innerHTML = '';
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    const acCsvs = (!perms || (perms.acervo === 'ler' && perms.workspace !== 'bloqueado')) && typeof SEI.listAcervo === 'function'
      ? SEI.listAcervo().filter((a) => a && (a.textoExtraido || '').trim() && (/\.csv$/i.test(a.nome || '') || a.tipo === 'texto'))
      : [];

    bodyEl.innerHTML =
      '<div class="pg-between">' +
        '<div class="pg-row">' +
          '<button type="button" id="pg-add-r" class="btn-sec">＋ Linha</button>' +
          '<button type="button" id="pg-add-c" class="btn-sec">＋ Coluna</button>' +
          '<button type="button" id="pg-del-r" class="btn-sec">− Linha</button>' +
          '<button type="button" id="pg-del-c" class="btn-sec">− Coluna</button>' +
          '<button type="button" id="pg-from-md" class="btn-sec" title="Importar tabela Markdown da nota aberta">📝 Da nota</button>' +
          '<button type="button" id="pg-imp-csv" class="btn-sec">⬆ CSV</button>' +
          '<input id="pg-file-csv" type="file" accept=".csv,.txt" hidden />' +
          (acCsvs.length ? '<select id="pg-ac-csv" class="pg-sel"><option value="">📂 Do Acervo (' + acCsvs.length + ')</option>' + acCsvs.map((a) => '<option value="' + esc(a.id) + '">' + esc(a.nome) + '</option>').join('') + '</select>' : '') +
        '</div>' +
        '<button type="button" id="pg-reset" class="btn-sec" title="Restaurar planilha exemplo">⟳ Exemplo</button>' +
      '</div>' +
      '<div class="pg-fx-bar">' +
        '<span class="pg-fx-ref" id="pg-fx-ref">' + colLetra(selC) + (selR + 1) + '</span>' +
        '<span style="color:var(--muted); font-size:0.78rem;">fx</span>' +
        '<input id="pg-fx-inp" class="pg-fx-inp" type="text" placeholder="Valor ou fórmula: =SOMA(B2:B5), =MEDIA(B2:B5), =B2-C2" />' +
      '</div>' +
      '<div class="pg-tbl-wrap"><table class="pg-tbl" id="pg-tbl"></table></div>';

    const tbl = bodyEl.querySelector('#pg-tbl');
    const fxRef = bodyEl.querySelector('#pg-fx-ref');
    const fxInp = bodyEl.querySelector('#pg-fx-inp');
    const cols = grid[0] ? grid[0].length : 1;

    function desenharGrade() {
      tbl.innerHTML = '';
      const thead = document.createElement('thead');
      const trH = document.createElement('tr');
      trH.innerHTML = '<th class="pg-rnum">#</th>' + Array.from({ length: cols }, (_, c) => '<th>' + colLetra(c) + '</th>').join('');
      thead.appendChild(trH);
      tbl.appendChild(thead);

      const tbody = document.createElement('tbody');
      for (let r = 0; r < grid.length; r++) {
        const tr = document.createElement('tr');
        const tdN = document.createElement('td');
        tdN.className = 'pg-rnum';
        tdN.textContent = String(r + 1);
        tr.appendChild(tdN);

        for (let c = 0; c < cols; c++) {
          const td = document.createElement('td');
          const inp = document.createElement('input');
          const valCalc = avaliarCelula(grid, r, c, new Set());
          const ehNum = typeof valCalc === 'number';
          inp.type = 'text';
          inp.className = 'pg-cell' + (ehNum ? ' num' : '') + (r === 0 ? ' hdr' : '') + (r === selR && c === selC ? ' sel' : '');
          inp.value = fmtVal(valCalc);
          inp.onfocus = () => {
            selR = r; selC = c;
            fxRef.textContent = colLetra(c) + (r + 1);
            fxInp.value = grid[r][c] || '';
            inp.value = grid[r][c] || '';
            tbl.querySelectorAll('.pg-cell.sel').forEach((el) => el.classList.remove('sel'));
            inp.classList.add('sel');
          };
          inp.oninput = () => {
            grid[r][c] = inp.value;
            fxInp.value = inp.value;
          };
          inp.onblur = async () => {
            grid[r][c] = inp.value;
            await salvarDados();
            desenharGrade();
          };
          inp.onkeydown = (e) => {
            if (e.key === 'Enter') { e.preventDefault(); inp.blur(); }
          };
          td.appendChild(inp);
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      tbl.appendChild(tbody);
      fxRef.textContent = colLetra(selC) + (selR + 1);
      fxInp.value = (grid[selR] && grid[selR][selC]) || '';
    }

    fxInp.onkeydown = async (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (grid[selR]) grid[selR][selC] = fxInp.value;
        await salvarDados();
        desenharGrade();
      }
    };

    bodyEl.querySelector('#pg-add-r').onclick = async () => { grid.push(Array(cols).fill('')); await salvarDados(); renderPlanilha(); };
    bodyEl.querySelector('#pg-add-c').onclick = async () => { for (const row of grid) row.push(''); await salvarDados(); renderPlanilha(); };
    bodyEl.querySelector('#pg-del-r').onclick = async () => { if (grid.length > 2) { grid.pop(); selR = Math.min(selR, grid.length - 1); await salvarDados(); renderPlanilha(); } };
    bodyEl.querySelector('#pg-del-c').onclick = async () => { if (cols > 2) { for (const row of grid) row.pop(); selC = Math.min(selC, cols - 2); await salvarDados(); renderPlanilha(); } };
    bodyEl.querySelector('#pg-reset').onclick = async () => { grid = gridPadrao(); selR = 0; selC = 0; await salvarDados(); renderPlanilha(); };

    bodyEl.querySelector('#pg-from-md').onclick = async () => {
      const n = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
      if (!n || !n.content) { setStatus('⚠️ Nenhuma nota aberta.'); return; }
      const parsed = extrairTabelaMarkdown(n.content);
      if (!parsed.length) { setStatus('⚠️ Nenhuma tabela Markdown encontrada na nota aberta.'); return; }
      grid = parsed; selR = 0; selC = 0;
      await salvarDados();
      renderPlanilha();
      setStatus('✓ Tabela importada da nota (' + grid.length + '×' + grid[0].length + ')!');
    };

    bodyEl.querySelector('#pg-imp-csv').onclick = () => bodyEl.querySelector('#pg-file-csv').click();
    bodyEl.querySelector('#pg-file-csv').onchange = (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = async () => {
        const parsed = parseCSV(String(r.result || ''));
        if (parsed.length) { grid = parsed; selR = 0; selC = 0; await salvarDados(); renderPlanilha(); setStatus('✓ CSV importado!'); }
      };
      r.readAsText(f);
      e.target.value = '';
    };

    const selAc = bodyEl.querySelector('#pg-ac-csv');
    if (selAc) {
      selAc.onchange = async () => {
        const it = acCsvs.find((x) => x.id === selAc.value);
        if (!it) return;
        const parsed = parseCSV(it.textoExtraido || '');
        if (parsed.length) { grid = parsed; selR = 0; selC = 0; await salvarDados(); renderPlanilha(); setStatus('✓ "' + it.nome + '" importado do Acervo!'); }
      };
    }

    const bCsv = document.createElement('button');
    bCsv.type = 'button'; bCsv.className = 'btn-sec'; bCsv.textContent = '⬇ Baixar CSV';
    bCsv.onclick = () => {
      const blob = new Blob([gerarCSVPlanilha()], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'sei-planilha.csv'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    };
    const bIns = document.createElement('button');
    bIns.type = 'button'; bIns.className = 'btn-primary'; bIns.textContent = '＋ Inserir tabela na nota';
    bIns.onclick = () => {
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + gerarMarkdownPlanilha() + '\n')) {
        SEI.notify('📊 Tabela inserida na nota!');
      }
    };
    footActs.append(bCsv, bIns);
    desenharGrade();
    setStatus('Planilha ' + grid.length + '×' + cols + ' · fórmulas: =SOMA, =MEDIA, =MIN, =MAX, =CONT');
  }

  // =========================================================================
  // ABA 2: GERADOR DE GRÁFICOS CANVAS (SINCRONIZADO COM A PLANILHA)
  // =========================================================================
  const PALETA = ['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#ef4444', '#eab308', '#06b6d4', '#ec4899', '#84cc16', '#6366f1'];

  function extrairSerieGrafico() {
    const labels = [], values = [];
    for (let r = 1; r < grid.length; r++) {
      const rawLbl = String(avaliarCelula(grid, r, chartColRotulo, new Set()) || '').trim();
      if (chartIgnorarTotal && /^total\b/i.test(rawLbl)) continue;
      const vCalc = avaliarCelula(grid, r, chartColValor, new Set());
      const num = typeof vCalc === 'number' ? vCalc : parseNum(vCalc);
      if (!Number.isFinite(num)) continue;
      labels.push(rawLbl || ('L' + (r + 1)));
      values.push(num);
    }
    return { labels, values };
  }

  function desenharGraficoCanvas(canvas) {
    const ctx = canvas.getContext('2d');
    const W = 680, H = 370;
    canvas.width = W; canvas.height = H;

    const escuro = document.documentElement.classList.contains('dark');
    const bgCol = escuro ? '#181825' : '#ffffff';
    const txtCol = escuro ? '#cdd6f4' : '#1f2430';
    const mutCol = escuro ? '#9399b2' : '#6b7280';
    const gridCol = escuro ? 'rgba(205,214,244,0.12)' : 'rgba(31,36,48,0.1)';

    ctx.fillStyle = bgCol;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = txtCol;
    ctx.font = 'bold 16px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(chartTitulo || 'Gráfico', W / 2, 28);

    const { labels, values } = extrairSerieGrafico();
    if (!values.length) {
      ctx.fillStyle = mutCol;
      ctx.font = '14px system-ui, sans-serif';
      ctx.fillText('Nenhum dado numérico encontrado na coluna selecionada.', W / 2, H / 2);
      return;
    }

    if (chartTipo === 'pie' || chartTipo === 'donut') {
      const posVals = values.map((v) => Math.max(0, v));
      const soma = posVals.reduce((a, b) => a + b, 0) || 1;
      const cx = W * 0.36, cy = H * 0.55, rad = Math.min(W, H) * 0.32;
      let ang = -Math.PI / 2;
      for (let i = 0; i < posVals.length; i++) {
        const slice = (posVals[i] / soma) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, rad, ang, ang + slice);
        ctx.closePath();
        ctx.fillStyle = PALETA[i % PALETA.length];
        ctx.fill();
        ang += slice;
      }
      if (chartTipo === 'donut') {
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.52, 0, Math.PI * 2);
        ctx.fillStyle = bgCol;
        ctx.fill();
        ctx.fillStyle = txtCol;
        ctx.font = 'bold 13px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(fmtVal(soma), cx, cy + 5);
      }
      ctx.textAlign = 'left';
      ctx.font = '12px system-ui, sans-serif';
      const lx = W * 0.66;
      for (let i = 0; i < Math.min(labels.length, 10); i++) {
        const ly = 68 + i * 26;
        ctx.fillStyle = PALETA[i % PALETA.length];
        ctx.fillRect(lx, ly - 10, 12, 12);
        ctx.fillStyle = txtCol;
        const pct = ((posVals[i] / soma) * 100).toFixed(1).replace('.', ',') + '%';
        ctx.fillText(labels[i].slice(0, 16) + ' (' + pct + ')', lx + 18, ly);
      }
      return;
    }

    const padL = 62, padR = 24, padT = 50, padB = 56;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const maxV = Math.max(0, Math.max.apply(null, values));
    const minV = Math.min(0, Math.min.apply(null, values));
    const span = (maxV - minV) || 1;
    const yOf = (v) => padT + plotH - ((v - minV) / span) * plotH;

    ctx.strokeStyle = gridCol;
    ctx.lineWidth = 1;
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillStyle = mutCol;
    ctx.textAlign = 'right';
    for (let k = 0; k <= 4; k++) {
      const val = minV + (span * k) / 4;
      const y = yOf(val);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
      ctx.fillText(fmtVal(val), padL - 7, y + 4);
    }

    const step = plotW / values.length;
    if (chartTipo === 'bar') {
      const barW = Math.max(12, Math.min(54, step * 0.62));
      const y0 = yOf(0);
      for (let i = 0; i < values.length; i++) {
        const x = padL + step * i + (step - barW) / 2;
        const y = yOf(values[i]);
        ctx.fillStyle = PALETA[i % PALETA.length];
        ctx.fillRect(x, Math.min(y, y0), barW, Math.max(2, Math.abs(y0 - y)));
        ctx.fillStyle = txtCol;
        ctx.font = 'bold 11px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(fmtVal(values[i]), x + barW / 2, Math.min(y, y0) - 5);
        ctx.fillStyle = mutCol;
        ctx.font = '11px system-ui, sans-serif';
        ctx.fillText(labels[i].slice(0, 10), x + barW / 2, H - padB + 18);
      }
    } else {
      ctx.strokeStyle = PALETA[0];
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < values.length; i++) {
        const x = padL + step * i + step / 2;
        const y = yOf(values[i]);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      for (let i = 0; i < values.length; i++) {
        const x = padL + step * i + step / 2;
        const y = yOf(values[i]);
        ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = PALETA[0]; ctx.fill();
        ctx.fillStyle = txtCol;
        ctx.font = 'bold 11px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(fmtVal(values[i]), x, y - 9);
        ctx.fillStyle = mutCol;
        ctx.font = '11px system-ui, sans-serif';
        ctx.fillText(labels[i].slice(0, 10), x, H - padB + 18);
      }
    }
  }

  function renderGrafico() {
    footActs.innerHTML = '';
    const cols = grid[0] ? grid[0].length : 1;
    if (chartColRotulo >= cols) chartColRotulo = 0;
    if (chartColValor >= cols) chartColValor = Math.min(1, cols - 1);

    const colOpts = (sel) => Array.from({ length: cols }, (_, c) => {
      const hdr = String(grid[0][c] || ('Col ' + colLetra(c)));
      return '<option value="' + c + '"' + (c === sel ? ' selected' : '') + '>' + colLetra(c) + ' — ' + esc(hdr) + '</option>';
    }).join('');

    bodyEl.innerHTML =
      '<div class="pg-box">' +
        '<div class="pg-row">' +
          '<input id="gr-tit" class="pg-inp" style="flex:1; min-width:140px;" value="' + esc(chartTitulo) + '" placeholder="Título do gráfico" />' +
          '<select id="gr-tipo" class="pg-sel">' +
            '<option value="bar"' + (chartTipo === 'bar' ? ' selected' : '') + '>📊 Barras</option>' +
            '<option value="line"' + (chartTipo === 'line' ? ' selected' : '') + '>📈 Linha</option>' +
            '<option value="pie"' + (chartTipo === 'pie' ? ' selected' : '') + '>🥧 Pizza</option>' +
            '<option value="donut"' + (chartTipo === 'donut' ? ' selected' : '') + '>🍩 Rosca</option>' +
          '</select>' +
        '</div>' +
        '<div class="pg-row">' +
          '<label style="font-size:0.75rem; color:var(--muted);">Rótulos: <select id="gr-cr" class="pg-sel">' + colOpts(chartColRotulo) + '</select></label>' +
          '<label style="font-size:0.75rem; color:var(--muted);">Valores: <select id="gr-cv" class="pg-sel">' + colOpts(chartColValor) + '</select></label>' +
          '<label class="check-row"><input id="gr-ig" type="checkbox"' + (chartIgnorarTotal ? ' checked' : '') + ' /> Ignorar linha "Total"</label>' +
        '</div>' +
      '</div>' +
      '<div class="pg-canvas-wrap"><canvas id="pg-canvas" width="680" height="370"></canvas></div>';

    const cv = bodyEl.querySelector('#pg-canvas');
    const redesenhar = () => desenharGraficoCanvas(cv);
    redesenhar();

    bodyEl.querySelector('#gr-tit').oninput = (e) => { chartTitulo = e.target.value; redesenhar(); };
    bodyEl.querySelector('#gr-tipo').onchange = (e) => { chartTipo = e.target.value; redesenhar(); };
    bodyEl.querySelector('#gr-cr').onchange = (e) => { chartColRotulo = Number(e.target.value) || 0; redesenhar(); };
    bodyEl.querySelector('#gr-cv').onchange = (e) => { chartColValor = Number(e.target.value) || 0; redesenhar(); };
    bodyEl.querySelector('#gr-ig').onchange = (e) => { chartIgnorarTotal = e.target.checked; redesenhar(); };

    const bPng = document.createElement('button');
    bPng.type = 'button'; bPng.className = 'btn-sec'; bPng.textContent = '⬇ Baixar PNG';
    bPng.onclick = () => {
      const a = document.createElement('a');
      a.href = cv.toDataURL('image/png');
      a.download = 'sei-grafico.png';
      a.click();
    };
    const bIns = document.createElement('button');
    bIns.type = 'button'; bIns.className = 'btn-primary'; bIns.textContent = '🖼️ Inserir gráfico na nota';
    bIns.onclick = () => {
      const dataUrl = cv.toDataURL('image/webp', 0.88);
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n![' + (chartTitulo || 'Gráfico') + '](' + dataUrl + ')\n')) {
        SEI.notify('📈 Gráfico inserido na nota!');
        modal.hidden = true;
      }
    };
    footActs.append(bPng, bIns);
    setStatus('Gráfico sincronizado em tempo real com a aba Planilha');
  }

  // ---------- Navegação e Ciclo de Vida ----------
  function renderAbaAtiva() {
    modal.querySelectorAll('#pg-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'planilha') renderPlanilha();
    else renderGrafico();
  }

  modal.querySelector('#pg-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    renderAbaAtiva();
  };
  modal.querySelector('#pg-fechar').onclick = () => { modal.hidden = true; };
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
      icon: '📊',
      label: 'Planilhas & Gráficos',
      title: 'Abrir Planilhas com Fórmulas & Gerador de Gráficos',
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
