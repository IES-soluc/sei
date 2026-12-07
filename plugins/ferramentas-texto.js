// @nome: Ferramentas da Nota
// @versao: 2.0
// @icone: 🛠️
// @categoria: Produtividade
// @descricao: Suíte unificada de edição em 5 abas: Localizar e Substituir, Limpador de Texto/PDF, Comparador Diff linha a linha, Sumário clicável da nota e Biblioteca de Modelos/Templates personalizados em SEI.storage.
// @permissoes: notas=editar, acervo=bloqueado, workspace=atual, ia=off, busca=bloqueada, armazenamento=512kb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-ftx-modal';
  const STYLE_ID = 'sei-plg-ftx-style';
  const TOOL_ID = 'ferramentas-texto';
  const LEGACY_TPL_LS = 'sei:plg:modelos:custom';

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('ferramentas_texto:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .ft-card { max-width: 780px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .ft-card > * { flex-shrink: 0; }',
    '.ft-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.ft-head h3 { margin: 0; font-size: 0.98rem; }',
    '.ft-tabs { display: flex; gap: 5px; overflow-x: auto; scrollbar-width: none; padding-bottom: 4px; border-bottom: 1px solid var(--border); }',
    '.ft-tabs::-webkit-scrollbar { display: none; }',
    '.ft-tabs .chip { flex-shrink: 0; padding: 5px 10px; font-size: 0.77rem; }',
    '#' + MODAL_ID + ' .ft-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.ft-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.ft-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }',
    '.ft-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }',
    '.ft-field label { font-size: 0.73rem; color: var(--muted); font-weight: 600; }',
    '.ft-inp, .ft-sel, .ft-ta { width: 100%; min-width: 0; box-sizing: border-box; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.83rem; }',
    '.ft-ta { font-family: ui-monospace, Consolas, monospace; line-height: 1.48; resize: vertical; }',
    '.ft-inp:focus, .ft-sel:focus, .ft-ta:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.ft-list { display: flex; flex-direction: column; gap: 5px; max-height: 250px; overflow-y: auto; }',
    '.ft-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg); font-size: 0.8rem; }',
    '.ft-item.clicavel { cursor: pointer; text-align: left; width: 100%; color: var(--text); }',
    '.ft-item.clicavel:hover, .ft-item.ativo { border-color: var(--accent); background: var(--hover); }',
    '.ft-item mark { background: var(--sel); color: var(--text); border-radius: 3px; padding: 0 2px; }',
    '.ft-diff-box { border: 1px solid var(--border); border-radius: 9px; background: var(--bg); overflow: auto; max-height: 250px; font-family: ui-monospace, Consolas, monospace; font-size: 0.77rem; line-height: 1.45; }',
    '.ft-dline { display: flex; gap: 8px; padding: 2px 8px; white-space: pre-wrap; word-break: break-word; border-bottom: 1px solid rgba(128,128,128,0.08); }',
    '.ft-dline.add { background: rgba(22, 163, 74, 0.14); color: var(--ok); }',
    '.ft-dline.del { background: rgba(224, 69, 94, 0.14); color: var(--danger); }',
    '.ft-dline.eq { color: var(--muted); }',
    '.ft-dnum { min-width: 32px; opacity: 0.65; user-select: none; text-align: right; flex-shrink: 0; }',
    '.ft-box { border: 1px solid var(--border); border-radius: 9px; background: var(--bg); padding: 9px 10px; display: flex; flex-direction: column; gap: 7px; }',
    '.ft-toc-lvl { font-size: 0.68rem; font-weight: 700; color: var(--accent); background: var(--hover); border-radius: 5px; padding: 1px 5px; flex-shrink: 0; }',
    '.ft-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.ft-empty { text-align: center; color: var(--muted); font-size: 0.8rem; padding: 16px 8px; }',
    '@media (max-width: 600px) { .ft-grid2 { grid-template-columns: minmax(0, 1fr); } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  const uid = (p) => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function normSemAcento(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function ehCharPalavra(ch) {
    return Boolean(ch && /[a-zA-Z0-9À-ÿ_]/.test(ch));
  }

  function dataHojeBR() {
    return new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  function obterNotaAberta() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas === 'bloqueado') return null;
    return typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
  }

  function textoVivoNota() {
    const cmEl = document.querySelector('#editor-wrap .CodeMirror');
    if (cmEl && cmEl.CodeMirror) return cmEl.CodeMirror.getValue();
    const n = obterNotaAberta();
    return String((n && n.content) || '');
  }

  async function aplicarTextoNaNotaAtual(novoConteudo, msgOk) {
    const n = obterNotaAberta();
    if (!n || !n.id) {
      setStatus('⚠️ Nenhuma nota aberta para atualizar.');
      return false;
    }
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas !== 'editar') {
      SEI.notify('🔒 Libere Notas = "Ler e editar" no botão 🔒 deste plugin para aplicar direto na nota.');
      return false;
    }
    try {
      await SEI.updateNote(n.id, { content: novoConteudo });
      if (msgOk) SEI.notify(msgOk);
      return true;
    } catch (e) {
      SEI.notify('🔒 ' + ((e && e.message) || 'Não foi possível atualizar a nota.'));
      return false;
    }
  }

  function inserirNaNotaSeguro(texto, msgOk) {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas === 'bloqueado') {
      SEI.notify('🔒 Libere permissão de Notas no botão 🔒 deste plugin.');
      return false;
    }
    if (typeof SEI.insertInNote === 'function' && SEI.insertInNote(texto)) {
      if (msgOk) SEI.notify(msgOk);
      return true;
    }
    return false;
  }

  // ---------- Modelos Prontos + Custom (SEI.storage) ----------
  const MODELOS_PADRAO = [
    {
      id: 'tpl_reuniao',
      nome: 'Ata de Reunião',
      desc: 'Pauta, participantes, decisões e próximos passos',
      conteudo: '# 🗓️ Ata de Reunião — {{DATA}}\n\n- **Participantes:** \n- **Objetivo:** \n\n## 📌 Pauta\n1. \n2. \n\n## ✅ Decisões\n- \n\n## 📋 Ações e Responsáveis\n- [ ] Tarefa 1 — *(Responsável · Prazo)*\n- [ ] Tarefa 2 — *(Responsável · Prazo)*\n\n#reuniao #ata',
    },
    {
      id: 'tpl_estudo',
      nome: 'Resumo de Estudo (Cornell)',
      desc: 'Conceitos-chave, explicação, exemplos e dúvidas',
      conteudo: '# 📚 Estudo: [Tema] — {{DATA}}\n\n## 🎯 Conceitos-Chave\n- **Termo 1:** \n- **Termo 2:** \n\n## 📝 Resumo Estruturado\n\n\n## 💡 Exemplos Práticos\n- \n\n## ❓ Dúvidas para Revisar\n- [ ] \n\n#estudos #resumo',
    },
    {
      id: 'tpl_projeto',
      nome: 'Plano de Projeto',
      desc: 'Escopo, metas, entregas, riscos e checklist',
      conteudo: '# 🚀 Projeto: [Nome] — {{DATA}}\n\n## 🎯 Objetivo\n\n\n## 📦 Entregas Principais\n| Fase | Entrega | Prazo | Status |\n| :--- | :--- | :---: | :---: |\n| 1 | | | 🟡 |\n| 2 | | | ⚪ |\n\n## ⚠️ Riscos e Mitigação\n- \n\n## ✅ Próximos Passos\n- [ ] \n\n#projeto #planejamento',
    },
    {
      id: 'tpl_diario',
      nome: 'Diário & Foco do Dia',
      desc: '3 prioridades, agenda, notas rápidas e revisão',
      conteudo: '# 📅 Dia {{DATA}}\n\n## 🎯 Top 3 Prioridades\n- [ ] \n- [ ] \n- [ ] \n\n## 📝 Registro Rápido\n- \n\n## 🌙 Fechamento do Dia\n- **O que funcionou bem:** \n- **Ajuste para amanhã:** \n\n#diario',
    },
    {
      id: 'tpl_semanal',
      nome: 'Revisão Semanal',
      desc: 'Vitórias, pendências e foco da próxima semana',
      conteudo: '# 🔄 Revisão Semanal — {{DATA}}\n\n## 🏆 Conquistas da Semana\n- \n\n## 🚧 O que travou\n- \n\n## 🎯 Metas da Próxima Semana\n- [ ] \n- [ ] \n- [ ] \n\n#revisao #semanal',
    },
    {
      id: 'tpl_adr',
      nome: 'Decisão Técnica (ADR)',
      desc: 'Contexto, alternativas, decisão e consequências',
      conteudo: '# 🧭 ADR: [Título da Decisão] — {{DATA}}\n\n- **Status:** Proposto / Aprovado\n\n## Contexto\n\n\n## Alternativas Avaliadas\n1. \n2. \n\n## Decisão\n\n\n## Consequências\n- **Positivas:** \n- **Trade-offs:** \n\n#decisao #arquitetura',
    },
  ];

  let modelosCustom = [];
  let modelosCarregados = false;

  async function carregarModelosCustom() {
    if (modelosCarregados) return;
    let lista = null;
    if (store) {
      try { lista = await store.get('modelos_custom', null); } catch (e) {}
    }
    if (!Array.isArray(lista)) {
      try {
        const leg = JSON.parse(localStorage.getItem(LEGACY_TPL_LS) || 'null');
        if (Array.isArray(leg) && leg.length) {
          lista = leg;
          if (store) await store.set('modelos_custom', leg).catch(() => {});
        }
      } catch (e) {}
    }
    modelosCustom = Array.isArray(lista) ? lista.filter((x) => x && x.nome && typeof x.conteudo === 'string') : [];
    modelosCarregados = true;
  }

  async function salvarModelosCustom() {
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') {
      setStatus('🔒 Armazenamento bloqueado — modelo salvo só nesta sessão.');
      return;
    }
    try { await store.set('modelos_custom', modelosCustom); }
    catch (e) { if (e && e.message) setStatus('⚠️ ' + e.message); }
  }

  // ---------- Estado Geral ----------
  let abaAtiva = 'find';
  let frQuery = '';
  let frReplace = '';
  let frCase = false;
  let frAcentos = true;
  let frExata = false;
  let frSelIdx = 0;

  let limpTexto = '';
  let limpHist = [];

  let diffA = '';
  let diffB = '';
  let diffSelA = '__atual__';
  let diffSelB = '__manual__';
  let diffIgnEsp = false;
  let diffIgnCase = false;

  let tocFiltro = '';

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card ft-card">' +
      '<div class="ft-head">' +
        '<h3>🛠️ Ferramentas da Nota</h3>' +
        '<button type="button" class="btn-ui" id="ft-fechar">✕</button>' +
      '</div>' +
      '<div class="ft-tabs" id="ft-tabs">' +
        '<button type="button" class="chip ativo" data-tab="find">🔎 Localizar</button>' +
        '<button type="button" class="chip" data-tab="limp">🧹 Limpador</button>' +
        '<button type="button" class="chip" data-tab="diff">🔀 Diff</button>' +
        '<button type="button" class="chip" data-tab="toc">📑 Sumário</button>' +
        '<button type="button" class="chip" data-tab="tpl">📋 Modelos</button>' +
      '</div>' +
      '<div class="ft-body" id="ft-body"></div>' +
      '<div class="ft-foot">' +
        '<small id="ft-status" style="color:var(--muted); font-size:0.74rem;">Pronto</small>' +
        '<div class="ft-row" id="ft-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#ft-body');
  const statusEl = modal.querySelector('#ft-status');
  const footActs = modal.querySelector('#ft-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  // =========================================================================
  // ABA 1: LOCALIZAR E SUBSTITUIR
  // =========================================================================
  function buscarOcorrencias(texto, termo, { diffCase, ignAcentos, palavraExata }) {
    if (!termo) return [];
    const out = [];
    const alvoBase = ignAcentos ? normSemAcento(termo) : termo;
    const alvoCmp = diffCase ? alvoBase : alvoBase.toLowerCase();
    if (!alvoCmp) return [];

    const mapIdx = [];
    let normChars = '';
    for (let i = 0; i < texto.length; i++) {
      const ch = texto[i];
      const nCh = ignAcentos ? normSemAcento(ch) : ch;
      const cCh = diffCase ? nCh : nCh.toLowerCase();
      for (let k = 0; k < cCh.length; k++) {
        normChars += cCh[k];
        mapIdx.push(i);
      }
    }

    const linhasOff = [0];
    for (let i = 0; i < texto.length; i++) if (texto[i] === '\n') linhasOff.push(i + 1);
    const linhaDeOffset = (off) => {
      let lo = 0, hi = linhasOff.length - 1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (linhasOff[mid] <= off) lo = mid + 1;
        else hi = mid - 1;
      }
      return Math.max(1, hi + 1);
    };

    let pos = 0;
    while (pos <= normChars.length - alvoCmp.length && out.length < 300) {
      const hit = normChars.indexOf(alvoCmp, pos);
      if (hit < 0) break;
      const start = mapIdx[hit];
      const end = mapIdx[hit + alvoCmp.length - 1] + 1;
      const okIni = !palavraExata || start === 0 || !ehCharPalavra(texto[start - 1]);
      const okFim = !palavraExata || end >= texto.length || !ehCharPalavra(texto[end]);
      if (okIni && okFim) {
        out.push({ start, end, line: linhaDeOffset(start), matched: texto.slice(start, end) });
        pos = hit + Math.max(1, alvoCmp.length);
      } else {
        pos = hit + 1;
      }
    }
    return out;
  }

  function renderFind() {
    footActs.innerHTML = '';
    const nota = obterNotaAberta();
    if (!nota) {
      bodyEl.innerHTML = '<div class="ft-empty">🔒 Sem nota aberta ou permissão de Notas bloqueada.</div>';
      setStatus('Aguardando nota');
      return;
    }

    bodyEl.innerHTML =
      '<div class="ft-grid2">' +
        '<div class="ft-field"><label for="fr-q">Localizar na nota aberta</label><input id="fr-q" class="ft-inp" type="search" placeholder="Palavra ou trecho..." value="' + esc(frQuery) + '" /></div>' +
        '<div class="ft-field"><label for="fr-r">Substituir por</label><input id="fr-r" class="ft-inp" type="text" placeholder="Novo texto (pode ficar vazio)" value="' + esc(frReplace) + '" /></div>' +
      '</div>' +
      '<div class="ft-row">' +
        '<label class="check-row"><input id="fr-case" type="checkbox"' + (frCase ? ' checked' : '') + ' /> Aa (Maiúsculas)</label>' +
        '<label class="check-row"><input id="fr-ac" type="checkbox"' + (frAcentos ? ' checked' : '') + ' /> Ignorar acentos</label>' +
        '<label class="check-row"><input id="fr-ex" type="checkbox"' + (frExata ? ' checked' : '') + ' /> Palavra exata</label>' +
      '</div>' +
      '<div class="ft-list" id="fr-list"></div>';

    const listEl = bodyEl.querySelector('#fr-list');
    let hits = [];

    function atualizarLista() {
      const txt = textoVivoNota();
      hits = buscarOcorrencias(txt, frQuery, { diffCase: frCase, ignAcentos: frAcentos, palavraExata: frExata });
      if (frSelIdx >= hits.length) frSelIdx = Math.max(0, hits.length - 1);
      listEl.innerHTML = '';
      if (!frQuery) {
        listEl.innerHTML = '<div class="ft-empty">Digite um termo acima para localizar ocorrências na nota atual.</div>';
        setStatus('Localizar & Substituir');
        return;
      }
      if (!hits.length) {
        listEl.innerHTML = '<div class="ft-empty">Nenhuma ocorrência encontrada.</div>';
        setStatus('0 ocorrências');
        return;
      }
      hits.forEach((h, idx) => {
        const ini = Math.max(0, h.start - 28);
        const fim = Math.min(txt.length, h.end + 36);
        const pre = (ini > 0 ? '…' : '') + txt.slice(ini, h.start).replace(/\n/g, ' ');
        const mid = h.matched.replace(/\n/g, ' ');
        const pos = txt.slice(h.end, fim).replace(/\n/g, ' ') + (fim < txt.length ? '…' : '');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ft-item clicavel' + (idx === frSelIdx ? ' ativo' : '');
        btn.innerHTML = '<span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' + esc(pre) + '<mark>' + esc(mid) + '</mark>' + esc(pos) + '</span><small style="color:var(--muted); flex-shrink:0;">L' + h.line + '</small>';
        btn.onclick = () => { frSelIdx = idx; atualizarLista(); };
        listEl.appendChild(btn);
      });
      setStatus(hits.length + ' ocorrência(s) encontrada(s) · selecionada #' + (frSelIdx + 1));
    }

    bodyEl.querySelector('#fr-q').oninput = (e) => { frQuery = e.target.value; frSelIdx = 0; atualizarLista(); };
    bodyEl.querySelector('#fr-r').oninput = (e) => { frReplace = e.target.value; };
    bodyEl.querySelector('#fr-case').onchange = (e) => { frCase = e.target.checked; atualizarLista(); };
    bodyEl.querySelector('#fr-ac').onchange = (e) => { frAcentos = e.target.checked; atualizarLista(); };
    bodyEl.querySelector('#fr-ex').onchange = (e) => { frExata = e.target.checked; atualizarLista(); };

    const bOne = document.createElement('button');
    bOne.type = 'button'; bOne.className = 'btn-sec'; bOne.textContent = '↻ Substituir selecionada';
    bOne.onclick = async () => {
      if (!hits.length) return;
      const txt = textoVivoNota();
      const h = hits[frSelIdx];
      if (!h) return;
      const novo = txt.slice(0, h.start) + frReplace + txt.slice(h.end);
      if (await aplicarTextoNaNotaAtual(novo, '✓ 1 ocorrência substituída!')) atualizarLista();
    };

    const bAll = document.createElement('button');
    bAll.type = 'button'; bAll.className = 'btn-primary'; bAll.textContent = '⚡ Substituir todas';
    bAll.onclick = async () => {
      if (!hits.length) return;
      const txt = textoVivoNota();
      let res = '';
      let cursor = 0;
      for (const h of hits) {
        res += txt.slice(cursor, h.start) + frReplace;
        cursor = h.end;
      }
      res += txt.slice(cursor);
      const qtd = hits.length;
      if (await aplicarTextoNaNotaAtual(res, '✓ ' + qtd + ' ocorrência(s) substituída(s)!')) atualizarLista();
    };

    footActs.append(bOne, bAll);
    atualizarLista();
  }

  // =========================================================================
  // ABA 2: LIMPADOR DE TEXTO / PDF
  // =========================================================================
  function aplicarLimpeza(tipo, texto) {
    const s = String(texto || '');
    if (tipo === 'pdf') {
      return s
        .replace(/\r\n/g, '\n')
        .replace(/([a-zA-ZÀ-ÿ0-9])-\n([a-zA-ZÀ-ÿ])/g, '$1$2')
        .replace(/([^\n.!?:;])\n(?=[a-zà-ÿ])/g, '$1 ')
        .replace(/[ \t]{2,}/g, ' ')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    }
    if (tipo === 'espacos') {
      return s.split(/\r?\n/).map((l) => l.replace(/[ \t]{2,}/g, ' ').trim()).join('\n');
    }
    if (tipo === 'vazias') {
      return s.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
    }
    if (tipo === 'dedup') {
      const vistos = new Set();
      return s.split(/\r?\n/).filter((l) => {
        const k = l.trim();
        if (!k) return true;
        if (vistos.has(k)) return false;
        vistos.add(k);
        return true;
      }).join('\n');
    }
    if (tipo === 'ordenar') {
      return s.split(/\r?\n/).filter((l) => l.trim()).sort((a, b) => a.localeCompare(b, 'pt-BR')).join('\n');
    }
    if (tipo === 'acentos') return normSemAcento(s);
    if (tipo === 'maiusc') return s.toUpperCase();
    if (tipo === 'minusc') return s.toLowerCase();
    if (tipo === 'frase') {
      return s.toLowerCase().replace(/(^\s*[a-zà-ÿ]|[.!?]\s+[a-zà-ÿ]|\n\s*[a-zà-ÿ])/g, (m) => m.toUpperCase());
    }
    if (tipo === 'links') {
      const urls = Array.from(new Set(s.match(/https?:\/\/[^\s)>"']+/gi) || []));
      const emails = Array.from(new Set(s.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || []));
      const tels = Array.from(new Set(s.match(/(?:\+?\d{1,3}[\s-]?)?(?:\(?\d{2}\)?[\s-]?)?\d{4,5}[\s-]?\d{4}/g) || []));
      const blocos = [];
      if (urls.length) blocos.push('### 🔗 Links (' + urls.length + ')\n' + urls.map((u) => '- ' + u).join('\n'));
      if (emails.length) blocos.push('### ✉️ E-mails (' + emails.length + ')\n' + emails.map((e) => '- ' + e).join('\n'));
      if (tels.length) blocos.push('### 📞 Telefones (' + tels.length + ')\n' + tels.map((t) => '- ' + t).join('\n'));
      return blocos.length ? blocos.join('\n\n') : s;
    }
    return s;
  }

  function renderLimpador() {
    footActs.innerHTML = '';
    if (!limpTexto) limpTexto = textoVivoNota();

    bodyEl.innerHTML =
      '<div class="ft-row" id="lmp-btns">' +
        '<button type="button" class="chip" data-act="pdf">📄 Corrigir PDF</button>' +
        '<button type="button" class="chip" data-act="espacos">␠ Espaços extras</button>' +
        '<button type="button" class="chip" data-act="vazias">↵ Linhas vazias</button>' +
        '<button type="button" class="chip" data-act="dedup">🧹 Sem duplicadas</button>' +
        '<button type="button" class="chip" data-act="ordenar">🔤 Ordenar A–Z</button>' +
        '<button type="button" class="chip" data-act="acentos">Á→A Sem acentos</button>' +
        '<button type="button" class="chip" data-act="maiusc">AA</button>' +
        '<button type="button" class="chip" data-act="minusc">aa</button>' +
        '<button type="button" class="chip" data-act="frase">Aa Frase</button>' +
        '<button type="button" class="chip" data-act="links">🔗 Extrair Links/Contatos</button>' +
      '</div>' +
      '<textarea id="lmp-ta" class="ft-ta" rows="11" placeholder="Cole texto ou carregue da nota atual..."></textarea>';

    const ta = bodyEl.querySelector('#lmp-ta');
    ta.value = limpTexto;

    function atualizarContagem() {
      const v = ta.value;
      const lin = v ? v.split(/\r?\n/).length : 0;
      const pal = (v.match(/\S+/g) || []).length;
      setStatus(lin + ' linha(s) · ' + pal + ' palavra(s) · ' + v.length + ' chars' + (limpHist.length ? ' · ' + limpHist.length + ' passo(s) p/ desfazer' : ''));
    }

    ta.oninput = () => { limpTexto = ta.value; atualizarContagem(); };

    bodyEl.querySelector('#lmp-btns').onclick = (e) => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      const act = b.getAttribute('data-act');
      const antes = ta.value;
      const depois = aplicarLimpeza(act, antes);
      if (depois !== antes) {
        limpHist.push(antes);
        if (limpHist.length > 15) limpHist.shift();
        ta.value = depois;
        limpTexto = depois;
        atualizarContagem();
      } else {
        setStatus('Nenhuma alteração necessária para esta ação.');
      }
    };

    const bRec = document.createElement('button');
    bRec.type = 'button'; bRec.className = 'btn-sec'; bRec.textContent = '🔄 Da nota';
    bRec.onclick = () => { limpHist = []; limpTexto = textoVivoNota(); ta.value = limpTexto; atualizarContagem(); };

    const bUndo = document.createElement('button');
    bUndo.type = 'button'; bUndo.className = 'btn-sec'; bUndo.textContent = '↩ Desfazer';
    bUndo.onclick = () => {
      if (!limpHist.length) return;
      ta.value = limpHist.pop();
      limpTexto = ta.value;
      atualizarContagem();
    };

    const bCopy = document.createElement('button');
    bCopy.type = 'button'; bCopy.className = 'btn-sec'; bCopy.textContent = '📋 Copiar';
    bCopy.onclick = async () => {
      try { await navigator.clipboard.writeText(ta.value); SEI.notify('📋 Texto limpo copiado!'); } catch (e) {}
    };

    const bApply = document.createElement('button');
    bApply.type = 'button'; bApply.className = 'btn-primary'; bApply.textContent = '✅ Aplicar na nota';
    bApply.onclick = async () => {
      if (await aplicarTextoNaNotaAtual(ta.value, '🧹 Texto aplicado na nota (versão anterior salva no Histórico)!')) {
        modal.hidden = true;
      }
    };

    footActs.append(bRec, bUndo, bCopy, bApply);
    atualizarContagem();
  }

  // =========================================================================
  // ABA 3: COMPARADOR DIFF LINHA A LINHA (LCS)
  // =========================================================================
  function calcularDiffLinhas(txtA, txtB, { ignEsp, ignCase }) {
    const a = String(txtA || '').split(/\r?\n/);
    const b = String(txtB || '').split(/\r?\n/);
    const norm = (l) => {
      let r = l;
      if (ignEsp) r = r.replace(/\s+/g, ' ').trim();
      if (ignCase) r = r.toLowerCase();
      return r;
    };

    const n = a.length, m = b.length;
    if (n * m > 180000) {
      const out = [];
      const maxL = Math.max(n, m);
      for (let i = 0; i < maxL; i++) {
        const la = i < n ? a[i] : null, lb = i < m ? b[i] : null;
        if (la !== null && lb !== null && norm(la) === norm(lb)) out.push({ t: 'eq', text: la, na: i + 1, nb: i + 1 });
        else {
          if (la !== null) out.push({ t: 'del', text: la, na: i + 1, nb: null });
          if (lb !== null) out.push({ t: 'add', text: lb, na: null, nb: i + 1 });
        }
      }
      return out;
    }

    const dp = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      const na = norm(a[i]);
      for (let j = m - 1; j >= 0; j--) {
        if (na === norm(b[j])) dp[i][j] = dp[i + 1][j + 1] + 1;
        else dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }

    const out = [];
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (norm(a[i]) === norm(b[j])) { out.push({ t: 'eq', text: a[i], na: i + 1, nb: j + 1 }); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push({ t: 'del', text: a[i], na: i + 1, nb: null }); i++; }
      else { out.push({ t: 'add', text: b[j], na: null, nb: j + 1 }); j++; }
    }
    while (i < n) { out.push({ t: 'del', text: a[i], na: i + 1, nb: null }); i++; }
    while (j < m) { out.push({ t: 'add', text: b[j], na: null, nb: j + 1 }); j++; }
    return out;
  }

  function renderDiff() {
    footActs.innerHTML = '';
    const notas = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    const notaAtual = obterNotaAberta();

    if (diffSelA === '__atual__' && notaAtual) diffA = textoVivoNota();

    const montarOpts = (selVal) =>
      '<option value="__atual__"' + (selVal === '__atual__' ? ' selected' : '') + '>📝 Nota aberta</option>' +
      '<option value="__manual__"' + (selVal === '__manual__' ? ' selected' : '') + '>✏️ Texto colado</option>' +
      notas.map((n) => '<option value="' + esc(n.id) + '"' + (selVal === n.id ? ' selected' : '') + '>📄 ' + esc(n.title || 'Sem título') + '</option>').join('');

    bodyEl.innerHTML =
      '<div class="ft-grid2">' +
        '<div class="ft-field"><label>Texto A (Original)</label><select id="df-sel-a" class="ft-sel">' + montarOpts(diffSelA) + '</select><textarea id="df-ta-a" class="ft-ta" rows="4" placeholder="Original..."></textarea></div>' +
        '<div class="ft-field"><label>Texto B (Comparado)</label><select id="df-sel-b" class="ft-sel">' + montarOpts(diffSelB) + '</select><textarea id="df-ta-b" class="ft-ta" rows="4" placeholder="Cole o texto ou escolha outra nota acima..."></textarea></div>' +
      '</div>' +
      '<div class="ft-row">' +
        '<label class="check-row"><input id="df-esp" type="checkbox"' + (diffIgnEsp ? ' checked' : '') + ' /> Ignorar espaços</label>' +
        '<label class="check-row"><input id="df-case" type="checkbox"' + (diffIgnCase ? ' checked' : '') + ' /> Ignorar maiúsculas</label>' +
      '</div>' +
      '<div class="ft-diff-box" id="df-out"></div>';

    const taA = bodyEl.querySelector('#df-ta-a');
    const taB = bodyEl.querySelector('#df-ta-b');
    const outEl = bodyEl.querySelector('#df-out');
    taA.value = diffA;
    taB.value = diffB;

    let ultimoDiff = [];

    function recalcular() {
      ultimoDiff = calcularDiffLinhas(taA.value, taB.value, { ignEsp: diffIgnEsp, ignCase: diffIgnCase });
      let add = 0, del = 0, eq = 0;
      const frags = [];
      for (const d of ultimoDiff) {
        if (d.t === 'add') add++;
        else if (d.t === 'del') del++;
        else eq++;
        const pref = d.t === 'add' ? '+' : d.t === 'del' ? '−' : ' ';
        const num = d.t === 'add' ? ('B' + d.nb) : d.t === 'del' ? ('A' + d.na) : String(d.na);
        frags.push('<div class="ft-dline ' + d.t + '"><span class="ft-dnum">' + num + '</span><span>' + pref + ' ' + esc(d.text) + '</span></div>');
      }
      outEl.innerHTML = frags.length ? frags.join('') : '<div class="ft-empty">Cole ou escolha dois textos para comparar.</div>';
      setStatus('Diff: +' + add + ' adição(ões) · −' + del + ' remoção(ões) · ' + eq + ' igual(is)');
    }

    const carregarSel = (val, ta) => {
      if (val === '__atual__') ta.value = textoVivoNota();
      else if (val !== '__manual__') {
        const found = notas.find((x) => x.id === val);
        if (found) ta.value = found.content || '';
      }
    };

    bodyEl.querySelector('#df-sel-a').onchange = (e) => { diffSelA = e.target.value; carregarSel(diffSelA, taA); diffA = taA.value; recalcular(); };
    bodyEl.querySelector('#df-sel-b').onchange = (e) => { diffSelB = e.target.value; carregarSel(diffSelB, taB); diffB = taB.value; recalcular(); };
    taA.oninput = () => { diffSelA = '__manual__'; bodyEl.querySelector('#df-sel-a').value = '__manual__'; diffA = taA.value; recalcular(); };
    taB.oninput = () => { diffSelB = '__manual__'; bodyEl.querySelector('#df-sel-b').value = '__manual__'; diffB = taB.value; recalcular(); };
    bodyEl.querySelector('#df-esp').onchange = (e) => { diffIgnEsp = e.target.checked; recalcular(); };
    bodyEl.querySelector('#df-case').onchange = (e) => { diffIgnCase = e.target.checked; recalcular(); };

    const gerarRelatorioMd = () => {
      const linhas = ultimoDiff.map((d) => (d.t === 'add' ? '+ ' : d.t === 'del' ? '- ' : '  ') + d.text).join('\n');
      return '## 🔀 Comparação de Textos (Diff)\n\n```diff\n' + linhas + '\n```\n';
    };

    const bIns = document.createElement('button');
    bIns.type = 'button'; bIns.className = 'btn-sec'; bIns.textContent = '＋ Inserir na nota';
    bIns.onclick = () => inserirNaNotaSeguro('\n' + gerarRelatorioMd(), '🔀 Relatório Diff inserido!');

    const bNova = document.createElement('button');
    bNova.type = 'button'; bNova.className = 'btn-primary'; bNova.textContent = '📄 Criar nota Diff';
    bNova.onclick = async () => {
      try {
        await SEI.createNote({ title: 'Comparação Diff — ' + dataHojeBR(), content: gerarRelatorioMd(), tags: ['diff'], open: true });
        modal.hidden = true;
      } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar nota.')); }
    };
    footActs.append(bIns, bNova);
    recalcular();
  }

  // =========================================================================
  // ABA 4: SUMÁRIO DA NOTA (NAVEGAÇÃO EM LEITURA OU EDIÇÃO)
  // =========================================================================
  function extrairTitulosNota(texto) {
    const linhas = String(texto || '').split(/\r?\n/);
    let emCodigo = false;
    const out = [];
    for (let i = 0; i < linhas.length; i++) {
      const l = linhas[i];
      if (/^\s*(?:```|~~~)/.test(l)) { emCodigo = !emCodigo; continue; }
      if (emCodigo) continue;
      const m = l.match(/^\s*(#{1,6})\s+(.+?)\s*#*$/);
      if (m) out.push({ level: m[1].length, text: m[2].trim(), line: i });
    }
    return out;
  }

  function irParaTitulo(item) {
    modal.hidden = true;
    const prevEl = document.querySelector('#editor-wrap .editor-preview-active, #editor-wrap .editor-preview-active-side');
    if (prevEl) {
      const alvoNorm = normSemAcento(item.text).toLowerCase();
      const hs = Array.from(prevEl.querySelectorAll('h1, h2, h3, h4, h5, h6'));
      const found = hs.find((h) => normSemAcento(h.textContent || '').trim().toLowerCase() === alvoNorm);
      if (found) { found.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    }
    const cmEl = document.querySelector('#editor-wrap .CodeMirror');
    if (cmEl && cmEl.CodeMirror) {
      const cm = cmEl.CodeMirror;
      cm.focus();
      cm.setCursor({ line: item.line, ch: 0 });
      cm.scrollIntoView({ line: item.line, ch: 0 }, 80);
    }
  }

  function renderSumario() {
    footActs.innerHTML = '';
    const nota = obterNotaAberta();
    if (!nota) {
      bodyEl.innerHTML = '<div class="ft-empty">🔒 Sem nota aberta ou permissão de Notas bloqueada.</div>';
      setStatus('Aguardando nota');
      return;
    }
    const titulos = extrairTitulosNota(textoVivoNota());
    bodyEl.innerHTML =
      '<input id="toc-f" class="ft-inp" type="search" placeholder="Filtrar títulos da nota..." value="' + esc(tocFiltro) + '" />' +
      '<div class="ft-list" id="toc-list"></div>';

    const listEl = bodyEl.querySelector('#toc-list');
    function desenhar() {
      const q = normSemAcento(tocFiltro).toLowerCase().trim();
      const filt = titulos.filter((t) => !q || normSemAcento(t.text).toLowerCase().includes(q));
      listEl.innerHTML = '';
      if (!filt.length) {
        listEl.innerHTML = '<div class="ft-empty">' + (titulos.length ? 'Nenhum título corresponde ao filtro.' : 'Esta nota ainda não possui títulos Markdown (#, ##, ###).') + '</div>';
      } else {
        for (const t of filt) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ft-item clicavel';
          btn.style.paddingLeft = (10 + (t.level - 1) * 14) + 'px';
          btn.innerHTML = '<span style="display:flex; align-items:center; gap:7px; min-width:0;"><span class="ft-toc-lvl">H' + t.level + '</span><span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' + esc(t.text) + '</span></span><small style="color:var(--muted); flex-shrink:0;">L' + (t.line + 1) + '</small>';
          btn.onclick = () => irParaTitulo(t);
          listEl.appendChild(btn);
        }
      }
      setStatus(titulos.length + ' título(s) encontrado(s) — toque para navegar');
    }

    bodyEl.querySelector('#toc-f').oninput = (e) => { tocFiltro = e.target.value; desenhar(); };

    const bIns = document.createElement('button');
    bIns.type = 'button'; bIns.className = 'btn-primary'; bIns.textContent = '＋ Inserir índice na nota';
    bIns.disabled = !titulos.length;
    bIns.onclick = () => {
      const minLvl = Math.min.apply(null, titulos.map((t) => t.level));
      const md = '## 📑 Sumário\n' + titulos.map((t) => '  '.repeat(Math.max(0, t.level - minLvl)) + '- ' + t.text).join('\n') + '\n';
      if (inserirNaNotaSeguro('\n' + md + '\n', '📑 Índice inserido na nota!')) modal.hidden = true;
    };
    footActs.appendChild(bIns);
    desenhar();
  }

  // =========================================================================
  // ABA 5: MODELOS / TEMPLATES (PRONTOS + CUSTOM EM SEI.storage)
  // =========================================================================
  function renderModelos() {
    footActs.innerHTML = '';
    const todos = [
      ...modelosCustom.map((m) => Object.assign({ custom: true }, m)),
      ...MODELOS_PADRAO.map((m) => Object.assign({ custom: false }, m)),
    ];

    bodyEl.innerHTML =
      '<div class="ft-list" id="tpl-list"></div>' +
      '<div class="ft-box">' +
        '<div class="ft-row" style="justify-content:space-between;">' +
          '<strong style="font-size:0.82rem;">＋ Criar modelo personalizado</strong>' +
          '<button type="button" class="chip" id="tpl-from-note">📝 Capturar da nota aberta</button>' +
        '</div>' +
        '<input id="tpl-nome" class="ft-inp" type="text" placeholder="Nome do modelo (ex.: Briefing Cliente)" />' +
        '<textarea id="tpl-corpo" class="ft-ta" rows="4" placeholder="Conteúdo Markdown (use {{DATA}} para preencher a data de hoje automaticamente)..."></textarea>' +
        '<div class="ft-row" style="justify-content:flex-end;">' +
          '<button type="button" id="tpl-salvar" class="btn-primary">💾 Salvar modelo</button>' +
        '</div>' +
      '</div>';

    const listEl = bodyEl.querySelector('#tpl-list');
    for (const m of todos) {
      const row = document.createElement('div');
      row.className = 'ft-item';
      const info = document.createElement('div');
      info.style.cssText = 'flex:1; min-width:0;';
      info.innerHTML = '<strong style="display:block; font-size:0.83rem;">' + (m.custom ? '⭐ ' : '📋 ') + esc(m.nome) + '</strong>' +
        '<small style="color:var(--muted); font-size:0.72rem;">' + esc(m.desc || (m.conteudo.slice(0, 62).replace(/\n/g, ' ') + '…')) + '</small>';

      const acs = document.createElement('div');
      acs.className = 'ft-row';

      const bIns = document.createElement('button');
      bIns.type = 'button'; bIns.className = 'btn-sec'; bIns.style.cssText = 'padding:4px 7px; font-size:0.74rem;'; bIns.textContent = '＋ Inserir';
      bIns.onclick = () => {
        const txt = m.conteudo.replace(/\{\{DATA\}\}/g, dataHojeBR());
        if (inserirNaNotaSeguro('\n' + txt + '\n', '📋 Modelo "' + m.nome + '" inserido!')) modal.hidden = true;
      };

      const bNova = document.createElement('button');
      bNova.type = 'button'; bNova.className = 'btn-primary'; bNova.style.cssText = 'padding:4px 7px; font-size:0.74rem;'; bNova.textContent = '📄 Nova';
      bNova.onclick = async () => {
        const txt = m.conteudo.replace(/\{\{DATA\}\}/g, dataHojeBR());
        try {
          await SEI.createNote({ title: m.nome + ' — ' + dataHojeBR(), content: txt, open: true });
          modal.hidden = true;
        } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar nota.')); }
      };
      acs.append(bIns, bNova);

      if (m.custom) {
        const bDel = document.createElement('button');
        bDel.type = 'button'; bDel.className = 'btn-sec'; bDel.style.cssText = 'padding:4px 7px; font-size:0.74rem; color:var(--danger);'; bDel.textContent = '🗑';
        bDel.onclick = async () => {
          modelosCustom = modelosCustom.filter((x) => x.id !== m.id);
          await salvarModelosCustom();
          renderModelos();
        };
        acs.appendChild(bDel);
      }
      row.append(info, acs);
      listEl.appendChild(row);
    }

    bodyEl.querySelector('#tpl-from-note').onclick = () => {
      const n = obterNotaAberta();
      if (!n) { setStatus('⚠️ Sem nota aberta.'); return; }
      bodyEl.querySelector('#tpl-nome').value = (n.title || 'Meu Modelo').slice(0, 50);
      bodyEl.querySelector('#tpl-corpo').value = textoVivoNota();
      setStatus('✓ Conteúdo copiado da nota atual — clique em Salvar modelo.');
    };

    bodyEl.querySelector('#tpl-salvar').onclick = async () => {
      const nome = bodyEl.querySelector('#tpl-nome').value.trim();
      const conteudo = bodyEl.querySelector('#tpl-corpo').value.trim();
      if (!nome || !conteudo) { setStatus('⚠️ Preencha nome e conteúdo do modelo.'); return; }
      modelosCustom.unshift({ id: uid('tpl'), nome: nome.slice(0, 60), desc: 'Personalizado', conteudo });
      await salvarModelosCustom();
      renderModelos();
      setStatus('✓ Modelo "' + nome + '" salvo em SEI.storage!');
    };

    setStatus(MODELOS_PADRAO.length + ' modelos prontos · ' + modelosCustom.length + ' personalizado(s)');
  }

  // ---------- Navegação e Ciclo de Vida ----------
  async function renderAbaAtiva() {
    modal.querySelectorAll('#ft-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'find') renderFind();
    else if (abaAtiva === 'limp') renderLimpador();
    else if (abaAtiva === 'diff') renderDiff();
    else if (abaAtiva === 'toc') renderSumario();
    else { await carregarModelosCustom(); renderModelos(); }
  }

  modal.querySelector('#ft-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    renderAbaAtiva();
  };
  modal.querySelector('#ft-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '🛠️',
      label: 'Ferramentas da Nota',
      title: 'Abrir Ferramentas da Nota (Localizar · Limpador · Diff · Sumário · Modelos)',
      onClick: async () => {
        limpTexto = '';
        limpHist = [];
        modal.hidden = false;
        await renderAbaAtiva();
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
