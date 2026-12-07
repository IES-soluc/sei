// @nome: Calculadora & Conversor Pro
// @versao: 2.0
// @icone: 🧮
// @categoria: Utilitários
// @descricao: Suíte completa offline em 6 abas: Científica (Ans/Memória/Histórico), Financeira (Juros, Price vs. SAC, Markup/Margem, VPL/TIR), Conversor (Urbano, Rural/Agro, Temp, Pressão, Dados, Potência), Datas/Prazos, Estatística e Proporções/Dosagem.
// @permissoes: notas=atual, acervo=bloqueado, workspace=bloqueado, ia=off, busca=bloqueada, armazenamento=512kb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-calcpro-modal';
  const STYLE_ID = 'sei-plg-calcpro-style';
  const TOOL_ID = 'calculadora-pro';
  const MAX_HIST = 25;

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('calcpro:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .cp-card { max-width: 660px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .cp-card > * { flex-shrink: 0; }',
    '.cp-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.cp-head h3 { margin: 0; font-size: 0.98rem; }',
    '.cp-tabs { display: flex; gap: 5px; overflow-x: auto; scrollbar-width: none; padding-bottom: 4px; border-bottom: 1px solid var(--border); }',
    '.cp-tabs::-webkit-scrollbar { display: none; }',
    '.cp-tabs .chip { flex-shrink: 0; padding: 5px 10px; font-size: 0.76rem; }',
    '#' + MODAL_ID + ' .cp-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding-right: 2px; }',
    '.cp-subtabs { display: flex; gap: 5px; flex-wrap: wrap; }',
    '.cp-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }',
    '.cp-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }',
    '.cp-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; }',
    '.cp-field label { font-size: 0.73rem; color: var(--muted); font-weight: 600; }',
    '.cp-field input, .cp-field select, .cp-field textarea { width: 100%; min-width: 0; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.84rem; }',
    '.cp-field input:focus, .cp-field select:focus, .cp-field textarea:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.cp-box { border: 1px solid var(--border); border-radius: 10px; background: var(--bg); padding: 10px 11px; display: flex; flex-direction: column; gap: 6px; }',
    '.cp-res-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }',
    '.cp-kpi { border: 1px solid var(--border); border-radius: 8px; background: var(--panel); padding: 7px 9px; display: flex; flex-direction: column; gap: 2px; min-width: 0; }',
    '.cp-kpi small { font-size: 0.7rem; color: var(--muted); }',
    '.cp-kpi strong { font-size: 0.92rem; color: var(--text); word-break: break-word; }',
    '.cp-kpi.destaque { border-color: var(--accent); background: var(--hover); }',
    '.cp-kpi.destaque strong { color: var(--accent); }',
    '.cp-kpi.ok strong { color: var(--ok); }',
    '.cp-kpi.warn strong { color: var(--warn); }',
    '.cp-sci-disp { border: 1px solid var(--border); border-radius: 10px; background: var(--bg); padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; }',
    '.cp-sci-meta { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; font-size: 0.72rem; color: var(--muted); }',
    '.cp-sci-expr { width: 100%; border: 0; background: transparent; color: var(--text); font-family: ui-monospace, Consolas, monospace; font-size: 1.05rem; text-align: right; outline: none; padding: 2px 0; }',
    '.cp-sci-out { font-family: ui-monospace, Consolas, monospace; font-size: 1.32rem; font-weight: 700; text-align: right; color: var(--accent); min-height: 1.5em; word-break: break-all; }',
    '.cp-keys { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 5px; }',
    '.cp-key { border: 1px solid var(--border); background: var(--panel); color: var(--text); border-radius: 8px; padding: 9px 4px; font-size: 0.82rem; font-weight: 600; cursor: pointer; text-align: center; user-select: none; }',
    '.cp-key:hover { border-color: var(--accent); color: var(--accent); }',
    '.cp-key.fn { background: var(--bg-soft); font-size: 0.76rem; color: var(--muted); }',
    '.cp-key.op { background: var(--hover); color: var(--accent); border-color: var(--accent); }',
    '.cp-key.eq { background: var(--accent); color: var(--accent-contrast); border-color: var(--accent); }',
    '.cp-key.clr { color: var(--danger); }',
    '.cp-hist { display: flex; flex-direction: column; gap: 4px; max-height: 120px; overflow-y: auto; }',
    '.cp-hist-item { display: flex; justify-content: space-between; gap: 8px; border: 1px solid var(--border); background: var(--panel); border-radius: 7px; padding: 5px 8px; font-size: 0.76rem; cursor: pointer; text-align: left; width: 100%; font-family: ui-monospace, Consolas, monospace; }',
    '.cp-hist-item:hover { border-color: var(--accent); color: var(--accent); }',
    '.cp-tbl { width: 100%; border-collapse: collapse; font-size: 0.78rem; }',
    '.cp-tbl th, .cp-tbl td { border-bottom: 1px solid var(--border); padding: 6px 7px; text-align: left; }',
    '.cp-tbl th { background: var(--bg-soft); color: var(--muted); font-weight: 600; }',
    '.cp-tbl td.num, .cp-tbl th.num { text-align: right; font-family: ui-monospace, Consolas, monospace; }',
    '.cp-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.cp-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '@media (max-width: 560px) { .cp-grid-2, .cp-grid-3, .cp-res-grid { grid-template-columns: minmax(0, 1fr); } .cp-key { padding: 10px 2px; font-size: 0.78rem; } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Utilitários ----------
  function parseNum(v, fallback) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : (fallback || 0);
    const s = String(v || '').trim().replace(/\s+/g, '');
    if (!s) return fallback || 0;
    let norm = s;
    if (s.includes(',') && s.includes('.')) {
      norm = s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    } else if (s.includes(',')) {
      norm = s.replace(',', '.');
    }
    const n = Number(norm);
    return Number.isFinite(n) ? n : (fallback || 0);
  }

  function fmtNum(n, maxDec) {
    if (!Number.isFinite(n)) return '—';
    const d = typeof maxDec === 'number' ? maxDec : 6;
    const abs = Math.abs(n);
    if (abs !== 0 && (abs >= 1e12 || abs < 1e-6)) return n.toExponential(4).replace('.', ',');
    return n.toLocaleString('pt-BR', { maximumFractionDigits: d });
  }

  function fmtBRL(n) {
    if (!Number.isFinite(n)) return '—';
    return 'R$ ' + n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtPct(n, dec) {
    if (!Number.isFinite(n)) return '—';
    const d = typeof dec === 'number' ? dec : 2;
    return n.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d }) + '%';
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function inserirNaNota(texto) {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas === 'bloqueado') {
      SEI.notify('🔒 Libere permissão de Notas (Só nota aberta) no botão 🔒 deste plugin.');
      return;
    }
    if (typeof SEI.insertInNote === 'function' && SEI.insertInNote(texto)) {
      SEI.notify('🧮 Resultado inserido na nota!');
    }
  }

  // ---------- Avaliador Matemático Seguro (Recursive Descent — zero eval/Function) ----------
  function fatorial(n) {
    if (!Number.isFinite(n) || n < 0 || n > 170 || Math.floor(n) !== n) {
      throw new Error('Fatorial exige inteiro entre 0 e 170');
    }
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }

  function avaliarExpressao(rawExpr, { modoGraus, ans }) {
    const src = String(rawExpr || '')
      .replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-')
      .replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/,/g, '.');

    const tokens = [];
    let i = 0;
    const len = src.length;
    while (i < len) {
      const ch = src[i];
      if (/\s/.test(ch)) { i++; continue; }
      if ((ch >= '0' && ch <= '9') || ch === '.') {
        let j = i;
        while (j < len && ((src[j] >= '0' && src[j] <= '9') || src[j] === '.')) j++;
        if (j < len && (src[j] === 'e' || src[j] === 'E')) {
          const nxt = src[j + 1] || '', nxt2 = src[j + 2] || '';
          if ((nxt >= '0' && nxt <= '9') || ((nxt === '+' || nxt === '-') && nxt2 >= '0' && nxt2 <= '9')) {
            j++;
            if (src[j] === '+' || src[j] === '-') j++;
            while (j < len && src[j] >= '0' && src[j] <= '9') j++;
          }
        }
        const num = Number(src.slice(i, j));
        if (!Number.isFinite(num)) throw new Error('Número inválido');
        tokens.push({ t: 'num', v: num });
        i = j;
        continue;
      }
      if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
        let j = i;
        while (j < len && ((src[j] >= 'a' && src[j] <= 'z') || (src[j] >= 'A' && src[j] <= 'Z') || (src[j] >= '0' && src[j] <= '9'))) j++;
        tokens.push({ t: 'id', v: src.slice(i, j).toLowerCase() });
        i = j;
        continue;
      }
      if ('+-*/^()%!'.indexOf(ch) >= 0) { tokens.push({ t: 'op', v: ch }); i++; continue; }
      throw new Error('Caractere não suportado: ' + ch);
    }
    if (!tokens.length) throw new Error('Expressão vazia');

    const expTokens = [];
    const ehValorFim = (tk) => tk.t === 'num' || (tk.t === 'op' && (tk.v === ')' || tk.v === '!' || tk.v === '%')) || (tk.t === 'id' && (tk.v === 'pi' || tk.v === 'e' || tk.v === 'ans'));
    const ehValorIni = (tk) => tk.t === 'num' || tk.t === 'id' || (tk.t === 'op' && tk.v === '(');
    for (let k = 0; k < tokens.length; k++) {
      if (k > 0 && ehValorFim(tokens[k - 1]) && ehValorIni(tokens[k])) expTokens.push({ t: 'op', v: '*' });
      expTokens.push(tokens[k]);
    }

    let pos = 0;
    const peek = () => expTokens[pos] || null;
    const next = () => expTokens[pos++] || null;
    const toRad = (x) => (modoGraus ? (x * Math.PI) / 180 : x);
    const fromRad = (x) => (modoGraus ? (x * 180) / Math.PI : x);

    const FUNCS = {
      sin: (x) => Math.sin(toRad(x)), cos: (x) => Math.cos(toRad(x)), tan: (x) => Math.tan(toRad(x)),
      asin: (x) => fromRad(Math.asin(x)), acos: (x) => fromRad(Math.acos(x)), atan: (x) => fromRad(Math.atan(x)),
      sqrt: (x) => Math.sqrt(x), cbrt: (x) => Math.cbrt(x), log: (x) => Math.log10(x),
      ln: (x) => Math.log(x), abs: (x) => Math.abs(x), exp: (x) => Math.exp(x), inv: (x) => 1 / x,
    };

    function parseAddSub() {
      let left = parseMulDiv();
      while (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        const op = next().v;
        const right = parseMulDiv();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseMulDiv() {
      let left = parseUnary();
      while (peek() && peek().t === 'op' && (peek().v === '*' || peek().v === '/')) {
        const op = next().v;
        const right = parseUnary();
        if (op === '/' && right === 0) throw new Error('Divisão por zero');
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().t === 'op' && (peek().v === '+' || peek().v === '-')) {
        const op = next().v;
        const val = parseUnary();
        return op === '-' ? -val : val;
      }
      return parsePow();
    }

    function parsePow() {
      let base = parsePostfix();
      if (peek() && peek().t === 'op' && peek().v === '^') {
        next();
        base = Math.pow(base, parseUnary());
      }
      return base;
    }

    function parsePostfix() {
      let val = parsePrimary();
      while (peek() && peek().t === 'op' && (peek().v === '!' || peek().v === '%')) {
        const op = next().v;
        val = op === '!' ? fatorial(val) : val / 100;
      }
      return val;
    }

    function parsePrimary() {
      const tk = peek();
      if (!tk) throw new Error('Expressão incompleta');
      if (tk.t === 'num') { next(); return tk.v; }
      if (tk.t === 'op' && tk.v === '(') {
        next();
        const val = parseAddSub();
        if (!peek() || peek().t !== 'op' || peek().v !== ')') throw new Error('Parêntese não fechado');
        next();
        return val;
      }
      if (tk.t === 'id') {
        next();
        if (tk.v === 'pi') return Math.PI;
        if (tk.v === 'e') return Math.E;
        if (tk.v === 'ans') return Number.isFinite(ans) ? ans : 0;
        if (FUNCS[tk.v]) {
          let arg;
          if (peek() && peek().t === 'op' && peek().v === '(') {
            next();
            arg = parseAddSub();
            if (!peek() || peek().t !== 'op' || peek().v !== ')') throw new Error('Parêntese não fechado em ' + tk.v);
            next();
          } else {
            arg = parseUnary();
          }
          return FUNCS[tk.v](arg);
        }
        throw new Error('Função desconhecida: ' + tk.v);
      }
      throw new Error('Token inesperado: ' + tk.v);
    }

    const res = parseAddSub();
    if (pos < expTokens.length) throw new Error('Sintaxe inválida próximo a "' + expTokens[pos].v + '"');
    if (!Number.isFinite(res)) throw new Error('Resultado indefinido');
    return Math.abs(res) < 1e-14 ? 0 : res;
  }

  // ---------- Catálogo de Unidades (9 Categorias) ----------
  const UNIDADES = {
    area: {
      nome: 'Área (Urbana e Rural)',
      itens: [
        { id: 'm2', nome: 'Metro quadrado (m²)', f: 1 },
        { id: 'tar', nome: 'Tarefa baiana (4.356 m²)', f: 4356 },
        { id: 'ha', nome: 'Hectare (ha)', f: 10000 },
        { id: 'alqp', nome: 'Alqueire Paulista (2,42 ha)', f: 24200 },
        { id: 'alqn', nome: 'Alqueire do Norte (2,7225 ha)', f: 27225 },
        { id: 'alqm', nome: 'Alqueire Mineiro / GO (4,84 ha)', f: 48400 },
        { id: 'alqb', nome: 'Alqueire Baiano (9,68 ha)', f: 96800 },
        { id: 'acre', nome: 'Acre (ac)', f: 4046.8564224 },
        { id: 'km2', nome: 'Quilômetro quadrado (km²)', f: 1000000 },
      ],
    },
    massa: {
      nome: 'Massa / Peso (Agro e Geral)',
      itens: [
        { id: 'mg', nome: 'Miligrama (mg)', f: 0.000001 },
        { id: 'g', nome: 'Grama (g)', f: 0.001 },
        { id: 'kg', nome: 'Quilograma (kg)', f: 1 },
        { id: 'arr', nome: 'Arroba (@ 15 kg)', f: 15 },
        { id: 'sc', nome: 'Saca (60 kg)', f: 60 },
        { id: 't', nome: 'Tonelada (t)', f: 1000 },
        { id: 'lb', nome: 'Libra (lb)', f: 0.45359237 },
        { id: 'oz', nome: 'Onça (oz)', f: 0.0283495231 },
      ],
    },
    comp: {
      nome: 'Comprimento',
      itens: [
        { id: 'mm', nome: 'Milímetro (mm)', f: 0.001 },
        { id: 'cm', nome: 'Centímetro (cm)', f: 0.01 },
        { id: 'm', nome: 'Metro (m)', f: 1 },
        { id: 'km', nome: 'Quilômetro (km)', f: 1000 },
        { id: 'in', nome: 'Polegada (in)', f: 0.0254 },
        { id: 'ft', nome: 'Pé (ft)', f: 0.3048 },
        { id: 'yd', nome: 'Jarda (yd)', f: 0.9144 },
        { id: 'mi', nome: 'Milha (mi)', f: 1609.344 },
      ],
    },
    vol: {
      nome: 'Volume',
      itens: [
        { id: 'ml', nome: 'Mililitro (mL)', f: 0.001 },
        { id: 'l', nome: 'Litro (L)', f: 1 },
        { id: 'm3', nome: 'Metro cúbico (m³)', f: 1000 },
        { id: 'gal', nome: 'Galão US (gal)', f: 3.785411784 },
        { id: 'floz', nome: 'Onça fluida US (fl oz)', f: 0.0295735296 },
      ],
    },
    temp: {
      nome: 'Temperatura',
      especial: true,
      itens: [
        { id: 'c', nome: 'Celsius (°C)' },
        { id: 'f', nome: 'Fahrenheit (°F)' },
        { id: 'k', nome: 'Kelvin (K)' },
      ],
    },
    vel: {
      nome: 'Velocidade',
      itens: [
        { id: 'ms', nome: 'Metros por segundo (m/s)', f: 1 },
        { id: 'kmh', nome: 'Quilômetros por hora (km/h)', f: 1 / 3.6 },
        { id: 'mph', nome: 'Milhas por hora (mph)', f: 0.44704 },
        { id: 'kt', nome: 'Nós (kt)', f: 0.514444444 },
      ],
    },
    press: {
      nome: 'Pressão',
      itens: [
        { id: 'pa', nome: 'Pascal (Pa)', f: 1 },
        { id: 'kpa', nome: 'Quilopascal (kPa)', f: 1000 },
        { id: 'bar', nome: 'Bar (bar)', f: 100000 },
        { id: 'psi', nome: 'PSI (lbf/pol²)', f: 6894.757293 },
        { id: 'atm', nome: 'Atmosfera (atm)', f: 101325 },
      ],
    },
    dados: {
      nome: 'Armazenamento Digital',
      itens: [
        { id: 'b', nome: 'Byte (B)', f: 1 },
        { id: 'kb', nome: 'Quilobyte (KB)', f: 1024 },
        { id: 'mb', nome: 'Megabyte (MB)', f: 1048576 },
        { id: 'gb', nome: 'Gigabyte (GB)', f: 1073741824 },
        { id: 'tb', nome: 'Terabyte (TB)', f: 1099511627776 },
      ],
    },
    pot: {
      nome: 'Potência / Energia',
      itens: [
        { id: 'w', nome: 'Watt (W)', f: 1 },
        { id: 'kw', nome: 'Quilowatt (kW)', f: 1000 },
        { id: 'mw', nome: 'Megawatt (MW)', f: 1000000 },
        { id: 'cv', nome: 'Cavalo-vapor (CV)', f: 735.49875 },
        { id: 'hp', nome: 'Horsepower (HP)', f: 745.699872 },
      ],
    },
  };

  function converterUnidade(catKey, val, deId, paraId) {
    const cat = UNIDADES[catKey];
    if (!cat) return NaN;
    if (cat.especial && catKey === 'temp') {
      let c = val;
      if (deId === 'f') c = (val - 32) * (5 / 9);
      else if (deId === 'k') c = val - 273.15;
      if (paraId === 'c') return c;
      if (paraId === 'f') return c * (9 / 5) + 32;
      if (paraId === 'k') return c + 273.15;
      return c;
    }
    const uDe = cat.itens.find((x) => x.id === deId);
    const uPara = cat.itens.find((x) => x.id === paraId);
    if (!uDe || !uPara) return NaN;
    return (val * uDe.f) / uPara.f;
  }

  // ---------- Estado e Persistência ----------
  let abaAtiva = 'cientifica';
  let subFin = 'juros';
  let subProp = 'regra3';
  let convCat = 'area';
  let ultimoMdParaInserir = '';
  let estadoSci = { modoGraus: true, memoria: 0, ans: 0, hist: [] };

  async function carregarEstado() {
    if (!store) return;
    try {
      const salvo = await store.get('sci_state', null);
      if (salvo && typeof salvo === 'object') {
        estadoSci.modoGraus = salvo.modoGraus !== false;
        estadoSci.memoria = Number(salvo.memoria) || 0;
        estadoSci.ans = Number(salvo.ans) || 0;
        estadoSci.hist = Array.isArray(salvo.hist) ? salvo.hist.slice(0, MAX_HIST) : [];
      }
    } catch (e) {}
  }

  async function salvarEstado() {
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') return;
    try {
      await store.set('sci_state', {
        modoGraus: estadoSci.modoGraus,
        memoria: estadoSci.memoria,
        ans: estadoSci.ans,
        hist: estadoSci.hist.slice(0, MAX_HIST),
      });
    } catch (e) {
      if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) return;
    }
  }

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card cp-card">' +
      '<div class="cp-head"><h3>🧮 Calculadora &amp; Conversor Pro</h3><button type="button" class="btn-ui" id="cp-fechar">✕</button></div>' +
      '<div class="cp-tabs" id="cp-tabs">' +
        '<button type="button" class="chip ativo" data-tab="cientifica">🔬 Científica</button>' +
        '<button type="button" class="chip" data-tab="financeira">💰 Financeira</button>' +
        '<button type="button" class="chip" data-tab="conversor">📐 Conversor</button>' +
        '<button type="button" class="chip" data-tab="datas">📅 Datas</button>' +
        '<button type="button" class="chip" data-tab="estatistica">📊 Estatística</button>' +
        '<button type="button" class="chip" data-tab="proporcoes">⚖️ Proporções</button>' +
      '</div>' +
      '<div class="cp-body" id="cp-body"></div>' +
      '<div class="cp-foot">' +
        '<small id="cp-status" style="color:var(--muted); font-size:0.74rem;">100% offline · pronto</small>' +
        '<div class="cp-row">' +
          '<button type="button" class="btn-sec" id="cp-copiar">📋 Copiar</button>' +
          '<button type="button" class="btn-primary" id="cp-inserir">＋ Inserir na nota</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#cp-body');
  const statusEl = modal.querySelector('#cp-status');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };
  function fecharModal() { modal.hidden = true; }

  // ---------- ABA 1: CIENTÍFICA ----------
  function renderCientifica() {
    bodyEl.innerHTML =
      '<div class="cp-sci-disp">' +
        '<div class="cp-sci-meta">' +
          '<div class="cp-row">' +
            '<button type="button" class="chip ' + (estadoSci.modoGraus ? 'ativo' : '') + '" id="cp-deg-btn">' + (estadoSci.modoGraus ? 'DEG (Graus)' : 'RAD (Radianos)') + '</button>' +
            '<span id="cp-mem-pill">M = ' + fmtNum(estadoSci.memoria) + '</span>' +
          '</div>' +
          '<span id="cp-ans-pill">Ans = ' + fmtNum(estadoSci.ans) + '</span>' +
        '</div>' +
        '<input id="cp-sci-expr" class="cp-sci-expr" type="text" placeholder="Ex.: (1250 * 1.15) + sqrt(144)" autocomplete="off" />' +
        '<div id="cp-sci-out" class="cp-sci-out">0</div>' +
      '</div>' +
      '<div class="cp-keys" id="cp-keys">' +
        '<button type="button" class="cp-key fn" data-act="mc">MC</button><button type="button" class="cp-key fn" data-act="mr">MR</button><button type="button" class="cp-key fn" data-act="m+">M+</button><button type="button" class="cp-key fn" data-act="m-">M−</button><button type="button" class="cp-key clr" data-act="clear">AC</button>' +
        '<button type="button" class="cp-key fn" data-ins="sin(">sin</button><button type="button" class="cp-key fn" data-ins="cos(">cos</button><button type="button" class="cp-key fn" data-ins="tan(">tan</button><button type="button" class="cp-key fn" data-ins="log(">log</button><button type="button" class="cp-key fn" data-ins="ln(">ln</button>' +
        '<button type="button" class="cp-key fn" data-ins="sqrt(">√</button><button type="button" class="cp-key fn" data-ins="^">xʸ</button><button type="button" class="cp-key fn" data-ins="!">n!</button><button type="button" class="cp-key fn" data-ins="pi">π</button><button type="button" class="cp-key fn" data-ins="e">e</button>' +
        '<button type="button" class="cp-key" data-ins="7">7</button><button type="button" class="cp-key" data-ins="8">8</button><button type="button" class="cp-key" data-ins="9">9</button><button type="button" class="cp-key op" data-ins="/">÷</button><button type="button" class="cp-key clr" data-act="bksp">⌫</button>' +
        '<button type="button" class="cp-key" data-ins="4">4</button><button type="button" class="cp-key" data-ins="5">5</button><button type="button" class="cp-key" data-ins="6">6</button><button type="button" class="cp-key op" data-ins="*">×</button><button type="button" class="cp-key fn" data-ins="(">(</button>' +
        '<button type="button" class="cp-key" data-ins="1">1</button><button type="button" class="cp-key" data-ins="2">2</button><button type="button" class="cp-key" data-ins="3">3</button><button type="button" class="cp-key op" data-ins="-">−</button><button type="button" class="cp-key fn" data-ins=")">)</button>' +
        '<button type="button" class="cp-key" data-ins="0">0</button><button type="button" class="cp-key" data-ins=",">,</button><button type="button" class="cp-key fn" data-ins="%">%</button><button type="button" class="cp-key op" data-ins="+">+</button><button type="button" class="cp-key eq" data-act="eval">=</button>' +
      '</div>' +
      '<div class="cp-box">' +
        '<div class="cp-sci-meta"><strong>🕘 Histórico (toque para reutilizar)</strong><div class="cp-row"><button type="button" class="chip" id="cp-btn-ans">Usar Ans</button><button type="button" class="chip" id="cp-limpar-hist">Limpar</button></div></div>' +
        '<div class="cp-hist" id="cp-hist-list"></div>' +
      '</div>';

    const inp = bodyEl.querySelector('#cp-sci-expr');
    const out = bodyEl.querySelector('#cp-sci-out');
    const memPill = bodyEl.querySelector('#cp-mem-pill');
    const ansPill = bodyEl.querySelector('#cp-ans-pill');
    const histList = bodyEl.querySelector('#cp-hist-list');

    function atualizarPills() {
      memPill.textContent = 'M = ' + fmtNum(estadoSci.memoria);
      ansPill.textContent = 'Ans = ' + fmtNum(estadoSci.ans);
    }

    function renderHist() {
      histList.innerHTML = '';
      if (!estadoSci.hist.length) {
        histList.innerHTML = '<small style="color:var(--muted);">Nenhum cálculo no histórico ainda.</small>';
        return;
      }
      for (const h of estadoSci.hist) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cp-hist-item';
        b.innerHTML = '<span>' + esc(h.expr) + '</span><strong>= ' + esc(fmtNum(h.res)) + '</strong>';
        b.onclick = () => {
          inp.value = h.expr;
          out.textContent = fmtNum(h.res);
          ultimoMdParaInserir = '`' + h.expr + ' = ' + fmtNum(h.res) + '`';
          inp.focus();
        };
        histList.appendChild(b);
      }
    }

    function calcular(gravarHist) {
      const expr = inp.value.trim();
      if (!expr) { out.textContent = '0'; ultimoMdParaInserir = ''; return null; }
      try {
        const val = avaliarExpressao(expr, { modoGraus: estadoSci.modoGraus, ans: estadoSci.ans });
        out.style.color = 'var(--accent)';
        out.textContent = fmtNum(val, 10);
        ultimoMdParaInserir = '`' + expr + ' = ' + fmtNum(val, 10) + '`';
        if (gravarHist) {
          estadoSci.ans = val;
          estadoSci.hist.unshift({ expr, res: val });
          if (estadoSci.hist.length > MAX_HIST) estadoSci.hist.pop();
          atualizarPills();
          renderHist();
          salvarEstado();
          setStatus('✓ Calculado (' + (estadoSci.modoGraus ? 'DEG' : 'RAD') + ')');
        }
        return val;
      } catch (e) {
        if (gravarHist) { out.style.color = 'var(--danger)'; out.textContent = 'Erro'; setStatus('⚠️ ' + e.message); }
        return null;
      }
    }

    bodyEl.querySelector('#cp-deg-btn').onclick = (e) => {
      estadoSci.modoGraus = !estadoSci.modoGraus;
      e.target.textContent = estadoSci.modoGraus ? 'DEG (Graus)' : 'RAD (Radianos)';
      e.target.classList.toggle('ativo', estadoSci.modoGraus);
      salvarEstado();
      calcular(false);
    };
    bodyEl.querySelector('#cp-btn-ans').onclick = () => { inp.value += 'Ans'; inp.focus(); calcular(false); };
    bodyEl.querySelector('#cp-limpar-hist').onclick = () => { estadoSci.hist = []; renderHist(); salvarEstado(); setStatus('Histórico limpo'); };

    bodyEl.querySelector('#cp-keys').onclick = (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const ins = btn.getAttribute('data-ins');
      const act = btn.getAttribute('data-act');
      if (ins !== null) { inp.value += ins; inp.focus(); calcular(false); }
      else if (act === 'clear') { inp.value = ''; out.textContent = '0'; ultimoMdParaInserir = ''; }
      else if (act === 'bksp') { inp.value = inp.value.slice(0, -1); calcular(false); }
      else if (act === 'eval') { calcular(true); }
      else if (act === 'mc') { estadoSci.memoria = 0; atualizarPills(); salvarEstado(); setStatus('Memória zerada'); }
      else if (act === 'mr') { inp.value += String(estadoSci.memoria).replace('.', ','); calcular(false); }
      else if (act === 'm+' || act === 'm-') {
        const val = calcular(false);
        const alvo = val !== null ? val : estadoSci.ans;
        estadoSci.memoria += act === 'm+' ? alvo : -alvo;
        atualizarPills();
        salvarEstado();
        setStatus('Memória: ' + fmtNum(estadoSci.memoria));
      }
    };

    inp.addEventListener('input', () => calcular(false));
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); calcular(true); } });
    renderHist();
    setStatus('Modo Científico · digite ou toque nas teclas');
  }

  // ---------- ABA 2: FINANCEIRA & NEGÓCIOS ----------
  function calcularTIR(fluxos) {
    let temPos = false, temNeg = false;
    for (const f of fluxos) { if (f > 0) temPos = true; if (f < 0) temNeg = true; }
    if (!temPos || !temNeg) return NaN;
    const npv = (r) => {
      let s = 0;
      for (let t = 0; t < fluxos.length; t++) s += fluxos[t] / Math.pow(1 + r, t);
      return s;
    };
    let r = 0.1;
    for (let it = 0; it < 60; it++) {
      let f = 0, df = 0;
      for (let t = 0; t < fluxos.length; t++) {
        const d = Math.pow(1 + r, t);
        f += fluxos[t] / d;
        if (t > 0) df -= (t * fluxos[t]) / (d * (1 + r));
      }
      if (Math.abs(f) < 1e-7) return r;
      if (!Number.isFinite(df) || Math.abs(df) < 1e-12) break;
      const nr = r - f / df;
      if (!Number.isFinite(nr) || nr <= -0.99 || nr > 100) break;
      r = nr;
    }
    let lo = -0.95, hi = 5.0;
    let flo = npv(lo), fhi = npv(hi);
    if (flo * fhi > 0) return NaN;
    for (let it = 0; it < 80; it++) {
      const mid = (lo + hi) / 2;
      const fmid = npv(mid);
      if (Math.abs(fmid) < 1e-7) return mid;
      if (flo * fmid <= 0) { hi = mid; fhi = fmid; } else { lo = mid; flo = fmid; }
    }
    return (lo + hi) / 2;
  }

  function renderFinanceira() {
    bodyEl.innerHTML =
      '<div class="cp-subtabs" id="cp-fin-sub">' +
        '<button type="button" class="chip ' + (subFin === 'juros' ? 'ativo' : '') + '" data-sub="juros">📈 Juros Compostos</button>' +
        '<button type="button" class="chip ' + (subFin === 'amort' ? 'ativo' : '') + '" data-sub="amort">🏦 Price vs. SAC</button>' +
        '<button type="button" class="chip ' + (subFin === 'margem' ? 'ativo' : '') + '" data-sub="margem">🏷️ Markup &amp; Margem</button>' +
        '<button type="button" class="chip ' + (subFin === 'vpl' ? 'ativo' : '') + '" data-sub="vpl">💼 VPL &amp; TIR</button>' +
        '<button type="button" class="chip ' + (subFin === 'pct' ? 'ativo' : '') + '" data-sub="pct">% Desconto/Variação</button>' +
      '</div><div id="cp-fin-pane"></div>';

    bodyEl.querySelector('#cp-fin-sub').onclick = (e) => {
      const b = e.target.closest('[data-sub]');
      if (!b) return;
      subFin = b.getAttribute('data-sub');
      renderFinanceira();
    };

    const pane = bodyEl.querySelector('#cp-fin-pane');

    if (subFin === 'juros') {
      pane.innerHTML =
        '<div class="cp-grid-2">' +
          '<div class="cp-field"><label>Capital inicial (R$)</label><input id="f-cap" type="text" value="5000" /></div>' +
          '<div class="cp-field"><label>Aporte mensal (R$)</label><input id="f-ap" type="text" value="500" /></div>' +
          '<div class="cp-field"><label>Taxa de juros (%)</label><input id="f-tx" type="text" value="1" /></div>' +
          '<div class="cp-field"><label>Período da taxa</label><select id="f-txp"><option value="m">ao mês (% a.m.)</option><option value="a">ao ano (% a.a.)</option></select></div>' +
          '<div class="cp-field"><label>Prazo</label><input id="f-pr" type="text" value="24" /></div>' +
          '<div class="cp-field"><label>Unidade do prazo</label><select id="f-prp"><option value="m">Meses</option><option value="a">Anos</option></select></div>' +
        '</div><div class="cp-res-grid" id="f-out" style="margin-top:10px;"></div>';

      const calc = () => {
        const cap = parseNum(pane.querySelector('#f-cap').value, 0);
        const ap = parseNum(pane.querySelector('#f-ap').value, 0);
        const txRaw = parseNum(pane.querySelector('#f-tx').value, 0) / 100;
        const txM = pane.querySelector('#f-txp').value === 'a' ? Math.pow(1 + txRaw, 1 / 12) - 1 : txRaw;
        const n = Math.max(0, Math.round(parseNum(pane.querySelector('#f-pr').value, 0) * (pane.querySelector('#f-prp').value === 'a' ? 12 : 1)));
        const total = cap * Math.pow(1 + txM, n) + (txM === 0 ? ap * n : ap * ((Math.pow(1 + txM, n) - 1) / txM));
        const investido = cap + ap * n;
        const juros = total - investido;
        pane.querySelector('#f-out').innerHTML =
          '<div class="cp-kpi destaque"><small>Montante Final</small><strong>' + fmtBRL(total) + '</strong></div>' +
          '<div class="cp-kpi ok"><small>Juros Ganhos</small><strong>' + fmtBRL(juros) + '</strong></div>' +
          '<div class="cp-kpi"><small>Total Investido</small><strong>' + fmtBRL(investido) + '</strong></div>' +
          '<div class="cp-kpi"><small>Taxa Mensal Equivalente</small><strong>' + fmtPct(txM * 100, 3) + ' (' + n + ' meses)</strong></div>';
        ultimoMdParaInserir = '### 📈 Juros Compostos\n| Item | Valor |\n| :--- | ---: |\n| Capital / Aporte | ' + fmtBRL(cap) + ' / ' + fmtBRL(ap) + ' |\n| Prazo / Taxa mensal | ' + n + ' meses · ' + fmtPct(txM * 100, 3) + ' |\n| Total investido | ' + fmtBRL(investido) + ' |\n| Juros ganhos | ' + fmtBRL(juros) + ' |\n| **Montante final** | **' + fmtBRL(total) + '** |\n';
      };
      pane.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', calc));
      calc();
    } else if (subFin === 'amort') {
      pane.innerHTML =
        '<div class="cp-grid-3">' +
          '<div class="cp-field"><label>Valor financiado (R$)</label><input id="a-val" type="text" value="100000" /></div>' +
          '<div class="cp-field"><label>Taxa (%)</label><input id="a-tx" type="text" value="1" /></div>' +
          '<div class="cp-field"><label>Parcelas (meses)</label><input id="a-n" type="text" value="60" /></div>' +
        '</div>' +
        '<div class="cp-field" style="margin-top:6px;"><label>Base da taxa</label><select id="a-txp"><option value="m">ao mês (% a.m.)</option><option value="a">ao ano (% a.a.)</option></select></div>' +
        '<div class="cp-box" style="margin-top:10px;" id="a-out"></div>';

      const calc = () => {
        const pv = Math.max(0, parseNum(pane.querySelector('#a-val').value, 0));
        const txRaw = Math.max(0, parseNum(pane.querySelector('#a-tx').value, 0)) / 100;
        const i = pane.querySelector('#a-txp').value === 'a' ? Math.pow(1 + txRaw, 1 / 12) - 1 : txRaw;
        const n = Math.max(1, Math.round(parseNum(pane.querySelector('#a-n').value, 1)));
        const pmtPrice = i === 0 ? pv / n : (pv * i) / (1 - Math.pow(1 + i, -n));
        const totPrice = pmtPrice * n, jurPrice = totPrice - pv;
        const amortSac = pv / n, pmtSac1 = amortSac + pv * i, pmtSacUlt = amortSac + amortSac * i;
        const jurSac = i * pv * ((n + 1) / 2), totSac = pv + jurSac, econ = totPrice - totSac;

        pane.querySelector('#a-out').innerHTML =
          '<table class="cp-tbl"><thead><tr><th>Indicador</th><th class="num">Tabela Price</th><th class="num">Sistema SAC</th></tr></thead><tbody>' +
            '<tr><td>1ª Parcela</td><td class="num">' + fmtBRL(pmtPrice) + '</td><td class="num">' + fmtBRL(pmtSac1) + '</td></tr>' +
            '<tr><td>Última Parcela</td><td class="num">' + fmtBRL(pmtPrice) + '</td><td class="num">' + fmtBRL(pmtSacUlt) + '</td></tr>' +
            '<tr><td>Juros Totais</td><td class="num">' + fmtBRL(jurPrice) + '</td><td class="num">' + fmtBRL(jurSac) + '</td></tr>' +
            '<tr><td><strong>Total Pago</strong></td><td class="num"><strong>' + fmtBRL(totPrice) + '</strong></td><td class="num"><strong>' + fmtBRL(totSac) + '</strong></td></tr>' +
          '</tbody></table>' +
          '<small style="color:var(--ok); font-weight:600;">💡 Economia no SAC: ' + fmtBRL(econ) + ' (taxa mensal equiv.: ' + fmtPct(i * 100, 3) + ')</small>';
        ultimoMdParaInserir = '### 🏦 Price vs. SAC (' + fmtBRL(pv) + ' · ' + n + 'x · ' + fmtPct(i * 100, 3) + ' a.m.)\n| Indicador | Price | SAC |\n| :--- | ---: | ---: |\n| 1ª Parcela | ' + fmtBRL(pmtPrice) + ' | ' + fmtBRL(pmtSac1) + ' |\n| Última Parcela | ' + fmtBRL(pmtPrice) + ' | ' + fmtBRL(pmtSacUlt) + ' |\n| Juros Totais | ' + fmtBRL(jurPrice) + ' | ' + fmtBRL(jurSac) + ' |\n| **Total Pago** | **' + fmtBRL(totPrice) + '** | **' + fmtBRL(totSac) + '** |\n\n> Economia no SAC: **' + fmtBRL(econ) + '**\n';
      };
      pane.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', calc));
      calc();
    } else if (subFin === 'margem') {
      pane.innerHTML =
        '<div class="cp-grid-2">' +
          '<div class="cp-field"><label>Custo unitário (R$)</label><input id="m-custo" type="text" value="60" /></div>' +
          '<div class="cp-field"><label>Preço de venda (R$)</label><input id="m-venda" type="text" value="120" /></div>' +
          '<div class="cp-field"><label>Impostos / taxas sobre venda (%)</label><input id="m-imp" type="text" value="10" /></div>' +
          '<div class="cp-field"><label>Custo fixo mensal (R$ · opcional)</label><input id="m-fixo" type="text" value="3000" /></div>' +
        '</div><div class="cp-res-grid" id="m-out" style="margin-top:10px;"></div>';

      const calc = () => {
        const custo = Math.max(0, parseNum(pane.querySelector('#m-custo').value, 0));
        const venda = Math.max(0, parseNum(pane.querySelector('#m-venda').value, 0));
        const impPct = Math.max(0, parseNum(pane.querySelector('#m-imp').value, 0));
        const fixo = Math.max(0, parseNum(pane.querySelector('#m-fixo').value, 0));
        const impVal = venda * (impPct / 100);
        const lucroUnit = venda - custo - impVal;
        const margemLiq = venda > 0 ? (lucroUnit / venda) * 100 : 0;
        const markupMult = custo > 0 ? venda / custo : 0;
        const markupPct = custo > 0 ? ((venda - custo) / custo) * 100 : 0;
        const peUnid = lucroUnit > 0 ? Math.ceil(fixo / lucroUnit) : Infinity;
        const peFat = Number.isFinite(peUnid) ? peUnid * venda : Infinity;

        pane.querySelector('#m-out').innerHTML =
          '<div class="cp-kpi ' + (lucroUnit >= 0 ? 'ok' : 'warn') + '"><small>Lucro / Margem Líquida</small><strong>' + fmtBRL(lucroUnit) + ' (' + fmtPct(margemLiq) + ')</strong></div>' +
          '<div class="cp-kpi destaque"><small>Markup sobre Custo</small><strong>' + fmtNum(markupMult, 2) + 'x (' + fmtPct(markupPct) + ')</strong></div>' +
          '<div class="cp-kpi"><small>Impostos / Taxas por Unidade</small><strong>' + fmtBRL(impVal) + '</strong></div>' +
          '<div class="cp-kpi"><small>Ponto de Equilíbrio</small><strong>' + (Number.isFinite(peUnid) ? (peUnid + ' un. (' + fmtBRL(peFat) + ')') : 'Margem ≤ 0') + '</strong></div>';
        ultimoMdParaInserir = '### 🏷️ Precificação & Break-even\n| Indicador | Valor |\n| :--- | ---: |\n| Custo / Venda | ' + fmtBRL(custo) + ' / ' + fmtBRL(venda) + ' |\n| Taxas (' + fmtPct(impPct) + ') | ' + fmtBRL(impVal) + ' |\n| Markup | ' + fmtNum(markupMult, 2) + 'x (' + fmtPct(markupPct) + ') |\n| **Lucro unitário** | **' + fmtBRL(lucroUnit) + ' (' + fmtPct(margemLiq) + ')** |\n' + (fixo > 0 && Number.isFinite(peUnid) ? '| Ponto de equilíbrio | ' + peUnid + ' un. (' + fmtBRL(peFat) + ') |\n' : '');
      };
      pane.querySelectorAll('input').forEach((el) => el.addEventListener('input', calc));
      calc();
    } else if (subFin === 'vpl') {
      pane.innerHTML =
        '<div class="cp-grid-2">' +
          '<div class="cp-field"><label>Taxa de desconto / TMA (% por período)</label><input id="v-tma" type="text" value="10" /></div>' +
          '<div class="cp-field"><label>Fluxos (t0, t1, t2... separados por vírgula)</label><input id="v-flux" type="text" value="-10000, 3500, 4200, 4800" /></div>' +
        '</div><div class="cp-res-grid" id="v-out" style="margin-top:10px;"></div>';

      const calc = () => {
        const tma = parseNum(pane.querySelector('#v-tma').value, 0) / 100;
        const fluxos = pane.querySelector('#v-flux').value.split(/[;\n,]+/).map((x) => parseNum(x, NaN)).filter((x) => Number.isFinite(x));
        if (!fluxos.length) { pane.querySelector('#v-out').innerHTML = '<small style="color:var(--muted);">Informe fluxos válidos.</small>'; return; }
        let vpl = 0, acum = 0, payback = 'Não recupera';
        for (let t = 0; t < fluxos.length; t++) {
          vpl += fluxos[t] / Math.pow(1 + tma, t);
          const prev = acum;
          acum += fluxos[t];
          if (payback === 'Não recupera' && t > 0 && acum >= 0 && prev < 0 && fluxos[t] > 0) {
            payback = fmtNum((t - 1) + (-prev / fluxos[t]), 2) + ' períodos';
          }
        }
        const tir = calcularTIR(fluxos);
        const saldoNominal = fluxos.reduce((a, b) => a + b, 0);
        pane.querySelector('#v-out').innerHTML =
          '<div class="cp-kpi ' + (vpl >= 0 ? 'ok' : 'warn') + '"><small>VPL</small><strong>' + fmtBRL(vpl) + '</strong></div>' +
          '<div class="cp-kpi destaque"><small>TIR</small><strong>' + (Number.isFinite(tir) ? fmtPct(tir * 100) : 'N/A') + '</strong></div>' +
          '<div class="cp-kpi"><small>Payback Simples</small><strong>' + payback + '</strong></div>' +
          '<div class="cp-kpi"><small>Saldo Nominal</small><strong>' + fmtBRL(saldoNominal) + '</strong></div>';
        ultimoMdParaInserir = '### 💼 VPL & TIR\n- **Fluxos:** `' + fluxos.map((x) => fmtNum(x, 2)).join(', ') + '` (TMA ' + fmtPct(tma * 100) + ')\n- **VPL:** **' + fmtBRL(vpl) + '** · **TIR:** **' + (Number.isFinite(tir) ? fmtPct(tir * 100) : 'N/A') + '** · **Payback:** ' + payback + '\n';
      };
      pane.querySelectorAll('input').forEach((el) => el.addEventListener('input', calc));
      calc();
    } else {
      pane.innerHTML =
        '<div class="cp-grid-2">' +
          '<div class="cp-field"><label>Valor base (R$)</label><input id="p-v1" type="text" value="250" /></div>' +
          '<div class="cp-field"><label>Percentual (%)</label><input id="p-pct" type="text" value="15" /></div>' +
          '<div class="cp-field"><label>Comparar: Valor Inicial</label><input id="p-a" type="text" value="200" /></div>' +
          '<div class="cp-field"><label>Comparar: Valor Final</label><input id="p-b" type="text" value="260" /></div>' +
        '</div><div class="cp-res-grid" id="p-out" style="margin-top:10px;"></div>';

      const calc = () => {
        const v1 = parseNum(pane.querySelector('#p-v1').value, 0);
        const pct = parseNum(pane.querySelector('#p-pct').value, 0);
        const diff = v1 * (pct / 100);
        const a = parseNum(pane.querySelector('#p-a').value, 0);
        const b = parseNum(pane.querySelector('#p-b').value, 0);
        const varPct = a !== 0 ? ((b - a) / Math.abs(a)) * 100 : 0;
        pane.querySelector('#p-out').innerHTML =
          '<div class="cp-kpi ok"><small>Com desconto (−' + fmtNum(pct, 2) + '%)</small><strong>' + fmtBRL(v1 - diff) + ' (−' + fmtBRL(diff) + ')</strong></div>' +
          '<div class="cp-kpi warn"><small>Com acréscimo (+' + fmtNum(pct, 2) + '%)</small><strong>' + fmtBRL(v1 + diff) + ' (+' + fmtBRL(diff) + ')</strong></div>' +
          '<div class="cp-kpi destaque"><small>Variação (' + fmtNum(a, 2) + ' → ' + fmtNum(b, 2) + ')</small><strong>' + (varPct >= 0 ? '+' : '') + fmtPct(varPct) + '</strong></div>' +
          '<div class="cp-kpi"><small>Diferença Absoluta</small><strong>' + fmtBRL(b - a) + '</strong></div>';
        ultimoMdParaInserir = '- **Base ' + fmtBRL(v1) + ' (±' + fmtNum(pct, 2) + '%):** Desconto **' + fmtBRL(v1 - diff) + '** · Acréscimo **' + fmtBRL(v1 + diff) + '**\n- **Variação (' + fmtNum(a, 2) + ' → ' + fmtNum(b, 2) + '):** **' + (varPct >= 0 ? '+' : '') + fmtPct(varPct) + '**\n';
      };
      pane.querySelectorAll('input').forEach((el) => el.addEventListener('input', calc));
      calc();
    }
    setStatus('Financeira & Negócios · atualização instantânea');
  }

  // ---------- ABA 3: CONVERSOR COMPLETO ----------
  function renderConversor() {
    const catOpts = Object.entries(UNIDADES).map(([k, v]) => '<option value="' + k + '"' + (k === convCat ? ' selected' : '') + '>' + esc(v.nome) + '</option>').join('');
    bodyEl.innerHTML =
      '<div class="cp-grid-2">' +
        '<div class="cp-field"><label>Categoria</label><select id="cv-cat">' + catOpts + '</select></div>' +
        '<div class="cp-field"><label>Valor a converter</label><input id="cv-val" type="text" value="1" /></div>' +
      '</div>' +
      '<div class="cp-row" style="align-items:flex-end;">' +
        '<div class="cp-field" style="flex:1;"><label>De</label><select id="cv-de"></select></div>' +
        '<button type="button" class="btn-ui" id="cv-swap" title="Inverter unidades">⇄</button>' +
        '<div class="cp-field" style="flex:1;"><label>Para</label><select id="cv-para"></select></div>' +
      '</div>' +
      '<div class="cp-kpi destaque"><small id="cv-res-lbl">Resultado</small><strong id="cv-res" style="font-size:1.15rem;">—</strong></div>' +
      '<div class="cp-box"><strong style="font-size:0.78rem;">Equivalências rápidas</strong><div id="cv-todas" class="cp-res-grid"></div></div>';

    const selCat = bodyEl.querySelector('#cv-cat'), inpVal = bodyEl.querySelector('#cv-val');
    const selDe = bodyEl.querySelector('#cv-de'), selPara = bodyEl.querySelector('#cv-para');
    const resEl = bodyEl.querySelector('#cv-res'), lblEl = bodyEl.querySelector('#cv-res-lbl'), todasEl = bodyEl.querySelector('#cv-todas');

    function popular() {
      const cat = UNIDADES[convCat];
      const opts = cat.itens.map((u) => '<option value="' + u.id + '">' + esc(u.nome) + '</option>').join('');
      selDe.innerHTML = opts; selPara.innerHTML = opts;
      if (cat.itens.length > 1) {
        if (convCat === 'area') { selDe.value = 'ha'; selPara.value = 'tar'; }
        else if (convCat === 'massa') { selDe.value = 'arr'; selPara.value = 'kg'; }
        else { selDe.selectedIndex = 0; selPara.selectedIndex = 1; }
      }
      calc();
    }

    function calc() {
      const v = parseNum(inpVal.value, 0), de = selDe.value, para = selPara.value;
      const out = converterUnidade(convCat, v, de, para), cat = UNIDADES[convCat];
      const uDe = cat.itens.find((x) => x.id === de), uPara = cat.itens.find((x) => x.id === para);
      lblEl.textContent = fmtNum(v, 4) + ' ' + (uDe ? uDe.nome : de) + ' =';
      resEl.textContent = fmtNum(out, 6) + ' ' + (uPara ? uPara.nome : para);
      todasEl.innerHTML = cat.itens.map((u) => '<div class="cp-kpi"><small>' + esc(u.nome) + '</small><strong>' + fmtNum(converterUnidade(convCat, v, de, u.id), 4) + '</strong></div>').join('');
      ultimoMdParaInserir = '**Conversão (' + cat.nome + '):** ' + fmtNum(v, 4) + ' ' + (uDe ? uDe.nome : de) + ' = **' + fmtNum(out, 6) + ' ' + (uPara ? uPara.nome : para) + '**';
    }

    selCat.onchange = () => { convCat = selCat.value; popular(); };
    selDe.onchange = calc; selPara.onchange = calc;
    inpVal.addEventListener('input', calc);
    bodyEl.querySelector('#cv-swap').onclick = () => { const tmp = selDe.value; selDe.value = selPara.value; selPara.value = tmp; calc(); };
    popular();
    setStatus('9 categorias · incluindo unidades rurais/agro e digitais');
  }

  // ---------- ABA 4: DATAS & PRAZOS ----------
  function hojeISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function parseDataLocal(iso) {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0) : null;
  }
  function fmtDataBR(d) {
    if (!d) return '—';
    const ds = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear() + ' (' + ds[d.getDay()] + ')';
  }
  function contarDiasUteis(d1, d2) {
    const ini = d1 <= d2 ? new Date(d1) : new Date(d2), fim = d1 <= d2 ? new Date(d2) : new Date(d1);
    let uteis = 0;
    const cur = new Date(ini); cur.setDate(cur.getDate() + 1);
    while (cur <= fim) { const w = cur.getDay(); if (w !== 0 && w !== 6) uteis++; cur.setDate(cur.getDate() + 1); }
    return d1 <= d2 ? uteis : -uteis;
  }
  function somarDiasUteis(dBase, qtd) {
    const d = new Date(dBase), dir = qtd >= 0 ? 1 : -1;
    let rest = Math.abs(Math.round(qtd));
    while (rest > 0) { d.setDate(d.getDate() + dir); const w = d.getDay(); if (w !== 0 && w !== 6) rest--; }
    return d;
  }

  function renderDatas() {
    const hj = hojeISO();
    const d30 = new Date(); d30.setDate(d30.getDate() + 30);
    const iso30 = d30.getFullYear() + '-' + String(d30.getMonth() + 1).padStart(2, '0') + '-' + String(d30.getDate()).padStart(2, '0');
    bodyEl.innerHTML =
      '<div class="cp-box"><strong style="font-size:0.82rem;">1. Diferença entre datas</strong>' +
        '<div class="cp-grid-2"><div class="cp-field"><label>Data inicial</label><input id="dt-ini" type="date" value="' + hj + '" /></div><div class="cp-field"><label>Data final</label><input id="dt-fim" type="date" value="' + iso30 + '" /></div></div>' +
        '<div class="cp-res-grid" id="dt-diff-out"></div>' +
      '</div>' +
      '<div class="cp-box"><strong style="font-size:0.82rem;">2. Somar ou subtrair prazo</strong>' +
        '<div class="cp-grid-3"><div class="cp-field"><label>Data base</label><input id="dt-base" type="date" value="' + hj + '" /></div><div class="cp-field"><label>Dias (+ ou −)</label><input id="dt-qtd" type="number" value="30" /></div><div class="cp-field"><label>Contagem</label><select id="dt-tipo"><option value="corridos">Dias corridos</option><option value="uteis">Dias úteis (seg–sex)</option></select></div></div>' +
        '<div class="cp-kpi destaque" id="dt-soma-out"><small>Data resultante</small><strong>—</strong></div>' +
      '</div>';

    const calc = () => {
      const d1 = parseDataLocal(bodyEl.querySelector('#dt-ini').value);
      const d2 = parseDataLocal(bodyEl.querySelector('#dt-fim').value);
      let md = '';
      if (d1 && d2) {
        const corr = Math.round((d2 - d1) / 86400000), uteis = contarDiasUteis(d1, d2);
        bodyEl.querySelector('#dt-diff-out').innerHTML =
          '<div class="cp-kpi destaque"><small>Dias corridos</small><strong>' + corr + ' dia(s)</strong></div>' +
          '<div class="cp-kpi ok"><small>Dias úteis (seg–sex)</small><strong>' + uteis + ' dia(s) úteis</strong></div>' +
          '<div class="cp-kpi"><small>Em semanas</small><strong>' + (Math.abs(corr) / 7).toFixed(1).replace('.', ',') + ' sem.</strong></div>' +
          '<div class="cp-kpi"><small>Meses aproximados</small><strong>' + (Math.abs(corr) / 30.4375).toFixed(1).replace('.', ',') + ' mês(es)</strong></div>';
        md += '- **Prazo (' + fmtDataBR(d1) + ' → ' + fmtDataBR(d2) + '):** **' + corr + ' dias corridos** (' + uteis + ' dias úteis)\n';
      }
      const dBase = parseDataLocal(bodyEl.querySelector('#dt-base').value);
      const qtd = parseInt(bodyEl.querySelector('#dt-qtd').value, 10) || 0;
      const tipo = bodyEl.querySelector('#dt-tipo').value;
      if (dBase) {
        const dRes = tipo === 'uteis' ? somarDiasUteis(dBase, qtd) : new Date(dBase.getFullYear(), dBase.getMonth(), dBase.getDate() + qtd, 12);
        bodyEl.querySelector('#dt-soma-out').innerHTML = '<small>' + fmtDataBR(dBase) + ' (' + (qtd >= 0 ? '+' : '') + qtd + ' ' + tipo + ')</small><strong>' + fmtDataBR(dRes) + '</strong>';
        md += '- **Vencimento:** ' + fmtDataBR(dBase) + ' (' + (qtd >= 0 ? '+' : '') + qtd + ' ' + tipo + ') = **' + fmtDataBR(dRes) + '**\n';
      }
      ultimoMdParaInserir = md;
    };
    bodyEl.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', calc));
    calc();
    setStatus('Dias corridos e dias úteis (seg–sex)');
  }

  // ---------- ABA 5: ESTATÍSTICA RÁPIDA ----------
  function extrairNumerosTexto(txt) {
    const matches = String(txt || '').match(/-?\d+(?:[.,]\d+)?/g) || [];
    return matches.map((s) => parseNum(s, NaN)).filter((n) => Number.isFinite(n));
  }

  function renderEstatistica() {
    bodyEl.innerHTML =
      '<div class="cp-field">' +
        '<div class="cp-sci-meta"><label for="st-inp">Números (vírgula, espaço ou linhas)</label><button type="button" class="chip" id="st-puxar">📝 Puxar da nota atual</button></div>' +
        '<textarea id="st-inp" rows="4">12,5; 18; 20; 15,2; 18; 22</textarea>' +
      '</div><div class="cp-res-grid" id="st-out"></div>';

    const inp = bodyEl.querySelector('#st-inp'), out = bodyEl.querySelector('#st-out');
    const calc = () => {
      const nums = extrairNumerosTexto(inp.value);
      if (!nums.length) { out.innerHTML = '<small style="color:var(--muted);">Digite ou cole números acima.</small>'; ultimoMdParaInserir = ''; return; }
      const n = nums.length, ord = nums.slice().sort((a, b) => a - b);
      const soma = nums.reduce((a, b) => a + b, 0), media = soma / n;
      const mediana = n % 2 === 1 ? ord[(n - 1) / 2] : (ord[n / 2 - 1] + ord[n / 2]) / 2;
      const min = ord[0], max = ord[n - 1], amp = max - min;
      const sq = nums.reduce((acc, x) => acc + Math.pow(x - media, 2), 0);
      const dpPop = Math.sqrt(sq / n), dpAmost = n > 1 ? Math.sqrt(sq / (n - 1)) : 0;
      const freq = new Map(); let maxF = 0;
      for (const x of nums) { const k = String(x); const f = (freq.get(k) || 0) + 1; freq.set(k, f); if (f > maxF) maxF = f; }
      const modas = maxF > 1 ? Array.from(freq.entries()).filter((e) => e[1] === maxF).map((e) => fmtNum(Number(e[0]), 4)) : [];
      const txtModa = modas.length ? modas.slice(0, 3).join(', ') + ' (' + maxF + 'x)' : 'Amodal';

      out.innerHTML =
        '<div class="cp-kpi destaque"><small>Média</small><strong>' + fmtNum(media, 4) + '</strong></div>' +
        '<div class="cp-kpi"><small>Mediana</small><strong>' + fmtNum(mediana, 4) + '</strong></div>' +
        '<div class="cp-kpi ok"><small>Soma (' + n + ' valores)</small><strong>' + fmtNum(soma, 4) + '</strong></div>' +
        '<div class="cp-kpi"><small>Moda</small><strong>' + esc(txtModa) + '</strong></div>' +
        '<div class="cp-kpi"><small>Mín / Máx</small><strong>' + fmtNum(min, 4) + ' / ' + fmtNum(max, 4) + '</strong></div>' +
        '<div class="cp-kpi"><small>Amplitude</small><strong>' + fmtNum(amp, 4) + '</strong></div>' +
        '<div class="cp-kpi"><small>Desvio Padrão (Amostral)</small><strong>' + fmtNum(dpAmost, 4) + '</strong></div>' +
        '<div class="cp-kpi"><small>Desvio Padrão (Populacional)</small><strong>' + fmtNum(dpPop, 4) + '</strong></div>';
      ultimoMdParaInserir = '### 📊 Estatística Descritiva (n = ' + n + ')\n| Métrica | Valor |\n| :--- | ---: |\n| Soma | ' + fmtNum(soma, 4) + ' |\n| **Média** | **' + fmtNum(media, 4) + '** |\n| Mediana / Moda | ' + fmtNum(mediana, 4) + ' / ' + txtModa + ' |\n| Mín / Máx (Amp.) | ' + fmtNum(min, 4) + ' / ' + fmtNum(max, 4) + ' (' + fmtNum(amp, 4) + ') |\n| Desvio Padrão (Amost. / Pop.) | ' + fmtNum(dpAmost, 4) + ' / ' + fmtNum(dpPop, 4) + ' |\n';
    };

    bodyEl.querySelector('#st-puxar').onclick = () => {
      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (perms && perms.notas === 'bloqueado') { SEI.notify('🔒 Libere permissão de Notas (Só nota aberta) no botão 🔒 deste plugin.'); return; }
      const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
      if (!nota || !nota.content) { setStatus('⚠️ Nota atual vazia.'); return; }
      const extraidos = extrairNumerosTexto(nota.content);
      if (!extraidos.length) { setStatus('⚠️ Nenhum número encontrado na nota atual.'); return; }
      inp.value = extraidos.map((x) => String(x).replace('.', ',')).join('; ');
      calc();
      setStatus('✓ ' + extraidos.length + ' número(s) extraído(s) da nota');
    };
    inp.addEventListener('input', calc);
    calc();
    setStatus('Estatística descritiva offline');
  }

  // ---------- ABA 6: PROPORÇÕES, RATEIO & DOSAGEM ----------
  function renderProporcoes() {
    bodyEl.innerHTML =
      '<div class="cp-subtabs" id="cp-prop-sub">' +
        '<button type="button" class="chip ' + (subProp === 'regra3' ? 'ativo' : '') + '" data-sub="regra3">✖️ Regra de Três</button>' +
        '<button type="button" class="chip ' + (subProp === 'rateio' ? 'ativo' : '') + '" data-sub="rateio">🍰 Rateio Proporcional</button>' +
        '<button type="button" class="chip ' + (subProp === 'dosagem' ? 'ativo' : '') + '" data-sub="dosagem">🧪 Mistura / Dosagem</button>' +
      '</div><div id="cp-prop-pane"></div>';

    bodyEl.querySelector('#cp-prop-sub').onclick = (e) => {
      const b = e.target.closest('[data-sub]');
      if (!b) return;
      subProp = b.getAttribute('data-sub');
      renderProporcoes();
    };

    const pane = bodyEl.querySelector('#cp-prop-pane');

    if (subProp === 'regra3') {
      pane.innerHTML =
        '<div class="cp-field" style="margin-bottom:8px;"><label>Proporcionalidade</label><select id="r3-tipo"><option value="dir">Direta (mais → mais)</option><option value="inv">Inversa (mais → menos)</option></select></div>' +
        '<div class="cp-grid-2">' +
          '<div class="cp-field"><label>A (referência)</label><input id="r3-a" type="text" value="100" /></div>' +
          '<div class="cp-field"><label>está para B</label><input id="r3-b" type="text" value="25" /></div>' +
          '<div class="cp-field"><label>assim como C</label><input id="r3-c" type="text" value="180" /></div>' +
          '<div class="cp-kpi destaque"><small>está para X</small><strong id="r3-x" style="font-size:1.1rem;">—</strong></div>' +
        '</div>';
      const calc = () => {
        const a = parseNum(pane.querySelector('#r3-a').value, 0), b = parseNum(pane.querySelector('#r3-b').value, 0), c = parseNum(pane.querySelector('#r3-c').value, 0);
        const inv = pane.querySelector('#r3-tipo').value === 'inv';
        const x = inv ? (c !== 0 ? (a * b) / c : NaN) : (a !== 0 ? (b * c) / a : NaN);
        pane.querySelector('#r3-x').textContent = fmtNum(x, 6);
        ultimoMdParaInserir = '**Regra de Três (' + (inv ? 'Inversa' : 'Direta') + '):** ' + fmtNum(a) + ' → ' + fmtNum(b) + ' | ' + fmtNum(c) + ' → **' + fmtNum(x, 6) + '**';
      };
      pane.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', calc));
      calc();
    } else if (subProp === 'rateio') {
      pane.innerHTML =
        '<div class="cp-grid-2">' +
          '<div class="cp-field"><label>Valor total a ratear (R$)</label><input id="rt-tot" type="text" value="12000" /></div>' +
          '<div class="cp-field"><label>Partes (Nome: cota ou área — 1 por linha)</label><textarea id="rt-itens" rows="4">Lote A: 35\nLote B: 45\nLote C: 20</textarea></div>' +
        '</div><div class="cp-box" style="margin-top:8px;" id="rt-out"></div>';
      const calc = () => {
        const tot = parseNum(pane.querySelector('#rt-tot').value, 0);
        const linhas = pane.querySelector('#rt-itens').value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        const partes = [];
        for (const l of linhas) {
          const kv = l.split(/[:=;]/);
          const nome = kv.length >= 2 ? kv[0].trim() : ('Item ' + (partes.length + 1));
          const peso = parseNum(kv.length >= 2 ? kv[1] : kv[0], 0);
          if (peso > 0) partes.push({ nome, peso });
        }
        const somaP = partes.reduce((a, x) => a + x.peso, 0);
        if (!somaP) { pane.querySelector('#rt-out').innerHTML = '<small style="color:var(--muted);">Informe cotas positivas.</small>'; return; }
        let html = '<table class="cp-tbl"><thead><tr><th>Parte</th><th class="num">Cota</th><th class="num">%</th><th class="num">Valor</th></tr></thead><tbody>';
        let md = '### 🍰 Rateio Proporcional (' + fmtBRL(tot) + ')\n| Parte | Cota | % | Valor |\n| :--- | ---: | ---: | ---: |\n';
        for (const p of partes) {
          const frac = p.peso / somaP, val = tot * frac;
          html += '<tr><td>' + esc(p.nome) + '</td><td class="num">' + fmtNum(p.peso, 2) + '</td><td class="num">' + fmtPct(frac * 100) + '</td><td class="num"><strong>' + fmtBRL(val) + '</strong></td></tr>';
          md += '| ' + p.nome + ' | ' + fmtNum(p.peso, 2) + ' | ' + fmtPct(frac * 100) + ' | **' + fmtBRL(val) + '** |\n';
        }
        pane.querySelector('#rt-out').innerHTML = html + '</tbody></table>';
        ultimoMdParaInserir = md;
      };
      pane.querySelectorAll('input, textarea').forEach((el) => el.addEventListener('input', calc));
      calc();
    } else {
      pane.innerHTML =
        '<div class="cp-grid-2">' +
          '<div class="cp-field"><label>Total de doses / porções do lote</label><input id="ds-doses" type="number" min="1" value="60" /></div>' +
          '<div class="cp-field"><label>Componentes em g ou mL (Nome: qtd — 1 por linha)</label><textarea id="ds-itens" rows="4">Creatina: 300\nMoringa: 100\nGuaraná: 100\nTaurina: 100</textarea></div>' +
        '</div><div class="cp-box" style="margin-top:8px;" id="ds-out"></div>';
      const calc = () => {
        const doses = Math.max(1, parseNum(pane.querySelector('#ds-doses').value, 1));
        const linhas = pane.querySelector('#ds-itens').value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
        const itens = [];
        for (const l of linhas) {
          const kv = l.split(/[:=;]/);
          const nome = kv.length >= 2 ? kv[0].trim() : ('Item ' + (itens.length + 1));
          const qtd = parseNum(kv.length >= 2 ? kv[1] : kv[0], 0);
          if (qtd > 0) itens.push({ nome, qtd });
        }
        const totalLote = itens.reduce((a, x) => a + x.qtd, 0);
        if (!totalLote) { pane.querySelector('#ds-out').innerHTML = '<small style="color:var(--muted);">Informe componentes com quantidades positivas.</small>'; return; }
        const doseTotal = totalLote / doses;
        let html = '<div class="cp-res-grid" style="margin-bottom:6px;"><div class="cp-kpi destaque"><small>Lote Total</small><strong>' + fmtNum(totalLote, 2) + ' g/mL</strong></div><div class="cp-kpi ok"><small>Porção (' + fmtNum(doses, 0) + ' doses)</small><strong>' + fmtNum(doseTotal, 2) + ' g/mL</strong></div></div>' +
          '<table class="cp-tbl"><thead><tr><th>Componente</th><th class="num">Lote</th><th class="num">%</th><th class="num">Por dose</th></tr></thead><tbody>';
        let md = '### 🧪 Formulação & Dosagem (' + fmtNum(totalLote, 2) + ' g/mL · ' + fmtNum(doses, 0) + ' doses de ' + fmtNum(doseTotal, 2) + ')\n| Componente | Lote | % | Por dose |\n| :--- | ---: | ---: | ---: |\n';
        for (const it of itens) {
          const pct = (it.qtd / totalLote) * 100, porDose = it.qtd / doses;
          html += '<tr><td>' + esc(it.nome) + '</td><td class="num">' + fmtNum(it.qtd, 2) + '</td><td class="num">' + fmtPct(pct, 1) + '</td><td class="num"><strong>' + fmtNum(porDose, 2) + '</strong></td></tr>';
          md += '| ' + it.nome + ' | ' + fmtNum(it.qtd, 2) + ' | ' + fmtPct(pct, 1) + ' | **' + fmtNum(porDose, 2) + '** |\n';
        }
        pane.querySelector('#ds-out').innerHTML = html + '</tbody></table>';
        ultimoMdParaInserir = md;
      };
      pane.querySelectorAll('input, textarea').forEach((el) => el.addEventListener('input', calc));
      calc();
    }
    setStatus('Proporções, rateio e cálculo de dosagem');
  }

  // ---------- Navegação e Ciclo de Vida ----------
  function renderAbaAtiva() {
    modal.querySelectorAll('#cp-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'cientifica') renderCientifica();
    else if (abaAtiva === 'financeira') renderFinanceira();
    else if (abaAtiva === 'conversor') renderConversor();
    else if (abaAtiva === 'datas') renderDatas();
    else if (abaAtiva === 'estatistica') renderEstatistica();
    else renderProporcoes();
  }

  modal.querySelector('#cp-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    renderAbaAtiva();
  };
  modal.querySelector('#cp-fechar').onclick = fecharModal;
  modal.onclick = (e) => { if (e.target === modal) fecharModal(); };
  modal.querySelector('#cp-inserir').onclick = () => {
    if (!ultimoMdParaInserir) { setStatus('⚠️ Nenhum resultado calculado ainda.'); return; }
    inserirNaNota('\n' + ultimoMdParaInserir + '\n');
  };
  modal.querySelector('#cp-copiar').onclick = async () => {
    if (!ultimoMdParaInserir) { setStatus('⚠️ Nenhum resultado para copiar.'); return; }
    try { await navigator.clipboard.writeText(ultimoMdParaInserir); setStatus('✓ Copiado!'); }
    catch (e) { setStatus('⚠️ Use Inserir na nota.'); }
  };

  const onKeyDown = (e) => { if (e.key === 'Escape' && !modal.hidden) fecharModal(); };
  document.addEventListener('keydown', onKeyDown);

  async function abrirModal() {
    await carregarEstado();
    modal.hidden = false;
    renderAbaAtiva();
  }

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '🧮',
      label: 'Calculadora Pro',
      title: 'Abrir Calculadora & Conversor Pro (6 abas)',
      onClick: abrirModal,
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      document.removeEventListener('keydown', onKeyDown);
      if (modal.parentNode) modal.parentNode.removeChild(modal);
      if (st.parentNode) st.parentNode.removeChild(st);
    });
  }
})();
