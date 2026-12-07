// @nome: Mini-ERP Completo
// @versao: 1.0
// @icone: 🏢
// @categoria: Negócios
// @descricao: ERP local 100% offline em 6 abas integradas no mesmo banco: Cadastros (clientes/fornecedores/itens), Estoque com alertas de mínimo, Pedidos/OS com baixa automática e emissão de orçamento/recibo em nota, Controle de Horas/Serviços, Contratos & Recorrências (MRR) e Financeiro (Pagar/Receber + DRE mensal + Copiloto IA).
// @permissoes: notas=editar, acervo=bloqueado, workspace=atual, ia=15, busca=bloqueada, armazenamento=20mb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-erp-modal';
  const STYLE_ID = 'sei-plg-erp-style';
  const TOOL_ID = 'mini-erp';

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('mini_erp:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .erp-card { max-width: 980px; width: 97vw; max-height: 94dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .erp-card > * { flex-shrink: 0; }',
    '.erp-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.erp-head h3 { margin: 0; font-size: 0.98rem; }',
    '.erp-tabs { display: flex; gap: 5px; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--border); padding-bottom: 6px; }',
    '.erp-tabs::-webkit-scrollbar { display: none; }',
    '.erp-tabs .chip { flex-shrink: 0; padding: 6px 10px; font-size: 0.76rem; }',
    '#' + MODAL_ID + ' .erp-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.erp-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; }',
    '.erp-kpi { background: var(--bg); border: 1px solid var(--border); border-radius: 9px; padding: 8px 9px; display: flex; flex-direction: column; gap: 2px; min-width: 0; }',
    '.erp-kpi small { font-size: 0.69rem; color: var(--muted); }',
    '.erp-kpi strong { font-size: 0.95rem; color: var(--text); word-break: break-word; font-family: ui-monospace, Consolas, monospace; }',
    '.erp-kpi.ac strong { color: var(--accent); }',
    '.erp-kpi.ok strong { color: var(--ok); }',
    '.erp-kpi.warn strong { color: var(--warn); }',
    '.erp-kpi.err strong { color: var(--danger); }',
    '.erp-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.erp-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.erp-between { display: flex; gap: 6px; align-items: center; justify-content: space-between; flex-wrap: wrap; }',
    '.erp-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }',
    '.erp-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }',
    '.erp-grid4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; }',
    '.erp-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; }',
    '.erp-field label { font-size: 0.71rem; color: var(--muted); font-weight: 600; }',
    '.erp-inp, .erp-sel, .erp-ta { width: 100%; min-width: 0; box-sizing: border-box; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.81rem; }',
    '.erp-ta { font-family: inherit; line-height: 1.45; resize: vertical; }',
    '.erp-inp:focus, .erp-sel:focus, .erp-ta:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.erp-list { display: flex; flex-direction: column; gap: 6px; }',
    '.erp-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); font-size: 0.81rem; }',
    '.erp-item.alerta { border-left: 3px solid var(--danger); }',
    '.erp-item.ok { border-left: 3px solid var(--ok); }',
    '.erp-item.warn { border-left: 3px solid var(--warn); }',
    '.erp-badge { font-size: 0.68rem; padding: 2px 7px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg); color: var(--muted); white-space: nowrap; }',
    '.erp-badge.ok { color: var(--ok); border-color: var(--ok); background: rgba(22, 163, 74, 0.12); }',
    '.erp-badge.warn { color: var(--warn); border-color: var(--warn); background: rgba(217, 119, 6, 0.12); }',
    '.erp-badge.err { color: var(--danger); border-color: var(--danger); background: rgba(224, 69, 94, 0.12); }',
    '.erp-badge.ac { color: var(--accent); border-color: var(--accent); background: var(--hover); }',
    '.erp-mini { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 6px; padding: 3px 7px; font-size: 0.72rem; cursor: pointer; }',
    '.erp-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.erp-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.erp-tbl-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: 9px; background: var(--panel); }',
    '.erp-tbl { width: 100%; border-collapse: collapse; font-size: 0.78rem; }',
    '.erp-tbl th, .erp-tbl td { border-bottom: 1px solid var(--border); padding: 6px 8px; text-align: left; }',
    '.erp-tbl th { background: var(--bg-soft); color: var(--muted); font-weight: 600; }',
    '.erp-tbl td.num, .erp-tbl th.num { text-align: right; font-family: ui-monospace, Consolas, monospace; }',
    '.erp-timer { font-family: ui-monospace, Consolas, monospace; font-size: 1.5rem; font-weight: 700; color: var(--accent); }',
    '.erp-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.erp-empty { text-align: center; color: var(--muted); font-size: 0.8rem; padding: 16px 8px; }',
    '@media (max-width: 720px) { .erp-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); } .erp-grid2, .erp-grid3, .erp-grid4 { grid-template-columns: minmax(0, 1fr); } .erp-item { flex-direction: column; align-items: stretch; } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  const uid = (p) => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  function hojeISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function mesAtualISO() { return hojeISO().slice(0, 7); }
  function fmtDataBR(iso) {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? (m[3] + '/' + m[2] + '/' + m[1]) : (iso || '—');
  }
  function fmtBRL(n) {
    const v = Number(n) || 0;
    return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function parseNum(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
    const s = String(v || '').trim().replace(/^R\$\s*/i, '').replace(/\s+/g, '');
    if (!s) return 0;
    const ns = (s.includes(',') && s.includes('.'))
      ? (s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, ''))
      : s.replace(',', '.');
    const n = Number(ns);
    return Number.isFinite(n) ? n : 0;
  }
  function fmtHMS(seg) {
    const s = Math.max(0, Math.floor(seg));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }
  function wsKey() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.workspace === 'bloqueado') return 'ws_default';
    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    return (ws && ws.id) ? String(ws.id) : 'ws_default';
  }

  // ---------- Estado e Persistência ----------
  function estadoPadrao() {
    return {
      emissor: { nome: '', doc: '', contato: '' },
      pessoas: [],    // { id, tipo: 'cliente'|'fornecedor', nome, doc, contato }
      itens: [],      // { id, tipo: 'produto'|'servico', sku, nome, custo, preco, estoque, minimo }
      movs: [],       // { id, itemId, itemNome, tipo: 'entrada'|'saida', qtd, data, obs }
      pedidos: [],    // { id, num, clienteId, clienteNome, data, status, desconto, frete, itens:[{itemId,nome,qtd,preco,tipo}], baixado, lancadoFin, obs }
      horas: [],      // { id, cliente, projeto, data, segundos, valorHora, faturado }
      contratos: [],  // { id, tipo: 'receita'|'despesa', parte, titulo, valor, ciclo: 'mensal'|'anual', diaVenc, inicio, renovacao, ativo }
      fin: [],        // { id, tipo: 'receita'|'despesa', data, categoria, desc, valor, status: 'pago'|'pendente', refId }
      seqPedido: 1,
      updatedAt: 0,
    };
  }

  let db = estadoPadrao();
  let abaAtiva = 'fin';
  let mesFin = mesAtualISO();
  let subCad = 'pessoas';
  let pedDraftItens = [];
  let carregado = false;
  let iaOcupada = false;

  let hrTimer = null;
  let hrInicioTs = 0;
  let hrAcumSeg = 0;
  let hrClienteTmp = '';
  let hrProjetoTmp = '';
  let hrValorTmp = '120';

  async function carregarDB() {
    if (!store) { carregado = true; return; }
    try {
      const s = await store.get('state:' + wsKey(), null);
      if (s && typeof s === 'object') {
        const def = estadoPadrao();
        db = Object.assign(def, s);
        db.emissor = Object.assign(def.emissor, s.emissor || {});
        ['pessoas', 'itens', 'movs', 'pedidos', 'horas', 'contratos', 'fin'].forEach((k) => {
          if (!Array.isArray(db[k])) db[k] = [];
        });
        db.seqPedido = Math.max(1, Number(db.seqPedido) || (db.pedidos.length + 1));
      } else {
        db = estadoPadrao();
      }
    } catch (e) {
      db = estadoPadrao();
    }
    carregado = true;
  }

  async function salvarDB() {
    db.updatedAt = Date.now();
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') {
      setStatus('🔒 Armazenamento bloqueado — alterações ficam só nesta sessão.');
      return;
    }
    try { await store.set('state:' + wsKey(), db); }
    catch (e) {
      if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) setStatus('⚠️ ' + e.message);
    }
  }

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card erp-card">' +
      '<div class="erp-head">' +
        '<h3>🏢 Mini-ERP Completo</h3>' +
        '<button type="button" class="btn-ui" id="erp-fechar">✕</button>' +
      '</div>' +
      '<div class="erp-tabs" id="erp-tabs">' +
        '<button type="button" class="chip ativo" data-tab="fin">💰 Financeiro &amp; DRE</button>' +
        '<button type="button" class="chip" data-tab="pedidos">🧾 Pedidos &amp; OS</button>' +
        '<button type="button" class="chip" data-tab="estoque">📦 Estoque</button>' +
        '<button type="button" class="chip" data-tab="horas">⏱️ Horas &amp; Serviços</button>' +
        '<button type="button" class="chip" data-tab="contratos">📑 Contratos &amp; MRR</button>' +
        '<button type="button" class="chip" data-tab="cadastros">👥 Cadastros</button>' +
      '</div>' +
      '<div class="erp-body" id="erp-body"></div>' +
      '<div class="erp-foot">' +
        '<small id="erp-status" style="color:var(--muted); font-size:0.74rem;">100% offline · integrado ao Backup Completo</small>' +
        '<div class="erp-row" id="erp-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#erp-body');
  const statusEl = modal.querySelector('#erp-status');
  const footActs = modal.querySelector('#erp-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  function totalPedido(p) {
    const sub = (p.itens || []).reduce((a, x) => a + (Number(x.qtd) || 0) * (Number(x.preco) || 0), 0);
    return Math.max(0, sub - (Number(p.desconto) || 0) + (Number(p.frete) || 0));
  }

  // ---------- ABA 1: FINANCEIRO & DRE MENSAL (+ COPILOTO IA) ----------
  function renderFinanceiro() {
    footActs.innerHTML = '';
    const lancMes = db.fin.filter((l) => String(l.data || '').startsWith(mesFin)).sort((a, b) => (b.data || '').localeCompare(a.data || ''));
    const recPaga = lancMes.filter((l) => l.tipo === 'receita' && l.status === 'pago').reduce((a, l) => a + l.valor, 0);
    const despPaga = lancMes.filter((l) => l.tipo === 'despesa' && l.status === 'pago').reduce((a, l) => a + l.valor, 0);
    const aReceber = lancMes.filter((l) => l.tipo === 'receita' && l.status === 'pendente').reduce((a, l) => a + l.valor, 0);
    const aPagar = lancMes.filter((l) => l.tipo === 'despesa' && l.status === 'pendente').reduce((a, l) => a + l.valor, 0);
    const resultado = recPaga - despPaga;

    const catMap = new Map();
    for (const l of lancMes) {
      const k = (l.tipo === 'receita' ? '🟢 ' : '🔴 ') + (l.categoria || 'Geral');
      catMap.set(k, (catMap.get(k) || 0) + l.valor);
    }

    bodyEl.innerHTML =
      '<div class="erp-between">' +
        '<div class="erp-row"><label style="font-size:0.78rem; color:var(--muted);">Mês de referência:</label><input id="fn-mes" class="erp-inp" style="width:155px;" type="month" value="' + esc(mesFin) + '" /></div>' +
        '<button type="button" id="fn-ia" class="btn-sec"' + (iaOcupada ? ' disabled' : '') + '>' + (iaOcupada ? '⏳ Analisando...' : '✨ Copiloto Gerencial (IA)') + '</button>' +
      '</div>' +
      '<div class="erp-kpis">' +
        '<div class="erp-kpi ok"><small>Receita Realizada</small><strong>' + fmtBRL(recPaga) + '</strong></div>' +
        '<div class="erp-kpi err"><small>Despesa Paga</small><strong>' + fmtBRL(despPaga) + '</strong></div>' +
        '<div class="erp-kpi ' + (resultado >= 0 ? 'ok' : 'err') + '"><small>Resultado Líquido (DRE)</small><strong>' + fmtBRL(resultado) + '</strong></div>' +
        '<div class="erp-kpi warn"><small>A Receber / A Pagar</small><strong>' + fmtBRL(aReceber) + ' / ' + fmtBRL(aPagar) + '</strong></div>' +
      '</div>' +
      '<form id="fn-form" class="erp-box">' +
        '<div class="erp-grid4">' +
          '<select id="fn-tipo" class="erp-sel"><option value="receita">🟢 Receita / Entrada</option><option value="despesa">🔴 Despesa / Saída</option></select>' +
          '<input id="fn-desc" class="erp-inp" placeholder="Descrição do lançamento..." />' +
          '<input id="fn-cat" class="erp-inp" placeholder="Categoria (Vendas, Fixo, Insumo)" />' +
          '<input id="fn-val" class="erp-inp" placeholder="Valor R$" />' +
        '</div>' +
        '<div class="erp-row">' +
          '<input id="fn-dt" class="erp-inp" style="width:150px;" type="date" value="' + hojeISO() + '" />' +
          '<select id="fn-st" class="erp-sel" style="width:140px;"><option value="pago">✓ Pago / Recebido</option><option value="pendente">⏳ Pendente</option></select>' +
          '<button type="submit" class="btn-primary">＋ Lançar</button>' +
        '</div>' +
      '</form>' +
      '<div id="fn-ia-out" class="erp-box" hidden></div>' +
      '<div class="erp-list" id="fn-list"></div>';

    const listEl = bodyEl.querySelector('#fn-list');
    if (!lancMes.length) {
      listEl.innerHTML = '<div class="erp-empty">Nenhum lançamento financeiro em ' + esc(mesFin) + '.</div>';
    } else {
      for (const l of lancMes) {
        const row = document.createElement('div');
        row.className = 'erp-item ' + (l.status === 'pendente' ? 'warn' : (l.tipo === 'receita' ? 'ok' : 'alerta'));
        row.innerHTML =
          '<div style="flex:1; min-width:0;">' +
            '<strong>' + (l.tipo === 'receita' ? '🟢 ' : '🔴 ') + esc(l.desc) + '</strong>' +
            '<div class="erp-row" style="margin-top:2px;"><span class="erp-badge">' + fmtDataBR(l.data) + '</span><span class="erp-badge">' + esc(l.categoria || 'Geral') + '</span><span class="erp-badge ' + (l.status === 'pago' ? 'ok' : 'warn') + '">' + (l.status === 'pago' ? '✓ Pago' : '⏳ Pendente') + '</span></div>' +
          '</div>' +
          '<div class="erp-row">' +
            '<strong style="font-family:ui-monospace,Consolas,monospace; color:' + (l.tipo === 'receita' ? 'var(--ok)' : 'var(--danger)') + ';">' + (l.tipo === 'receita' ? '+' : '−') + fmtBRL(l.valor) + '</strong>' +
            '<button type="button" class="erp-mini fn-tog">' + (l.status === 'pago' ? '↩' : '✓ Baixar') + '</button>' +
            '<button type="button" class="erp-mini del fn-del">🗑</button>' +
          '</div>';
        row.querySelector('.fn-tog').onclick = async () => { l.status = l.status === 'pago' ? 'pendente' : 'pago'; await salvarDB(); renderFinanceiro(); };
        row.querySelector('.fn-del').onclick = async () => { db.fin = db.fin.filter((x) => x.id !== l.id); await salvarDB(); renderFinanceiro(); };
        listEl.appendChild(row);
      }
    }

    bodyEl.querySelector('#fn-mes').onchange = (e) => { if (e.target.value) { mesFin = e.target.value; renderFinanceiro(); } };
    bodyEl.querySelector('#fn-form').onsubmit = async (e) => {
      e.preventDefault();
      const desc = bodyEl.querySelector('#fn-desc').value.trim();
      const val = parseNum(bodyEl.querySelector('#fn-val').value);
      if (!desc || val <= 0) { setStatus('⚠️ Informe descrição e valor positivo.'); return; }
      db.fin.unshift({
        id: uid('fn'),
        tipo: bodyEl.querySelector('#fn-tipo').value,
        data: bodyEl.querySelector('#fn-dt').value || hojeISO(),
        categoria: bodyEl.querySelector('#fn-cat').value.trim() || 'Geral',
        desc: desc.slice(0, 90),
        valor: val,
        status: bodyEl.querySelector('#fn-st').value,
        refId: '',
      });
      await salvarDB();
      renderFinanceiro();
      setStatus('✓ Lançamento registrado!');
    };

    bodyEl.querySelector('#fn-ia').onclick = async () => {
      if (iaOcupada) return;
      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (perms && perms.ia === 'off') { SEI.notify('🔒 Libere IA no botão 🔒 deste plugin.'); return; }
      const estBaixo = db.itens.filter((i) => i.tipo === 'produto' && i.estoque <= i.minimo).map((i) => i.nome + ' (' + i.estoque + '/' + i.minimo + ')');
      const mrr = db.contratos.filter((c) => c.ativo && c.tipo === 'receita').reduce((a, c) => a + (c.ciclo === 'anual' ? c.valor / 12 : c.valor), 0);
      const catsResumo = Array.from(catMap.entries()).map(([k, v]) => k + ': ' + fmtBRL(v)).join('; ');
      const prompt = 'Analise este resumo gerencial do Mini-ERP (mês ' + mesFin + ') e dê 4 recomendações práticas e diretas:\n' +
        '- Receita realizada: ' + fmtBRL(recPaga) + ' | Despesa paga: ' + fmtBRL(despPaga) + ' | Resultado: ' + fmtBRL(resultado) + '\n' +
        '- A receber: ' + fmtBRL(aReceber) + ' | A pagar: ' + fmtBRL(aPagar) + ' | MRR contratos ativos: ' + fmtBRL(mrr) + '\n' +
        '- Categorias do mês: ' + (catsResumo || 'nenhuma') + '\n' +
        '- Estoque em alerta: ' + (estBaixo.join(', ') || 'nenhum');

      iaOcupada = true;
      renderFinanceiro();
      setStatus('⏳ Copiloto gerencial analisando indicadores...');
      try {
        const resp = await SEI.askAI(prompt, { system: 'Você é um CFO consultivo objetivo. Responda em português em tópicos curtos.', temperature: 0.4, maxTokens: 650 });
        iaOcupada = false;
        renderFinanceiro();
        const box = bodyEl.querySelector('#fn-ia-out');
        box.hidden = false;
        box.innerHTML = '<strong style="font-size:0.82rem; color:var(--accent);">✨ Diagnóstico do Copiloto IA</strong><div style="font-size:0.8rem; white-space:pre-wrap; line-height:1.45;">' + esc(resp) + '</div>';
        setStatus('✓ Diagnóstico gerado!');
      } catch (e) {
        iaOcupada = false;
        if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) SEI.notify('🔒 ' + e.message);
        setStatus('⚠️ ' + ((e && e.message) || 'Falha na IA.'));
        renderFinanceiro();
      }
    };

    const bDre = document.createElement('button');
    bDre.type = 'button'; bDre.className = 'btn-primary'; bDre.textContent = '📄 Exportar DRE em Nota';
    bDre.onclick = async () => {
      const catRows = Array.from(catMap.entries()).map(([k, v]) => '| ' + k + ' | ' + fmtBRL(v) + ' |').join('\n') || '| — | R$ 0,00 |';
      const md = '# 💰 DRE Gerencial — ' + mesFin + '\n\n' +
        '| Indicador | Valor |\n| :--- | ---: |\n' +
        '| Receita Realizada | ' + fmtBRL(recPaga) + ' |\n' +
        '| Despesa Paga | ' + fmtBRL(despPaga) + ' |\n' +
        '| **Resultado Líquido** | **' + fmtBRL(resultado) + '** |\n' +
        '| A Receber (Pendente) | ' + fmtBRL(aReceber) + ' |\n' +
        '| A Pagar (Pendente) | ' + fmtBRL(aPagar) + ' |\n\n' +
        '## 📊 Por Categoria\n| Categoria | Total |\n| :--- | ---: |\n' + catRows + '\n';
      try {
        await SEI.createNote({ title: 'DRE — ' + mesFin, content: md, tags: ['erp', 'dre', 'financeiro'], open: true });
        modal.hidden = true;
      } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para exportar DRE.')); }
    };
    footActs.appendChild(bDre);
    setStatus('DRE ' + mesFin + ': ' + lancMes.length + ' lançamento(s)');
  }

  // ---------- ABA 2: PEDIDOS, ORDENS DE SERVIÇO & RECIBOS ----------
  function renderPedidos() {
    footActs.innerHTML = '';
    const clientes = db.pessoas.filter((p) => p.tipo === 'cliente');
    const subDraft = pedDraftItens.reduce((a, x) => a + x.qtd * x.preco, 0);

    bodyEl.innerHTML =
      '<div class="erp-box">' +
        '<strong style="font-size:0.83rem;">＋ Novo Pedido / Orçamento / OS (#' + db.seqPedido + ')</strong>' +
        '<div class="erp-grid3">' +
          '<div class="erp-field"><label>Cliente</label><select id="pd-cli" class="erp-sel"><option value="">Cliente avulso</option>' + clientes.map((c) => '<option value="' + esc(c.id) + '">' + esc(c.nome) + '</option>').join('') + '</select></div>' +
          '<div class="erp-field"><label>Nome avulso (se não cadastrado)</label><input id="pd-cli-av" class="erp-inp" placeholder="Nome do cliente..." /></div>' +
          '<div class="erp-field"><label>Status inicial</label><select id="pd-st" class="erp-sel"><option value="orcamento">📝 Orçamento</option><option value="aprovado">✅ Aprovado</option><option value="concluido">🏆 Concluído</option></select></div>' +
        '</div>' +
        '<div class="erp-row">' +
          '<select id="pd-it-sel" class="erp-sel" style="flex:2; min-width:150px;"><option value="">Escolher produto/serviço cadastrado...</option>' + db.itens.map((it) => '<option value="' + esc(it.id) + '">' + (it.tipo === 'produto' ? '📦 ' : '🛠️ ') + esc(it.nome) + ' (' + fmtBRL(it.preco) + ')</option>').join('') + '</select>' +
          '<input id="pd-it-qtd" class="erp-inp" style="width:72px;" type="number" min="1" step="0.5" value="1" title="Quantidade" />' +
          '<button type="button" id="pd-it-add" class="btn-sec">＋ Item</button>' +
        '</div>' +
        (pedDraftItens.length
          ? '<div class="erp-list">' + pedDraftItens.map((it, idx) =>
              '<div class="erp-item"><span>' + esc(it.nome) + ' × ' + it.qtd + ' (' + fmtBRL(it.preco) + ')</span><div class="erp-row"><strong>' + fmtBRL(it.qtd * it.preco) + '</strong><button type="button" class="erp-mini del pd-rm-it" data-ix="' + idx + '">✕</button></div></div>'
            ).join('') + '</div>'
          : '<small style="color:var(--muted);">Adicione itens cadastrados (ou clique em ＋ Item para inserir avulso).</small>') +
        '<div class="erp-grid3">' +
          '<div class="erp-field"><label>Desconto (R$)</label><input id="pd-desc" class="erp-inp" value="0" /></div>' +
          '<div class="erp-field"><label>Frete / Adicional (R$)</label><input id="pd-frete" class="erp-inp" value="0" /></div>' +
          '<div class="erp-field"><label>Observações / Condições</label><input id="pd-obs" class="erp-inp" placeholder="Pix, prazo 7 dias..." /></div>' +
        '</div>' +
        '<div class="erp-between">' +
          '<strong>Subtotal itens: ' + fmtBRL(subDraft) + '</strong>' +
          '<button type="button" id="pd-criar" class="btn-primary">💾 Salvar Pedido / OS</button>' +
        '</div>' +
      '</div>' +
      '<div class="erp-list" id="pd-list"></div>';

    bodyEl.querySelectorAll('.pd-rm-it').forEach((b) => {
      b.onclick = () => { pedDraftItens.splice(Number(b.getAttribute('data-ix')), 1); renderPedidos(); };
    });

    bodyEl.querySelector('#pd-it-add').onclick = () => {
      const idIt = bodyEl.querySelector('#pd-it-sel').value;
      const qtd = Math.max(0.1, parseNum(bodyEl.querySelector('#pd-it-qtd').value) || 1);
      if (!idIt) {
        const nomeAv = prompt('Nome do item/serviço avulso:');
        if (!nomeAv || !nomeAv.trim()) return;
        const precoAv = parseNum(prompt('Preço unitário (R$):', '100'));
        pedDraftItens.push({ itemId: '', nome: nomeAv.trim(), qtd, preco: precoAv, tipo: 'servico' });
      } else {
        const it = db.itens.find((x) => x.id === idIt);
        if (!it) return;
        pedDraftItens.push({ itemId: it.id, nome: it.nome, qtd, preco: it.preco, tipo: it.tipo });
      }
      renderPedidos();
    };

    bodyEl.querySelector('#pd-criar').onclick = async () => {
      if (!pedDraftItens.length) { setStatus('⚠️ Adicione ao menos 1 item ao pedido.'); return; }
      const cliId = bodyEl.querySelector('#pd-cli').value;
      const cliObj = clientes.find((c) => c.id === cliId);
      const cliNome = cliObj ? cliObj.nome : (bodyEl.querySelector('#pd-cli-av').value.trim() || 'Cliente Avulso');
      const novo = {
        id: uid('pd'),
        num: db.seqPedido++,
        clienteId: cliId,
        clienteNome: cliNome,
        data: hojeISO(),
        status: bodyEl.querySelector('#pd-st').value,
        desconto: parseNum(bodyEl.querySelector('#pd-desc').value),
        frete: parseNum(bodyEl.querySelector('#pd-frete').value),
        itens: pedDraftItens.slice(),
        baixado: false,
        lancadoFin: false,
        obs: bodyEl.querySelector('#pd-obs').value.trim(),
      };
      db.pedidos.unshift(novo);
      pedDraftItens = [];
      await salvarDB();
      renderPedidos();
      setStatus('✓ Pedido #' + novo.num + ' criado!');
    };

    const listEl = bodyEl.querySelector('#pd-list');
    if (!db.pedidos.length) {
      listEl.innerHTML = '<div class="erp-empty">Nenhum pedido ou orçamento emitido ainda.</div>';
    } else {
      for (const p of db.pedidos) {
        const tot = totalPedido(p);
        const row = document.createElement('div');
        row.className = 'erp-item ' + (p.status === 'concluido' ? 'ok' : p.status === 'aprovado' ? 'warn' : '');
        row.innerHTML =
          '<div style="flex:1; min-width:0;">' +
            '<strong>#' + p.num + ' · ' + esc(p.clienteNome) + ' — ' + fmtBRL(tot) + '</strong>' +
            '<div class="erp-row" style="margin-top:3px;">' +
              '<span class="erp-badge">' + fmtDataBR(p.data) + '</span>' +
              '<span class="erp-badge ac">' + esc(p.status.toUpperCase()) + '</span>' +
              (p.baixado ? '<span class="erp-badge ok">📦 Estoque baixado</span>' : '') +
              (p.lancadoFin ? '<span class="erp-badge ok">💰 No Financeiro</span>' : '') +
            '</div>' +
          '</div>' +
          '<div class="erp-row">' +
            (!p.lancadoFin ? '<button type="button" class="erp-mini pd-fat" title="Baixar estoque e lançar em Receitas">💰 Faturar</button>' : '') +
            '<button type="button" class="erp-mini pd-doc" title="Gerar Orçamento/Recibo em Nota">📄 Recibo/Nota</button>' +
            '<button type="button" class="erp-mini del pd-del">🗑</button>' +
          '</div>';

        const bFat = row.querySelector('.pd-fat');
        if (bFat) {
          bFat.onclick = async () => {
            if (!p.baixado) {
              for (const it of p.itens || []) {
                if (!it.itemId) continue;
                const prod = db.itens.find((x) => x.id === it.itemId && x.tipo === 'produto');
                if (prod) {
                  prod.estoque = Math.max(0, (Number(prod.estoque) || 0) - (Number(it.qtd) || 0));
                  db.movs.unshift({ id: uid('mv'), itemId: prod.id, itemNome: prod.nome, tipo: 'saida', qtd: it.qtd, data: hojeISO(), obs: 'Pedido #' + p.num });
                }
              }
              p.baixado = true;
            }
            p.status = 'concluido';
            p.lancadoFin = true;
            db.fin.unshift({
              id: uid('fn'),
              tipo: 'receita',
              data: hojeISO(),
              categoria: 'Vendas / OS',
              desc: 'Pedido #' + p.num + ' — ' + p.clienteNome,
              valor: tot,
              status: 'pago',
              refId: p.id,
            });
            await salvarDB();
            renderPedidos();
            setStatus('✓ Pedido #' + p.num + ' faturado (estoque atualizado + receita lançada)!');
          };
        }

        row.querySelector('.pd-doc').onclick = async () => {
          const tipoDoc = p.status === 'orcamento' ? 'Orçamento' : 'Recibo / OS';
          const emissorTxt = db.emissor.nome ? ('**Emissor:** ' + db.emissor.nome + (db.emissor.doc ? ' · ' + db.emissor.doc : '') + (db.emissor.contato ? ' · ' + db.emissor.contato : '') + '\n') : '';
          const md =
            '# 🧾 ' + tipoDoc + ' #' + p.num + '\n\n' +
            emissorTxt +
            '- **Cliente:** ' + p.clienteNome + '\n' +
            '- **Data:** ' + fmtDataBR(p.data) + ' · **Status:** ' + p.status.toUpperCase() + '\n\n' +
            '| Item | Qtd | Unitário | Subtotal |\n| :--- | :---: | ---: | ---: |\n' +
            p.itens.map((x) => '| ' + x.nome + ' | ' + x.qtd + ' | ' + fmtBRL(x.preco) + ' | ' + fmtBRL(x.qtd * x.preco) + ' |').join('\n') + '\n\n' +
            (p.desconto ? '- **Desconto:** −' + fmtBRL(p.desconto) + '\n' : '') +
            (p.frete ? '- **Frete / Adicional:** +' + fmtBRL(p.frete) + '\n' : '') +
            '- **TOTAL:** **' + fmtBRL(tot) + '**\n' +
            (p.obs ? '\n> **Observações:** ' + p.obs + '\n' : '');
          try {
            await SEI.createNote({ title: tipoDoc + ' #' + p.num + ' — ' + p.clienteNome, content: md, tags: ['erp', 'recibo'], open: true });
            modal.hidden = true;
          } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para gerar documento.')); }
        };

        row.querySelector('.pd-del').onclick = async () => {
          db.pedidos = db.pedidos.filter((x) => x.id !== p.id);
          await salvarDB(); renderPedidos();
        };
        listEl.appendChild(row);
      }
    }
    setStatus(db.pedidos.length + ' pedido(s) / OS');
  }

  // ---------- ABA 3: ESTOQUE ----------
  function renderEstoque() {
    footActs.innerHTML = '';
    const produtos = db.itens.filter((i) => i.tipo === 'produto');
    const emAlerta = produtos.filter((i) => (Number(i.estoque) || 0) <= (Number(i.minimo) || 0));
    const valEstoque = produtos.reduce((a, i) => a + (Number(i.estoque) || 0) * (Number(i.custo) || 0), 0);

    bodyEl.innerHTML =
      '<div class="erp-kpis">' +
        '<div class="erp-kpi ac"><small>Produtos Cadastrados</small><strong>' + produtos.length + '</strong></div>' +
        '<div class="erp-kpi ' + (emAlerta.length ? 'err' : 'ok') + '"><small>Abaixo do Mínimo</small><strong>' + emAlerta.length + '</strong></div>' +
        '<div class="erp-kpi"><small>Valor em Estoque (Custo)</small><strong>' + fmtBRL(valEstoque) + '</strong></div>' +
        '<div class="erp-kpi"><small>Movimentações</small><strong>' + db.movs.length + '</strong></div>' +
      '</div>' +
      '<form id="es-mov-form" class="erp-box">' +
        '<strong style="font-size:0.82rem;">🔄 Movimentar Estoque (Entrada / Saída)</strong>' +
        '<div class="erp-grid4">' +
          '<select id="es-prod" class="erp-sel">' + (produtos.length ? produtos.map((p) => '<option value="' + esc(p.id) + '">' + esc(p.nome) + ' (saldo: ' + p.estoque + ')</option>').join('') : '<option value="">Cadastre um produto em Cadastros</option>') + '</select>' +
          '<select id="es-tipo" class="erp-sel"><option value="entrada">⬆ Entrada (Compra/Ajuste)</option><option value="saida">⬇ Saída (Uso/Perda)</option></select>' +
          '<input id="es-qtd" class="erp-inp" type="number" min="0.1" step="0.5" value="1" placeholder="Qtd" />' +
          '<input id="es-obs" class="erp-inp" placeholder="Motivo / NF..." />' +
        '</div>' +
        '<div class="erp-row" style="justify-content:flex-end;"><button type="submit" class="btn-primary"' + (!produtos.length ? ' disabled' : '') + '>Registrar Movimento</button></div>' +
      '</form>' +
      '<div class="erp-list" id="es-list"></div>';

    const listEl = bodyEl.querySelector('#es-list');
    if (!produtos.length) {
      listEl.innerHTML = '<div class="erp-empty">Nenhum produto físico cadastrado. Adicione produtos na aba <strong>👥 Cadastros → Itens</strong>.</div>';
    } else {
      for (const p of produtos) {
        const baixo = (Number(p.estoque) || 0) <= (Number(p.minimo) || 0);
        const margem = p.preco > 0 ? Math.round(((p.preco - p.custo) / p.preco) * 100) : 0;
        const row = document.createElement('div');
        row.className = 'erp-item ' + (baixo ? 'alerta' : 'ok');
        row.innerHTML =
          '<div style="flex:1; min-width:0;">' +
            '<strong>📦 ' + esc(p.nome) + (p.sku ? ' <small style="color:var(--muted);">[' + esc(p.sku) + ']</small>' : '') + '</strong>' +
            '<div class="erp-row" style="margin-top:2px;"><span class="erp-badge ' + (baixo ? 'err' : 'ok') + '">Saldo: ' + p.estoque + ' (mín. ' + p.minimo + ')</span><span class="erp-badge">Custo ' + fmtBRL(p.custo) + ' · Venda ' + fmtBRL(p.preco) + ' (' + margem + '%)</span></div>' +
          '</div>';
        listEl.appendChild(row);
      }
    }

    bodyEl.querySelector('#es-mov-form').onsubmit = async (e) => {
      e.preventDefault();
      const pid = bodyEl.querySelector('#es-prod').value;
      const prod = produtos.find((x) => x.id === pid);
      const qtd = Math.max(0.1, parseNum(bodyEl.querySelector('#es-qtd').value));
      const tipo = bodyEl.querySelector('#es-tipo').value;
      if (!prod) return;
      prod.estoque = tipo === 'entrada' ? (Number(prod.estoque) || 0) + qtd : Math.max(0, (Number(prod.estoque) || 0) - qtd);
      db.movs.unshift({ id: uid('mv'), itemId: prod.id, itemNome: prod.nome, tipo, qtd, data: hojeISO(), obs: bodyEl.querySelector('#es-obs').value.trim() });
      db.movs = db.movs.slice(0, 100);
      await salvarDB();
      renderEstoque();
      setStatus('✓ Saldo de "' + prod.nome + '" atualizado para ' + prod.estoque);
    };
    setStatus(produtos.length + ' produto(s) · ' + emAlerta.length + ' em alerta de estoque mínimo');
  }

  // ---------- ABA 4: HORAS & SERVIÇOS ----------
  function segAtualCrono() {
    return hrAcumSeg + (hrTimer ? Math.floor((Date.now() - hrInicioTs) / 1000) : 0);
  }

  function renderHoras() {
    footActs.innerHTML = '';
    const totSeg = db.horas.reduce((a, h) => a + (Number(h.segundos) || 0), 0);
    const totVal = db.horas.reduce((a, h) => a + ((Number(h.segundos) || 0) / 3600) * (Number(h.valorHora) || 0), 0);

    bodyEl.innerHTML =
      '<div class="erp-box">' +
        '<div class="erp-between">' +
          '<div><small style="color:var(--muted);">Cronômetro de Serviço</small><div id="hr-disp" class="erp-timer">' + fmtHMS(segAtualCrono()) + '</div></div>' +
          '<div class="erp-row">' +
            '<button type="button" id="hr-play" class="btn-primary">' + (hrTimer ? '⏸ Pausar' : '▶ Iniciar') + '</button>' +
            '<button type="button" id="hr-save" class="btn-sec">💾 Salvar Registro</button>' +
            '<button type="button" id="hr-zero" class="btn-sec">⟳ Zerar</button>' +
          '</div>' +
        '</div>' +
        '<div class="erp-grid3">' +
          '<input id="hr-cli" class="erp-inp" value="' + esc(hrClienteTmp) + '" placeholder="Cliente..." />' +
          '<input id="hr-prj" class="erp-inp" value="' + esc(hrProjetoTmp) + '" placeholder="Projeto / Atividade..." />' +
          '<input id="hr-vh" class="erp-inp" value="' + esc(hrValorTmp) + '" placeholder="Valor/hora (R$)" />' +
        '</div>' +
      '</div>' +
      '<div class="erp-list" id="hr-list"></div>';

    bodyEl.querySelector('#hr-cli').oninput = (e) => { hrClienteTmp = e.target.value; };
    bodyEl.querySelector('#hr-prj').oninput = (e) => { hrProjetoTmp = e.target.value; };
    bodyEl.querySelector('#hr-vh').oninput = (e) => { hrValorTmp = e.target.value; };

    bodyEl.querySelector('#hr-play').onclick = () => {
      if (hrTimer) {
        hrAcumSeg = segAtualCrono();
        clearInterval(hrTimer); hrTimer = null;
      } else {
        hrInicioTs = Date.now();
        hrTimer = setInterval(() => {
          const el = bodyEl.querySelector('#hr-disp');
          if (el) el.textContent = fmtHMS(segAtualCrono());
        }, 1000);
      }
      renderHoras();
    };
    bodyEl.querySelector('#hr-zero').onclick = () => {
      if (hrTimer) { clearInterval(hrTimer); hrTimer = null; }
      hrAcumSeg = 0; renderHoras();
    };
    bodyEl.querySelector('#hr-save').onclick = async () => {
      const seg = segAtualCrono();
      if (seg < 10) { setStatus('⚠️ Cronometre pelo menos 10 segundos.'); return; }
      if (hrTimer) { clearInterval(hrTimer); hrTimer = null; }
      db.horas.unshift({
        id: uid('hr'),
        cliente: hrClienteTmp.trim() || 'Geral',
        projeto: hrProjetoTmp.trim() || 'Serviço técnico',
        data: hojeISO(),
        segundos: seg,
        valorHora: parseNum(hrValorTmp),
        faturado: false,
      });
      hrAcumSeg = 0;
      await salvarDB();
      renderHoras();
      setStatus('✓ Horas salvas!');
    };

    const listEl = bodyEl.querySelector('#hr-list');
    if (!db.horas.length) {
      listEl.innerHTML = '<div class="erp-empty">Nenhum apontamento de horas salvo.</div>';
    } else {
      for (const h of db.horas) {
        const val = (h.segundos / 3600) * (Number(h.valorHora) || 0);
        const row = document.createElement('div');
        row.className = 'erp-item ' + (h.faturado ? 'ok' : 'warn');
        row.innerHTML =
          '<div style="flex:1; min-width:0;">' +
            '<strong>⏱️ ' + esc(h.projeto) + ' · ' + esc(h.cliente) + '</strong>' +
            '<div class="erp-row" style="margin-top:2px;"><span class="erp-badge">' + fmtDataBR(h.data) + '</span><span class="erp-badge ac">' + fmtHMS(h.segundos) + ' × ' + fmtBRL(h.valorHora) + '/h</span><span class="erp-badge ok">' + fmtBRL(val) + '</span></div>' +
          '</div>' +
          '<div class="erp-row">' +
            (!h.faturado ? '<button type="button" class="erp-mini hr-fat">💰 Lançar Receita</button>' : '<span class="erp-badge ok">✓ Faturado</span>') +
            '<button type="button" class="erp-mini del hr-del">🗑</button>' +
          '</div>';
        const bFat = row.querySelector('.hr-fat');
        if (bFat) {
          bFat.onclick = async () => {
            h.faturado = true;
            db.fin.unshift({ id: uid('fn'), tipo: 'receita', data: hojeISO(), categoria: 'Serviços / Horas', desc: h.projeto + ' (' + h.cliente + ' · ' + fmtHMS(h.segundos) + ')', valor: Number(val.toFixed(2)), status: 'pago', refId: h.id });
            await salvarDB();
            renderHoras();
            setStatus('✓ Horas faturadas no Financeiro!');
          };
        }
        row.querySelector('.hr-del').onclick = async () => { db.horas = db.horas.filter((x) => x.id !== h.id); await salvarDB(); renderHoras(); };
        listEl.appendChild(row);
      }
    }
    setStatus('Total acumulado: ' + fmtHMS(totSeg) + ' · ' + fmtBRL(totVal));
  }

  // ---------- ABA 5: CONTRATOS & RECORRÊNCIAS ----------
  function renderContratos() {
    footActs.innerHTML = '';
    const ativos = db.contratos.filter((c) => c.ativo);
    const mrrRec = ativos.filter((c) => c.tipo === 'receita').reduce((a, c) => a + (c.ciclo === 'anual' ? c.valor / 12 : c.valor), 0);
    const mrrDesp = ativos.filter((c) => c.tipo === 'despesa').reduce((a, c) => a + (c.ciclo === 'anual' ? c.valor / 12 : c.valor), 0);

    bodyEl.innerHTML =
      '<div class="erp-kpis">' +
        '<div class="erp-kpi ok"><small>MRR Receita Recorrente</small><strong>' + fmtBRL(mrrRec) + '</strong></div>' +
        '<div class="erp-kpi err"><small>Custo Fixo Mensal</small><strong>' + fmtBRL(mrrDesp) + '</strong></div>' +
        '<div class="erp-kpi ac"><small>MRR Líquido</small><strong>' + fmtBRL(mrrRec - mrrDesp) + '</strong></div>' +
        '<div class="erp-kpi"><small>ARR Projetado (12m)</small><strong>' + fmtBRL(mrrRec * 12) + '</strong></div>' +
      '</div>' +
      '<form id="ct-form" class="erp-box">' +
        '<div class="erp-grid4">' +
          '<select id="ct-tipo" class="erp-sel"><option value="receita">🟢 Receita (Cliente)</option><option value="despesa">🔴 Despesa (Assinatura/Fixo)</option></select>' +
          '<input id="ct-parte" class="erp-inp" placeholder="Cliente / Fornecedor..." />' +
          '<input id="ct-tit" class="erp-inp" placeholder="Objeto do contrato..." />' +
          '<input id="ct-val" class="erp-inp" placeholder="Valor R$" />' +
        '</div>' +
        '<div class="erp-row">' +
          '<select id="ct-ciclo" class="erp-sel" style="width:130px;"><option value="mensal">Mensal</option><option value="anual">Anual</option></select>' +
          '<input id="ct-dia" class="erp-inp" style="width:110px;" type="number" min="1" max="31" value="10" placeholder="Dia venc." title="Dia de vencimento" />' +
          '<input id="ct-ren" class="erp-inp" style="width:155px;" type="date" title="Data de renovação/reajuste" />' +
          '<button type="submit" class="btn-primary">＋ Adicionar Contrato</button>' +
        '</div>' +
      '</form>' +
      '<div class="erp-list" id="ct-list"></div>';

    const listEl = bodyEl.querySelector('#ct-list');
    if (!db.contratos.length) {
      listEl.innerHTML = '<div class="erp-empty">Nenhum contrato ou recorrência cadastrada.</div>';
    } else {
      for (const c of db.contratos) {
        const row = document.createElement('div');
        row.className = 'erp-item ' + (!c.ativo ? '' : (c.tipo === 'receita' ? 'ok' : 'alerta'));
        row.innerHTML =
          '<div style="flex:1; min-width:0;">' +
            '<strong>' + (c.tipo === 'receita' ? '🟢 ' : '🔴 ') + esc(c.titulo) + ' · ' + esc(c.parte) + '</strong>' +
            '<div class="erp-row" style="margin-top:2px;"><span class="erp-badge ac">' + fmtBRL(c.valor) + ' / ' + c.ciclo + '</span><span class="erp-badge">Venc. dia ' + c.diaVenc + '</span>' + (c.renovacao ? '<span class="erp-badge warn">Renov. ' + fmtDataBR(c.renovacao) + '</span>' : '') + '</div>' +
          '</div>' +
          '<div class="erp-row">' +
            '<button type="button" class="erp-mini ct-lancar" title="Gerar lançamento no Financeiro deste mês">💰 Lançar mês</button>' +
            '<button type="button" class="erp-mini ct-tog">' + (c.ativo ? '⏸ Pausar' : '▶ Ativar') + '</button>' +
            '<button type="button" class="erp-mini del ct-del">🗑</button>' +
          '</div>';
        row.querySelector('.ct-lancar').onclick = async () => {
          db.fin.unshift({
            id: uid('fn'),
            tipo: c.tipo,
            data: mesFin + '-' + String(Math.min(28, Number(c.diaVenc) || 10)).padStart(2, '0'),
            categoria: 'Contratos / Recorrência',
            desc: c.titulo + ' (' + c.parte + ')',
            valor: c.valor,
            status: 'pendente',
            refId: c.id,
          });
          await salvarDB();
          setStatus('✓ Contrato lançado como pendente no Financeiro (' + mesFin + ')!');
        };
        row.querySelector('.ct-tog').onclick = async () => { c.ativo = !c.ativo; await salvarDB(); renderContratos(); };
        row.querySelector('.ct-del').onclick = async () => { db.contratos = db.contratos.filter((x) => x.id !== c.id); await salvarDB(); renderContratos(); };
        listEl.appendChild(row);
      }
    }

    bodyEl.querySelector('#ct-form').onsubmit = async (e) => {
      e.preventDefault();
      const parte = bodyEl.querySelector('#ct-parte').value.trim();
      const tit = bodyEl.querySelector('#ct-tit').value.trim();
      const val = parseNum(bodyEl.querySelector('#ct-val').value);
      if (!parte || !tit || val <= 0) { setStatus('⚠️ Preencha parte, objeto e valor.'); return; }
      db.contratos.unshift({
        id: uid('ct'),
        tipo: bodyEl.querySelector('#ct-tipo').value,
        parte: parte.slice(0, 70),
        titulo: tit.slice(0, 80),
        valor: val,
        ciclo: bodyEl.querySelector('#ct-ciclo').value,
        diaVenc: Math.max(1, Math.min(31, Number(bodyEl.querySelector('#ct-dia').value) || 10)),
        inicio: hojeISO(),
        renovacao: bodyEl.querySelector('#ct-ren').value || '',
        ativo: true,
      });
      await salvarDB();
      renderContratos();
      setStatus('✓ Contrato cadastrado!');
    };
    setStatus(ativos.length + ' contrato(s) ativo(s) · MRR líquido ' + fmtBRL(mrrRec - mrrDesp));
  }

  // ---------- ABA 6: CADASTROS ----------
  function renderCadastros() {
    footActs.innerHTML = '';
    bodyEl.innerHTML =
      '<div class="erp-row" id="cd-sub">' +
        '<button type="button" class="chip ' + (subCad === 'pessoas' ? 'ativo' : '') + '" data-sc="pessoas">👥 Clientes &amp; Fornecedores (' + db.pessoas.length + ')</button>' +
        '<button type="button" class="chip ' + (subCad === 'itens' ? 'ativo' : '') + '" data-sc="itens">📦 Produtos &amp; Serviços (' + db.itens.length + ')</button>' +
        '<button type="button" class="chip ' + (subCad === 'emissor' ? 'ativo' : '') + '" data-sc="emissor">🏢 Dados do Emissor</button>' +
      '</div><div id="cd-pane"></div>';

    bodyEl.querySelector('#cd-sub').onclick = (e) => {
      const b = e.target.closest('[data-sc]');
      if (b) { subCad = b.getAttribute('data-sc'); renderCadastros(); }
    };
    const pane = bodyEl.querySelector('#cd-pane');

    if (subCad === 'pessoas') {
      pane.innerHTML =
        '<form id="cd-p-form" class="erp-box">' +
          '<div class="erp-grid4">' +
            '<select id="cd-p-tipo" class="erp-sel"><option value="cliente">👤 Cliente</option><option value="fornecedor">🏭 Fornecedor</option></select>' +
            '<input id="cd-p-nome" class="erp-inp" placeholder="Nome / Razão Social *" />' +
            '<input id="cd-p-doc" class="erp-inp" placeholder="CPF / CNPJ" />' +
            '<input id="cd-p-cont" class="erp-inp" placeholder="WhatsApp / E-mail" />' +
          '</div>' +
          '<div class="erp-row" style="justify-content:flex-end;"><button type="submit" class="btn-primary">＋ Cadastrar</button></div>' +
        '</form><div class="erp-list" id="cd-p-list" style="margin-top:8px;"></div>';

      const list = pane.querySelector('#cd-p-list');
      if (!db.pessoas.length) list.innerHTML = '<div class="erp-empty">Nenhum cliente ou fornecedor cadastrado.</div>';
      else {
        for (const p of db.pessoas) {
          const row = document.createElement('div');
          row.className = 'erp-item';
          row.innerHTML = '<div><strong>' + (p.tipo === 'cliente' ? '👤 ' : '🏭 ') + esc(p.nome) + '</strong><div style="font-size:0.73rem; color:var(--muted);">' + esc(p.doc || '—') + ' · ' + esc(p.contato || '—') + '</div></div><button type="button" class="erp-mini del">🗑</button>';
          row.querySelector('.del').onclick = async () => { db.pessoas = db.pessoas.filter((x) => x.id !== p.id); await salvarDB(); renderCadastros(); };
          list.appendChild(row);
        }
      }
      pane.querySelector('#cd-p-form').onsubmit = async (e) => {
        e.preventDefault();
        const nome = pane.querySelector('#cd-p-nome').value.trim();
        if (!nome) return;
        db.pessoas.unshift({ id: uid('ps'), tipo: pane.querySelector('#cd-p-tipo').value, nome: nome.slice(0, 80), doc: pane.querySelector('#cd-p-doc').value.trim(), contato: pane.querySelector('#cd-p-cont').value.trim() });
        await salvarDB(); renderCadastros();
      };
    } else if (subCad === 'itens') {
      pane.innerHTML =
        '<form id="cd-i-form" class="erp-box">' +
          '<div class="erp-grid3">' +
            '<select id="cd-i-tipo" class="erp-sel"><option value="produto">📦 Produto (controla estoque)</option><option value="servico">🛠️ Serviço</option></select>' +
            '<input id="cd-i-nome" class="erp-inp" placeholder="Nome do item / serviço *" />' +
            '<input id="cd-i-sku" class="erp-inp" placeholder="Código / SKU (opcional)" />' +
          '</div>' +
          '<div class="erp-grid4">' +
            '<input id="cd-i-custo" class="erp-inp" placeholder="Custo R$" />' +
            '<input id="cd-i-preco" class="erp-inp" placeholder="Preço Venda R$" />' +
            '<input id="cd-i-est" class="erp-inp" type="number" value="0" placeholder="Saldo inicial" />' +
            '<input id="cd-i-min" class="erp-inp" type="number" value="5" placeholder="Estoque mínimo" />' +
          '</div>' +
          '<div class="erp-row" style="justify-content:flex-end;"><button type="submit" class="btn-primary">＋ Cadastrar Item</button></div>' +
        '</form><div class="erp-list" id="cd-i-list" style="margin-top:8px;"></div>';

      const list = pane.querySelector('#cd-i-list');
      if (!db.itens.length) list.innerHTML = '<div class="erp-empty">Nenhum produto ou serviço cadastrado.</div>';
      else {
        for (const it of db.itens) {
          const row = document.createElement('div');
          row.className = 'erp-item';
          row.innerHTML = '<div><strong>' + (it.tipo === 'produto' ? '📦 ' : '🛠️ ') + esc(it.nome) + '</strong><div style="font-size:0.73rem; color:var(--muted);">Custo ' + fmtBRL(it.custo) + ' · Venda ' + fmtBRL(it.preco) + (it.tipo === 'produto' ? (' · Saldo: ' + it.estoque) : '') + '</div></div><button type="button" class="erp-mini del">🗑</button>';
          row.querySelector('.del').onclick = async () => { db.itens = db.itens.filter((x) => x.id !== it.id); await salvarDB(); renderCadastros(); };
          list.appendChild(row);
        }
      }
      pane.querySelector('#cd-i-form').onsubmit = async (e) => {
        e.preventDefault();
        const nome = pane.querySelector('#cd-i-nome').value.trim();
        if (!nome) return;
        db.itens.unshift({
          id: uid('it'),
          tipo: pane.querySelector('#cd-i-tipo').value,
          nome: nome.slice(0, 80),
          sku: pane.querySelector('#cd-i-sku').value.trim(),
          custo: parseNum(pane.querySelector('#cd-i-custo').value),
          preco: parseNum(pane.querySelector('#cd-i-preco').value),
          estoque: parseNum(pane.querySelector('#cd-i-est').value),
          minimo: parseNum(pane.querySelector('#cd-i-min').value),
        });
        await salvarDB(); renderCadastros();
      };
    } else {
      pane.innerHTML =
        '<div class="erp-box">' +
          '<strong style="font-size:0.83rem;">🏢 Dados da sua Empresa / Profissional (usados nos Recibos e Orçamentos)</strong>' +
          '<div class="erp-grid3">' +
            '<div class="erp-field"><label>Nome / Empresa</label><input id="em-nome" class="erp-inp" value="' + esc(db.emissor.nome) + '" /></div>' +
            '<div class="erp-field"><label>CNPJ / CPF</label><input id="em-doc" class="erp-inp" value="' + esc(db.emissor.doc) + '" /></div>' +
            '<div class="erp-field"><label>WhatsApp / E-mail / Pix</label><input id="em-cont" class="erp-inp" value="' + esc(db.emissor.contato) + '" /></div>' +
          '</div>' +
          '<div class="erp-row" style="justify-content:flex-end;"><button type="button" id="em-save" class="btn-primary">💾 Salvar Emissor</button></div>' +
        '</div>';
      pane.querySelector('#em-save').onclick = async () => {
        db.emissor.nome = pane.querySelector('#em-nome').value.trim();
        db.emissor.doc = pane.querySelector('#em-doc').value.trim();
        db.emissor.contato = pane.querySelector('#em-cont').value.trim();
        await salvarDB();
        setStatus('✓ Dados do emissor salvos!');
      };
    }
    setStatus('Cadastros integrados a Estoque, Pedidos e Financeiro');
  }

  // ---------- Navegação e Ciclo de Vida ----------
  function renderAbaAtiva() {
    modal.querySelectorAll('#erp-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'fin') renderFinanceiro();
    else if (abaAtiva === 'pedidos') renderPedidos();
    else if (abaAtiva === 'estoque') renderEstoque();
    else if (abaAtiva === 'horas') renderHoras();
    else if (abaAtiva === 'contratos') renderContratos();
    else renderCadastros();
  }

  modal.querySelector('#erp-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    renderAbaAtiva();
  };
  modal.querySelector('#erp-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.on === 'function') {
    SEI.on('onWorkspaceChange', async () => {
      carregado = false;
      if (!modal.hidden) { await carregarDB(); renderAbaAtiva(); }
    });
  }

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '🏢',
      label: 'Mini-ERP',
      title: 'Abrir Mini-ERP Completo (6 abas integradas)',
      onClick: async () => {
        if (!carregado) await carregarDB();
        modal.hidden = false;
        renderAbaAtiva();
      },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      if (hrTimer) { clearInterval(hrTimer); hrTimer = null; }
      document.removeEventListener('keydown', onEsc);
      if (modal.parentNode) modal.parentNode.removeChild(modal);
      if (st.parentNode) st.parentNode.removeChild(st);
    });
  }
})();
