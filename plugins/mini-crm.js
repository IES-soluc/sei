// @nome: Mini-CRM Comercial
// @versao: 1.0
// @icone: 🤝
// @categoria: Negócios
// @descricao: CRM comercial 100% local em 4 abas: Funil de Vendas (Lead → Qualificado → Proposta → Negociação → Ganho/Perdido), Ficha de Contato com histórico de interações e dossiê em nota, Agenda de Follow-ups (atrasados/hoje), Métricas de conversão, CSV e redação de follow-up com SEI.askAI.
// @permissoes: notas=editar, acervo=bloqueado, workspace=atual, ia=15, busca=bloqueada, armazenamento=20mb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-crm-modal';
  const STYLE_ID = 'sei-plg-crm-style';
  const TOOL_ID = 'mini-crm';

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('mini_crm:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .crm-card { max-width: 940px; width: 97vw; max-height: 93dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .crm-card > * { flex-shrink: 0; }',
    '.crm-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.crm-head h3 { margin: 0; font-size: 0.98rem; }',
    '.crm-tabs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; border-bottom: 1px solid var(--border); padding-bottom: 6px; }',
    '.crm-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.76rem; }',
    '#' + MODAL_ID + ' .crm-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.crm-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px; }',
    '.crm-kpi { background: var(--bg); border: 1px solid var(--border); border-radius: 9px; padding: 8px 9px; display: flex; flex-direction: column; gap: 2px; min-width: 0; }',
    '.crm-kpi small { font-size: 0.69rem; color: var(--muted); }',
    '.crm-kpi strong { font-size: 0.96rem; color: var(--text); word-break: break-word; }',
    '.crm-kpi.ac strong { color: var(--accent); }',
    '.crm-kpi.ok strong { color: var(--ok); }',
    '.crm-kpi.warn strong { color: var(--warn); }',
    '.crm-kpi.err strong { color: var(--danger); }',
    '.crm-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.crm-between { display: flex; gap: 6px; align-items: center; justify-content: space-between; flex-wrap: wrap; }',
    '.crm-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }',
    '.crm-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }',
    '.crm-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; }',
    '.crm-field label { font-size: 0.72rem; color: var(--muted); font-weight: 600; }',
    '.crm-inp, .crm-sel, .crm-ta { width: 100%; min-width: 0; box-sizing: border-box; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.82rem; }',
    '.crm-ta { font-family: inherit; line-height: 1.45; resize: vertical; }',
    '.crm-inp:focus, .crm-sel:focus, .crm-ta:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.crm-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.crm-pipe { display: grid; grid-template-columns: repeat(5, minmax(175px, 1fr)); gap: 8px; overflow-x: auto; padding-bottom: 4px; }',
    '.crm-col { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 8px; display: flex; flex-direction: column; gap: 6px; min-height: 180px; }',
    '.crm-col-head { display: flex; align-items: center; justify-content: space-between; gap: 4px; font-size: 0.77rem; font-weight: 700; padding-bottom: 5px; border-bottom: 1px solid var(--border); }',
    '.crm-lead { background: var(--panel); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 8px; padding: 8px; display: flex; flex-direction: column; gap: 4px; cursor: pointer; }',
    '.crm-lead:hover { border-color: var(--accent); }',
    '.crm-lead.st-ganho { border-left-color: var(--ok); }',
    '.crm-lead.st-perdido { border-left-color: var(--danger); opacity: 0.74; }',
    '.crm-lead-name { font-size: 0.83rem; font-weight: 700; word-break: break-word; }',
    '.crm-lead-sub { font-size: 0.72rem; color: var(--muted); word-break: break-word; }',
    '.crm-lead-val { font-size: 0.79rem; font-weight: 700; color: var(--ok); font-family: ui-monospace, Consolas, monospace; }',
    '.crm-badge { font-size: 0.68rem; padding: 1px 6px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg); color: var(--muted); white-space: nowrap; }',
    '.crm-badge.ok { color: var(--ok); border-color: var(--ok); background: rgba(22, 163, 74, 0.12); }',
    '.crm-badge.warn { color: var(--warn); border-color: var(--warn); background: rgba(217, 119, 6, 0.12); }',
    '.crm-badge.err { color: var(--danger); border-color: var(--danger); background: rgba(224, 69, 94, 0.12); }',
    '.crm-badge.ac { color: var(--accent); border-color: var(--accent); background: var(--hover); }',
    '.crm-mini { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 6px; padding: 2px 6px; font-size: 0.71rem; cursor: pointer; }',
    '.crm-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.crm-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.crm-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); font-size: 0.81rem; }',
    '.crm-item.atrasado { border-left: 3px solid var(--danger); }',
    '.crm-item.hoje { border-left: 3px solid var(--warn); }',
    '.crm-hist { display: flex; flex-direction: column; gap: 5px; max-height: 190px; overflow-y: auto; }',
    '.crm-hrow { padding: 7px 9px; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); font-size: 0.78rem; display: flex; flex-direction: column; gap: 3px; }',
    '.crm-prog { height: 7px; border-radius: 999px; background: var(--bg-soft); border: 1px solid var(--border); overflow: hidden; }',
    '.crm-prog-fill { height: 100%; background: var(--accent); }',
    '.crm-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.crm-empty { text-align: center; color: var(--muted); font-size: 0.8rem; padding: 16px 8px; }',
    '@media (max-width: 680px) { .crm-kpis, .crm-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); } .crm-grid2, .crm-grid3 { grid-template-columns: minmax(0, 1fr); } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Catálogos & Helpers ----------
  const ESTAGIOS = [
    { id: 'lead', ico: '🌱', nome: 'Lead', prob: 0.15 },
    { id: 'qualificado', ico: '🎯', nome: 'Qualificado', prob: 0.35 },
    { id: 'proposta', ico: '📄', nome: 'Proposta', prob: 0.6 },
    { id: 'negociacao', ico: '🤝', nome: 'Negociação', prob: 0.8 },
    { id: 'ganho', ico: '🏆', nome: 'Ganho', prob: 1.0 },
    { id: 'perdido', ico: '✖️', nome: 'Perdido', prob: 0.0 },
  ];

  const ORIGENS = ['Indicação', 'WhatsApp', 'Instagram', 'Site / Busca', 'Prospecção', 'Evento', 'Outro'];
  const TIPOS_INT = ['💬 WhatsApp', '📞 Ligação', '🤝 Reunião', '✉️ E-mail', '📄 Proposta', '📝 Nota'];

  const uid = (p) => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const estagioInfo = (id) => ESTAGIOS.find((e) => e.id === id) || ESTAGIOS[0];

  function hojeISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function somarDiasISO(dias) {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function fmtDataBR(iso) {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? (m[3] + '/' + m[2] + '/' + m[1]) : (iso || '—');
  }

  function fmtBRL(n) {
    const v = Number(n) || 0;
    return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function parseValor(v) {
    if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
    const s = String(v || '').trim().replace(/^R\$\s*/i, '').replace(/\s+/g, '');
    if (!s) return 0;
    const normS = (s.includes(',') && s.includes('.'))
      ? (s.lastIndexOf(',') > s.lastIndexOf('.') ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, ''))
      : s.replace(',', '.');
    const n = Number(normS);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }

  function wsKey() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.workspace === 'bloqueado') return 'ws_default';
    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    return (ws && ws.id) ? String(ws.id) : 'ws_default';
  }

  function limparTelefoneWA(tel) {
    const dig = String(tel || '').replace(/\D+/g, '');
    if (!dig) return '';
    return dig.length <= 11 ? ('55' + dig) : dig;
  }

  // ---------- Estado e Persistência ----------
  let dados = { leads: [], updatedAt: 0 };
  let abaAtiva = 'funil';
  let filtroBusca = '';
  let filtroOrigem = 'todas';
  let mostrarPerdidos = false;
  let leadSelId = '';
  let carregado = false;
  let iaOcupada = false;

  function normalizarLead(l) {
    return {
      id: String(l.id || uid('ld')),
      nome: String(l.nome || 'Sem nome').slice(0, 80),
      empresa: String(l.empresa || '').slice(0, 80),
      telefone: String(l.telefone || '').slice(0, 30),
      email: String(l.email || '').slice(0, 80),
      origem: ORIGENS.includes(l.origem) ? l.origem : 'Outro',
      estagio: ESTAGIOS.some((e) => e.id === l.estagio) ? l.estagio : 'lead',
      valor: parseValor(l.valor),
      followUp: String(l.followUp || ''),
      tags: String(l.tags || ''),
      obs: String(l.obs || ''),
      noteId: String(l.noteId || ''),
      interacoes: Array.isArray(l.interacoes) ? l.interacoes.slice(0, 80) : [],
      createdAt: Number(l.createdAt) || Date.now(),
      updatedAt: Number(l.updatedAt) || Date.now(),
    };
  }

  async function carregarDados() {
    if (!store) { carregado = true; return; }
    try {
      const s = await store.get('state:' + wsKey(), null);
      if (s && Array.isArray(s.leads)) {
        dados = { leads: s.leads.map(normalizarLead), updatedAt: Number(s.updatedAt) || Date.now() };
      } else {
        dados = { leads: [], updatedAt: Date.now() };
      }
    } catch (e) {
      dados = { leads: [], updatedAt: Date.now() };
    }
    carregado = true;
  }

  async function salvarDados() {
    dados.updatedAt = Date.now();
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') {
      setStatus('🔒 Armazenamento bloqueado — alterações ficam só nesta sessão.');
      return;
    }
    try { await store.set('state:' + wsKey(), dados); }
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
    '<div class="modal-card crm-card">' +
      '<div class="crm-head">' +
        '<h3>🤝 Mini-CRM Comercial</h3>' +
        '<button type="button" class="btn-ui" id="crm-fechar">✕</button>' +
      '</div>' +
      '<div class="crm-tabs" id="crm-tabs">' +
        '<button type="button" class="chip ativo" data-tab="funil">📊 Funil</button>' +
        '<button type="button" class="chip" data-tab="contatos">👤 Contatos</button>' +
        '<button type="button" class="chip" data-tab="followups" id="crm-tab-fu">⏰ Follow-ups</button>' +
        '<button type="button" class="chip" data-tab="metricas">📈 Métricas</button>' +
      '</div>' +
      '<div class="crm-body" id="crm-body"></div>' +
      '<div class="crm-foot">' +
        '<small id="crm-status" style="color:var(--muted); font-size:0.74rem;">Pronto</small>' +
        '<div class="crm-row" id="crm-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#crm-body');
  const statusEl = modal.querySelector('#crm-status');
  const footActs = modal.querySelector('#crm-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  function atualizarBadgeFollowups() {
    const hj = hojeISO();
    const pend = dados.leads.filter((l) => l.estagio !== 'ganho' && l.estagio !== 'perdido' && l.followUp && l.followUp <= hj).length;
    const tab = modal.querySelector('#crm-tab-fu');
    if (tab) tab.textContent = pend ? ('⏰ Follow-ups (' + pend + ')') : '⏰ Follow-ups';
  }

  function calcularKPIs() {
    const ativos = dados.leads.filter((l) => l.estagio !== 'ganho' && l.estagio !== 'perdido');
    const ganhos = dados.leads.filter((l) => l.estagio === 'ganho');
    const perdidos = dados.leads.filter((l) => l.estagio === 'perdido');
    const hj = hojeISO();
    const pipeBruto = ativos.reduce((a, l) => a + (Number(l.valor) || 0), 0);
    const pipePond = ativos.reduce((a, l) => a + (Number(l.valor) || 0) * estagioInfo(l.estagio).prob, 0);
    const totalGanho = ganhos.reduce((a, l) => a + (Number(l.valor) || 0), 0);
    const followPend = ativos.filter((l) => l.followUp && l.followUp <= hj).length;
    const fechados = ganhos.length + perdidos.length;
    const taxaConv = fechados ? Math.round((ganhos.length / fechados) * 100) : 0;
    return { ativos: ativos.length, ganhos: ganhos.length, perdidos: perdidos.length, pipeBruto, pipePond, totalGanho, followPend, taxaConv };
  }

  function filtrarLeads() {
    const q = norm(filtroBusca).trim();
    return dados.leads.filter((l) => {
      if (filtroOrigem !== 'todas' && l.origem !== filtroOrigem) return false;
      if (!q) return true;
      return norm(l.nome + ' ' + l.empresa + ' ' + l.email + ' ' + l.telefone + ' ' + l.tags + ' ' + l.obs).includes(q);
    });
  }

  // ---------- Ficha Detalhada do Lead ----------
  function renderDetalheLead(lead) {
    footActs.innerHTML = '';
    const waNum = limparTelefoneWA(lead.telefone);
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    const iaOff = perms && perms.ia === 'off';

    bodyEl.innerHTML =
      '<div class="crm-between">' +
        '<button type="button" id="ld-voltar" class="btn-sec">← Voltar</button>' +
        '<div class="crm-row">' +
          (waNum ? '<a class="btn-sec" style="text-decoration:none;" href="https://wa.me/' + waNum + '" target="_blank" rel="noopener noreferrer">💬 WhatsApp ↗</a>' : '') +
          '<button type="button" id="ld-nota" class="btn-sec">' + (lead.noteId ? '📝 Abrir Dossiê' : '📄 Criar Dossiê') + '</button>' +
          '<button type="button" id="ld-del" class="btn-sec" style="color:var(--danger);">🗑 Excluir</button>' +
          '<button type="button" id="ld-save" class="btn-primary">💾 Salvar</button>' +
        '</div>' +
      '</div>' +
      '<div class="crm-box">' +
        '<div class="crm-grid3">' +
          '<div class="crm-field"><label>Nome do Contato *</label><input id="ld-nome" class="crm-inp" value="' + esc(lead.nome) + '" /></div>' +
          '<div class="crm-field"><label>Empresa / Fazenda</label><input id="ld-emp" class="crm-inp" value="' + esc(lead.empresa) + '" /></div>' +
          '<div class="crm-field"><label>Estágio no Funil</label><select id="ld-est" class="crm-sel">' + ESTAGIOS.map((e) => '<option value="' + e.id + '"' + (e.id === lead.estagio ? ' selected' : '') + '>' + e.ico + ' ' + e.nome + '</option>').join('') + '</select></div>' +
        '</div>' +
        '<div class="crm-grid3">' +
          '<div class="crm-field"><label>Telefone / WhatsApp</label><input id="ld-tel" class="crm-inp" value="' + esc(lead.telefone) + '" placeholder="(73) 9 9999-9999" /></div>' +
          '<div class="crm-field"><label>E-mail</label><input id="ld-mail" class="crm-inp" type="email" value="' + esc(lead.email) + '" /></div>' +
          '<div class="crm-field"><label>Origem</label><select id="ld-orig" class="crm-sel">' + ORIGENS.map((o) => '<option value="' + esc(o) + '"' + (o === lead.origem ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select></div>' +
        '</div>' +
        '<div class="crm-grid3">' +
          '<div class="crm-field"><label>Valor Estimado (R$)</label><input id="ld-val" class="crm-inp" value="' + esc(String(lead.valor || 0).replace('.', ',')) + '" /></div>' +
          '<div class="crm-field"><label>Próximo Follow-up</label><input id="ld-fu" class="crm-inp" type="date" value="' + esc(lead.followUp) + '" /></div>' +
          '<div class="crm-field"><label>Tags</label><input id="ld-tags" class="crm-inp" value="' + esc(lead.tags) + '" placeholder="vip, recorrente, agro" /></div>' +
        '</div>' +
        '<div class="crm-field"><label>Observações / Necessidade do Cliente</label><textarea id="ld-obs" class="crm-ta" rows="2">' + esc(lead.obs) + '</textarea></div>' +
      '</div>' +
      '<div class="crm-box">' +
        '<div class="crm-between">' +
          '<strong style="font-size:0.83rem;">🗂️ Histórico de Interações (' + lead.interacoes.length + ')</strong>' +
          '<div class="crm-row">' +
            '<button type="button" id="ld-ia-fu" class="btn-sec"' + (iaOcupada ? ' disabled' : '') + (iaOff ? ' title="IA bloqueada"' : '') + '>✨ Gerar Follow-up (IA)</button>' +
            '<button type="button" id="ld-ia-prop" class="btn-sec"' + (iaOcupada ? ' disabled' : '') + (iaOff ? ' title="IA bloqueada"' : '') + '>✨ Rascunho Proposta (IA)</button>' +
          '</div>' +
        '</div>' +
        '<form id="ld-int-form" class="crm-row">' +
          '<select id="ld-int-tipo" class="crm-sel" style="width:140px;">' + TIPOS_INT.map((t) => '<option value="' + esc(t) + '">' + esc(t) + '</option>').join('') + '</select>' +
          '<input id="ld-int-txt" class="crm-inp" style="flex:1; min-width:160px;" placeholder="Registre ligação, envio de proposta, objeção ou próximo passo..." />' +
          '<button type="submit" class="btn-primary">＋ Registrar</button>' +
        '</form>' +
        '<div class="crm-hist" id="ld-hist"></div>' +
        '<div id="ld-ia-box" hidden>' +
          '<div class="crm-between" style="margin-bottom:4px;"><small style="color:var(--accent); font-weight:600;">✨ Sugestão da IA (pronta para copiar)</small><button type="button" id="ld-ia-copy" class="crm-mini">📋 Copiar</button></div>' +
          '<textarea id="ld-ia-out" class="crm-ta" rows="5"></textarea>' +
        '</div>' +
      '</div>';

    const histBox = bodyEl.querySelector('#ld-hist');
    if (!lead.interacoes.length) {
      histBox.innerHTML = '<div class="crm-empty" style="padding:10px;">Nenhuma interação registrada ainda.</div>';
    } else {
      for (const it of lead.interacoes) {
        const row = document.createElement('div');
        row.className = 'crm-hrow';
        row.innerHTML =
          '<div class="crm-between"><strong style="font-size:0.75rem;">' + esc(it.tipo) + '</strong><small style="color:var(--muted); font-size:0.7rem;">' + esc(it.data) + '</small></div>' +
          '<div style="white-space:pre-wrap; word-break:break-word;">' + esc(it.texto) + '</div>';
        histBox.appendChild(row);
      }
    }

    const lerFormulario = () => {
      lead.nome = bodyEl.querySelector('#ld-nome').value.trim() || lead.nome;
      lead.empresa = bodyEl.querySelector('#ld-emp').value.trim();
      lead.estagio = bodyEl.querySelector('#ld-est').value;
      lead.telefone = bodyEl.querySelector('#ld-tel').value.trim();
      lead.email = bodyEl.querySelector('#ld-mail').value.trim();
      lead.origem = bodyEl.querySelector('#ld-orig').value;
      lead.valor = parseValor(bodyEl.querySelector('#ld-val').value);
      lead.followUp = bodyEl.querySelector('#ld-fu').value || '';
      lead.tags = bodyEl.querySelector('#ld-tags').value.trim();
      lead.obs = bodyEl.querySelector('#ld-obs').value.trim();
      lead.updatedAt = Date.now();
    };

    bodyEl.querySelector('#ld-voltar').onclick = () => { leadSelId = ''; renderAbaAtiva(); };
    bodyEl.querySelector('#ld-save').onclick = async () => {
      lerFormulario();
      await salvarDados();
      atualizarBadgeFollowups();
      renderDetalheLead(lead);
      setStatus('✓ Contato "' + lead.nome + '" salvo!');
    };
    bodyEl.querySelector('#ld-del').onclick = async () => {
      dados.leads = dados.leads.filter((x) => x.id !== lead.id);
      leadSelId = '';
      await salvarDados();
      atualizarBadgeFollowups();
      renderAbaAtiva();
      setStatus('Contato removido.');
    };
    bodyEl.querySelector('#ld-int-form').onsubmit = async (e) => {
      e.preventDefault();
      const txt = bodyEl.querySelector('#ld-int-txt').value.trim();
      if (!txt) return;
      lerFormulario();
      const d = new Date();
      const dtStr = d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      lead.interacoes.unshift({ id: uid('in'), tipo: bodyEl.querySelector('#ld-int-tipo').value, data: dtStr, texto: txt });
      await salvarDados();
      renderDetalheLead(lead);
      setStatus('✓ Interação registrada!');
    };

    bodyEl.querySelector('#ld-nota').onclick = async () => {
      lerFormulario();
      if (lead.noteId && typeof SEI.openNote === 'function') {
        try { await SEI.openNote(lead.noteId); modal.hidden = true; return; } catch (e) {}
      }
      const md =
        '# 🤝 Cliente: ' + lead.nome + (lead.empresa ? ' (' + lead.empresa + ')' : '') + '\n\n' +
        '- **Estágio:** ' + estagioInfo(lead.estagio).nome + ' · **Valor:** ' + fmtBRL(lead.valor) + '\n' +
        '- **Contato:** ' + (lead.telefone || '—') + ' · ' + (lead.email || '—') + '\n' +
        '- **Origem:** ' + lead.origem + ' · **Próximo Follow-up:** ' + fmtDataBR(lead.followUp) + '\n\n' +
        (lead.obs ? '## 📝 Contexto\n' + lead.obs + '\n\n' : '') +
        '## 🗂️ Histórico\n' +
        (lead.interacoes.map((i) => '- **' + i.data + ' (' + i.tipo + '):** ' + i.texto).join('\n') || '- *(sem interações)*') + '\n';
      try {
        const criada = await SEI.createNote({ title: 'CRM — ' + lead.nome.slice(0, 50), content: md, tags: ['crm', 'cliente'], open: true });
        if (criada && criada.id) { lead.noteId = criada.id; await salvarDados(); }
        modal.hidden = true;
      } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar dossiê.')); }
    };

    async function gerarTextoComercialIA(modoIA) {
      if (iaOcupada) return;
      const p = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (p && p.ia === 'off') { SEI.notify('🔒 Libere IA no botão 🔒 deste plugin.'); return; }
      lerFormulario();
      const histResumo = lead.interacoes.slice(0, 6).map((i) => '- ' + i.data + ' [' + i.tipo + ']: ' + i.texto).join('\n');
      const ctx = 'Cliente: ' + lead.nome + (lead.empresa ? ' (' + lead.empresa + ')' : '') + '\nEstágio: ' + estagioInfo(lead.estagio).nome + '\nValor estimado: ' + fmtBRL(lead.valor) + '\nObservações: ' + (lead.obs || '—') + '\nÚltimas interações:\n' + (histResumo || '(nenhuma)');
      const prompt = modoIA === 'followup'
        ? ('Escreva uma mensagem curta, natural e profissional de follow-up para WhatsApp (sem parecer robótica) para retomar a conversa com este cliente:\n\n' + ctx)
        : ('Escreva um rascunho objetivo de proposta comercial em Markdown (Escopo, Entregáveis, Investimento e Próximo Passo) para este cliente:\n\n' + ctx);

      iaOcupada = true;
      setStatus('⏳ Gerando sugestão comercial com IA...');
      try {
        const resp = await SEI.askAI(prompt, {
          system: 'Você é um consultor comercial direto e cordial em português do Brasil.',
          temperature: 0.55,
          maxTokens: 700,
        });
        const box = bodyEl.querySelector('#ld-ia-box');
        const out = bodyEl.querySelector('#ld-ia-out');
        box.hidden = false;
        out.value = String(resp || '').trim();
        bodyEl.querySelector('#ld-ia-copy').onclick = async () => {
          try { await navigator.clipboard.writeText(out.value); SEI.notify('📋 Copiado!'); } catch (e) {}
        };
        setStatus('✓ Sugestão gerada pela IA!');
      } catch (e) {
        if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) SEI.notify('🔒 ' + e.message);
        setStatus('⚠️ ' + ((e && e.message) || 'Falha na IA.'));
      } finally {
        iaOcupada = false;
      }
    }

    bodyEl.querySelector('#ld-ia-fu').onclick = () => gerarTextoComercialIA('followup');
    bodyEl.querySelector('#ld-ia-prop').onclick = () => gerarTextoComercialIA('proposta');
    setStatus('Editando ' + lead.nome);
  }

  // ---------- ABA 1: FUNIL COMERCIAL ----------
  function renderFunil() {
    footActs.innerHTML = '';
    const k = calcularKPIs();
    const filtrados = filtrarLeads();
    const colsVis = mostrarPerdidos ? ESTAGIOS : ESTAGIOS.filter((e) => e.id !== 'perdido');

    bodyEl.innerHTML =
      '<div class="crm-kpis">' +
        '<div class="crm-kpi ac"><small>Em Negociação (' + k.ativos + ')</small><strong>' + fmtBRL(k.pipeBruto) + '</strong></div>' +
        '<div class="crm-kpi"><small>Previsão Ponderada</small><strong>' + fmtBRL(k.pipePond) + '</strong></div>' +
        '<div class="crm-kpi ok"><small>Ganhos (' + k.ganhos + ' · ' + k.taxaConv + '%)</small><strong>' + fmtBRL(k.totalGanho) + '</strong></div>' +
        '<div class="crm-kpi ' + (k.followPend ? 'err' : '') + '"><small>Follow-ups Pendentes</small><strong>' + k.followPend + '</strong></div>' +
      '</div>' +
      '<form id="crm-add-form" class="crm-row">' +
        '<input id="crm-n-nome" class="crm-inp" style="flex:2; min-width:140px;" placeholder="＋ Novo Lead (Nome)..." />' +
        '<input id="crm-n-emp" class="crm-inp" style="flex:1; min-width:110px;" placeholder="Empresa" />' +
        '<input id="crm-n-val" class="crm-inp" style="width:105px;" placeholder="Valor R$" />' +
        '<select id="crm-n-orig" class="crm-sel" style="width:120px;">' + ORIGENS.map((o) => '<option value="' + esc(o) + '">' + esc(o) + '</option>').join('') + '</select>' +
        '<button type="submit" class="btn-primary">＋ Adicionar</button>' +
      '</form>' +
      '<div class="crm-row">' +
        '<input id="crm-q" class="crm-inp" style="flex:1; min-width:140px;" type="search" placeholder="Buscar por nome, empresa, tag..." value="' + esc(filtroBusca) + '" />' +
        '<select id="crm-f-orig" class="crm-sel" style="width:140px;"><option value="todas">Todas origens</option>' + ORIGENS.map((o) => '<option value="' + esc(o) + '"' + (filtroOrigem === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>' +
        '<label class="check-row"><input id="crm-show-lost" type="checkbox"' + (mostrarPerdidos ? ' checked' : '') + ' /> Mostrar perdidos</label>' +
      '</div>' +
      '<div class="crm-pipe" id="crm-pipe"></div>';

    const pipeEl = bodyEl.querySelector('#crm-pipe');
    const hj = hojeISO();

    for (const est of colsVis) {
      const col = document.createElement('div');
      col.className = 'crm-col';
      const arr = filtrados.filter((l) => l.estagio === est.id);
      const somaCol = arr.reduce((a, x) => a + (Number(x.valor) || 0), 0);
      col.innerHTML =
        '<div class="crm-col-head"><span>' + est.ico + ' ' + est.nome + ' (' + arr.length + ')</span><small style="color:var(--muted); font-weight:600;">' + (somaCol ? fmtBRL(somaCol).replace(',00', '') : '') + '</small></div>';

      if (!arr.length) {
        col.innerHTML += '<small class="crm-empty" style="padding:12px 4px;">Vazio</small>';
      } else {
        for (const l of arr) {
          const card = document.createElement('div');
          card.className = 'crm-lead st-' + l.estagio;
          const fuCls = l.followUp ? (l.followUp < hj ? 'err' : l.followUp === hj ? 'warn' : '') : '';
          card.innerHTML =
            '<div class="crm-lead-name">' + esc(l.nome) + '</div>' +
            (l.empresa ? '<div class="crm-lead-sub">' + esc(l.empresa) + '</div>' : '') +
            '<div class="crm-between"><span class="crm-lead-val">' + fmtBRL(l.valor) + '</span>' +
            (l.followUp ? '<span class="crm-badge ' + fuCls + '">⏰ ' + fmtDataBR(l.followUp).slice(0, 5) + '</span>' : '') + '</div>' +
            '<div class="crm-between" style="margin-top:2px;">' +
              '<span class="crm-badge">' + esc(l.origem) + '</span>' +
              '<div class="crm-row">' +
                '<button type="button" class="crm-mini crm-mv-prev" title="Voltar estágio">◀</button>' +
                '<button type="button" class="crm-mini crm-mv-next" title="Avançar estágio">▶</button>' +
              '</div>' +
            '</div>';

          card.onclick = (ev) => {
            if (ev.target && ev.target.closest && ev.target.closest('button')) return;
            leadSelId = l.id;
            renderDetalheLead(l);
          };
          const idxEst = ESTAGIOS.findIndex((e) => e.id === l.estagio);
          const bPrev = card.querySelector('.crm-mv-prev');
          const bNext = card.querySelector('.crm-mv-next');
          bPrev.disabled = idxEst <= 0;
          bNext.disabled = idxEst >= ESTAGIOS.length - 1;
          bPrev.onclick = async () => { if (idxEst > 0) { l.estagio = ESTAGIOS[idxEst - 1].id; l.updatedAt = Date.now(); await salvarDados(); atualizarBadgeFollowups(); renderFunil(); } };
          bNext.onclick = async () => { if (idxEst < ESTAGIOS.length - 1) { l.estagio = ESTAGIOS[idxEst + 1].id; l.updatedAt = Date.now(); await salvarDados(); atualizarBadgeFollowups(); renderFunil(); } };
          col.appendChild(card);
        }
      }
      pipeEl.appendChild(col);
    }

    bodyEl.querySelector('#crm-add-form').onsubmit = async (e) => {
      e.preventDefault();
      const nome = bodyEl.querySelector('#crm-n-nome').value.trim();
      if (!nome) return;
      const novo = normalizarLead({
        id: uid('ld'),
        nome,
        empresa: bodyEl.querySelector('#crm-n-emp').value.trim(),
        valor: parseValor(bodyEl.querySelector('#crm-n-val').value),
        origem: bodyEl.querySelector('#crm-n-orig').value,
        estagio: 'lead',
        followUp: somarDiasISO(2),
      });
      dados.leads.unshift(novo);
      await salvarDados();
      atualizarBadgeFollowups();
      renderFunil();
      setStatus('✓ Lead "' + novo.nome + '" criado com follow-up para ' + fmtDataBR(novo.followUp));
    };
    bodyEl.querySelector('#crm-q').oninput = (e) => { filtroBusca = e.target.value; renderFunil(); };
    bodyEl.querySelector('#crm-f-orig').onchange = (e) => { filtroOrigem = e.target.value; renderFunil(); };
    bodyEl.querySelector('#crm-show-lost').onchange = (e) => { mostrarPerdidos = e.target.checked; renderFunil(); };
    setStatus(dados.leads.length + ' contato(s) no CRM · toque no cartão para abrir a ficha completa');
  }

  // ---------- ABA 2: CONTATOS ----------
  function renderContatos() {
    footActs.innerHTML = '';
    const lista = filtrarLeads().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

    bodyEl.innerHTML =
      '<div class="crm-row">' +
        '<input id="ct-q" class="crm-inp" style="flex:1;" type="search" placeholder="Filtrar contatos..." value="' + esc(filtroBusca) + '" />' +
        '<button type="button" id="ct-new" class="btn-primary">＋ Novo Contato</button>' +
      '</div>' +
      '<div id="ct-list" style="display:flex; flex-direction:column; gap:6px;"></div>';

    const listEl = bodyEl.querySelector('#ct-list');
    if (!lista.length) {
      listEl.innerHTML = '<div class="crm-empty">Nenhum contato cadastrado ainda.</div>';
    } else {
      for (const l of lista) {
        const eI = estagioInfo(l.estagio);
        const row = document.createElement('div');
        row.className = 'crm-item';
        row.style.cursor = 'pointer';
        row.innerHTML =
          '<div style="flex:1; min-width:0;">' +
            '<strong>' + esc(l.nome) + '</strong>' + (l.empresa ? ' <small style="color:var(--muted);">· ' + esc(l.empresa) + '</small>' : '') +
            '<div style="font-size:0.72rem; color:var(--muted);">' + esc(l.telefone || 'Sem tel.') + ' · ' + esc(l.email || 'Sem e-mail') + ' · ' + esc(l.origem) + '</div>' +
          '</div>' +
          '<div class="crm-row">' +
            '<span class="crm-badge ac">' + eI.ico + ' ' + eI.nome + '</span>' +
            '<strong style="font-size:0.8rem; color:var(--ok);">' + fmtBRL(l.valor) + '</strong>' +
          '</div>';
        row.onclick = () => { leadSelId = l.id; renderDetalheLead(l); };
        listEl.appendChild(row);
      }
    }

    bodyEl.querySelector('#ct-q').oninput = (e) => { filtroBusca = e.target.value; renderContatos(); };
    bodyEl.querySelector('#ct-new').onclick = async () => {
      const nome = prompt('Nome do novo contato / cliente:');
      if (!nome || !nome.trim()) return;
      const novo = normalizarLead({ id: uid('ld'), nome: nome.trim(), followUp: somarDiasISO(2) });
      dados.leads.unshift(novo);
      await salvarDados();
      atualizarBadgeFollowups();
      leadSelId = novo.id;
      renderDetalheLead(novo);
    };
    setStatus(lista.length + ' contato(s) exibido(s)');
  }

  // ---------- ABA 3: FOLLOW-UPS ----------
  function renderFollowups() {
    footActs.innerHTML = '';
    const hj = hojeISO();
    const ativos = dados.leads
      .filter((l) => l.estagio !== 'ganho' && l.estagio !== 'perdido' && l.followUp)
      .sort((a, b) => a.followUp.localeCompare(b.followUp));

    bodyEl.innerHTML = '<div id="fu-list" style="display:flex; flex-direction:column; gap:6px;"></div>';
    const listEl = bodyEl.querySelector('#fu-list');

    if (!ativos.length) {
      listEl.innerHTML = '<div class="crm-empty">Nenhum follow-up agendado para oportunidades ativas.</div>';
      setStatus('Sem follow-ups pendentes');
      return;
    }

    for (const l of ativos) {
      const atrasado = l.followUp < hj;
      const ehHoje = l.followUp === hj;
      const row = document.createElement('div');
      row.className = 'crm-item ' + (atrasado ? 'atrasado' : ehHoje ? 'hoje' : '');
      row.innerHTML =
        '<div style="flex:1; min-width:0;">' +
          '<strong>' + esc(l.nome) + '</strong>' + (l.empresa ? ' <small style="color:var(--muted);">· ' + esc(l.empresa) + '</small>' : '') +
          '<div class="crm-row" style="margin-top:3px;">' +
            '<span class="crm-badge ' + (atrasado ? 'err' : ehHoje ? 'warn' : '') + '">' + (atrasado ? '🔴 Atrasado · ' : ehHoje ? '🟡 Hoje · ' : '📅 ') + fmtDataBR(l.followUp) + '</span>' +
            '<span class="crm-badge">' + estagioInfo(l.estagio).ico + ' ' + estagioInfo(l.estagio).nome + '</span>' +
            '<span class="crm-badge ok">' + fmtBRL(l.valor) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="crm-row">' +
          '<button type="button" class="crm-mini fu-ok" title="Marcar contato feito e reagendar +7 dias">✓ Feito (+7d)</button>' +
          '<button type="button" class="btn-sec fu-open" style="padding:4px 8px; font-size:0.74rem;">Abrir</button>' +
        '</div>';

      row.querySelector('.fu-open').onclick = () => { leadSelId = l.id; renderDetalheLead(l); };
      row.querySelector('.fu-ok').onclick = async () => {
        const d = new Date();
        l.interacoes.unshift({ id: uid('in'), tipo: '💬 WhatsApp', data: d.toLocaleDateString('pt-BR'), texto: 'Follow-up realizado (reagendado +7 dias).' });
        l.followUp = somarDiasISO(7);
        l.updatedAt = Date.now();
        await salvarDados();
        atualizarBadgeFollowups();
        renderFollowups();
        setStatus('✓ Follow-up registrado — próximo em ' + fmtDataBR(l.followUp));
      };
      listEl.appendChild(row);
    }
    setStatus(ativos.filter((x) => x.followUp <= hj).length + ' vencido(s)/hoje · ' + ativos.length + ' agendado(s)');
  }

  // ---------- ABA 4: MÉTRICAS & EXPORTAÇÃO ----------
  function renderMetricas() {
    footActs.innerHTML = '';
    const k = calcularKPIs();
    const total = Math.max(1, dados.leads.length);

    const porEstHtml = ESTAGIOS.map((e) => {
      const arr = dados.leads.filter((l) => l.estagio === e.id);
      const val = arr.reduce((a, x) => a + (Number(x.valor) || 0), 0);
      const pct = Math.round((arr.length / total) * 100);
      return '<div style="display:flex; flex-direction:column; gap:3px;">' +
        '<div class="crm-between" style="font-size:0.78rem;"><span>' + e.ico + ' ' + e.nome + ' (' + arr.length + ')</span><strong>' + fmtBRL(val) + '</strong></div>' +
        '<div class="crm-prog"><div class="crm-prog-fill" style="width:' + pct + '%;"></div></div>' +
      '</div>';
    }).join('');

    const origMap = new Map();
    for (const l of dados.leads) origMap.set(l.origem, (origMap.get(l.origem) || 0) + 1);
    const porOrigHtml = Array.from(origMap.entries()).sort((a, b) => b[1] - a[1])
      .map(([o, q]) => '<span class="crm-badge ac">' + esc(o) + ': ' + q + '</span>').join('') || '<small style="color:var(--muted);">Sem dados.</small>';

    bodyEl.innerHTML =
      '<div class="crm-kpis">' +
        '<div class="crm-kpi ac"><small>Total de Contatos</small><strong>' + dados.leads.length + '</strong></div>' +
        '<div class="crm-kpi ok"><small>Taxa de Conversão</small><strong>' + k.taxaConv + '%</strong></div>' +
        '<div class="crm-kpi ok"><small>Receita Fechada</small><strong>' + fmtBRL(k.totalGanho) + '</strong></div>' +
        '<div class="crm-kpi"><small>Pipeline Ponderado</small><strong>' + fmtBRL(k.pipePond) + '</strong></div>' +
      '</div>' +
      '<div class="crm-box"><strong style="font-size:0.83rem;">📊 Distribuição por Estágio</strong>' + porEstHtml + '</div>' +
      '<div class="crm-box"><strong style="font-size:0.83rem;">🌐 Origem dos Leads</strong><div class="crm-row">' + porOrigHtml + '</div></div>';

    const bCsv = document.createElement('button');
    bCsv.type = 'button'; bCsv.className = 'btn-sec'; bCsv.textContent = '⬇ Exportar CSV';
    bCsv.onclick = () => {
      const linhas = ['Nome;Empresa;Telefone;Email;Origem;Estagio;Valor;FollowUp'];
      for (const l of dados.leads) {
        linhas.push([l.nome, l.empresa, l.telefone, l.email, l.origem, l.estagio, String(l.valor).replace('.', ','), l.followUp].map((x) => '"' + String(x || '').replace(/"/g, '""') + '"').join(';'));
      }
      const blob = new Blob([linhas.join('\n')], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'sei-mini-crm-' + hojeISO() + '.csv'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    };

    const bNota = document.createElement('button');
    bNota.type = 'button'; bNota.className = 'btn-primary'; bNota.textContent = '📄 Gerar Relatório em Nota';
    bNota.onclick = async () => {
      const md =
        '# 🤝 Relatório Comercial (Mini-CRM) — ' + hojeISO() + '\n\n' +
        '- **Contatos totais:** ' + dados.leads.length + ' · **Taxa de conversão:** ' + k.taxaConv + '%\n' +
        '- **Pipeline ativo:** ' + fmtBRL(k.pipeBruto) + ' *(ponderado: ' + fmtBRL(k.pipePond) + ')*\n' +
        '- **Total ganho:** **' + fmtBRL(k.totalGanho) + '**\n\n' +
        '## 📋 Oportunidades\n| Cliente | Empresa | Estágio | Valor | Follow-up |\n| :--- | :--- | :---: | ---: | :---: |\n' +
        (dados.leads.map((l) => '| ' + l.nome + ' | ' + (l.empresa || '—') + ' | ' + estagioInfo(l.estagio).nome + ' | ' + fmtBRL(l.valor) + ' | ' + fmtDataBR(l.followUp) + ' |').join('\n') || '| — | — | — | — | — |') + '\n';
      try {
        await SEI.createNote({ title: 'Relatório CRM — ' + hojeISO(), content: md, tags: ['crm', 'relatorio'], open: true });
        modal.hidden = true;
      } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar nota.')); }
    };
    footActs.append(bCsv, bNota);
    setStatus('Métricas calculadas em tempo real (100% offline)');
  }

  // ---------- Navegação e Ciclo de Vida ----------
  function renderAbaAtiva() {
    atualizarBadgeFollowups();
    modal.querySelectorAll('#crm-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (leadSelId) {
      const l = dados.leads.find((x) => x.id === leadSelId);
      if (l) { renderDetalheLead(l); return; }
      leadSelId = '';
    }
    if (abaAtiva === 'funil') renderFunil();
    else if (abaAtiva === 'contatos') renderContatos();
    else if (abaAtiva === 'followups') renderFollowups();
    else renderMetricas();
  }

  modal.querySelector('#crm-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    leadSelId = '';
    renderAbaAtiva();
  };
  modal.querySelector('#crm-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.on === 'function') {
    SEI.on('onWorkspaceChange', async () => {
      carregado = false;
      leadSelId = '';
      if (!modal.hidden) { await carregarDados(); renderAbaAtiva(); }
    });
  }

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '🤝',
      label: 'Mini-CRM',
      title: 'Abrir Mini-CRM Comercial (Funil · Contatos · Follow-ups · Métricas)',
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
