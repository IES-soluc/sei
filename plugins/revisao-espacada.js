// @nome: Revisão Espaçada
// @versao: 1.0
// @icone: 🧠
// @categoria: Estudos
// @descricao: Agenda revisões de notas nos ciclos 1, 3, 7, 15 e 30 dias em SEI.storage, lista o que vence hoje e abre cada nota em 1 toque (SEI.openNote).

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-srs-modal';
  const STYLE_ID = 'sei-plg-srs-style';
  const STORAGE_KEY = 'sei:plg:srs:v1';
  const CICLOS_DIAS = [1, 3, 7, 15, 30, 60];
  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('srs:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .srs-card { max-width: 540px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .srs-card > * { flex-shrink: 0; }',
    '.srs-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.srs-head h3 { margin: 0; font-size: 0.96rem; }',
    '.srs-tabs { display: flex; gap: 6px; flex-wrap: wrap; }',
    '#' + MODAL_ID + ' .srs-list { flex: 1 1 auto; min-height: 170px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 6px; }',
    '.srs-row { flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 10px; border-radius: 9px; border: 1px solid var(--border); background: var(--bg); }',
    '.srs-row.vencida { border-left: 3px solid var(--warn); }',
    '.srs-info { flex: 1; min-width: 0; }',
    '.srs-info strong { display: block; font-size: 0.84rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.srs-info small { font-size: 0.72rem; color: var(--muted); }',
    '.srs-acts { display: flex; gap: 4px; flex-wrap: wrap; flex-shrink: 0; }',
    '.srs-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  function hojeISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function somarDiasISO(dias) {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function normalizar(raw) {
    const o = raw && typeof raw === 'object' ? raw : {};
    return { agenda: o.agenda && typeof o.agenda === 'object' ? o.agenda : {}, updatedAt: Number(o.updatedAt) || 0 };
  }

  let estado = (function () {
    try { return normalizar(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')); }
    catch (e) { return normalizar({}); }
  })();
  let aba = 'hoje'; // 'hoje' | 'todas'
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
      if (n.updatedAt >= estado.updatedAt || (!Object.keys(estado.agenda).length && Object.keys(n.agenda).length)) {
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
    '<div class="modal-card srs-card">',
    '  <div class="srs-head">',
    '    <h3>🧠 Agenda de Revisão Espaçada</h3>',
    '    <button type="button" class="btn-ui" id="srs-fechar">✕</button>',
    '  </div>',
    '  <div class="srs-tabs">',
    '    <button type="button" class="chip ativo" data-stab="hoje" id="srs-t-hoje">🔥 Para revisar hoje (0)</button>',
    '    <button type="button" class="chip" data-stab="todas" id="srs-t-todas">📚 Todas agendadas (0)</button>',
    '    <button type="button" class="btn-primary" id="srs-add-cur" style="margin-left:auto; padding:5px 10px; font-size:0.78rem;">＋ Agendar nota atual</button>',
    '  </div>',
    '  <div id="srs-list" class="srs-list"></div>',
    '  <div class="srs-foot">',
    '    <small style="color:var(--muted);">Ciclos: 1d → 3d → 7d → 15d → 30d → 60d</small>',
    '    <button type="button" id="srs-plano" class="btn-sec">📄 Gerar plano de revisões</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function obterItensValidados() {
    const notasMap = new Map((typeof SEI.listNotes === 'function' ? SEI.listNotes() : []).map((n) => [n.id, n]));
    const hoje = hojeISO();
    const out = [];
    let removeu = false;
    for (const [id, reg] of Object.entries(estado.agenda)) {
      const nota = notasMap.get(id);
      if (!nota) { delete estado.agenda[id]; removeu = true; continue; }
      out.push({
        notaId: id,
        titulo: nota.title || 'Sem título',
        etapa: Math.max(0, Math.min(CICLOS_DIAS.length - 1, Number(reg.etapa) || 0)),
        proxima: reg.proxima || hoje,
        revisoes: Number(reg.revisoes) || 0,
        vencida: (reg.proxima || hoje) <= hoje,
      });
    }
    if (removeu) salvar();
    return out.sort((a, b) => a.proxima.localeCompare(b.proxima));
  }

  function marcarRevisada(item, reiniciar) {
    const reg = estado.agenda[item.notaId];
    if (!reg) return;
    const novaEtapa = reiniciar ? 0 : Math.min(CICLOS_DIAS.length - 1, (Number(reg.etapa) || 0) + 1);
    const dias = CICLOS_DIAS[novaEtapa];
    reg.etapa = novaEtapa;
    reg.proxima = somarDiasISO(dias);
    reg.revisoes = (Number(reg.revisoes) || 0) + 1;
    reg.ultima = hojeISO();
    salvar();
    render();
    if (typeof SEI.notify === 'function') {
      SEI.notify((reiniciar ? '🔁 Reiniciada: ' : '✅ Revisada! ') + 'Próxima em ' + dias + ' dia(s) (' + reg.proxima + ')');
    }
  }

  function render() {
    const todos = obterItensValidados();
    const vencidos = todos.filter((x) => x.vencida);
    modal.querySelector('#srs-t-hoje').textContent = '🔥 Para revisar hoje (' + vencidos.length + ')';
    modal.querySelector('#srs-t-todas').textContent = '📚 Todas agendadas (' + todos.length + ')';
    modal.querySelectorAll('[data-stab]').forEach((b) => b.classList.toggle('ativo', b.dataset.stab === aba));

    const lista = aba === 'hoje' ? vencidos : todos;
    const box = modal.querySelector('#srs-list');
    box.innerHTML = '';

    if (!lista.length) {
      box.innerHTML = '<small style="color:var(--ok); text-align:center; padding:22px 8px;">' +
        (aba === 'hoje' ? '✅ Tudo revisado por hoje! Agende novas notas para revisar amanhã.' : 'Nenhuma nota agendada ainda. Abra uma nota e toque em "＋ Agendar nota atual".') +
        '</small>';
      return;
    }

    for (const it of lista) {
      const row = document.createElement('div');
      row.className = 'srs-row' + (it.vencida ? ' vencida' : '');
      const info = document.createElement('div');
      info.className = 'srs-info';
      const stg = document.createElement('strong');
      stg.textContent = '📝 ' + it.titulo;
      const sm = document.createElement('small');
      const dataFmt = it.proxima.split('-').reverse().join('/');
      sm.textContent = (it.vencida ? '⏰ Venceu/Hoje (' + dataFmt + ')' : '📅 Próxima: ' + dataFmt) +
        ' · Ciclo ' + (it.etapa + 1) + '/' + CICLOS_DIAS.length + ' (' + CICLOS_DIAS[it.etapa] + 'd) · ' + it.revisoes + 'x';
      info.append(stg, sm);

      const acts = document.createElement('div');
      acts.className = 'srs-acts';
      if (typeof SEI.openNote === 'function') {
        const bOpen = document.createElement('button');
        bOpen.type = 'button'; bOpen.className = 'btn-sec'; bOpen.style.cssText = 'padding:4px 8px; font-size:0.74rem;';
        bOpen.textContent = '📖 Abrir';
        bOpen.onclick = async () => { modal.hidden = true; await SEI.openNote(it.notaId); };
        acts.appendChild(bOpen);
      }
      const bOk = document.createElement('button');
      bOk.type = 'button'; bOk.className = 'btn-primary'; bOk.style.cssText = 'padding:4px 8px; font-size:0.74rem;';
      bOk.textContent = '✓ Lembrei';
      bOk.onclick = () => marcarRevisada(it, false);

      const bRep = document.createElement('button');
      bRep.type = 'button'; bRep.className = 'btn-sec'; bRep.style.cssText = 'padding:4px 7px; font-size:0.74rem;';
      bRep.textContent = '🔁'; bRep.title = 'Difícil — voltar para 1 dia';
      bRep.onclick = () => marcarRevisada(it, true);

      const bDel = document.createElement('button');
      bDel.type = 'button'; bDel.className = 'btn-mini del'; bDel.style.opacity = '1'; bDel.textContent = '✕';
      bDel.onclick = () => { delete estado.agenda[it.notaId]; salvar(); render(); };

      acts.append(bOk, bRep, bDel);
      row.append(info, acts);
      box.appendChild(row);
    }
  }

  modal.querySelector('#srs-add-cur').onclick = () => {
    const n = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    if (!n) { if (typeof SEI.notify === 'function') SEI.notify('⚠️ Abra uma nota primeiro.'); return; }
    estado.agenda[n.id] = { etapa: 0, proxima: somarDiasISO(CICLOS_DIAS[0]), revisoes: 0, ultima: hojeISO() };
    salvar();
    aba = 'todas';
    render();
    if (typeof SEI.notify === 'function') SEI.notify('🧠 "' + (n.title || 'Nota') + '" agendada para amanhã!');
  };

  modal.querySelector('#srs-plano').onclick = async () => {
    if (typeof SEI.createNote !== 'function') return;
    const todos = obterItensValidados();
    const linhas = [
      '# 🧠 Plano de Revisão Espaçada (' + hojeISO() + ')',
      '',
      '| Nota | Próxima Revisão | Ciclo | Revisões |',
      '| :--- | :---: | :---: | :---: |',
    ];
    if (!todos.length) linhas.push('| *(nenhuma nota agendada)* | — | — | — |');
    else todos.forEach((it) => linhas.push('| [[' + it.titulo + ']] | ' + it.proxima + ' | ' + CICLOS_DIAS[it.etapa] + 'd | ' + it.revisoes + 'x |'));
    await SEI.createNote({ title: 'Plano de Revisões ' + hojeISO(), content: linhas.join('\n'), tags: ['estudos', 'revisao'], open: true });
    modal.hidden = true;
  };

  modal.querySelectorAll('[data-stab]').forEach((b) => { b.onclick = () => { aba = b.dataset.stab; render(); }; });
  modal.querySelector('#srs-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'revisao-espacada',
      icon: '🧠',
      label: 'Revisão Espaçada',
      onClick: () => { render(); modal.hidden = false; },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      disposed = true;
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
