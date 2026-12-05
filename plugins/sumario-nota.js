// @nome: Sumário da Nota
// @versao: 1.0
// @icone: 📑
// @categoria: Produtividade
// @descricao: Lista todos os títulos (#, ##, ###) da nota aberta para navegar com 1 toque (em leitura ou edição) e inserir um índice estruturado na nota.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-toc-modal';
  const STYLE_ID = 'sei-plg-toc-style';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .toc-card { max-width: 440px; width: 96vw; max-height: 90dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '.toc-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.toc-head h3 { margin: 0; font-size: 0.96rem; }',
    '.toc-search { width: 100%; min-width: 0; padding: 7px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.84rem; flex-shrink: 0; }',
    '.toc-list { flex: 1; min-height: 140px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 4px; padding-right: 2px; }',
    '.toc-item { flex-shrink: 0; display: flex; align-items: center; gap: 7px; width: 100%; text-align: left; border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 8px; padding: 8px 10px; cursor: pointer; font-size: 0.83rem; }',
    '.toc-item:hover { border-color: var(--accent); background: var(--hover); color: var(--accent); }',
    '.toc-lvl { font-size: 0.68rem; font-weight: 700; padding: 1px 5px; border-radius: 5px; background: var(--bg-soft); color: var(--accent); flex-shrink: 0; font-family: ui-monospace, Consolas, monospace; }',
    '.toc-txt { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
    '.toc-ln { font-size: 0.69rem; color: var(--muted); flex-shrink: 0; }',
    '.toc-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; flex-shrink: 0; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.sei-toc-flash { outline: 2px solid var(--accent); border-radius: 6px; background: var(--hover); transition: background 0.4s; }'
  ].join('\n');
  document.head.appendChild(st);

  function obterCodeMirror() {
    const el = document.querySelector('#editor-wrap .CodeMirror');
    return el && el.CodeMirror ? el.CodeMirror : null;
  }

  function obterTextoAtual() {
    const cm = obterCodeMirror();
    if (cm) return cm.getValue();
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    return String((nota && nota.content) || '');
  }

  function normalizarTexto(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }

  function extrairTitulos(md) {
    const linhas = String(md || '').split(/\r?\n/);
    const out = [];
    let emCode = false;
    for (let i = 0; i < linhas.length; i++) {
      const l = linhas[i];
      if (/^\s*(?:```|~~~)/.test(l)) { emCode = !emCode; continue; }
      if (emCode) continue;
      const m = l.match(/^\s*(#{1,6})\s+(.+?)\s*#*$/);
      if (!m) continue;
      const textoLimpo = m[2].replace(/[*_`~]/g, '').replace(/<[^>]+>/g, '').trim();
      if (!textoLimpo) continue;
      out.push({ nivel: m[1].length, texto: textoLimpo, linha: i });
    }
    return out;
  }

  let itensCache = [];

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card toc-card">',
    '  <div class="toc-head">',
    '    <h3>📑 Sumário da Nota</h3>',
    '    <button type="button" class="btn-ui" id="toc-fechar">✕</button>',
    '  </div>',
    '  <input type="search" id="toc-busca" class="toc-search" placeholder="Filtrar seções..." />',
    '  <div id="toc-list" class="toc-list"></div>',
    '  <div class="toc-foot">',
    '    <small id="toc-info" style="color:var(--muted);"></small>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="toc-inserir-topo" class="btn-sec">⬆ Inserir no topo</button>',
    '      <button type="button" id="toc-inserir" class="btn-primary">＋ Inserir no cursor</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function irParaTitulo(item, indiceNoDocumento) {
    modal.hidden = true;
    const prev = document.querySelector('#editor-wrap .editor-preview-active');
    if (prev) {
      const hs = Array.from(prev.querySelectorAll('h1, h2, h3, h4, h5, h6'));
      let alvo = hs[indiceNoDocumento] || null;
      const normAlvo = normalizarTexto(item.texto);
      if (!alvo || normalizarTexto(alvo.textContent) !== normAlvo) {
        alvo = hs.find((el) => normalizarTexto(el.textContent) === normAlvo) ||
               hs.find((el) => normalizarTexto(el.textContent).includes(normAlvo)) || alvo;
      }
      if (alvo) {
        alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
        alvo.classList.add('sei-toc-flash');
        setTimeout(() => alvo.classList.remove('sei-toc-flash'), 1200);
        SEI.notify('📑 ' + item.texto);
        return;
      }
    }

    const cm = obterCodeMirror();
    if (cm) {
      cm.focus();
      cm.setCursor({ line: item.linha, ch: 0 });
      cm.scrollIntoView({ line: item.linha, ch: 0 }, 80);
      SEI.notify('📑 Linha ' + (item.linha + 1));
    }
  }

  function gerarMarkdownSumario() {
    if (!itensCache.length) return '';
    const minLvl = itensCache.reduce((acc, it) => Math.min(acc, it.nivel), 6);
    const linhas = ['## 📑 Sumário'];
    for (const it of itensCache) {
      const recuo = '  '.repeat(Math.max(0, it.nivel - minLvl));
      linhas.push(recuo + '- ' + it.texto);
    }
    return linhas.join('\n');
  }

  function render() {
    itensCache = extrairTitulos(obterTextoAtual());
    const q = normalizarTexto(modal.querySelector('#toc-busca').value);
    const list = modal.querySelector('#toc-list');
    list.innerHTML = '';

    const filtrados = itensCache
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => !q || normalizarTexto(item.texto).includes(q));

    modal.querySelector('#toc-info').textContent = itensCache.length + ' título(s)';

    if (!filtrados.length) {
      const msg = document.createElement('small');
      msg.style.cssText = 'color:var(--muted); text-align:center; padding:18px 8px; line-height:1.45;';
      msg.textContent = itensCache.length
        ? 'Nenhuma seção encontrada para este filtro.'
        : 'Esta nota ainda não tem títulos (#, ##, ###). Adicione títulos para gerar o sumário.';
      list.appendChild(msg);
      return;
    }

    const minLvl = itensCache.reduce((acc, it) => Math.min(acc, it.nivel), 6);
    for (const { item, idx } of filtrados) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toc-item';
      const pad = Math.min(48, Math.max(0, (item.nivel - minLvl) * 14));
      btn.style.paddingLeft = (10 + pad) + 'px';

      const tag = document.createElement('span');
      tag.className = 'toc-lvl';
      tag.textContent = 'H' + item.nivel;

      const txt = document.createElement('span');
      txt.className = 'toc-txt';
      txt.textContent = item.texto;

      const ln = document.createElement('span');
      ln.className = 'toc-ln';
      ln.textContent = 'L' + (item.linha + 1);

      btn.append(tag, txt, ln);
      btn.onclick = () => irParaTitulo(item, idx);
      list.appendChild(btn);
    }
  }

  modal.querySelector('#toc-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelector('#toc-busca').addEventListener('input', render);

  modal.querySelector('#toc-inserir').onclick = () => {
    const md = gerarMarkdownSumario();
    if (!md) { SEI.notify('⚠️ Nenhum título encontrado'); return; }
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n' + md + '\n');
      modal.hidden = true;
    }
  };

  modal.querySelector('#toc-inserir-topo').onclick = () => {
    const md = gerarMarkdownSumario();
    if (!md) { SEI.notify('⚠️ Nenhum título encontrado'); return; }
    const cm = obterCodeMirror();
    if (cm) {
      const emPrev = document.querySelector('#editor-wrap .editor-preview-active');
      const btnPrev = document.getElementById('btn-preview');
      if (emPrev && btnPrev) btnPrev.click();
      cm.replaceRange(md + '\n\n', { line: 0, ch: 0 });
      cm.scrollTo(0, 0);
      modal.hidden = true;
      SEI.notify('✓ Sumário inserido no topo — clique em Salvar');
    } else if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote(md + '\n\n');
      modal.hidden = true;
    }
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'sumario-nota',
      icon: '📑',
      label: 'Sumário da Nota',
      onClick: () => { modal.querySelector('#toc-busca').value = ''; render(); modal.hidden = false; },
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
