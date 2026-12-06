// @nome: Controle de Horas
// @versao: 1.0
// @icone: ⏱️
// @categoria: Produtividade
// @descricao: Cronômetro por projeto ou cliente com cálculo automático por valor/hora, histórico persistido em SEI.storage e exportação em tabela pronta para faturamento/orçamento.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-hr-modal';
  const STYLE_ID = 'sei-plg-hr-style';
  const STORAGE_KEY = 'sei:plg:horas:v1';
  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('horas:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .hr-card { max-width: 560px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .hr-card > * { flex-shrink: 0; }',
    '#' + MODAL_ID + ' input { min-width: 0; box-sizing: border-box; }',
    '.hr-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.hr-head h3 { margin: 0; font-size: 0.96rem; }',
    '.hr-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.hr-clock { font-family: ui-monospace, Consolas, monospace; font-size: 1.65rem; font-weight: 800; text-align: center; color: var(--accent); letter-spacing: 1px; }',
    '.hr-row-inp { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 6px; }',
    '.hr-inp { width: 100%; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.82rem; }',
    '#' + MODAL_ID + ' .hr-list { flex: 1 1 auto; min-height: 150px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 5px; }',
    '.hr-item { flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); }',
    '.hr-info { flex: 1; min-width: 0; }',
    '.hr-info strong { display: block; font-size: 0.82rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.hr-info small { font-size: 0.71rem; color: var(--muted); }',
    '.hr-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  const fmtBRL = (v) => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  function fmtHMS(seg) {
    const s = Math.max(0, Math.floor(seg));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    return [h, m, r].map((x) => String(x).padStart(2, '0')).join(':');
  }

  function normalizar(raw) {
    const o = raw && typeof raw === 'object' ? raw : {};
    return {
      ativo: o.ativo && typeof o.ativo === 'object' ? o.ativo : null,
      sessoes: Array.isArray(o.sessoes) ? o.sessoes : [],
      valorHoraPadrao: Number(o.valorHoraPadrao) || 0,
      updatedAt: Number(o.updatedAt) || 0,
    };
  }

  let estado = (function () {
    try { return normalizar(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')); }
    catch (e) { return normalizar({}); }
  })();
  let disposed = false;

  function salvar() {
    estado.updatedAt = Date.now();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch (e) {}
    if (store) store.set('state', estado).catch(() => {});
  }

  if (store) {
    store.get('state', null).then((dbS) => {
      if (disposed || !dbS) return;
      const n = normalizar(dbS);
      if (n.updatedAt >= estado.updatedAt || (!estado.sessoes.length && n.sessoes.length)) {
        estado = n;
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(estado)); } catch (e) {}
        if (!modal.hidden) render();
      }
    }).catch(() => {});
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card hr-card">',
    '  <div class="hr-head">',
    '    <h3>⏱️ Controle de Horas</h3>',
    '    <button type="button" class="btn-ui" id="hr-fechar">✕</button>',
    '  </div>',
    '  <div class="hr-box">',
    '    <div class="hr-row-inp">',
    '      <input type="text" id="hr-proj" class="hr-inp" placeholder="Projeto / Cliente / Tarefa..." />',
    '      <input type="number" id="hr-rate" class="hr-inp" placeholder="R$/hora (opcional)" step="1" min="0" />',
    '    </div>',
    '    <div id="hr-clock" class="hr-clock">00:00:00</div>',
    '    <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap;">',
    '      <button type="button" id="hr-toggle" class="btn-primary" style="flex:1;">▶ Iniciar contagem</button>',
    '      <button type="button" id="hr-manual" class="btn-sec">＋ Lançar min.</button>',
    '    </div>',
    '  </div>',
    '  <div id="hr-list" class="hr-list"></div>',
    '  <div class="hr-foot">',
    '    <small id="hr-tot" style="color:var(--muted);"></small>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="hr-inserir" class="btn-sec">＋ Inserir tabela</button>',
    '      <button type="button" id="hr-nova" class="btn-primary">📄 Salvar relatório</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const projInp = modal.querySelector('#hr-proj');
  const rateInp = modal.querySelector('#hr-rate');
  const clockEl = modal.querySelector('#hr-clock');
  const toggleBtn = modal.querySelector('#hr-toggle');

  function atualizarRelogio() {
    if (estado.ativo) {
      const seg = (Date.now() - estado.ativo.inicio) / 1000;
      clockEl.textContent = fmtHMS(seg);
    } else {
      clockEl.textContent = '00:00:00';
    }
  }

  function render() {
    if (estado.ativo) {
      projInp.value = estado.ativo.projeto || '';
      rateInp.value = estado.ativo.rate || '';
      toggleBtn.textContent = '⏹ Encerrar e salvar';
      toggleBtn.className = 'btn-danger';
    } else {
      if (!rateInp.value && estado.valorHoraPadrao) rateInp.value = String(estado.valorHoraPadrao);
      toggleBtn.textContent = '▶ Iniciar contagem';
      toggleBtn.className = 'btn-primary';
    }
    atualizarRelogio();

    let totSeg = 0, totVal = 0;
    const box = modal.querySelector('#hr-list');
    box.innerHTML = '';
    if (!estado.sessoes.length) {
      box.innerHTML = '<small style="color:var(--muted); text-align:center; padding:18px;">Nenhum apontamento registrado ainda.</small>';
    } else {
      for (const s of estado.sessoes) {
        totSeg += Number(s.seg) || 0;
        const val = ((Number(s.seg) || 0) / 3600) * (Number(s.rate) || 0);
        totVal += val;
        const row = document.createElement('div');
        row.className = 'hr-item';
        const info = document.createElement('div');
        info.className = 'hr-info';
        const stg = document.createElement('strong');
        stg.textContent = s.projeto;
        const sm = document.createElement('small');
        sm.textContent = s.data + ' · ' + fmtHMS(s.seg) + (s.rate ? (' · ' + fmtBRL(val)) : '');
        info.append(stg, sm);
        const del = document.createElement('button');
        del.type = 'button'; del.className = 'btn-mini del'; del.style.opacity = '1'; del.textContent = '🗑';
        del.onclick = () => { estado.sessoes = estado.sessoes.filter((x) => x.id !== s.id); salvar(); render(); };
        row.append(info, del);
        box.appendChild(row);
      }
    }
    modal.querySelector('#hr-tot').textContent = 'Total: ' + fmtHMS(totSeg) + (totVal > 0 ? (' · ' + fmtBRL(totVal)) : '');
  }

  function gerarMarkdownHoras() {
    let totSeg = 0, totVal = 0;
    const linhas = [
      '## ⏱️ Relatório de Horas (' + new Date().toLocaleDateString('pt-BR') + ')',
      '',
      '| Data | Projeto / Tarefa | Duração | Horas | R$/h | Total |',
      '| :--- | :--- | :---: | ---: | ---: | ---: |',
    ];
    for (const s of estado.sessoes) {
      const seg = Number(s.seg) || 0;
      const hrs = seg / 3600;
      const rate = Number(s.rate) || 0;
      const val = hrs * rate;
      totSeg += seg; totVal += val;
      linhas.push('| ' + s.data + ' | ' + s.projeto.replace(/\|/g, '/') + ' | ' + fmtHMS(seg) + ' | ' + hrs.toFixed(2) + ' | ' + fmtBRL(rate) + ' | ' + fmtBRL(val) + ' |');
    }
    linhas.push('| **Total** | — | **' + fmtHMS(totSeg) + '** | **' + (totSeg / 3600).toFixed(2) + '** | — | **' + fmtBRL(totVal) + '** |');
    return linhas.join('\n');
  }

  toggleBtn.onclick = () => {
    const proj = projInp.value.trim() || 'Atividade geral';
    const rate = Math.max(0, parseFloat(rateInp.value) || 0);
    if (rate > 0) estado.valorHoraPadrao = rate;

    if (!estado.ativo) {
      estado.ativo = { projeto: proj.slice(0, 60), rate, inicio: Date.now() };
      salvar();
      render();
      if (typeof SEI.notify === 'function') SEI.notify('⏱️ Cronômetro iniciado: ' + estado.ativo.projeto);
    } else {
      const seg = Math.max(1, Math.round((Date.now() - estado.ativo.inicio) / 1000));
      estado.sessoes.unshift({
        id: 'hr_' + Date.now().toString(36),
        projeto: estado.ativo.projeto,
        rate: estado.ativo.rate,
        seg,
        data: new Date().toISOString().slice(0, 10),
      });
      estado.ativo = null;
      salvar();
      render();
      if (typeof SEI.notify === 'function') SEI.notify('✓ Apontamento salvo (' + fmtHMS(seg) + ')');
    }
  };

  modal.querySelector('#hr-manual').onclick = () => {
    const minsStr = prompt('Quantos minutos deseja lançar?', '30');
    const mins = parseFloat(String(minsStr || '').replace(',', '.'));
    if (!Number.isFinite(mins) || mins <= 0) return;
    const proj = projInp.value.trim() || 'Atividade geral';
    const rate = Math.max(0, parseFloat(rateInp.value) || 0);
    if (rate > 0) estado.valorHoraPadrao = rate;
    estado.sessoes.unshift({
      id: 'hr_' + Date.now().toString(36),
      projeto: proj.slice(0, 60),
      rate,
      seg: Math.round(mins * 60),
      data: new Date().toISOString().slice(0, 10),
    });
    salvar();
    render();
  };

  modal.querySelector('#hr-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelector('#hr-inserir').onclick = () => {
    if (typeof SEI.insertInNote === 'function') { SEI.insertInNote('\n' + gerarMarkdownHoras() + '\n'); modal.hidden = true; }
  };
  modal.querySelector('#hr-nova').onclick = async () => {
    if (typeof SEI.createNote === 'function') {
      await SEI.createNote({ title: 'Horas ' + new Date().toISOString().slice(0, 10), content: gerarMarkdownHoras(), tags: ['horas', 'trabalho'], open: true });
      modal.hidden = true;
    }
  };

  const timerId = setInterval(() => { if (!modal.hidden && estado.ativo) atualizarRelogio(); }, 1000);
  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'apontamento-horas',
      icon: '⏱️',
      label: 'Controle de Horas',
      onClick: () => { render(); modal.hidden = false; },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      disposed = true;
      clearInterval(timerId);
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
