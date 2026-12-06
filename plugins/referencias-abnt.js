// @nome: Referências ABNT
// @versao: 1.0
// @icone: 📚
// @categoria: Estudos
// @descricao: Gera referências bibliográficas (ABNT NBR 6023) e citações no texto (NBR 10520) para livros, artigos, sites e TCCs, mantendo biblioteca ordenada em A–Z.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-abnt-modal';
  const STYLE_ID = 'sei-plg-abnt-style';
  const STORAGE_KEY = 'sei:plg:abnt:v1';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .ab-card { max-width: 520px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .field { min-width: 0; }',
    '#' + MODAL_ID + ' input, #' + MODAL_ID + ' select { width: 100%; min-width: 0; box-sizing: border-box; }',
    '.ab-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.ab-head h3 { margin: 0; font-size: 0.96rem; }',
    '.ab-tabs { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6px; flex-shrink: 0; }',
    '.ab-tabs .chip { text-align: center; padding: 6px 6px; font-size: 0.78rem; }',
    '.ab-body { flex: 1; min-height: 210px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 8px; padding-right: 2px; }',
    '.ab-grid2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; min-width: 0; }',
    '.ab-prev { background: var(--bg); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 9px; padding: 10px 12px; font-size: 0.83rem; line-height: 1.5; word-break: break-word; }',
    '.ab-cite { font-size: 0.76rem; color: var(--muted); margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--border); }',
    '.ab-row { flex-shrink: 0; background: var(--bg); border: 1px solid var(--border); border-radius: 8px; padding: 9px 10px; display: flex; flex-direction: column; gap: 6px; }',
    '.ab-row-txt { font-size: 0.81rem; line-height: 1.45; word-break: break-word; }',
    '.ab-row-acts { display: flex; gap: 5px; flex-wrap: wrap; justify-content: flex-end; }',
    '.ab-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; flex-shrink: 0; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  const MESES_ABNT = ['jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
  const AGNAOMES = new Set(['filho', 'junior', 'júnior', 'neto', 'sobrinho', 'segundo', 'terceiro']);

  function hojeABNT() {
    const d = new Date();
    return d.getDate() + ' ' + MESES_ABNT[d.getMonth()] + ' ' + d.getFullYear();
  }

  function formatarUmAutor(nomeRaw) {
    const limpo = String(nomeRaw || '').trim().replace(/\s+/g, ' ');
    if (!limpo) return { ref: '', sob: '' };
    if (limpo.includes(',')) {
      const partes = limpo.split(',');
      const sob = partes[0].trim().toUpperCase();
      const pre = partes.slice(1).join(',').trim();
      return { ref: pre ? (sob + ', ' + pre) : sob, sob };
    }
    const palavras = limpo.split(' ');
    if (palavras.length === 1) return { ref: limpo.toUpperCase(), sob: limpo.toUpperCase() };
    let ult = palavras[palavras.length - 1];
    let sob = ult.toUpperCase();
    let fimPre = palavras.length - 1;
    if (AGNAOMES.has(ult.toLowerCase()) && palavras.length >= 3) {
      sob = (palavras[palavras.length - 2] + ' ' + ult).toUpperCase();
      fimPre = palavras.length - 2;
    }
    const pre = palavras.slice(0, fimPre).join(' ');
    return { ref: sob + ', ' + pre, sob };
  }

  function formatarAutores(strAutores) {
    const lista = String(strAutores || '')
      .split(';')
      .map((s) => formatarUmAutor(s))
      .filter((x) => x.ref);
    if (!lista.length) return { ref: '', cite: '' };
    const ref = lista.map((x) => x.ref).join('; ');
    let cite = '';
    if (lista.length === 1) cite = lista[0].sob;
    else if (lista.length <= 3) cite = lista.map((x) => x.sob).join('; ');
    else cite = lista[0].sob + ' et al.';
    return { ref, cite };
  }

  function montarABNT(f) {
    const aut = formatarAutores(f.autores);
    const tit = String(f.titulo || '').trim();
    const sub = String(f.subtitulo || '').trim();
    const ano = String(f.ano || '').trim() || String(new Date().getFullYear());
    const local = String(f.local || '').trim();
    const ed = String(f.editora || '').trim();
    const edicao = String(f.edicao || '').trim();
    const url = String(f.url || '').trim();
    const acesso = String(f.acesso || '').trim() || hojeABNT();
    const extra = String(f.extra || '').trim();

    if (!tit) return { md: '', citeInd: '', citeDir: '', sortKey: '' };

    let titMd = '**' + tit + '**' + (sub ? (': ' + sub) : '');
    let titPlain = tit + (sub ? (': ' + sub) : '');
    let prefixo = aut.ref ? (aut.ref + '. ') : '';
    let corpoMd = '';

    if (f.tipo === 'livro') {
      const partes = [prefixo + titMd + '.'];
      if (edicao) partes.push(edicao + '. ed.');
      if (local && ed) partes.push(local + ': ' + ed + ', ' + ano + '.');
      else if (ed) partes.push(ed + ', ' + ano + '.');
      else partes.push(ano + '.');
      corpoMd = partes.join(' ');
    } else if (f.tipo === 'artigo') {
      const rev = ed ? ('**' + ed + '**') : '**Revista**';
      const partes = [prefixo + titPlain + '.', rev + (local ? (', ' + local) : '') + (extra ? (', ' + extra) : '') + ', ' + ano + '.'];
      if (url) partes.push('Disponível em: ' + url + '. Acesso em: ' + acesso + '.');
      corpoMd = partes.join(' ');
    } else if (f.tipo === 'tcc') {
      const partes = [prefixo + titMd + '.', ano + '.'];
      if (extra) partes.push(extra + ' —');
      partes.push((ed || 'Instituição') + (local ? (', ' + local) : '') + ', ' + ano + '.');
      if (url) partes.push('Disponível em: ' + url + '. Acesso em: ' + acesso + '.');
      corpoMd = partes.join(' ');
    } else {
      const partes = [prefixo + titMd + '.'];
      if (ed) partes.push(ed + ',');
      partes.push(ano + '.');
      if (url) partes.push('Disponível em: ' + url + '. Acesso em: ' + acesso + '.');
      corpoMd = partes.join(' ');
    }

    const chaveCite = aut.cite || tit.split(' ')[0].toUpperCase();
    const citeInd = '(' + chaveCite + ', ' + ano + ')';
    const citeDir = '(' + chaveCite + ', ' + ano + ', p. X)';
    const sortKey = (aut.ref || tit).toUpperCase();
    return { md: corpoMd.replace(/\s+/g, ' ').trim(), citeInd, citeDir, sortKey };
  }

  function carregarBib() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }

  let biblioteca = carregarBib();
  let aba = 'gerar';

  function salvarBib() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(biblioteca)); } catch (e) {}
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card ab-card">',
    '  <div class="ab-head">',
    '    <h3>📚 Referências ABNT (NBR 6023)</h3>',
    '    <button type="button" class="btn-ui" id="ab-fechar">✕</button>',
    '  </div>',
    '  <div class="ab-tabs">',
    '    <button type="button" class="chip ativo" data-abtab="gerar">✏️ Nova referência</button>',
    '    <button type="button" class="chip" data-abtab="bib" id="ab-tab-bib">📚 Salvas (0)</button>',
    '  </div>',
    '  <div id="ab-pane-gerar" class="ab-body">',
    '    <div class="ab-grid2">',
    '      <div class="field"><label for="ab-tipo">Tipo de fonte</label><select id="ab-tipo"><option value="livro">📖 Livro</option><option value="site">🌐 Site / Página Web</option><option value="artigo">📰 Artigo / Periódico</option><option value="tcc">🎓 TCC / Dissertação / Tese</option></select></div>',
    '      <div class="field"><label for="ab-ano">Ano</label><input id="ab-ano" type="text" placeholder="2026" /></div>',
    '    </div>',
    '    <div class="field"><label for="ab-aut">Autor(es) — separe múltiplos com ponto e vírgula (;)</label><input id="ab-aut" type="text" placeholder="Ex.: Maria Silva; João Pereira Júnior" /></div>',
    '    <div class="ab-grid2">',
    '      <div class="field"><label for="ab-tit">Título</label><input id="ab-tit" type="text" placeholder="Título da obra ou página" /></div>',
    '      <div class="field"><label for="ab-sub">Subtítulo (opcional)</label><input id="ab-sub" type="text" placeholder="Opcional" /></div>',
    '    </div>',
    '    <div class="ab-grid2">',
    '      <div class="field"><label for="ab-ed" id="ab-ed-lbl">Editora / Site</label><input id="ab-ed" type="text" placeholder="Ex.: Atlas / G1" /></div>',
    '      <div class="field"><label for="ab-loc">Cidade / Local (opcional)</label><input id="ab-loc" type="text" placeholder="Ex.: São Paulo" /></div>',
    '    </div>',
    '    <div class="ab-grid2">',
    '      <div class="field"><label for="ab-extra" id="ab-extra-lbl">Edição / Vol., nº, pág.</label><input id="ab-extra" type="text" placeholder="Ex.: 2 (ou v. 10, n. 2, p. 15-30)" /></div>',
    '      <div class="field"><label for="ab-acesso">Data de acesso</label><input id="ab-acesso" type="text" /></div>',
    '    </div>',
    '    <div class="field"><label for="ab-url">URL (para fontes online)</label><input id="ab-url" type="url" placeholder="https://..." /></div>',
    '    <div id="ab-prev" class="ab-prev">Preencha ao menos o título para visualizar a referência ABNT.</div>',
    '  </div>',
    '  <div id="ab-pane-bib" class="ab-body" hidden></div>',
    '  <div class="ab-foot" id="ab-foot-gerar">',
    '    <button type="button" id="ab-salvar" class="btn-sec">💾 Salvar na lista</button>',
    '    <button type="button" id="ab-ins-cite" class="btn-sec">💬 Inserir citação</button>',
    '    <button type="button" id="ab-ins-ref" class="btn-primary">＋ Inserir referência</button>',
    '  </div>',
    '  <div class="ab-foot" id="ab-foot-bib" hidden>',
    '    <button type="button" id="ab-limpar-bib" class="btn-sec">🧹 Limpar lista</button>',
    '    <button type="button" id="ab-ins-todas" class="btn-primary">📚 Inserir todas (A–Z)</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function lerForm() {
    const tipo = modal.querySelector('#ab-tipo').value;
    const extraVal = modal.querySelector('#ab-extra').value.trim();
    return {
      tipo,
      ano: modal.querySelector('#ab-ano').value.trim(),
      autores: modal.querySelector('#ab-aut').value.trim(),
      titulo: modal.querySelector('#ab-tit').value.trim(),
      subtitulo: modal.querySelector('#ab-sub').value.trim(),
      editora: modal.querySelector('#ab-ed').value.trim(),
      local: modal.querySelector('#ab-loc').value.trim(),
      edicao: tipo === 'livro' ? extraVal.replace(/[^\d]/g, '') : '',
      extra: tipo !== 'livro' ? extraVal : '',
      acesso: modal.querySelector('#ab-acesso').value.trim(),
      url: modal.querySelector('#ab-url').value.trim(),
    };
  }

  function atualizarLabelsTipo() {
    const t = modal.querySelector('#ab-tipo').value;
    const lblEd = modal.querySelector('#ab-ed-lbl');
    const lblEx = modal.querySelector('#ab-extra-lbl');
    if (t === 'livro') { lblEd.textContent = 'Editora'; lblEx.textContent = 'Edição (ex.: 2)'; }
    else if (t === 'artigo') { lblEd.textContent = 'Nome da Revista / Periódico'; lblEx.textContent = 'Vol., nº, pág. (ex.: v. 4, p. 10-20)'; }
    else if (t === 'tcc') { lblEd.textContent = 'Universidade / Instituição'; lblEx.textContent = 'Grau (ex.: Trabalho de Conclusão de Curso)'; }
    else { lblEd.textContent = 'Nome do Site / Canal'; lblEx.textContent = 'Complemento (opcional)'; }
  }

  function atualizarPrevia() {
    atualizarLabelsTipo();
    const res = montarABNT(lerForm());
    const box = modal.querySelector('#ab-prev');
    if (!res.md) {
      box.textContent = 'Preencha ao menos o título para visualizar a referência ABNT.';
      return;
    }
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const htmlMd = esc(res.md).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    box.innerHTML = htmlMd + '<div class="ab-cite"><strong>Citações NBR 10520:</strong> Indireta <code>' + esc(res.citeInd) + '</code> · Direta <code>' + esc(res.citeDir) + '</code></div>';
  }

  function renderBiblioteca() {
    modal.querySelector('#ab-tab-bib').textContent = '📚 Salvas (' + biblioteca.length + ')';
    const box = modal.querySelector('#ab-pane-bib');
    box.innerHTML = '';
    if (!biblioteca.length) {
      box.innerHTML = '<small style="color:var(--muted); text-align:center; padding:18px;">Nenhuma referência salva ainda. Crie na aba "Nova referência" e toque em "Salvar na lista".</small>';
      return;
    }
    const ordenadas = biblioteca.slice().sort((a, b) => String(a.sortKey || a.md).localeCompare(String(b.sortKey || b.md), 'pt-BR'));
    for (const item of ordenadas) {
      const row = document.createElement('div');
      row.className = 'ab-row';
      const txt = document.createElement('div');
      txt.className = 'ab-row-txt';
      txt.textContent = item.md.replace(/\*\*/g, '');

      const acts = document.createElement('div');
      acts.className = 'ab-row-acts';

      const bC = document.createElement('button');
      bC.type = 'button'; bC.className = 'btn-sec'; bC.style.cssText = 'padding:4px 8px; font-size:0.74rem;';
      bC.textContent = '💬 ' + item.citeInd;
      bC.onclick = () => { if (typeof SEI.insertInNote === 'function') { SEI.insertInNote(' ' + item.citeInd); modal.hidden = true; } };

      const bI = document.createElement('button');
      bI.type = 'button'; bI.className = 'btn-sec'; bI.style.cssText = 'padding:4px 8px; font-size:0.74rem;';
      bI.textContent = '＋ Inserir';
      bI.onclick = () => { if (typeof SEI.insertInNote === 'function') { SEI.insertInNote('\n' + item.md + '\n'); modal.hidden = true; } };

      const bD = document.createElement('button');
      bD.type = 'button'; bD.className = 'btn-mini del'; bD.style.opacity = '1'; bD.textContent = '🗑';
      bD.onclick = () => { biblioteca = biblioteca.filter((x) => x.id !== item.id); salvarBib(); renderBiblioteca(); };

      acts.append(bC, bI, bD);
      row.append(txt, acts);
      box.appendChild(row);
    }
  }

  function trocarAba(nova) {
    aba = nova;
    modal.querySelectorAll('[data-abtab]').forEach((b) => b.classList.toggle('ativo', b.dataset.abtab === aba));
    modal.querySelector('#ab-pane-gerar').hidden = aba !== 'gerar';
    modal.querySelector('#ab-pane-bib').hidden = aba !== 'bib';
    modal.querySelector('#ab-foot-gerar').hidden = aba !== 'gerar';
    modal.querySelector('#ab-foot-bib').hidden = aba !== 'bib';
    if (aba === 'bib') renderBiblioteca();
  }

  modal.querySelector('#ab-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('[data-abtab]').forEach((b) => { b.onclick = () => trocarAba(b.dataset.abtab); });
  modal.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', atualizarPrevia));

  modal.querySelector('#ab-salvar').onclick = () => {
    const res = montarABNT(lerForm());
    if (!res.md) { SEI.notify('⚠️ Preencha ao menos o título'); return; }
    biblioteca.push({ id: 'ab_' + Date.now().toString(36), md: res.md, citeInd: res.citeInd, sortKey: res.sortKey });
    salvarBib();
    renderBiblioteca();
    SEI.notify('📚 Referência salva na lista ABNT!');
  };

  modal.querySelector('#ab-ins-cite').onclick = () => {
    const res = montarABNT(lerForm());
    if (!res.citeInd) { SEI.notify('⚠️ Preencha ao menos o título'); return; }
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote(' ' + res.citeInd);
      modal.hidden = true;
    }
  };

  modal.querySelector('#ab-ins-ref').onclick = () => {
    const res = montarABNT(lerForm());
    if (!res.md) { SEI.notify('⚠️ Preencha ao menos o título'); return; }
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n' + res.md + '\n');
      modal.hidden = true;
    }
  };

  modal.querySelector('#ab-limpar-bib').onclick = () => { biblioteca = []; salvarBib(); renderBiblioteca(); };
  modal.querySelector('#ab-ins-todas').onclick = () => {
    if (!biblioteca.length || typeof SEI.insertInNote !== 'function') return;
    const ord = biblioteca.slice().sort((a, b) => String(a.sortKey || a.md).localeCompare(String(b.sortKey || b.md), 'pt-BR'));
    const bloco = '## 📚 Referências\n\n' + ord.map((x) => x.md).join('\n\n');
    SEI.insertInNote('\n' + bloco + '\n');
    modal.hidden = true;
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'referencias-abnt',
      icon: '📚',
      label: 'Referências ABNT',
      onClick: () => {
        if (!modal.querySelector('#ab-ano').value) modal.querySelector('#ab-ano').value = String(new Date().getFullYear());
        if (!modal.querySelector('#ab-acesso').value) modal.querySelector('#ab-acesso').value = hojeABNT();
        renderBiblioteca();
        atualizarPrevia();
        modal.hidden = false;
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
