// @nome: Localizar e Substituir
// @versao: 1.0
// @icone: 🔎
// @categoria: Produtividade
// @descricao: Busca palavras ou frases na nota atual (ignorando maiúsculas/acentos ou palavra exata), navega entre ocorrências e substitui uma a uma ou todas de uma vez.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-fr-modal';
  const STYLE_ID = 'sei-plg-fr-style';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .fr-card { max-width: 460px; width: 96vw; max-height: 90dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .field { min-width: 0; }',
    '#' + MODAL_ID + ' input[type="text"], #' + MODAL_ID + ' input[type="search"] { width: 100%; min-width: 0; box-sizing: border-box; }',
    '.fr-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.fr-head h3 { margin: 0; font-size: 0.96rem; }',
    '.fr-opts { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; flex-shrink: 0; }',
    '.fr-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; justify-content: space-between; flex-shrink: 0; }',
    '.fr-list { flex: 1; min-height: 110px; max-height: 220px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 4px; padding-right: 2px; }',
    '.fr-hit { flex-shrink: 0; width: 100%; text-align: left; border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 7px; padding: 7px 9px; font-size: 0.78rem; cursor: pointer; display: flex; align-items: baseline; gap: 7px; }',
    '.fr-hit:hover, .fr-hit.ativo { border-color: var(--accent); background: var(--hover); }',
    '.fr-ln { font-size: 0.68rem; color: var(--muted); font-family: ui-monospace, Consolas, monospace; flex-shrink: 0; }',
    '.fr-snip { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
    '.fr-snip mark { background: var(--sel); color: var(--text); border-radius: 3px; padding: 0 2px; font-weight: 600; }'
  ].join('\n');
  document.head.appendChild(st);

  function obterCodeMirror() {
    const el = document.querySelector('#editor-wrap .CodeMirror');
    return el && el.CodeMirror ? el.CodeMirror : null;
  }

  function garantirModoEdicao() {
    const prev = document.querySelector('#editor-wrap .editor-preview-active');
    const btn = document.getElementById('btn-preview');
    if (prev && btn) btn.click();
  }

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function semAcento(ch) {
    return ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  // Constrói mapeamento de índice normalizado -> índice original para localizar ignorando acentos sem perder posição exata
  function prepararLinha(linha, diffCase, ignAcento) {
    let norm = '';
    const mapIdx = [];
    for (let i = 0; i < linha.length; i++) {
      let c = linha[i];
      if (ignAcento) c = semAcento(c);
      if (!diffCase) c = c.toLowerCase();
      for (let k = 0; k < c.length; k++) {
        norm += c[k];
        mapIdx.push(i);
      }
    }
    return { norm, mapIdx };
  }

  function ehCharPalavra(ch) {
    return !!ch && /[a-zA-Z0-9À-ÿ_]/.test(ch);
  }

  let ocorrencias = [];
  let idxAtual = 0;

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card fr-card">',
    '  <div class="fr-head">',
    '    <h3>🔎 Localizar e Substituir</h3>',
    '    <button type="button" class="btn-ui" id="fr-fechar">✕</button>',
    '  </div>',
    '  <div class="field" style="flex-shrink:0;">',
    '    <label for="fr-buscar">Localizar na nota atual</label>',
    '    <input id="fr-buscar" type="search" placeholder="Digite a palavra ou frase..." />',
    '  </div>',
    '  <div class="field" style="flex-shrink:0;">',
    '    <label for="fr-trocar">Substituir por</label>',
    '    <input id="fr-trocar" type="text" placeholder="Novo texto (vazio = remover trecho)" />',
    '  </div>',
    '  <div class="fr-opts">',
    '    <label class="check-row"><input id="fr-case" type="checkbox" /> Aa (maiúsc.)</label>',
    '    <label class="check-row"><input id="fr-acento" type="checkbox" checked /> Ignorar acentos</label>',
    '    <label class="check-row"><input id="fr-palavra" type="checkbox" /> Palavra inteira</label>',
    '  </div>',
    '  <div class="fr-bar">',
    '    <small id="fr-cont" style="color:var(--muted);">Digite um termo acima.</small>',
    '    <div style="display:flex; gap:5px;">',
    '      <button type="button" id="fr-ant" class="btn-sec" disabled>◀</button>',
    '      <button type="button" id="fr-prx" class="btn-sec" disabled>▶</button>',
    '    </div>',
    '  </div>',
    '  <div id="fr-list" class="fr-list"></div>',
    '  <div class="fr-bar" style="justify-content:flex-end; border-top:1px solid var(--border); padding-top:8px;">',
    '    <button type="button" id="fr-sub-um" class="btn-sec" disabled>Substituir atual</button>',
    '    <button type="button" id="fr-sub-todos" class="btn-primary" disabled>Substituir todas</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const inpBuscar = modal.querySelector('#fr-buscar');
  const inpTrocar = modal.querySelector('#fr-trocar');
  const chkCase = modal.querySelector('#fr-case');
  const chkAcento = modal.querySelector('#fr-acento');
  const chkPalavra = modal.querySelector('#fr-palavra');
  const contEl = modal.querySelector('#fr-cont');
  const listEl = modal.querySelector('#fr-list');
  const btnAnt = modal.querySelector('#fr-ant');
  const btnPrx = modal.querySelector('#fr-prx');
  const btnSubUm = modal.querySelector('#fr-sub-um');
  const btnSubTodos = modal.querySelector('#fr-sub-todos');

  function buscar() {
    const cm = obterCodeMirror();
    const termoRaw = inpBuscar.value;
    ocorrencias = [];

    if (!cm || !termoRaw) {
      idxAtual = 0;
      renderLista();
      return;
    }

    const diffCase = chkCase.checked;
    const ignAcento = chkAcento.checked;
    const palavraInteira = chkPalavra.checked;
    const q = prepararLinha(termoRaw, diffCase, ignAcento).norm;
    if (!q) { renderLista(); return; }

    const totalLinhas = cm.lineCount();
    for (let ln = 0; ln < totalLinhas; ln++) {
      const textoLn = cm.getLine(ln) || '';
      const { norm, mapIdx } = prepararLinha(textoLn, diffCase, ignAcento);
      let pos = norm.indexOf(q);
      while (pos >= 0 && ocorrencias.length < 500) {
        const iniOrig = mapIdx[pos];
        const fimNorm = pos + q.length - 1;
        const fimOrig = (mapIdx[fimNorm] != null ? mapIdx[fimNorm] : iniOrig) + 1;
        const okAntes = !palavraInteira || !ehCharPalavra(textoLn[iniOrig - 1]);
        const okDepois = !palavraInteira || !ehCharPalavra(textoLn[fimOrig]);
        if (okAntes && okDepois) {
          ocorrencias.push({ line: ln, fromCh: iniOrig, toCh: fimOrig, linhaTexto: textoLn });
        }
        pos = norm.indexOf(q, pos + Math.max(1, q.length));
      }
    }

    if (idxAtual >= ocorrencias.length) idxAtual = 0;
    renderLista();
  }

  function focarOcorrencia(i, fecharModal) {
    const cm = obterCodeMirror();
    if (!cm || !ocorrencias[i]) return;
    idxAtual = i;
    const hit = ocorrencias[i];
    garantirModoEdicao();
    cm.setSelection({ line: hit.line, ch: hit.fromCh }, { line: hit.line, ch: hit.toCh });
    cm.scrollIntoView({ line: hit.line, ch: hit.fromCh }, 90);
    if (fecharModal) { modal.hidden = true; cm.focus(); }
    else renderLista();
  }

  function renderLista() {
    const total = ocorrencias.length;
    const tem = total > 0;
    btnAnt.disabled = !tem;
    btnPrx.disabled = !tem;
    btnSubUm.disabled = !tem;
    btnSubTodos.disabled = !tem;

    if (!inpBuscar.value) {
      contEl.textContent = 'Digite um termo para localizar na nota atual.';
      listEl.innerHTML = '';
      return;
    }

    contEl.textContent = tem
      ? ('Ocorrência ' + (idxAtual + 1) + ' de ' + total + (total >= 500 ? '+' : ''))
      : 'Nenhuma ocorrência encontrada.';

    listEl.innerHTML = '';
    const limiteRender = Math.min(total, 120);
    for (let i = 0; i < limiteRender; i++) {
      const h = ocorrencias[i];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fr-hit' + (i === idxAtual ? ' ativo' : '');

      const lnSpan = document.createElement('span');
      lnSpan.className = 'fr-ln';
      lnSpan.textContent = 'L' + (h.line + 1);

      const ini = Math.max(0, h.fromCh - 24);
      const fim = Math.min(h.linhaTexto.length, h.toCh + 36);
      const antes = (ini > 0 ? '…' : '') + h.linhaTexto.slice(ini, h.fromCh);
      const meio = h.linhaTexto.slice(h.fromCh, h.toCh);
      const depois = h.linhaTexto.slice(h.toCh, fim) + (fim < h.linhaTexto.length ? '…' : '');

      const snip = document.createElement('span');
      snip.className = 'fr-snip';
      snip.innerHTML = escHtml(antes) + '<mark>' + escHtml(meio) + '</mark>' + escHtml(depois);

      btn.append(lnSpan, snip);
      btn.onclick = () => focarOcorrencia(i, true);
      listEl.appendChild(btn);
    }
  }

  function substituirAtual() {
    const cm = obterCodeMirror();
    if (!cm || !ocorrencias[idxAtual]) return;
    garantirModoEdicao();
    const h = ocorrencias[idxAtual];
    const novo = inpTrocar.value;
    cm.replaceRange(novo, { line: h.line, ch: h.fromCh }, { line: h.line, ch: h.toCh });
    SEI.notify('✓ 1 substituição aplicada — clique em Salvar');
    buscar();
    if (ocorrencias.length) focarOcorrencia(Math.min(idxAtual, ocorrencias.length - 1), false);
  }

  function substituirTodas() {
    const cm = obterCodeMirror();
    if (!cm || !ocorrencias.length) return;
    garantirModoEdicao();
    const novo = inpTrocar.value;
    const total = ocorrencias.length;
    cm.operation(() => {
      // Substitui de trás para frente para não deslocar índices anteriores
      for (let i = ocorrencias.length - 1; i >= 0; i--) {
        const h = ocorrencias[i];
        cm.replaceRange(novo, { line: h.line, ch: h.fromCh }, { line: h.line, ch: h.toCh });
      }
    });
    SEI.notify('✓ ' + total + ' substituição(ões) aplicada(s) — clique em Salvar');
    buscar();
  }

  modal.querySelector('#fr-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  inpBuscar.addEventListener('input', () => { idxAtual = 0; buscar(); });
  chkCase.onchange = buscar;
  chkAcento.onchange = buscar;
  chkPalavra.onchange = buscar;

  btnAnt.onclick = () => {
    if (!ocorrencias.length) return;
    idxAtual = (idxAtual - 1 + ocorrencias.length) % ocorrencias.length;
    focarOcorrencia(idxAtual, false);
  };
  btnPrx.onclick = () => {
    if (!ocorrencias.length) return;
    idxAtual = (idxAtual + 1) % ocorrencias.length;
    focarOcorrencia(idxAtual, false);
  };
  btnSubUm.onclick = substituirAtual;
  btnSubTodos.onclick = substituirTodas;

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'localizar-substituir',
      icon: '🔎',
      label: 'Localizar e Substituir',
      onClick: () => {
        const cm = obterCodeMirror();
        const sel = cm ? cm.getSelection() : '';
        if (sel && sel.length <= 80 && !sel.includes('\n')) inpBuscar.value = sel;
        buscar();
        modal.hidden = false;
        setTimeout(() => inpBuscar.focus(), 30);
      },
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
