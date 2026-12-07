// @nome: Sintetizador IA (Dossiês & Atas)
// @versao: 1.0
// @icone: 📑
// @categoria: IA & Busca
// @descricao: Suíte de síntese com IA em 2 abas: Pesquisador de Dossiês (cruza notas e PDFs/transcrições do Acervo via SEI.searchHybrid gerando nota com citações clicáveis) e Extrator de Atas & Ações (converte notas soltas ou transcrições em Decisões, Pendências - [ ], Responsáveis e Riscos).
// @permissoes: notas=editar, acervo=ler, workspace=atual, ia=15, busca=hibrida, armazenamento=off

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-sint-modal';
  const STYLE_ID = 'sei-plg-sint-style';
  const TOOL_ID = 'sintetizador-ia';

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .si-card { max-width: 820px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .si-card > * { flex-shrink: 0; }',
    '.si-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.si-head h3 { margin: 0; font-size: 0.98rem; }',
    '.si-tabs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; border-bottom: 1px solid var(--border); padding-bottom: 6px; }',
    '.si-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.78rem; }',
    '#' + MODAL_ID + ' .si-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.si-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.si-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.si-between { display: flex; gap: 6px; align-items: center; justify-content: space-between; flex-wrap: wrap; }',
    '.si-inp, .si-sel, .si-ta { padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.82rem; box-sizing: border-box; min-width: 0; }',
    '.si-ta { width: 100%; font-family: ui-monospace, Consolas, monospace; line-height: 1.48; resize: vertical; }',
    '.si-inp:focus, .si-sel:focus, .si-ta:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.si-hits { display: flex; flex-direction: column; gap: 5px; max-height: 190px; overflow-y: auto; }',
    '.si-hit { display: flex; align-items: flex-start; gap: 7px; padding: 7px 9px; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); font-size: 0.78rem; }',
    '.si-hit input[type="checkbox"] { margin-top: 2px; accent-color: var(--accent); cursor: pointer; flex-shrink: 0; }',
    '.si-hit-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }',
    '.si-hit-info strong { font-size: 0.8rem; word-break: break-word; }',
    '.si-hit-info small { font-size: 0.72rem; color: var(--muted); line-height: 1.35; word-break: break-word; }',
    '.si-badge { font-size: 0.68rem; padding: 1px 6px; border-radius: 999px; background: var(--hover); color: var(--accent); font-weight: 600; }',
    '.si-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.si-empty { text-align: center; color: var(--muted); font-size: 0.8rem; padding: 14px 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function hojeISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function listarFontesAtas() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    const out = [];
    const notaAtual = (!perms || perms.notas !== 'bloqueado') && typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    if (notaAtual) {
      out.push({ val: 'nota_atual', label: '📝 Nota aberta: ' + (notaAtual.title || 'Sem título').slice(0, 44), type: 'nota', id: notaAtual.id, title: notaAtual.title || 'Sem título', text: notaAtual.content || '' });
    }
    if (!perms || (perms.notas !== 'bloqueado' && perms.notas !== 'atual' && perms.workspace !== 'bloqueado')) {
      const notas = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
      for (const n of notas.slice(0, 50)) {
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
    out.push({ val: '__manual__', label: '✏️ Texto colado manualmente', type: 'manual', id: '', title: 'Texto colado', text: '' });
    return out;
  }

  // ---------- Estado ----------
  let abaAtiva = 'dossie';
  let ocupado = false;

  let dosTema = '';
  let dosNotas = true;
  let dosAcervo = true;
  let dosTopK = 6;
  let dosEstilo = 'executivo';
  let dosHits = [];
  let dosPipeline = '';
  let dosResultado = '';

  let ataFonteVal = 'nota_atual';
  let ataModo = 'completa';
  let ataTextoManual = '';
  let ataResultado = '';

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card si-card">' +
      '<div class="si-head">' +
        '<h3>📑 Sintetizador IA (Dossiês &amp; Atas)</h3>' +
        '<button type="button" class="btn-ui" id="si-fechar">✕</button>' +
      '</div>' +
      '<div class="si-tabs" id="si-tabs">' +
        '<button type="button" class="chip ativo" data-tab="dossie">🔎 Pesquisador de Dossiês</button>' +
        '<button type="button" class="chip" data-tab="ata">📋 Extrator de Atas &amp; Ações</button>' +
      '</div>' +
      '<div class="si-body" id="si-body"></div>' +
      '<div class="si-foot">' +
        '<small id="si-status" style="color:var(--muted); font-size:0.74rem;">Pronto</small>' +
        '<div class="si-row" id="si-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#si-body');
  const statusEl = modal.querySelector('#si-status');
  const footActs = modal.querySelector('#si-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  function renderBotoesSaida(textoGetter, tituloSugeridoGetter, tagsArr) {
    footActs.innerHTML = '';
    const bCopy = document.createElement('button');
    bCopy.type = 'button'; bCopy.className = 'btn-sec'; bCopy.textContent = '📋 Copiar';
    bCopy.onclick = async () => {
      const v = textoGetter().trim();
      if (!v) return;
      try { await navigator.clipboard.writeText(v); SEI.notify('📋 Copiado!'); } catch (e) {}
    };

    const bIns = document.createElement('button');
    bIns.type = 'button'; bIns.className = 'btn-sec'; bIns.textContent = '＋ Inserir na nota';
    bIns.onclick = () => {
      const v = textoGetter().trim();
      if (!v) return;
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + v + '\n')) {
        SEI.notify('📑 Conteúdo inserido na nota!');
        modal.hidden = true;
      }
    };

    const bNova = document.createElement('button');
    bNova.type = 'button'; bNova.className = 'btn-primary'; bNova.textContent = '📄 Criar nova nota';
    bNova.onclick = async () => {
      const v = textoGetter().trim();
      if (!v) return;
      try {
        await SEI.createNote({
          title: tituloSugeridoGetter().slice(0, 75),
          content: v,
          tags: tagsArr,
          open: true,
        });
        modal.hidden = true;
        SEI.notify('📄 Nova nota criada com sucesso!');
      } catch (e) {
        SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = "Ler e editar" para criar nota.'));
      }
    };
    footActs.append(bCopy, bIns, bNova);
  }

  // ---------- ABA 1: PESQUISADOR DE DOSSIÊS ----------
  function renderDossie() {
    bodyEl.innerHTML =
      '<div class="si-box">' +
        '<div class="si-row">' +
          '<input id="ds-tema" class="si-inp" style="flex:1; min-width:180px;" type="text" placeholder="Qual tema deseja pesquisar nas notas e PDFs?" value="' + esc(dosTema) + '" />' +
          '<button type="button" id="ds-buscar" class="btn-sec"' + (ocupado ? ' disabled' : '') + '>🔎 1. Buscar Trechos</button>' +
          '<button type="button" id="ds-gerar" class="btn-primary"' + (ocupado ? ' disabled' : '') + '>✨ 2. Sintetizar (IA)</button>' +
        '</div>' +
        '<div class="si-row">' +
          '<label class="check-row"><input id="ds-in-n" type="checkbox"' + (dosNotas ? ' checked' : '') + ' /> 📝 Notas</label>' +
          '<label class="check-row"><input id="ds-in-a" type="checkbox"' + (dosAcervo ? ' checked' : '') + ' /> 📂 Acervo (PDFs/Áudios)</label>' +
          '<select id="ds-topk" class="si-sel">' +
            '<option value="4"' + (dosTopK === 4 ? ' selected' : '') + '>Top-4 trechos</option>' +
            '<option value="6"' + (dosTopK === 6 ? ' selected' : '') + '>Top-6 trechos</option>' +
            '<option value="8"' + (dosTopK === 8 ? ' selected' : '') + '>Top-8 trechos</option>' +
            '<option value="12"' + (dosTopK === 12 ? ' selected' : '') + '>Top-12 trechos</option>' +
          '</select>' +
          '<select id="ds-estilo" class="si-sel">' +
            '<option value="executivo"' + (dosEstilo === 'executivo' ? ' selected' : '') + '>Dossiê Executivo</option>' +
            '<option value="estudo"' + (dosEstilo === 'estudo' ? ' selected' : '') + '>Estudo Estruturado</option>' +
            '<option value="comparativo"' + (dosEstilo === 'comparativo' ? ' selected' : '') + '>Comparativo (Prós/Contras)</option>' +
            '<option value="resumo"' + (dosEstilo === 'resumo' ? ' selected' : '') + '>Resumo Rápido</option>' +
          '</select>' +
        '</div>' +
      '</div>' +
      '<div class="si-box">' +
        '<div class="si-between">' +
          '<strong style="font-size:0.8rem;">Trechos encontrados (' + dosHits.filter((x) => x.selected).length + '/' + dosHits.length + ')</strong>' +
          (dosPipeline ? '<span class="si-badge">⚡ ' + esc(dosPipeline) + '</span>' : '') +
        '</div>' +
        '<div class="si-hits" id="ds-hits"></div>' +
      '</div>' +
      '<div class="si-box">' +
        '<strong style="font-size:0.8rem;">📄 Dossiê Gerado (editável antes de salvar)</strong>' +
        '<textarea id="ds-out" class="si-ta" rows="9" placeholder="O dossiê estruturado com citações [[Nota]] e ![[acervo:id]] aparecerá aqui..."></textarea>' +
      '</div>';

    const outTa = bodyEl.querySelector('#ds-out');
    outTa.value = dosResultado;
    outTa.oninput = () => { dosResultado = outTa.value; };

    const hitsBox = bodyEl.querySelector('#ds-hits');
    if (!dosHits.length) {
      hitsBox.innerHTML = '<div class="si-empty">Digite um tema acima e toque em <strong>🔎 1. Buscar Trechos</strong> (ou direto em <strong>✨ 2. Sintetizar</strong>).</div>';
    } else {
      dosHits.forEach((h) => {
        const row = document.createElement('label');
        row.className = 'si-hit';
        const cb = document.createElement('input');
        cb.type = 'checkbox'; cb.checked = h.selected;
        cb.onchange = () => { h.selected = cb.checked; renderDossie(); };
        const info = document.createElement('div');
        info.className = 'si-hit-info';
        info.innerHTML = '<strong>' + (h.sourceType === 'acervo' ? '📂 ' : '📝 ') + esc(h.title) + '</strong><small>' + esc(h.text.slice(0, 170).replace(/\s+/g, ' ')) + '…</small>';
        row.append(cb, info);
        hitsBox.appendChild(row);
      });
    }

    bodyEl.querySelector('#ds-tema').oninput = (e) => { dosTema = e.target.value; };
    bodyEl.querySelector('#ds-in-n').onchange = (e) => { dosNotas = e.target.checked; };
    bodyEl.querySelector('#ds-in-a').onchange = (e) => { dosAcervo = e.target.checked; };
    bodyEl.querySelector('#ds-topk').onchange = (e) => { dosTopK = Number(e.target.value) || 6; };
    bodyEl.querySelector('#ds-estilo').onchange = (e) => { dosEstilo = e.target.value; };

    async function executarBusca() {
      const q = dosTema.trim();
      if (!q) { setStatus('⚠️ Informe um tema para pesquisar.'); return false; }
      if (!dosNotas && !dosAcervo) { setStatus('⚠️ Marque pelo menos Notas ou Acervo.'); return false; }
      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (perms && perms.busca === 'bloqueada') {
        SEI.notify('🔒 Libere Busca & Rerank no botão 🔒 deste plugin.');
        return false;
      }

      ocupado = true;
      renderDossie();
      setStatus('⏳ Pesquisando com SEI.searchHybrid...');
      try {
        const resp = await SEI.searchHybrid(q, { topK: dosTopK, includeNotes: dosNotas, includeAcervo: dosAcervo });
        dosPipeline = (resp && resp.pipeline) || 'Busca Híbrida';
        dosHits = ((resp && resp.resultados) || []).map((r) => ({
          id: r.id,
          sourceType: r.sourceType,
          title: r.title || 'Sem título',
          text: String(r.text || ''),
          selected: true,
        }));
        setStatus('✓ ' + dosHits.length + ' trecho(s) recuperado(s) via ' + dosPipeline);
        return dosHits.length > 0;
      } catch (e) {
        if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) SEI.notify('🔒 ' + e.message);
        setStatus('⚠️ ' + ((e && e.message) || 'Falha na busca híbrida.'));
        return false;
      } finally {
        ocupado = false;
        renderDossie();
      }
    }

    async function executarSintese() {
      if (ocupado) return;
      if (!dosTema.trim()) { setStatus('⚠️ Informe um tema.'); return; }
      if (!dosHits.length) {
        const achou = await executarBusca();
        if (!achou) return;
      }
      const marcados = dosHits.filter((h) => h.selected);
      if (!marcados.length) { setStatus('⚠️ Marque pelo menos 1 trecho encontrado.'); return; }

      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (perms && perms.ia === 'off') {
        SEI.notify('🔒 Libere IA no botão 🔒 deste plugin.');
        return;
      }

      const estilos = {
        executivo: 'Estruture como um Dossiê Executivo: Visão Geral, Principais Achados (com citações), Pontos de Atenção e Próximos Passos (- [ ]).',
        estudo: 'Estruture como um Guia de Estudo: Conceitos Centrais, Explicação Detalhada, Exemplos e Perguntas de Revisão.',
        comparativo: 'Estruture como uma Análise Comparativa com tabela Markdown (Critério | Prós | Contras) e Recomendação Final.',
        resumo: 'Entregue um Resumo Rápido e direto em até 8 bullet points de alto impacto.',
      };

      const ctx = marcados.map((h, i) => '[FONTE ' + (i + 1) + ' | ' + (h.sourceType === 'acervo' ? 'Acervo' : 'Nota') + ': ' + h.title + ']\n' + h.text.slice(0, 1400)).join('\n\n');
      ocupado = true;
      renderDossie();
      setStatus('⏳ Sintetizando dossiê com IA (' + marcados.length + ' fontes)...');

      try {
        const resp = await SEI.askAI(
          'Tema do Dossiê: "' + dosTema.trim() + '"\n' + (estilos[dosEstilo] || estilos.executivo) +
          '\nSempre que citar uma nota, use [[Nome da nota]]. Baseie-se fielmente nos trechos abaixo:\n\n' + ctx,
          { system: 'Você é um analista de conhecimento integrado ao SEI. Responda em Markdown limpo em português.', temperature: 0.35, maxTokens: 1300 }
        );

        const vistos = new Set();
        const refs = [];
        for (const h of marcados) {
          const k = h.sourceType + ':' + h.id;
          if (vistos.has(k)) continue;
          vistos.add(k);
          refs.push(h.sourceType === 'acervo' ? ('- ![[acervo:' + h.id + ']] _(' + h.title + ')_') : ('- [[' + h.title + ']]'));
        }
        dosResultado = '# 📑 Dossiê: ' + dosTema.trim() + '\n\n> ⚡ Pipeline: ' + (dosPipeline || 'Busca Híbrida') + ' · ' + hojeISO() + '\n\n' +
          String(resp || '').trim() + '\n\n---\n## 🔗 Fontes Consultadas\n' + refs.join('\n') + '\n';
        setStatus('✓ Dossiê sintetizado com ' + refs.length + ' fonte(s) citada(s)!');
      } catch (e) {
        if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) SEI.notify('🔒 ' + e.message);
        setStatus('⚠️ ' + ((e && e.message) || 'Falha na síntese com IA.'));
      } finally {
        ocupado = false;
        renderDossie();
      }
    }

    bodyEl.querySelector('#ds-buscar').onclick = executarBusca;
    bodyEl.querySelector('#ds-gerar').onclick = executarSintese;
    renderBotoesSaida(
      () => dosResultado,
      () => 'Dossiê: ' + (dosTema.trim() || hojeISO()),
      ['dossie', 'sintese']
    );
  }

  // ---------- ABA 2: EXTRATOR DE ATAS & AÇÕES ----------
  function renderAta() {
    const fontes = listarFontesAtas();
    if (!fontes.some((f) => f.val === ataFonteVal)) ataFonteVal = fontes[0].val;
    const ehManual = ataFonteVal === '__manual__';

    bodyEl.innerHTML =
      '<div class="si-box">' +
        '<div class="si-row">' +
          '<select id="at-fonte" class="si-sel" style="flex:1; min-width:170px;">' +
            fontes.map((f) => '<option value="' + esc(f.val) + '"' + (f.val === ataFonteVal ? ' selected' : '') + '>' + esc(f.label) + '</option>').join('') +
          '</select>' +
          '<select id="at-modo" class="si-sel">' +
            '<option value="completa"' + (ataModo === 'completa' ? ' selected' : '') + '>📋 Ata Completa (Decisões + Ações + Riscos)</option>' +
            '<option value="acoes"' + (ataModo === 'acoes' ? ' selected' : '') + '>✅ Somente Checklist de Ações (- [ ])</option>' +
            '<option value="executivo"' + (ataModo === 'executivo' ? ' selected' : '') + '>⚡ Resumo Executivo (5 bullets)</option>' +
          '</select>' +
          '<button type="button" id="at-run" class="btn-primary"' + (ocupado ? ' disabled' : '') + '>' + (ocupado ? '⏳ Extraindo...' : '✨ Extrair (IA)') + '</button>' +
        '</div>' +
        (ehManual ? '<textarea id="at-man" class="si-ta" rows="5" placeholder="Cole aqui a transcrição de reunião, áudio ou anotações soltas..."></textarea>' : '<small style="color:var(--muted); font-size:0.73rem;">Lê a nota ou transcrição de áudio/PDF do Acervo selecionada e devolve tudo estruturado com checkboxes prontos para a Central de Tarefas.</small>') +
      '</div>' +
      '<div class="si-box">' +
        '<strong style="font-size:0.8rem;">📋 Ata / Ações Extraídas</strong>' +
        '<textarea id="at-out" class="si-ta" rows="11" placeholder="O resultado estruturado aparecerá aqui..."></textarea>' +
      '</div>';

    if (ehManual) {
      const mTa = bodyEl.querySelector('#at-man');
      mTa.value = ataTextoManual;
      mTa.oninput = () => { ataTextoManual = mTa.value; };
    }
    const outTa = bodyEl.querySelector('#at-out');
    outTa.value = ataResultado;
    outTa.oninput = () => { ataResultado = outTa.value; };

    bodyEl.querySelector('#at-fonte').onchange = (e) => { ataFonteVal = e.target.value; renderAta(); };
    bodyEl.querySelector('#at-modo').onchange = (e) => { ataModo = e.target.value; };

    bodyEl.querySelector('#at-run').onclick = async () => {
      if (ocupado) return;
      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (perms && perms.ia === 'off') { SEI.notify('🔒 Libere IA no botão 🔒 deste plugin.'); return; }

      const fObj = fontes.find((x) => x.val === ataFonteVal);
      const textoBase = ehManual ? ataTextoManual.trim() : String((fObj && fObj.text) || '').trim();
      if (!textoBase) { setStatus('⚠️ A fonte selecionada está vazia.'); return; }

      const instrucoes = {
        completa: 'Transforme o texto abaixo em uma Ata de Reunião limpa em Markdown com exatamente estas seções:\n## 🎯 Resumo Objetivo\n## ✅ Decisões Tomadas\n## 📋 Ações e Pendências (use checklist "- [ ] Tarefa — *(Responsável · Prazo)*")\n## ⚠️ Riscos e Pontos em Aberto',
        acoes: 'Extraia exclusivamente todas as tarefas, compromissos e pendências acionáveis do texto abaixo em formato de checklist Markdown (`- [ ] Ação clara — *(Responsável se citado)*`), agrupadas por prioridade.',
        executivo: 'Resuma o texto abaixo em no máximo 5 bullet points executivos diretos ao ponto, destacando decisões e números importantes.',
      };

      ocupado = true;
      renderAta();
      setStatus('⏳ Extraindo ata e ações com IA...');
      try {
        const resp = await SEI.askAI(
          (instrucoes[ataModo] || instrucoes.completa) + '\n\nTEXTO BASE:\n' + textoBase.slice(0, 12000),
          { system: 'Você é um secretário executivo objetivo. Entregue apenas o Markdown pronto em português, sem introduções.', temperature: 0.25, maxTokens: 1100 }
        );
        const refOrigem = !ehManual && fObj
          ? (fObj.type === 'acervo' ? ('\n\n> 📂 Fonte: ![[acervo:' + fObj.id + ']]') : ('\n\n> 📝 Origem: [[' + fObj.title + ']]'))
          : '';
        ataResultado = '# 📋 Ata & Ações — ' + ((fObj && fObj.title) || hojeISO()) + '\n\n' + String(resp || '').trim() + refOrigem + '\n';
        setStatus('✓ Ata e checklists extraídos com sucesso!');
      } catch (e) {
        if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) SEI.notify('🔒 ' + e.message);
        setStatus('⚠️ ' + ((e && e.message) || 'Falha na extração com IA.'));
      } finally {
        ocupado = false;
        renderAta();
      }
    };

    const fAtual = fontes.find((x) => x.val === ataFonteVal);
    renderBotoesSaida(
      () => ataResultado,
      () => 'Ata — ' + ((fAtual && fAtual.title) || hojeISO()),
      ['ata', 'acoes']
    );
  }

  // ---------- Navegação e Ciclo de Vida ----------
  function renderAbaAtiva() {
    modal.querySelectorAll('#si-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'dossie') renderDossie();
    else renderAta();
  }

  modal.querySelector('#si-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    renderAbaAtiva();
  };
  modal.querySelector('#si-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '📑',
      label: 'Sintetizador IA',
      title: 'Abrir Sintetizador IA (Pesquisador de Dossiês & Extrator de Atas)',
      onClick: () => { modal.hidden = false; renderAbaAtiva(); },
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
