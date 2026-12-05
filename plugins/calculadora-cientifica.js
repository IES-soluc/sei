// @nome: Calculadora Científica
// @versao: 1.0
// @icone: 🧮
// @categoria: Utilitários
// @descricao: Calculadora científica completa (DEG/RAD, trigonometria, log, potências, fatorial, histórico e botão para inserir o resultado direto na nota).

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-calc-modal';
  const STYLE_ID = 'sei-plg-calc-style';

  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '#' + MODAL_ID + ' .calc-card { max-width: 380px; padding: 14px; gap: 9px; }',
      '.calc-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }',
      '.calc-top h3 { margin: 0; font-size: 0.96rem; }',
      '.calc-display {',
      '  background: var(--bg); border: 1px solid var(--border); border-radius: 10px;',
      '  padding: 10px 12px; display: flex; flex-direction: column; gap: 4px;',
      '}',
      '.calc-expr-inp {',
      '  width: 100%; border: 0; background: none; color: var(--muted);',
      '  font-family: ui-monospace, Consolas, monospace; font-size: 0.92rem; text-align: right; outline: none;',
      '}',
      '.calc-res {',
      '  font-family: ui-monospace, Consolas, monospace; font-size: 1.45rem; font-weight: 700;',
      '  text-align: right; color: var(--text); word-break: break-all; min-height: 1.5em;',
      '}',
      '.calc-res.err { color: var(--danger); font-size: 0.92rem; }',
      '.calc-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }',
      '.calc-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; }',
      '.calc-k {',
      '  padding: 9px 4px; border: 1px solid var(--border); border-radius: 8px;',
      '  background: var(--bg); color: var(--text); font-size: 0.84rem; font-weight: 600;',
      '  cursor: pointer; text-align: center; user-select: none;',
      '}',
      '.calc-k:hover { border-color: var(--accent); color: var(--accent); }',
      '.calc-k:active { transform: scale(0.96); }',
      '.calc-k.fn { background: var(--bg-soft); font-size: 0.76rem; color: var(--muted); }',
      '.calc-k.op { color: var(--accent); background: var(--hover); }',
      '.calc-k.eq { background: var(--accent); color: var(--accent-contrast); border-color: var(--accent); }',
      '.calc-k.clr { color: var(--danger); }',
      '.calc-hist {',
      '  max-height: 82px; overflow-y: auto; display: flex; flex-direction: column; gap: 3px;',
      '  border-top: 1px solid var(--border); padding-top: 6px;',
      '}',
      '.calc-hist:empty { display: none; }',
      '.calc-h-item {',
      '  text-align: right; border: 0; background: none; color: var(--muted);',
      '  font-family: ui-monospace, Consolas, monospace; font-size: 0.74rem;',
      '  cursor: pointer; padding: 2px 4px; border-radius: 5px;',
      '}',
      '.calc-h-item:hover { background: var(--hover); color: var(--accent); }',
    ].join('\n');
    document.head.appendChild(st);
  }

  let modoDeg = true;
  let ultimoAns = 0;
  let ultimaConta = '';
  let ultimoTextoRes = '';
  const historico = [];

  function fatorial(n) {
    if (!Number.isFinite(n) || n < 0 || Math.floor(n) !== n) throw new Error('Fatorial exige inteiro ≥ 0');
    if (n > 170) throw new Error('Valor muito grande');
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }

  function avaliarExpressao(bruta) {
    let s = String(bruta || '').trim();
    if (!s) return '';

    s = s
      .replace(/,/g, '.')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, 'PI')
      .replace(/√\(/g, 'sqrt(')
      .replace(/√(\d+(?:\.\d+)?)/g, 'sqrt($1)')
      .replace(/\bAns\b/gi, '(' + String(ultimoAns) + ')');

    s = s.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');

    s = s
      .replace(/(\d|\))(?=\(|PI\b|sin|cos|tan|asin|acos|atan|sqrt|log|ln|abs)/gi, '$1*')
      .replace(/(\d|\))e(?![0-9+\-])/g, '$1*e')
      .replace(/(PI|\be)(?=\d|\()/g, '$1*');

    let guard = 0;
    while (s.includes('!') && guard++ < 20) {
      const antes = s;
      s = s.replace(/(\d+(?:\.\d+)?|\([^()]+\))!/g, 'fact($1)');
      if (s === antes) break;
    }

    s = s.replace(/\^/g, '**');

    const apenasTokens = s.replace(/\b(asin|acos|atan|sin|cos|tan|sqrt|log|ln|abs|fact|PI|e)\b/g, '');
    if (/[^0-9+\-*/().,\seE]/.test(apenasTokens)) {
      throw new Error('Expressão inválida');
    }

    const toRad = (x) => (modoDeg ? (x * Math.PI) / 180 : x);
    const fromRad = (x) => (modoDeg ? (x * 180) / Math.PI : x);

    const ctx = {
      sin: (x) => Math.sin(toRad(x)),
      cos: (x) => Math.cos(toRad(x)),
      tan: (x) => Math.tan(toRad(x)),
      asin: (x) => fromRad(Math.asin(x)),
      acos: (x) => fromRad(Math.acos(x)),
      atan: (x) => fromRad(Math.atan(x)),
      sqrt: (x) => Math.sqrt(x),
      log: (x) => Math.log10(x),
      ln: (x) => Math.log(x),
      abs: (x) => Math.abs(x),
      fact: fatorial,
      PI: Math.PI,
      e: Math.E,
    };

    const nomes = Object.keys(ctx);
    const vals = nomes.map((k) => ctx[k]);
    const fn = new Function(...nomes, '"use strict"; return (' + s + ');');
    const res = fn(...vals);
    if (typeof res !== 'number' || Number.isNaN(res)) throw new Error('Resultado indefinido');
    if (!Number.isFinite(res)) throw new Error('Infinito / divisão por zero');

    return Math.abs(res) < 1e-12 ? 0 : Number(res.toPrecision(12));
  }

  function formatarNumero(n) {
    if (typeof n !== 'number') return String(n);
    if (Math.abs(n) >= 1e12 || (n !== 0 && Math.abs(n) < 1e-7)) return n.toExponential(6).replace(/\.?0+e/, 'e');
    return String(n);
  }

  let modal = document.getElementById(MODAL_ID);
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card calc-card">' +
      '<div class="calc-top">' +
        '<h3>🧮 Calculadora Científica</h3>' +
        '<div style="display:flex; gap:5px; align-items:center;">' +
          '<button type="button" id="calc-deg-btn" class="chip ativo" title="Alternar Graus / Radianos">DEG</button>' +
          '<button type="button" id="calc-close-btn" class="btn-ui">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="calc-display">' +
        '<input id="calc-expr" class="calc-expr-inp" type="text" placeholder="Ex.: sin(30) + 2^3" autocomplete="off" />' +
        '<div id="calc-res" class="calc-res">0</div>' +
      '</div>' +
      '<div class="calc-bar">' +
        '<button type="button" id="calc-ins-res" class="btn-sec" style="flex:1; font-size:0.75rem;">📎 Inserir resultado</button>' +
        '<button type="button" id="calc-ins-conta" class="btn-sec" style="flex:1; font-size:0.75rem;">📝 Inserir conta</button>' +
      '</div>' +
      '<div id="calc-grid" class="calc-grid"></div>' +
      '<div id="calc-hist" class="calc-hist"></div>' +
    '</div>';
  document.body.appendChild(modal);

  const exprEl = modal.querySelector('#calc-expr');
  const resEl = modal.querySelector('#calc-res');
  const degBtn = modal.querySelector('#calc-deg-btn');
  const histEl = modal.querySelector('#calc-hist');
  const gridEl = modal.querySelector('#calc-grid');

  const teclas = [
    ['sin', 'sin(', 'fn'], ['cos', 'cos(', 'fn'], ['tan', 'tan(', 'fn'], ['π', 'π', 'fn'], ['e', 'e', 'fn'],
    ['asin', 'asin(', 'fn'], ['acos', 'acos(', 'fn'], ['atan', 'atan(', 'fn'], ['ln', 'ln(', 'fn'], ['log', 'log(', 'fn'],
    ['√', '√(', 'fn'], ['x²', '^2', 'fn'], ['xʸ', '^', 'fn'], ['x!', '!', 'fn'], ['1/x', '1/(', 'fn'],
    ['(', '(', 'fn'], [')', ')', 'fn'], ['%', '%', 'fn'], ['⌫', 'BKSP', 'clr'], ['C', 'CLR', 'clr'],
    ['7', '7', ''], ['8', '8', ''], ['9', '9', ''], ['÷', '÷', 'op'], ['Ans', 'Ans', 'fn'],
    ['4', '4', ''], ['5', '5', ''], ['6', '6', ''], ['×', '×', 'op'], ['|x|', 'abs(', 'fn'],
    ['1', '1', ''], ['2', '2', ''], ['3', '3', ''], ['−', '-', 'op'], ['±', 'NEG', 'fn'],
    ['0', '0', ''], ['.', '.', ''], ['00', '00', ''], ['+', '+', 'op'], ['=', 'EVAL', 'eq'],
  ];

  function renderHistorico() {
    histEl.innerHTML = '';
    for (const item of historico.slice(0, 8)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'calc-h-item';
      b.textContent = item.expr + ' = ' + item.res;
      b.onclick = () => {
        exprEl.value = item.expr;
        resEl.classList.remove('err');
        resEl.textContent = item.res;
        ultimaConta = item.expr;
        ultimoTextoRes = item.res;
      };
      histEl.appendChild(b);
    }
  }

  function calcularAgora() {
    const raw = exprEl.value.trim();
    if (!raw) {
      resEl.classList.remove('err');
      resEl.textContent = '0';
      return;
    }
    try {
      const val = avaliarExpressao(raw);
      const txt = formatarNumero(val);
      ultimoAns = val;
      ultimaConta = raw;
      ultimoTextoRes = txt;
      resEl.classList.remove('err');
      resEl.textContent = txt;
      historico.unshift({ expr: raw, res: txt });
      if (historico.length > 20) historico.pop();
      renderHistorico();
    } catch (e) {
      resEl.classList.add('err');
      resEl.textContent = '⚠️ ' + ((e && e.message) || 'Erro');
    }
  }

  for (const [rotulo, acao, classe] of teclas) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'calc-k' + (classe ? ' ' + classe : '');
    b.textContent = rotulo;
    b.onclick = () => {
      if (acao === 'CLR') {
        exprEl.value = '';
        resEl.classList.remove('err');
        resEl.textContent = '0';
        ultimaConta = '';
        ultimoTextoRes = '';
        return;
      }
      if (acao === 'BKSP') { exprEl.value = exprEl.value.slice(0, -1); return; }
      if (acao === 'NEG') {
        const v = exprEl.value.trim();
        exprEl.value = v.startsWith('-') ? v.slice(1) : '-' + v;
        return;
      }
      if (acao === 'EVAL') { calcularAgora(); return; }
      exprEl.value += acao;
    };
    gridEl.appendChild(b);
  }

  degBtn.onclick = () => {
    modoDeg = !modoDeg;
    degBtn.textContent = modoDeg ? 'DEG' : 'RAD';
    if (exprEl.value.trim()) calcularAgora();
  };

  modal.querySelector('#calc-close-btn').onclick = () => { modal.hidden = true; };
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });

  modal.querySelector('#calc-ins-res').onclick = () => {
    if (!ultimoTextoRes && exprEl.value.trim()) calcularAgora();
    if (!ultimoTextoRes) return;
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote(ultimoTextoRes);
      modal.hidden = true;
    }
  };

  modal.querySelector('#calc-ins-conta').onclick = () => {
    if (!ultimoTextoRes && exprEl.value.trim()) calcularAgora();
    if (!ultimoTextoRes) return;
    const linha = (ultimaConta || exprEl.value.trim()) + ' = ' + ultimoTextoRes;
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote(linha);
      modal.hidden = true;
    }
  };

  const onKey = (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.stopPropagation(); modal.hidden = true; }
    else if (e.key === 'Enter') { e.preventDefault(); calcularAgora(); }
  };
  document.addEventListener('keydown', onKey);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'calc-cientifica',
      icon: '🧮',
      label: 'Calculadora Científica',
      onClick: () => {
        modal.hidden = !modal.hidden;
        if (!modal.hidden) setTimeout(() => exprEl.focus(), 40);
      },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      document.removeEventListener('keydown', onKey);
      if (modal && modal.parentNode) modal.remove();
      const s = document.getElementById(STYLE_ID);
      if (s) s.remove();
    });
  }
})();
