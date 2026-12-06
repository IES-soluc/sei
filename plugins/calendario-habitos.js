// @nome: Calendário e Hábitos
// @versao: 2.0
// @icone: 📅
// @categoria: Produtividade
// @descricao: Calendário mensal integrado às notas diárias (abre ou cria YYYY-MM-DD via SEI.openNote), rastreador de hábitos com streak salvo em SEI.storage e resumo mensal.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-cal-modal';
  const STYLE_ID = 'sei-plg-cal-style';
  const STORAGE_KEY = 'sei:plg:calhab:v1';
  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('calhab:')
    : null;

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .cal-card { max-width: 450px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow-y: auto; }',
    '#' + MODAL_ID + ' .cal-card > * { flex-shrink: 0; }',
    '.cal-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }',
    '.cal-head h3 { margin: 0; font-size: 0.96rem; }',
    '.cal-nav { display: flex; align-items: center; justify-content: space-between; gap: 6px; }',
    '.cal-nav strong { font-size: 0.92rem; text-transform: capitalize; }',
    '.cal-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; text-align: center; }',
    '.cal-dow { font-size: 0.7rem; color: var(--muted); font-weight: 600; padding: 3px 0; }',
    '.cal-day { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 8px; padding: 6px 2px; font-size: 0.8rem; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 42px; }',
    '.cal-day:hover { border-color: var(--accent); }',
    '.cal-day.hoje { border-color: var(--accent); font-weight: 700; }',
    '.cal-day.sel { background: var(--accent); color: var(--accent-contrast); border-color: var(--accent); }',
    '.cal-day.vazio { border-color: transparent; background: transparent; cursor: default; }',
    '.cal-dots { display: flex; gap: 3px; height: 6px; align-items: center; }',
    '.cal-dot { width: 5px; height: 5px; border-radius: 50%; }',
    '.cal-dot.nota { background: var(--accent-2); }',
    '.cal-dot.hab { background: var(--ok); }',
    '.cal-day.sel .cal-dot { background: var(--accent-contrast); }',
    '.cal-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.cal-dia-acts { display: flex; gap: 5px; align-items: center; flex-wrap: wrap; }',
    '.cal-hab-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 5px 6px; border-radius: 7px; background: var(--panel); border: 1px solid var(--border); }',
    '.cal-hab-lbl { display: flex; align-items: center; gap: 7px; font-size: 0.83rem; cursor: pointer; flex: 1; min-width: 0; }',
    '.cal-streak { font-size: 0.72rem; color: var(--warn); font-weight: 600; white-space: nowrap; }',
    '.cal-add-row { display: flex; gap: 6px; }',
    '.cal-add-row input { flex: 1; min-width: 0; padding: 6px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.82rem; }'
  ].join('\n');
  document.head.appendChild(st);

  function pad2(n) { return String(n).padStart(2, '0'); }
  function isoDe(ano, mes, dia) { return ano + '-' + pad2(mes + 1) + '-' + pad2(dia); }
  function hojeISO() { const d = new Date(); return isoDe(d.getFullYear(), d.getMonth(), d.getDate()); }

  const HABITOS_PADRAO = [
    { id: 'h_agua', nome: '💧 Beber 2L de água' },
    { id: 'h_estudo', nome: '📚 Estudar / Ler 30 min' },
    { id: 'h_treino', nome: '🏃 Exercício físico' },
  ];

  function normalizarDados(raw) {
    const obj = raw && typeof raw === 'object' ? raw : {};
    return {
      habitos: Array.isArray(obj.habitos) && obj.habitos.length ? obj.habitos : HABITOS_PADRAO.slice(),
      registros: obj.registros && typeof obj.registros === 'object' ? obj.registros : {},
      updatedAt: Number(obj.updatedAt) || 0,
    };
  }

  function carregarDadosLocal() {
    try {
      return normalizarDados(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch (e) {
      return normalizarDados({});
    }
  }

  let dados = carregarDadosLocal();
  let disposed = false;

  function salvarDados() {
    dados.updatedAt = Date.now();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(dados)); } catch (e) {}
    if (store) store.set('dados', dados).catch(() => {});
  }

  // Hidratação assíncrona via SEI.storage (IndexedDB) + migração transparente da v1
  if (store) {
    store.get('dados', null).then((dbDados) => {
      if (disposed) return;
      if (dbDados && typeof dbDados === 'object') {
        const normDb = normalizarDados(dbDados);
        if (normDb.updatedAt >= dados.updatedAt || (!Object.keys(dados.registros).length && Object.keys(normDb.registros).length)) {
          dados = normDb;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(dados)); } catch (e) {}
          if (!modal.hidden) render();
        }
      } else if (Object.keys(dados.registros).length || dados.habitos.length) {
        salvarDados();
      }
    }).catch(() => {});
  }

  const agora = new Date();
  let anoView = agora.getFullYear();
  let mesView = agora.getMonth();
  let diaSel = hojeISO();

  function calcularStreak(habId) {
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const iso = isoDe(d.getFullYear(), d.getMonth(), d.getDate());
      const arr = dados.registros[iso] || [];
      if (arr.includes(habId)) {
        streak += 1;
        d.setDate(d.getDate() - 1);
      } else if (i === 0) {
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function notasDiariasDoWs() {
    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    const lista = typeof SEI.listNotes === 'function' ? SEI.listNotes(ws ? { workspaceId: ws.id } : undefined) : [];
    const mapa = new Map();
    for (const n of lista) {
      const t = String(n.title || '').trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(t)) mapa.set(t, n);
    }
    return mapa;
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card cal-card">',
    '  <div class="cal-head">',
    '    <h3>📅 Calendário e Hábitos v2.0</h3>',
    '    <button type="button" class="btn-ui" id="cal-fechar">✕</button>',
    '  </div>',
    '  <div class="cal-nav">',
    '    <button type="button" class="btn-ui" id="cal-ant">◀</button>',
    '    <strong id="cal-mes-lbl"></strong>',
    '    <div style="display:flex; gap:4px;">',
    '      <button type="button" class="btn-ui" id="cal-hoje">Hoje</button>',
    '      <button type="button" class="btn-ui" id="cal-prx">▶</button>',
    '    </div>',
    '  </div>',
    '  <div class="cal-grid" id="cal-grid"></div>',
    '  <div class="cal-box">',
    '    <div class="cal-head">',
    '      <strong id="cal-dia-lbl" style="font-size:0.86rem;"></strong>',
    '      <div class="cal-dia-acts">',
    '        <button type="button" class="btn-primary" id="cal-nota-dia" style="padding:5px 9px; font-size:0.78rem;">📝 Nota do dia</button>',
    '        <button type="button" class="btn-sec" id="cal-link-dia" style="padding:5px 8px; font-size:0.76rem;" hidden title="Inserir [[YYYY-MM-DD]] na nota atual">🔗 Link</button>',
    '      </div>',
    '    </div>',
    '    <div id="cal-hab-list" style="display:flex; flex-direction:column; gap:5px;"></div>',
    '    <div class="cal-add-row">',
    '      <input type="text" id="cal-novo-hab" placeholder="Novo hábito (ex.: 🧘 Meditar)..." />',
    '      <button type="button" id="cal-add-hab" class="btn-sec">＋</button>',
    '    </div>',
    '  </div>',
    '  <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">',
    '    <small id="cal-legenda" style="color:var(--muted);">🔵 nota diária · 🟢 hábito feito</small>',
    '    <button type="button" id="cal-exportar" class="btn-sec">＋ Resumo do mês</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function render() {
    const notasMapa = notasDiariasDoWs();
    const dtRef = new Date(anoView, mesView, 1);
    modal.querySelector('#cal-mes-lbl').textContent = dtRef.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

    const grid = modal.querySelector('#cal-grid');
    grid.innerHTML = '';
    ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].forEach((d) => {
      const el = document.createElement('div');
      el.className = 'cal-dow';
      el.textContent = d;
      grid.appendChild(el);
    });

    const primDow = dtRef.getDay();
    const totalDias = new Date(anoView, mesView + 1, 0).getDate();
    const hIso = hojeISO();

    for (let i = 0; i < primDow; i++) {
      const v = document.createElement('div');
      v.className = 'cal-day vazio';
      grid.appendChild(v);
    }

    for (let dia = 1; dia <= totalDias; dia++) {
      const iso = isoDe(anoView, mesView, dia);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-day' + (iso === hIso ? ' hoje' : '') + (iso === diaSel ? ' sel' : '');
      const num = document.createElement('span');
      num.textContent = String(dia);
      const dots = document.createElement('div');
      dots.className = 'cal-dots';
      if (notasMapa.has(iso)) {
        const d1 = document.createElement('span');
        d1.className = 'cal-dot nota';
        dots.appendChild(d1);
      }
      if ((dados.registros[iso] || []).length) {
        const d2 = document.createElement('span');
        d2.className = 'cal-dot hab';
        dots.appendChild(d2);
      }
      btn.append(num, dots);
      btn.onclick = () => { diaSel = iso; render(); };
      grid.appendChild(btn);
    }

    const temNota = notasMapa.has(diaSel);
    modal.querySelector('#cal-dia-lbl').textContent = 'Dia ' + diaSel.split('-').reverse().join('/');
    modal.querySelector('#cal-nota-dia').textContent = temNota ? '📖 Abrir ' + diaSel : '＋ Criar ' + diaSel;
    modal.querySelector('#cal-link-dia').hidden = !temNota;

    const list = modal.querySelector('#cal-hab-list');
    list.innerHTML = '';
    const feitosDia = new Set(dados.registros[diaSel] || []);

    for (const h of dados.habitos) {
      const row = document.createElement('div');
      row.className = 'cal-hab-row';
      const lbl = document.createElement('label');
      lbl.className = 'cal-hab-lbl';
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = feitosDia.has(h.id);
      chk.onchange = () => {
        const arr = new Set(dados.registros[diaSel] || []);
        if (chk.checked) arr.add(h.id); else arr.delete(h.id);
        dados.registros[diaSel] = Array.from(arr);
        salvarDados();
        render();
      };
      const sp = document.createElement('span');
      sp.textContent = h.nome;
      lbl.append(chk, sp);

      const stSpan = document.createElement('span');
      const sk = calcularStreak(h.id);
      stSpan.className = 'cal-streak';
      stSpan.textContent = sk > 0 ? '🔥 ' + sk + 'd' : '';

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'btn-mini del';
      del.style.opacity = '1';
      del.textContent = '✕';
      del.onclick = () => {
        dados.habitos = dados.habitos.filter((x) => x.id !== h.id);
        salvarDados();
        render();
      };

      row.append(lbl, stSpan, del);
      list.appendChild(row);
    }
  }

  function adicionarHabito() {
    const inp = modal.querySelector('#cal-novo-hab');
    const nome = inp.value.trim();
    if (!nome) return;
    dados.habitos.push({ id: 'h_' + Date.now().toString(36), nome: nome.slice(0, 50) });
    inp.value = '';
    salvarDados();
    render();
  }

  modal.querySelector('#cal-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelector('#cal-ant').onclick = () => { mesView--; if (mesView < 0) { mesView = 11; anoView--; } render(); };
  modal.querySelector('#cal-prx').onclick = () => { mesView++; if (mesView > 11) { mesView = 0; anoView++; } render(); };
  modal.querySelector('#cal-hoje').onclick = () => {
    const d = new Date();
    anoView = d.getFullYear(); mesView = d.getMonth(); diaSel = hojeISO();
    render();
  };

  modal.querySelector('#cal-add-hab').onclick = adicionarHabito;
  modal.querySelector('#cal-novo-hab').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); adicionarHabito(); }
  });

  modal.querySelector('#cal-nota-dia').onclick = async () => {
    const mapa = notasDiariasDoWs();
    if (mapa.has(diaSel)) {
      const notaExist = mapa.get(diaSel);
      if (typeof SEI.openNote === 'function') {
        modal.hidden = true;
        await SEI.openNote(notaExist.id);
        return;
      }
      if (typeof SEI.insertInNote === 'function') {
        SEI.insertInNote('[[' + diaSel + ']]');
        if (typeof SEI.notify === 'function') SEI.notify('🔗 Link [[' + diaSel + ']] inserido na nota atual');
        modal.hidden = true;
      }
      return;
    }
    const feitos = new Set(dados.registros[diaSel] || []);
    const listaHab = dados.habitos.map((h) => '- [' + (feitos.has(h.id) ? 'x' : ' ') + '] ' + h.nome).join('\n');
    if (typeof SEI.createNote === 'function') {
      await SEI.createNote({
        title: diaSel,
        content: '# ' + diaSel + '\n\n## Hábitos do dia\n' + listaHab + '\n\n## Anotações\n- ',
        tags: ['diario'],
        open: true,
      });
      modal.hidden = true;
      if (typeof SEI.notify === 'function') SEI.notify('📅 Nota diária ' + diaSel + ' criada!');
    }
  };

  modal.querySelector('#cal-link-dia').onclick = () => {
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('[[' + diaSel + ']]');
      if (typeof SEI.notify === 'function') SEI.notify('🔗 Link [[' + diaSel + ']] inserido na nota atual');
      modal.hidden = true;
    }
  };

  modal.querySelector('#cal-exportar').onclick = () => {
    const pref = anoView + '-' + pad2(mesView + 1) + '-';
    const totalDias = new Date(anoView, mesView + 1, 0).getDate();
    const linhas = [
      '## 📅 Resumo de Hábitos — ' + pad2(mesView + 1) + '/' + anoView,
      '',
      '| Hábito | Dias concluídos | Frequência | Sequência atual |',
      '| :--- | :---: | :---: | :---: |',
    ];
    for (const h of dados.habitos) {
      let count = 0;
      for (let d = 1; d <= totalDias; d++) {
        if ((dados.registros[pref + pad2(d)] || []).includes(h.id)) count++;
      }
      const pct = Math.round((count / totalDias) * 100);
      linhas.push('| ' + h.nome + ' | ' + count + '/' + totalDias + ' | ' + pct + '% | 🔥 ' + calcularStreak(h.id) + 'd |');
    }
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n' + linhas.join('\n') + '\n');
      modal.hidden = true;
    }
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'calendario-habitos',
      icon: '📅',
      label: 'Calendário e Hábitos',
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
