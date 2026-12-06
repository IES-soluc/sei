// @nome: Comparador de Textos
// @versao: 1.0
// @icone: 🔀
// @categoria: Utilitários
// @descricao: Compara duas notas do SEI (ou nota atual vs. texto colado) linha por linha, destacando adições e remoções e exportando o relatório em Markdown.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-diff-modal';
  const STYLE_ID = 'sei-plg-diff-style';

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .df-card { max-width: 780px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .df-card > * { flex-shrink: 0; }',
    '.df-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.df-head h3 { margin: 0; font-size: 0.96rem; }',
    '.df-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; }',
    '.df-pane { display: flex; flex-direction: column; gap: 5px; min-width: 0; }',
    '.df-sel { width: 100%; min-width: 0; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.8rem; }',
    '.df-ta { width: 100%; min-height: 92px; max-height: 140px; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-family: ui-monospace, Consolas, monospace; font-size: 0.78rem; resize: vertical; }',
    '#' + MODAL_ID + ' .df-out { flex: 1 1 auto; min-height: 150px; overflow-y: auto; overscroll-behavior: contain; border: 1px solid var(--border); border-radius: 9px; background: var(--bg); font-family: ui-monospace, Consolas, monospace; font-size: 0.78rem; line-height: 1.42; padding: 6px 0; }',
    '.df-line { display: flex; gap: 8px; padding: 2px 10px; white-space: pre-wrap; word-break: break-word; }',
    '.df-line.add { background: rgba(22, 163, 74, 0.16); color: var(--ok); }',
    '.df-line.del { background: rgba(224, 69, 94, 0.16); color: var(--danger); }',
    '.df-line.eq { color: var(--muted); }',
    '.df-sign { width: 14px; flex-shrink: 0; font-weight: 700; text-align: center; }',
    '.df-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '@media (max-width: 640px) { .df-grid { grid-template-columns: minmax(0, 1fr); } }'
  ].join('\n');
  document.head.appendChild(st);

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card df-card">',
    '  <div class="df-head">',
    '    <h3>🔀 Comparador de Textos</h3>',
    '    <button type="button" class="btn-ui" id="df-fechar">✕</button>',
    '  </div>',
    '  <div class="df-grid">',
    '    <div class="df-pane">',
    '      <select id="df-sel-a" class="df-sel"></select>',
    '      <textarea id="df-a" class="df-ta" placeholder="Texto A (original)..."></textarea>',
    '    </div>',
    '    <div class="df-pane">',
    '      <select id="df-sel-b" class="df-sel"></select>',
    '      <textarea id="df-b" class="df-ta" placeholder="Texto B (modificado)..."></textarea>',
    '    </div>',
    '  </div>',
    '  <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">',
    '    <button type="button" id="df-run" class="btn-primary" style="padding:6px 12px;">🔍 Comparar</button>',
    '    <label class="check-row" style="font-size:0.78rem;"><input type="checkbox" id="df-so-mud" /> Mostrar só diferenças</label>',
    '    <label class="check-row" style="font-size:0.78rem;"><input type="checkbox" id="df-ign-esp" /> Ignorar espaços laterais</label>',
    '    <small id="df-stats" style="margin-left:auto; color:var(--muted);"></small>',
    '  </div>',
    '  <div id="df-out" class="df-out"></div>',
    '  <div class="df-foot">',
    '    <small style="color:var(--muted);">+ adicionado em B · − removido de A</small>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="df-inserir" class="btn-sec">＋ Inserir na nota</button>',
    '      <button type="button" id="df-nova" class="btn-primary">📄 Salvar relatório</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const selA = modal.querySelector('#df-sel-a');
  const selB = modal.querySelector('#df-sel-b');
  const taA = modal.querySelector('#df-a');
  const taB = modal.querySelector('#df-b');
  const outEl = modal.querySelector('#df-out');
  const statsEl = modal.querySelector('#df-stats');
  let ultimoOps = [];

  function popularSelects() {
    const notas = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    const cur = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    [selA, selB].forEach((sel, idx) => {
      sel.innerHTML = '';
      const opt0 = document.createElement('option');
      opt0.value = '';
      opt0.textContent = idx === 0 ? '📝 Texto A (manual)' : '📝 Texto B (manual)';
      sel.appendChild(opt0);
      for (const n of notas) {
        const o = document.createElement('option');
        o.value = n.id;
        o.textContent = (n.title || 'Sem título').slice(0, 48);
        sel.appendChild(o);
      }
    });
    if (cur) {
      selA.value = cur.id;
      taA.value = cur.content || '';
    }
  }

  function calcularDiffLCS(linhasA, linhasB, ignorarEsp) {
    const n = linhasA.length, m = linhasB.length;
    const normL = (s) => (ignorarEsp ? s.trim() : s);
    // Proteção de memória para textos muito extensos (> 500 linhas)
    if (n * m > 250000) {
      const ops = [];
      const maxLen = Math.max(n, m);
      for (let i = 0; i < maxLen; i++) {
        const a = i < n ? linhasA[i] : null;
        const b = i < m ? linhasB[i] : null;
        if (a !== null && b !== null && normL(a) === normL(b)) ops.push({ tipo: 'eq', txt: b });
        else {
          if (a !== null) ops.push({ tipo: 'del', txt: a });
          if (b !== null) ops.push({ tipo: 'add', txt: b });
        }
      }
      return ops;
    }

    const dp = Array(n + 1).fill(null).map(() => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      const na = normL(linhasA[i]);
      for (let j = m - 1; j >= 0; j--) {
        if (na === normL(linhasB[j])) dp[i][j] = dp[i + 1][j + 1] + 1;
        else dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }

    const ops = [];
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (normL(linhasA[i]) === normL(linhasB[j])) {
        ops.push({ tipo: 'eq', txt: linhasB[j] }); i++; j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        ops.push({ tipo: 'del', txt: linhasA[i++] });
      } else {
        ops.push({ tipo: 'add', txt: linhasB[j++] });
      }
    }
    while (i < n) ops.push({ tipo: 'del', txt: linhasA[i++] });
    while (j < m) ops.push({ tipo: 'add', txt: linhasB[j++] });
    return ops;
  }

  function executarDiff() {
    const a = taA.value ? taA.value.split(/\r?\n/) : [];
    const b = taB.value ? taB.value.split(/\r?\n/) : [];
    const soMud = modal.querySelector('#df-so-mud').checked;
    const ignEsp = modal.querySelector('#df-ign-esp').checked;
    ultimoOps = calcularDiffLCS(a, b, ignEsp);

    let add = 0, del = 0, eq = 0;
    outEl.innerHTML = '';
    const frag = document.createDocumentFragment();
    for (const op of ultimoOps) {
      if (op.tipo === 'add') add++;
      else if (op.tipo === 'del') del++;
      else eq++;
      if (soMud && op.tipo === 'eq') continue;
      const row = document.createElement('div');
      row.className = 'df-line ' + op.tipo;
      const sg = document.createElement('span');
      sg.className = 'df-sign';
      sg.textContent = op.tipo === 'add' ? '+' : op.tipo === 'del' ? '−' : ' ';
      const tx = document.createElement('span');
      tx.textContent = op.txt || ' ';
      row.append(sg, tx);
      frag.appendChild(row);
    }
    if (!frag.childNodes.length) {
      outEl.innerHTML = '<div style="padding:16px; text-align:center; color:var(--ok);">✅ Os textos são idênticos!</div>';
    } else {
      outEl.appendChild(frag);
    }
    statsEl.textContent = '+' + add + ' adicionada(s) · −' + del + ' removida(s) · ' + eq + ' igual(is)';
  }

  function gerarMarkdownDiff() {
    if (!ultimoOps.length) executarDiff();
    const linhas = ultimoOps
      .filter((o) => !modal.querySelector('#df-so-mud').checked || o.tipo !== 'eq')
      .map((o) => (o.tipo === 'add' ? '+ ' : o.tipo === 'del' ? '- ' : '  ') + o.txt);
    return [
      '## 🔀 Comparação de Textos (' + new Date().toLocaleDateString('pt-BR') + ')',
      '- **Resumo:** ' + statsEl.textContent,
      '',
      '```diff',
      linhas.join('\n'),
      '```'
    ].join('\n');
  }

  function onSelectNota(sel, ta) {
    const id = sel.value;
    if (!id || typeof SEI.listNotes !== 'function') return;
    const n = SEI.listNotes().find((x) => x.id === id);
    if (n) { ta.value = n.content || ''; executarDiff(); }
  }

  selA.onchange = () => onSelectNota(selA, taA);
  selB.onchange = () => onSelectNota(selB, taB);
  modal.querySelector('#df-run').onclick = executarDiff;
  modal.querySelector('#df-so-mud').onchange = executarDiff;
  modal.querySelector('#df-ign-esp').onchange = executarDiff;
  modal.querySelector('#df-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelector('#df-inserir').onclick = () => {
    if (typeof SEI.insertInNote === 'function') { SEI.insertInNote('\n' + gerarMarkdownDiff() + '\n'); modal.hidden = true; }
  };
  modal.querySelector('#df-nova').onclick = async () => {
    if (typeof SEI.createNote === 'function') {
      await SEI.createNote({ title: 'Comparação ' + new Date().toISOString().slice(0, 10), content: gerarMarkdownDiff(), tags: ['comparacao'], open: true });
      modal.hidden = true;
    }
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'comparador-diff',
      icon: '🔀',
      label: 'Comparador de Textos',
      onClick: () => { popularSelects(); executarDiff(); modal.hidden = false; },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
