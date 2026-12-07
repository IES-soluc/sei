// @nome: Central de Estudos Pro
// @versao: 2.0
// @icone: 🎓
// @categoria: Estudos
// @descricao: Suíte completa de aprendizagem em 4 abas: Revisão Espaçada (1/3/7/15/30d), Flashcards (extração local + IA), Simulado/Quiz com envio de erros para revisão e Tutor Feynman (banca socrática multi-turno com SEI.askAI) sobre notas e PDFs do Acervo.
// @permissoes: notas=editar, acervo=ler, workspace=atual, ia=15, busca=hibrida, armazenamento=5mb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-est-modal';
  const STYLE_ID = 'sei-plg-est-style';
  const TOOL_ID = 'central-estudos';
  const CICLOS_SRS = [1, 3, 7, 15, 30];

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('estudos:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .es-card { max-width: 820px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .es-card > * { flex-shrink: 0; }',
    '.es-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.es-head h3 { margin: 0; font-size: 0.98rem; }',
    '.es-tabs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; border-bottom: 1px solid var(--border); padding-bottom: 6px; }',
    '.es-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.75rem; }',
    '#' + MODAL_ID + ' .es-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.es-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.es-between { display: flex; gap: 6px; align-items: center; justify-content: space-between; flex-wrap: wrap; }',
    '.es-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.es-inp, .es-sel, .es-ta { padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.82rem; box-sizing: border-box; min-width: 0; }',
    '.es-ta { width: 100%; font-family: inherit; line-height: 1.45; resize: vertical; }',
    '.es-inp:focus, .es-sel:focus, .es-ta:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.es-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); font-size: 0.81rem; }',
    '.es-item.vencido { border-left: 3px solid var(--warn); }',
    '.es-item.emdia { border-left: 3px solid var(--ok); }',
    '.es-badge { font-size: 0.69rem; padding: 2px 7px; border-radius: 999px; border: 1px solid var(--border); background: var(--bg); color: var(--muted); white-space: nowrap; }',
    '.es-badge.warn { color: var(--warn); border-color: var(--warn); background: rgba(217, 119, 6, 0.12); }',
    '.es-badge.ok { color: var(--ok); border-color: var(--ok); background: rgba(22, 163, 74, 0.12); }',
    '.es-badge.ac { color: var(--accent); border-color: var(--accent); background: var(--hover); }',
    '.es-fc-stage { background: var(--panel); border: 1px solid var(--accent); border-radius: 12px; padding: 18px 14px; min-height: 150px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; gap: 10px; cursor: pointer; }',
    '.es-fc-q { font-size: 1rem; font-weight: 600; line-height: 1.45; word-break: break-word; }',
    '.es-fc-a { font-size: 0.9rem; color: var(--text); border-top: 1px dashed var(--border); padding-top: 10px; width: 100%; line-height: 1.5; white-space: pre-wrap; word-break: break-word; }',
    '.es-quiz-opt { width: 100%; text-align: left; padding: 9px 11px; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); color: var(--text); font-size: 0.83rem; cursor: pointer; }',
    '.es-quiz-opt:hover:not(:disabled) { border-color: var(--accent); background: var(--hover); }',
    '.es-quiz-opt.ok { border-color: var(--ok); background: rgba(22, 163, 74, 0.14); font-weight: 600; }',
    '.es-quiz-opt.err { border-color: var(--danger); background: rgba(224, 69, 94, 0.14); }',
    '.es-chat-log { display: flex; flex-direction: column; gap: 8px; max-height: 290px; overflow-y: auto; padding: 8px; border: 1px solid var(--border); border-radius: 9px; background: var(--panel); }',
    '.es-msg { max-width: 92%; padding: 8px 11px; border-radius: 10px; font-size: 0.83rem; line-height: 1.45; white-space: pre-wrap; word-break: break-word; }',
    '.es-msg.user { align-self: flex-end; background: var(--accent); color: var(--accent-contrast); }',
    '.es-msg.assistant { align-self: flex-start; background: var(--bg-soft); border: 1px solid var(--border); color: var(--text); }',
    '.es-msg.sys { align-self: center; font-size: 0.75rem; color: var(--muted); text-align: center; }',
    '.es-mini { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 6px; padding: 3px 7px; font-size: 0.72rem; cursor: pointer; }',
    '.es-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.es-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.es-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.es-empty { text-align: center; color: var(--muted); font-size: 0.8rem; padding: 16px 8px; }',
    '@media (max-width: 580px) { .es-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  const uid = (p) => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function hojeISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function somarDiasISO(baseISO, dias) {
    const m = String(baseISO || hojeISO()).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    const d = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12) : new Date();
    d.setDate(d.getDate() + dias);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function fmtDataBR(iso) {
    const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? (m[3] + '/' + m[2] + '/' + m[1]) : (iso || '—');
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
      srs: [],       // [{ id, sourceType, sourceId, title, nivel, proxima, ultima, revisoes }]
      cards: [],     // [{ id, p, r, origem, acertos, erros }]
      quizHist: [],  // [{ data, fonte, acertos, total }]
      updatedAt: 0,
    };
  }

  let estado = estadoPadrao();
  let abaAtiva = 'srs';
  let carregado = false;
  let iaOcupada = false;

  let fonteSel = 'nota_atual';
  let fcIdx = 0;
  let fcVirado = false;

  let quizQuestoes = [];
  let quizIdx = 0;
  let quizResp = [];

  let feynMsgs = [];
  let feynFonteLabel = '';
  let feynContexto = '';

  async function carregarEstado() {
    if (!store) { carregado = true; return; }
    try {
      const s = await store.get('state:' + wsKey(), null);
      if (s && typeof s === 'object') {
        estado = {
          srs: Array.isArray(s.srs) ? s.srs : [],
          cards: Array.isArray(s.cards) ? s.cards : [],
          quizHist: Array.isArray(s.quizHist) ? s.quizHist.slice(0, 20) : [],
          updatedAt: Number(s.updatedAt) || Date.now(),
        };
      } else {
        estado = estadoPadrao();
      }
    } catch (e) {
      estado = estadoPadrao();
    }
    carregado = true;
  }

  async function salvarEstado() {
    estado.updatedAt = Date.now();
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') {
      setStatus('🔒 Armazenamento bloqueado — dados ficam só nesta sessão.');
      return;
    }
    try { await store.set('state:' + wsKey(), estado); }
    catch (e) { if (e && e.message) setStatus('⚠️ ' + e.message); }
  }

  // ---------- Seletor Unificado de Fontes (Notas + Acervo) ----------
  function listarFontesDisponiveis() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    const out = [];
    const notaAtual = (!perms || perms.notas !== 'bloqueado') && typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    if (notaAtual) {
      out.push({ val: 'nota_atual', label: '📝 Nota aberta: ' + (notaAtual.title || 'Sem título').slice(0, 42), type: 'nota', id: notaAtual.id, title: notaAtual.title || 'Sem título', text: notaAtual.content || '' });
    }
    if (!perms || (perms.notas !== 'bloqueado' && perms.notas !== 'atual' && perms.workspace !== 'bloqueado')) {
      const notas = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
      for (const n of notas.slice(0, 60)) {
        if (!n || (notaAtual && n.id === notaAtual.id)) continue;
        out.push({ val: 'nota:' + n.id, label: '📝 ' + (n.title || 'Sem título').slice(0, 46), type: 'nota', id: n.id, title: n.title || 'Sem título', text: n.content || '' });
      }
    }
    if (!perms || (perms.acervo === 'ler' && perms.workspace !== 'bloqueado')) {
      const acs = typeof SEI.listAcervo === 'function' ? SEI.listAcervo() : [];
      for (const a of acs.slice(0, 40)) {
        if (!a || !(a.textoExtraido || '').trim()) continue;
        out.push({ val: 'acervo:' + a.id, label: '📂 ' + (a.nome || 'Arquivo').slice(0, 46), type: 'acervo', id: a.id, title: a.nome || 'Arquivo', text: a.textoExtraido || '' });
      }
    }
    return out;
  }

  function resolverFonteSelecionada() {
    const fontes = listarFontesDisponiveis();
    if (!fontes.length) return null;
    const found = fontes.find((f) => f.val === fonteSel);
    if (found) return found;
    fonteSel = fontes[0].val;
    return fontes[0];
  }

  function htmlSelectFonte(idEl) {
    const fontes = listarFontesDisponiveis();
    if (!fontes.length) return '<select id="' + idEl + '" class="es-sel" style="flex:1;"><option value="">Sem fonte disponível (verifique permissões)</option></select>';
    if (!fontes.some((f) => f.val === fonteSel)) fonteSel = fontes[0].val;
    return '<select id="' + idEl + '" class="es-sel" style="flex:1;">' +
      fontes.map((f) => '<option value="' + esc(f.val) + '"' + (f.val === fonteSel ? ' selected' : '') + '>' + esc(f.label) + '</option>').join('') +
      '</select>';
  }

  async function obterTrechoFocado(fonte, temaOpcional) {
    if (!fonte) return '';
    const raw = String(fonte.text || '').trim();
    if (!temaOpcional || raw.length <= 4500) return raw.slice(0, 6000);
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.busca !== 'bloqueada' && typeof SEI.searchHybrid === 'function') {
      try {
        const res = await SEI.searchHybrid(temaOpcional, {
          topK: 5,
          includeNotes: fonte.type === 'nota',
          includeAcervo: fonte.type === 'acervo',
        });
        const filtrados = ((res && res.resultados) || []).filter((r) => r.id === fonte.id);
        if (filtrados.length) return filtrados.map((r) => r.text).join('\n\n').slice(0, 6000);
      } catch (e) {}
    }
    return raw.slice(0, 6000);
  }

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card es-card">' +
      '<div class="es-head">' +
        '<h3>🎓 Central de Estudos Pro</h3>' +
        '<button type="button" class="btn-ui" id="es-fechar">✕</button>' +
      '</div>' +
      '<div class="es-tabs" id="es-tabs">' +
        '<button type="button" class="chip ativo" data-tab="srs">🔁 Revisão (SRS)</button>' +
        '<button type="button" class="chip" data-tab="fc">🃏 Flashcards</button>' +
        '<button type="button" class="chip" data-tab="quiz">📝 Simulado</button>' +
        '<button type="button" class="chip" data-tab="feyn">🧠 Tutor Feynman</button>' +
      '</div>' +
      '<div class="es-body" id="es-body"></div>' +
      '<div class="es-foot">' +
        '<small id="es-status" style="color:var(--muted); font-size:0.74rem;">Pronto</small>' +
        '<div class="es-row" id="es-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#es-body');
  const statusEl = modal.querySelector('#es-status');
  const footActs = modal.querySelector('#es-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  async function abrirFonte(item) {
    try {
      if (item.sourceType === 'acervo' && typeof SEI.openAcervo === 'function') {
        await SEI.openAcervo(item.sourceId);
        modal.hidden = true;
      } else if (typeof SEI.openNote === 'function') {
        await SEI.openNote(item.sourceId);
        modal.hidden = true;
      }
    } catch (e) {
      SEI.notify('🔒 ' + ((e && e.message) || 'Sem permissão para abrir o item.'));
    }
  }

  function agendarItemSRS(fonte) {
    if (!fonte) return false;
    const ja = estado.srs.find((x) => x.sourceType === fonte.type && x.sourceId === fonte.id);
    if (ja) {
      ja.proxima = hojeISO();
      ja.nivel = 0;
      return true;
    }
    estado.srs.unshift({
      id: uid('srs'),
      sourceType: fonte.type,
      sourceId: fonte.id,
      title: fonte.title,
      nivel: 0,
      proxima: somarDiasISO(hojeISO(), CICLOS_SRS[0]),
      ultima: hojeISO(),
      revisoes: 0,
    });
    return true;
  }

  // =========================================================================
  // ABA 1: REVISÃO ESPAÇADA (SRS 1 / 3 / 7 / 15 / 30 DIAS)
  // =========================================================================
  function renderSRS() {
    footActs.innerHTML = '';
    const hj = hojeISO();
    const ordenados = estado.srs.slice().sort((a, b) => (a.proxima || '').localeCompare(b.proxima || ''));
    const vencidos = ordenados.filter((x) => (x.proxima || '') <= hj);

    bodyEl.innerHTML =
      '<div class="es-box">' +
        '<div class="es-row">' +
          htmlSelectFonte('srs-sel') +
          '<button type="button" id="srs-add" class="btn-primary">＋ Agendar Revisão</button>' +
        '</div>' +
        '<small style="color:var(--muted); font-size:0.73rem;">Ciclos automáticos: <strong>1 → 3 → 7 → 15 → 30 dias</strong>. Suporta notas e PDFs/transcrições do Acervo.</small>' +
      '</div>' +
      '<div id="srs-list" style="display:flex; flex-direction:column; gap:6px;"></div>';

    const listEl = bodyEl.querySelector('#srs-list');
    if (!ordenados.length) {
      listEl.innerHTML = '<div class="es-empty">Nenhum item na fila de revisão. Selecione uma nota ou PDF acima e toque em <strong>＋ Agendar Revisão</strong>.</div>';
    } else {
      for (const it of ordenados) {
        const vence = (it.proxima || '') <= hj;
        const row = document.createElement('div');
        row.className = 'es-item ' + (vence ? 'vencido' : 'emdia');
        const info = document.createElement('div');
        info.style.cssText = 'flex:1; min-width:0; display:flex; flex-direction:column; gap:3px;';
        info.innerHTML =
          '<strong style="word-break:break-word;">' + (it.sourceType === 'acervo' ? '📂 ' : '📝 ') + esc(it.title) + '</strong>' +
          '<div class="es-row">' +
            '<span class="es-badge ' + (vence ? 'warn' : 'ok') + '">' + (vence ? '⏰ Vence ' : '✓ Próx. ') + fmtDataBR(it.proxima) + '</span>' +
            '<span class="es-badge">Ciclo ' + CICLOS_SRS[Math.min(it.nivel, CICLOS_SRS.length - 1)] + 'd · ' + (it.revisoes || 0) + ' rev.</span>' +
          '</div>';

        const acs = document.createElement('div');
        acs.className = 'es-row';
        const bOpen = document.createElement('button');
        bOpen.type = 'button'; bOpen.className = 'es-mini'; bOpen.textContent = '📖 Abrir';
        bOpen.onclick = () => abrirFonte(it);

        const bOk = document.createElement('button');
        bOk.type = 'button'; bOk.className = 'btn-primary'; bOk.style.cssText = 'padding:4px 8px; font-size:0.73rem;'; bOk.textContent = '✓ Revisei';
        bOk.onclick = async () => {
          it.nivel = Math.min(CICLOS_SRS.length - 1, (Number(it.nivel) || 0) + 1);
          it.revisoes = (Number(it.revisoes) || 0) + 1;
          it.ultima = hojeISO();
          it.proxima = somarDiasISO(hojeISO(), CICLOS_SRS[it.nivel]);
          await salvarEstado();
          renderSRS();
          setStatus('✓ Próxima revisão agendada para ' + fmtDataBR(it.proxima));
        };

        const bFail = document.createElement('button');
        bFail.type = 'button'; bFail.className = 'es-mini'; bFail.textContent = '↺ 1d'; bFail.title = 'Esqueci — reiniciar ciclo para amanhã';
        bFail.onclick = async () => {
          it.nivel = 0;
          it.proxima = somarDiasISO(hojeISO(), 1);
          await salvarEstado();
          renderSRS();
        };

        const bDel = document.createElement('button');
        bDel.type = 'button'; bDel.className = 'es-mini del'; bDel.textContent = '🗑';
        bDel.onclick = async () => {
          estado.srs = estado.srs.filter((x) => x.id !== it.id);
          await salvarEstado();
          renderSRS();
        };

        acs.append(bOpen, bOk, bFail, bDel);
        row.append(info, acs);
        listEl.appendChild(row);
      }
    }

    const sel = bodyEl.querySelector('#srs-sel');
    if (sel) sel.onchange = (e) => { fonteSel = e.target.value; };
    bodyEl.querySelector('#srs-add').onclick = async () => {
      const f = resolverFonteSelecionada();
      if (!f) { setStatus('⚠️ Nenhuma fonte disponível.'); return; }
      agendarItemSRS(f);
      await salvarEstado();
      renderSRS();
      setStatus('✓ "' + f.title + '" adicionado à Revisão Espaçada!');
    };
    setStatus('Revisão Espaçada: ' + vencidos.length + ' para hoje · ' + ordenados.length + ' total');
  }

  // =========================================================================
  // ABA 2: FLASHCARDS (EXTRAÇÃO LOCAL + MANUAL + IA)
  // =========================================================================
  function extrairFlashcardsTexto(texto, origem) {
    const linhas = String(texto || '').split(/\r?\n/);
    const out = [];
    let pAtual = '';
    for (const l of linhas) {
      const tr = l.trim();
      if (!tr) continue;
      const mSep = tr.match(/^(.+?)\s*::\s*(.+)$/);
      if (mSep) {
        out.push({ id: uid('fc'), p: mSep[1].replace(/^[-*]\s*/, '').trim(), r: mSep[2].trim(), origem, acertos: 0, erros: 0 });
        pAtual = '';
        continue;
      }
      const mP = tr.match(/^(?:[-*]\s*)?(?:P|Pergunta)\s*:\s*(.+)$/i);
      if (mP) { pAtual = mP[1].trim(); continue; }
      const mR = tr.match(/^(?:[-*]\s*)?(?:R|Resposta)\s*:\s*(.+)$/i);
      if (mR && pAtual) {
        out.push({ id: uid('fc'), p: pAtual, r: mR[1].trim(), origem, acertos: 0, erros: 0 });
        pAtual = '';
      }
    }
    return out;
  }

  function renderFlashcards() {
    footActs.innerHTML = '';
    if (fcIdx >= estado.cards.length) fcIdx = Math.max(0, estado.cards.length - 1);
    const atual = estado.cards[fcIdx] || null;

    bodyEl.innerHTML =
      '<div class="es-box">' +
        '<div class="es-row">' +
          htmlSelectFonte('fc-sel') +
          '<button type="button" id="fc-ext" class="btn-sec" title="Extrair linhas P:/R: ou Pergunta :: Resposta">📥 Extrair</button>' +
          '<button type="button" id="fc-ia" class="btn-primary"' + (iaOcupada ? ' disabled' : '') + '>' + (iaOcupada ? '⏳ Gerando...' : '✨ Gerar 6 (IA)') + '</button>' +
        '</div>' +
      '</div>' +
      (atual
        ? '<div class="es-fc-stage" id="fc-stage" title="Toque para virar o cartão">' +
            '<span class="es-badge ac">Cartão ' + (fcIdx + 1) + ' / ' + estado.cards.length + (atual.origem ? ' · ' + esc(atual.origem.slice(0, 26)) : '') + '</span>' +
            '<div class="es-fc-q">' + esc(atual.p) + '</div>' +
            (fcVirado ? '<div class="es-fc-a">' + esc(atual.r) + '</div>' : '<small style="color:var(--muted);">👆 Toque aqui para revelar a resposta</small>') +
          '</div>' +
          '<div class="es-between">' +
            '<div class="es-row">' +
              '<button type="button" id="fc-prev" class="btn-sec">◀</button>' +
              '<button type="button" id="fc-next" class="btn-sec">▶</button>' +
              '<button type="button" id="fc-del" class="es-mini del">🗑</button>' +
            '</div>' +
            '<div class="es-row">' +
              '<button type="button" id="fc-err" class="btn-sec" style="color:var(--danger);">✕ Errei (' + (atual.erros || 0) + ')</button>' +
              '<button type="button" id="fc-ok" class="btn-primary">✓ Acertei (' + (atual.acertos || 0) + ')</button>' +
            '</div>' +
          '</div>'
        : '<div class="es-empty">Nenhum flashcard no baralho. Extraia de uma nota (<code>P: ... / R: ...</code> ou <code>Pergunta :: Resposta</code>), gere via IA ou adicione manualmente abaixo.</div>') +
      '<form id="fc-add-form" class="es-box">' +
        '<strong style="font-size:0.8rem;">＋ Adicionar flashcard manual</strong>' +
        '<input id="fc-in-p" class="es-inp" placeholder="Pergunta / Frente..." />' +
        '<input id="fc-in-r" class="es-inp" placeholder="Resposta / Verso..." />' +
        '<div class="es-row" style="justify-content:flex-end;"><button type="submit" class="btn-sec">＋ Salvar cartão</button></div>' +
      '</form>';

    const sel = bodyEl.querySelector('#fc-sel');
    if (sel) sel.onchange = (e) => { fonteSel = e.target.value; };

    bodyEl.querySelector('#fc-ext').onclick = async () => {
      const f = resolverFonteSelecionada();
      if (!f || !f.text) { setStatus('⚠️ Fonte vazia.'); return; }
      const novos = extrairFlashcardsTexto(f.text, f.title);
      if (!novos.length) { setStatus('⚠️ Nenhum padrão P:/R: ou "::" encontrado na fonte.'); return; }
      estado.cards = novos.concat(estado.cards);
      fcIdx = 0; fcVirado = false;
      await salvarEstado();
      renderFlashcards();
      setStatus('✓ ' + novos.length + ' flashcard(s) extraído(s)!');
    };

    bodyEl.querySelector('#fc-ia').onclick = async () => {
      if (iaOcupada) return;
      const f = resolverFonteSelecionada();
      if (!f || !f.text.trim()) { setStatus('⚠️ Selecione uma nota ou PDF com texto.'); return; }
      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (perms && perms.ia === 'off') { SEI.notify('🔒 Libere IA no botão 🔒 deste plugin.'); return; }

      iaOcupada = true;
      renderFlashcards();
      setStatus('⏳ Gerando 6 flashcards com IA...');
      try {
        const trecho = await obterTrechoFocado(f, '');
        const resp = await SEI.askAI(
          'Crie exatamente 6 flashcards de alto nível sobre o material abaixo. Use ESTRITAMENTE o formato uma linha por cartão: Pergunta :: Resposta (sem numeração, sem introdução).\n\nMaterial ("' + f.title + '"):\n' + trecho,
          { system: 'Responda apenas linhas no formato Pergunta :: Resposta em português.', temperature: 0.35, maxTokens: 900 }
        );
        const novos = extrairFlashcardsTexto(resp, f.title);
        if (!novos.length) throw new Error('A IA não retornou cartões no formato esperado.');
        estado.cards = novos.concat(estado.cards);
        fcIdx = 0; fcVirado = false;
        await salvarEstado();
        setStatus('✓ ' + novos.length + ' flashcards gerados pela IA!');
      } catch (e) {
        if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) SEI.notify('🔒 ' + e.message);
        setStatus('⚠️ ' + ((e && e.message) || 'Falha ao gerar flashcards.'));
      } finally {
        iaOcupada = false;
        renderFlashcards();
      }
    };

    if (atual) {
      bodyEl.querySelector('#fc-stage').onclick = () => { fcVirado = !fcVirado; renderFlashcards(); };
      bodyEl.querySelector('#fc-prev').onclick = () => { fcIdx = (fcIdx - 1 + estado.cards.length) % estado.cards.length; fcVirado = false; renderFlashcards(); };
      bodyEl.querySelector('#fc-next').onclick = () => { fcIdx = (fcIdx + 1) % estado.cards.length; fcVirado = false; renderFlashcards(); };
      bodyEl.querySelector('#fc-del').onclick = async () => { estado.cards.splice(fcIdx, 1); fcVirado = false; await salvarEstado(); renderFlashcards(); };
      bodyEl.querySelector('#fc-ok').onclick = async () => {
        atual.acertos = (Number(atual.acertos) || 0) + 1;
        fcIdx = (fcIdx + 1) % estado.cards.length; fcVirado = false;
        await salvarEstado(); renderFlashcards();
      };
      bodyEl.querySelector('#fc-err').onclick = async () => {
        atual.erros = (Number(atual.erros) || 0) + 1;
        fcIdx = (fcIdx + 1) % estado.cards.length; fcVirado = false;
        await salvarEstado(); renderFlashcards();
      };
    }

    bodyEl.querySelector('#fc-add-form').onsubmit = async (e) => {
      e.preventDefault();
      const p = bodyEl.querySelector('#fc-in-p').value.trim();
      const r = bodyEl.querySelector('#fc-in-r').value.trim();
      if (!p || !r) return;
      estado.cards.unshift({ id: uid('fc'), p, r, origem: 'Manual', acertos: 0, erros: 0 });
      fcIdx = 0; fcVirado = false;
      await salvarEstado();
      renderFlashcards();
    };

    const bSaveNota = document.createElement('button');
    bSaveNota.type = 'button'; bSaveNota.className = 'btn-sec'; bSaveNota.textContent = '📄 Exportar baralho p/ Nota';
    bSaveNota.disabled = !estado.cards.length;
    bSaveNota.onclick = async () => {
      const md = '# 🃏 Baralho de Flashcards (' + estado.cards.length + ')\n\n' + estado.cards.map((c) => '- ' + c.p + ' :: ' + c.r).join('\n') + '\n';
      try {
        await SEI.createNote({ title: 'Flashcards — ' + hojeISO(), content: md, tags: ['flashcards', 'estudos'], open: true });
        modal.hidden = true;
      } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar nota.')); }
    };
    footActs.appendChild(bSaveNota);
    setStatus('Baralho: ' + estado.cards.length + ' flashcard(s)');
  }

  // =========================================================================
  // ABA 3: SIMULADO / QUIZ (COM ENVIO DE ERROS P/ FLASHCARDS & SRS)
  // =========================================================================
  function parsearQuizJSON(texto) {
    const m = String(texto || '').match(/\[[\s\S]*\]/);
    if (!m) return [];
    try {
      const arr = JSON.parse(m[0]);
      if (!Array.isArray(arr)) return [];
      return arr
        .filter((q) => q && q.pergunta && Array.isArray(q.opcoes) && q.opcoes.length >= 2)
        .map((q) => ({
          pergunta: String(q.pergunta),
          opcoes: q.opcoes.slice(0, 5).map(String),
          correta: Math.max(0, Math.min(q.opcoes.length - 1, Number(q.correta) || 0)),
          explicacao: String(q.explicacao || ''),
        }));
    } catch (e) { return []; }
  }

  function renderQuiz() {
    footActs.innerHTML = '';
    const concluido = quizQuestoes.length > 0 && quizResp.length === quizQuestoes.length;

    bodyEl.innerHTML =
      '<div class="es-box">' +
        '<div class="es-row">' +
          htmlSelectFonte('qz-sel') +
          '<select id="qz-qtd" class="es-sel"><option value="5">5 questões</option><option value="8">8 questões</option><option value="10">10 questões</option></select>' +
          '<button type="button" id="qz-gen" class="btn-primary"' + (iaOcupada ? ' disabled' : '') + '>' + (iaOcupada ? '⏳ Gerando...' : '✨ Gerar Simulado (IA)') + '</button>' +
        '</div>' +
      '</div>' +
      '<div id="qz-stage"></div>';

    const sel = bodyEl.querySelector('#qz-sel');
    if (sel) sel.onchange = (e) => { fonteSel = e.target.value; };
    const stage = bodyEl.querySelector('#qz-stage');

    if (!quizQuestoes.length) {
      const histHtml = estado.quizHist.length
        ? '<div class="es-box"><strong style="font-size:0.8rem;">📈 Últimos simulados</strong>' +
            estado.quizHist.slice(0, 5).map((h) => '<div class="es-item"><span>' + esc(h.fonte) + ' (' + fmtDataBR(h.data) + ')</span><span class="es-badge ac">' + h.acertos + '/' + h.total + ' (' + Math.round((h.acertos / Math.max(1, h.total)) * 100) + '%)</span></div>').join('') +
          '</div>'
        : '';
      stage.innerHTML = '<div class="es-empty">Escolha uma nota ou PDF do Acervo acima e toque em <strong>✨ Gerar Simulado (IA)</strong> para praticar.</div>' + histHtml;
    } else if (concluido) {
      const acertos = quizResp.filter((r) => r.correta).length;
      const pct = Math.round((acertos / quizQuestoes.length) * 100);
      const erradas = quizQuestoes.filter((_, i) => !quizResp[i].correta);
      stage.innerHTML =
        '<div class="es-box" style="text-align:center;">' +
          '<strong style="font-size:1.15rem; color:' + (pct >= 70 ? 'var(--ok)' : 'var(--warn)') + ';">Resultado: ' + acertos + ' / ' + quizQuestoes.length + ' (' + pct + '%)</strong>' +
          '<div class="es-row" style="justify-content:center;">' +
            (erradas.length ? '<button type="button" id="qz-err-fc" class="btn-primary">🃏 Transformar ' + erradas.length + ' erro(s) em Flashcards</button>' : '') +
            '<button type="button" id="qz-to-srs" class="btn-sec">🔁 Agendar fonte no SRS</button>' +
            '<button type="button" id="qz-retry" class="btn-sec">⟳ Refazer</button>' +
          '</div>' +
        '</div>';

      const bErrFc = stage.querySelector('#qz-err-fc');
      if (bErrFc) {
        bErrFc.onclick = async () => {
          const f = resolverFonteSelecionada();
          const novos = erradas.map((q) => ({
            id: uid('fc'),
            p: q.pergunta,
            r: q.opcoes[q.correta] + (q.explicacao ? '\n\n' + q.explicacao : ''),
            origem: 'Erro Quiz: ' + ((f && f.title) || ''),
            acertos: 0,
            erros: 1,
          }));
          estado.cards = novos.concat(estado.cards);
          await salvarEstado();
          SEI.notify('🃏 ' + novos.length + ' erro(s) enviados para Flashcards!');
        };
      }
      stage.querySelector('#qz-to-srs').onclick = async () => {
        const f = resolverFonteSelecionada();
        if (f && agendarItemSRS(f)) { await salvarEstado(); SEI.notify('🔁 Fonte agendada na Revisão Espaçada!'); }
      };
      stage.querySelector('#qz-retry').onclick = () => { quizIdx = 0; quizResp = []; renderQuiz(); };
    } else {
      const q = quizQuestoes[quizIdx];
      const jaResp = quizResp[quizIdx] || null;
      stage.innerHTML =
        '<div class="es-box">' +
          '<div class="es-between"><span class="es-badge ac">Questão ' + (quizIdx + 1) + ' / ' + quizQuestoes.length + '</span><small style="color:var(--muted);">Acertos até agora: ' + quizResp.filter((r) => r.correta).length + '</small></div>' +
          '<strong style="font-size:0.94rem; line-height:1.45;">' + esc(q.pergunta) + '</strong>' +
          '<div id="qz-opts" style="display:flex; flex-direction:column; gap:6px;"></div>' +
          (jaResp && q.explicacao ? '<small style="color:var(--muted); border-top:1px solid var(--border); padding-top:7px;">💡 ' + esc(q.explicacao) + '</small>' : '') +
          (jaResp ? '<div class="es-row" style="justify-content:flex-end;"><button type="button" id="qz-next" class="btn-primary">' + (quizIdx + 1 < quizQuestoes.length ? 'Próxima ▶' : 'Ver Resultado 🏆') + '</button></div>' : '') +
        '</div>';

      const optsBox = stage.querySelector('#qz-opts');
      q.opcoes.forEach((opt, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        let cls = 'es-quiz-opt';
        if (jaResp) {
          if (i === q.correta) cls += ' ok';
          else if (i === jaResp.idxEscolhida && !jaResp.correta) cls += ' err';
        }
        b.className = cls;
        b.disabled = Boolean(jaResp);
        b.textContent = String.fromCharCode(65 + i) + ') ' + opt;
        b.onclick = async () => {
          quizResp[quizIdx] = { idxEscolhida: i, correta: i === q.correta };
          if (quizResp.filter(Boolean).length === quizQuestoes.length) {
            const f = resolverFonteSelecionada();
            estado.quizHist.unshift({ data: hojeISO(), fonte: (f && f.title) || 'Simulado', acertos: quizResp.filter((r) => r.correta).length, total: quizQuestoes.length });
            estado.quizHist = estado.quizHist.slice(0, 20);
            await salvarEstado();
          }
          renderQuiz();
        };
        optsBox.appendChild(b);
      });
      const bNext = stage.querySelector('#qz-next');
      if (bNext) bNext.onclick = () => { quizIdx++; renderQuiz(); };
    }

    bodyEl.querySelector('#qz-gen').onclick = async () => {
      if (iaOcupada) return;
      const f = resolverFonteSelecionada();
      if (!f || !f.text.trim()) { setStatus('⚠️ Selecione uma nota ou PDF com texto.'); return; }
      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (perms && perms.ia === 'off') { SEI.notify('🔒 Libere IA no botão 🔒 deste plugin.'); return; }
      const qtd = Number(bodyEl.querySelector('#qz-qtd').value) || 5;

      iaOcupada = true;
      renderQuiz();
      setStatus('⏳ Gerando simulado com ' + qtd + ' questões...');
      try {
        const trecho = await obterTrechoFocado(f, '');
        const resp = await SEI.askAI(
          'Crie um simulado de ' + qtd + ' questões de múltipla escolha (4 opções cada) baseado no material abaixo. Retorne APENAS um array JSON válido no formato: [{"pergunta":"...","opcoes":["...","...","...","..."],"correta":0,"explicacao":"..."}].\n\nMaterial ("' + f.title + '"):\n' + trecho,
          { system: 'Retorne exclusivamente JSON válido em português, sem crases nem texto extra.', temperature: 0.35, maxTokens: 1600 }
        );
        const parsed = parsearQuizJSON(resp);
        if (!parsed.length) throw new Error('Não foi possível interpretar o JSON do simulado.');
        quizQuestoes = parsed;
        quizIdx = 0;
        quizResp = [];
        setStatus('✓ Simulado pronto (' + parsed.length + ' questões)!');
      } catch (e) {
        if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) SEI.notify('🔒 ' + e.message);
        setStatus('⚠️ ' + ((e && e.message) || 'Falha ao gerar simulado.'));
      } finally {
        iaOcupada = false;
        renderQuiz();
      }
    };
  }

  // =========================================================================
  // ABA 4: TUTOR FEYNMAN / BANCA SOCRÁTICA (IA MULTI-TURNO REAL)
  // =========================================================================
  function renderFeynman() {
    footActs.innerHTML = '';
    bodyEl.innerHTML =
      '<div class="es-box">' +
        '<div class="es-row">' +
          htmlSelectFonte('fy-sel') +
          '<button type="button" id="fy-start" class="btn-primary"' + (iaOcupada ? ' disabled' : '') + '>🧠 Iniciar Banca</button>' +
          (feynMsgs.length ? '<button type="button" id="fy-clear" class="btn-sec">🗑 Limpar</button>' : '') +
        '</div>' +
        '<small style="color:var(--muted); font-size:0.73rem;">Método Feynman: explique o assunto com suas palavras; o Tutor compara com sua nota/PDF, aponta exatamente o que faltou e faz perguntas de aprofundamento.</small>' +
      '</div>' +
      '<div class="es-chat-log" id="fy-log"></div>' +
      '<form id="fy-form" class="es-row">' +
        '<textarea id="fy-in" class="es-ta" rows="2" style="flex:1;" placeholder="Explique o conceito com suas próprias palavras ou responda à pergunta da banca..."></textarea>' +
        '<button type="submit" class="btn-primary"' + (iaOcupada ? ' disabled' : '') + '>Enviar</button>' +
      '</form>';

    const sel = bodyEl.querySelector('#fy-sel');
    if (sel) sel.onchange = (e) => { fonteSel = e.target.value; };
    const logEl = bodyEl.querySelector('#fy-log');

    if (!feynMsgs.length) {
      logEl.innerHTML = '<div class="es-msg sys">Selecione uma nota ou PDF acima e toque em <strong>🧠 Iniciar Banca</strong> (ou já digite sua explicação abaixo).</div>';
    } else {
      for (const m of feynMsgs) {
        const div = document.createElement('div');
        div.className = 'es-msg ' + m.role;
        div.textContent = m.content;
        logEl.appendChild(div);
      }
      logEl.scrollTop = logEl.scrollHeight;
    }

    async function enviarTurnoFeynman(textoUsuario) {
      if (iaOcupada) return;
      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (perms && perms.ia === 'off') { SEI.notify('🔒 Libere IA no botão 🔒 deste plugin.'); return; }

      if (!feynContexto) {
        const f = resolverFonteSelecionada();
        if (!f || !f.text.trim()) { setStatus('⚠️ Selecione uma nota ou PDF com texto primeiro.'); return; }
        feynFonteLabel = f.title;
        feynContexto = await obterTrechoFocado(f, textoUsuario);
      }

      feynMsgs.push({ role: 'user', content: textoUsuario });
      iaOcupada = true;
      renderFeynman();
      setStatus('⏳ Banca avaliando sua explicação...');

      try {
        const sys = [
          'Você é um Tutor Socrático usando a Técnica Feynman em português.',
          'MATERIAL DE REFERÊNCIA ("' + feynFonteLabel + '"):',
          feynContexto,
          '',
          'REGRAS:',
          '- Avalie o que o aluno explicou comparando fielmente com o material acima.',
          '- Aponte de forma objetiva: 1) ✅ O que acertou, 2) ⚠️ Lacunas ou imprecisões em relação ao material, 3) 🎯 Uma próxima pergunta direta para testar o domínio.',
          '- Seja conciso, encorajador e rigoroso.',
        ].join('\n');

        const resp = await SEI.askAI('', {
          system: sys,
          messages: feynMsgs.slice(-10),
          temperature: 0.4,
          maxTokens: 700,
        });
        feynMsgs.push({ role: 'assistant', content: String(resp || '').trim() });
        setStatus('✓ Resposta da banca recebida (histórico multi-turno ativo)');
      } catch (e) {
        feynMsgs.pop();
        if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) SEI.notify('🔒 ' + e.message);
        setStatus('⚠️ ' + ((e && e.message) || 'Falha na chamada de IA.'));
      } finally {
        iaOcupada = false;
        renderFeynman();
      }
    }

    bodyEl.querySelector('#fy-start').onclick = async () => {
      const f = resolverFonteSelecionada();
      if (!f || !f.text.trim()) { setStatus('⚠️ Selecione uma fonte com texto.'); return; }
      feynFonteLabel = f.title;
      feynContexto = await obterTrechoFocado(f, '');
      feynMsgs = [{ role: 'assistant', content: '🎓 Banca iniciada sobre "' + f.title + '".\n\nExplique com suas próprias palavras os pontos principais deste material — como se estivesse ensinando a alguém do zero. Vou apontar o que ficou sólido e o que faltou!' }];
      renderFeynman();
      setStatus('Banca pronta sobre "' + f.title + '"');
    };

    const bClr = bodyEl.querySelector('#fy-clear');
    if (bClr) bClr.onclick = () => { feynMsgs = []; feynContexto = ''; feynFonteLabel = ''; renderFeynman(); };

    bodyEl.querySelector('#fy-form').onsubmit = (e) => {
      e.preventDefault();
      const inp = bodyEl.querySelector('#fy-in');
      const txt = inp.value.trim();
      if (!txt) return;
      inp.value = '';
      enviarTurnoFeynman(txt);
    };

    const bSalvar = document.createElement('button');
    bSalvar.type = 'button'; bSalvar.className = 'btn-sec'; bSalvar.textContent = '📄 Salvar revisão como nota';
    bSalvar.disabled = feynMsgs.length < 2;
    bSalvar.onclick = async () => {
      const md = '# 🧠 Revisão Feynman — ' + (feynFonteLabel || 'Estudo') + '\n\n' +
        feynMsgs.map((m) => (m.role === 'user' ? '### 🗣️ Minha explicação\n' : '### 🎓 Avaliação da Banca\n') + m.content).join('\n\n') + '\n';
      try {
        await SEI.createNote({ title: 'Feynman: ' + (feynFonteLabel || hojeISO()).slice(0, 50), content: md, tags: ['feynman', 'revisao'], open: true });
        modal.hidden = true;
      } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar nota.')); }
    };
    footActs.appendChild(bSalvar);
  }

  // ---------- Navegação e Ciclo de Vida ----------
  function renderAbaAtiva() {
    modal.querySelectorAll('#es-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'srs') renderSRS();
    else if (abaAtiva === 'fc') renderFlashcards();
    else if (abaAtiva === 'quiz') renderQuiz();
    else renderFeynman();
  }

  modal.querySelector('#es-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    renderAbaAtiva();
  };
  modal.querySelector('#es-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.on === 'function') {
    SEI.on('onWorkspaceChange', async () => {
      carregado = false;
      if (!modal.hidden) { await carregarEstado(); renderAbaAtiva(); }
    });
  }

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '🎓',
      label: 'Central de Estudos',
      title: 'Abrir Central de Estudos Pro (SRS · Flashcards · Simulado · Tutor Feynman)',
      onClick: async () => {
        if (!carregado) await carregarEstado();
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
