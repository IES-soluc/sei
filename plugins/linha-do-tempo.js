// @nome: Linha do Tempo (Timeline)
// @versao: 1.1
// @icone: ⏳
// @categoria: Visualização
// @descricao: Monte cronologias visuais com datas, marcos editáveis e status (concluído, em andamento, planejado), com prévia limpa e inserção em HTML ou Markdown.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-tl-modal';
  const STYLE_ID = 'sei-plg-tl-style';
  const STORAGE_KEY = 'sei:plg:timeline:v1';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .tl-card { max-width: 540px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '.tl-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.tl-head h3 { margin: 0; font-size: 0.96rem; }',
    '.tl-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; flex-shrink: 0; }',
    '.tl-tabs .chip { text-align: center; padding: 6px 6px; font-size: 0.76rem; }',
    '.tl-body { flex: 1; min-height: 220px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 8px; padding-right: 2px; }',
    '.tl-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }',
    '.tl-row { flex-shrink: 0; display: flex; align-items: flex-start; gap: 8px; padding: 9px 10px; border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 9px; background: var(--bg); }',
    '.tl-row.st-ok { border-left-color: var(--ok); }',
    '.tl-row.st-warn { border-left-color: var(--warn); }',
    '.tl-row-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }',
    '.tl-row-info strong { font-size: 0.85rem; word-break: break-word; }',
    '.tl-row-info small { font-size: 0.74rem; color: var(--muted); line-height: 1.35; }',
    '.tl-acts { display: flex; gap: 4px; flex-shrink: 0; flex-wrap: wrap; justify-content: flex-end; }',
    '.tl-mini { border: 1px solid var(--border); background: var(--panel); color: var(--text); border-radius: 6px; padding: 4px 7px; font-size: 0.75rem; cursor: pointer; }',
    '.tl-mini:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }',
    '.tl-mini:disabled { opacity: 0.35; cursor: not-allowed; }',
    '.tl-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.tl-prev-wrap { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; }',
    '.tl-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; flex-shrink: 0; border-top: 1px solid var(--border); padding-top: 8px; }',
    '@media (max-width: 480px) { .tl-grid2 { grid-template-columns: 1fr; } }'
  ].join('\n');
  document.head.appendChild(st);

  function escapeH(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function padrao() {
    return {
      titulo: 'Cronograma do Projeto',
      eventos: [
        { id: 'e1', data: 'Etapa 1', titulo: 'Planejamento inicial', desc: 'Definição de escopo e metas.', status: 'concluido' },
        { id: 'e2', data: 'Etapa 2', titulo: 'Execução principal', desc: 'Desenvolvimento e testes.', status: 'andamento' },
        { id: 'e3', data: 'Etapa 3', titulo: 'Entrega final', desc: 'Revisão e publicação.', status: 'planejado' },
      ],
    };
  }

  function carregar() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && Array.isArray(raw.eventos)) return raw;
    } catch (e) {}
    return padrao();
  }

  let dados = carregar();
  let aba = 'marcos'; // 'marcos' | 'form' | 'previa'
  let editandoId = null;

  function salvar() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(dados)); } catch (e) {}
  }

  const STATUS_ORDEM = ['planejado', 'andamento', 'concluido'];
  const STATUS_META = {
    concluido: { label: '✅ Concluído', cor: '#16a34a', cls: 'st-ok' },
    andamento: { label: '⚡ Em andamento', cor: '#d97706', cls: 'st-warn' },
    planejado: { label: '📌 Planejado', cor: '#6c5ce7', cls: '' },
  };

  function gerarHtmlSeguro() {
    const cs = getComputedStyle(document.documentElement);
    const accent = cs.getPropertyValue('--accent').trim() || '#f97316';
    const itensHtml = dados.eventos.map((ev) => {
      const sm = STATUS_META[ev.status] || STATUS_META.planejado;
      const cor = ev.status === 'planejado' ? accent : sm.cor;
      return (
        '<div style="border-left:3px solid ' + cor + '; padding:7px 12px; margin:8px 0; background:rgba(128,128,128,0.09); border-radius:0 8px 8px 0;">' +
          '<div style="font-size:0.78em; opacity:0.8; font-weight:600;">' + escapeH(ev.data) + ' · ' + sm.label + '</div>' +
          '<div style="font-weight:700; margin:2px 0;">' + escapeH(ev.titulo) + '</div>' +
          (ev.desc ? '<div style="font-size:0.9em; opacity:0.85;">' + escapeH(ev.desc) + '</div>' : '') +
        '</div>'
      );
    }).join('\n');

    return (
      '<div style="border:1px solid rgba(128,128,128,0.3); border-radius:10px; padding:10px 12px; margin:10px 0;">\n' +
      '  <div style="font-weight:700; margin-bottom:6px;">⏳ ' + escapeH(dados.titulo || 'Linha do Tempo') + '</div>\n' +
      itensHtml + '\n' +
      '</div>'
    );
  }

  function gerarMarkdownTabela() {
    const linhas = [
      '## ⏳ ' + (dados.titulo || 'Linha do Tempo'),
      '',
      '| Data / Marco | Evento | Status | Detalhes |',
      '| :--- | :--- | :--- | :--- |',
    ];
    for (const ev of dados.eventos) {
      const sm = STATUS_META[ev.status] || STATUS_META.planejado;
      const clean = (s) => String(s || '').replace(/\|/g, '/').replace(/\n/g, ' ');
      linhas.push('| ' + clean(ev.data) + ' | **' + clean(ev.titulo) + '** | ' + sm.label + ' | ' + clean(ev.desc) + ' |');
    }
    return linhas.join('\n');
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card tl-card">',
    '  <div class="tl-head">',
    '    <h3>⏳ Linha do Tempo (Timeline)</h3>',
    '    <button type="button" class="btn-ui" id="tl-fechar">✕</button>',
    '  </div>',
    '  <div class="field" style="flex-shrink:0;">',
    '    <input id="tl-tit-geral" type="text" placeholder="Título da Linha do Tempo..." />',
    '  </div>',
    '  <div class="tl-tabs">',
    '    <button type="button" class="chip ativo" data-tltab="marcos" id="tl-tab-marcos">📋 Marcos (0)</button>',
    '    <button type="button" class="chip" data-tltab="form" id="tl-tab-form">＋ Novo marco</button>',
    '    <button type="button" class="chip" data-tltab="previa">👁 Prévia</button>',
    '  </div>',
    '  <div id="tl-pane-marcos" class="tl-body"></div>',
    '  <div id="tl-pane-form" class="tl-body" hidden>',
    '    <div class="cfg-group">',
    '      <strong id="tl-form-tit">Adicionar novo marco</strong>',
    '      <div class="tl-grid2">',
    '        <div class="field"><label>Data / Marco</label><input id="tl-data" type="text" placeholder="Ex.: 15/03 ou Fase 1" /></div>',
    '        <div class="field"><label>Status</label><select id="tl-status"><option value="planejado">📌 Planejado</option><option value="andamento">⚡ Em andamento</option><option value="concluido">✅ Concluído</option></select></div>',
    '      </div>',
    '      <div class="field"><label>Título do marco</label><input id="tl-titulo" type="text" placeholder="Ex.: Aprovação do projeto" /></div>',
    '      <div class="field"><label>Descrição curta (opcional)</label><textarea id="tl-desc" rows="2" placeholder="Detalhes ou responsáveis..."></textarea></div>',
    '      <div style="display:flex; gap:6px; justify-content:flex-end; flex-wrap:wrap;">',
    '        <button type="button" id="tl-cancel-edit" class="btn-sec" hidden>Cancelar edição</button>',
    '        <button type="button" id="tl-add" class="btn-primary">＋ Salvar marco</button>',
    '      </div>',
    '    </div>',
    '  </div>',
    '  <div id="tl-pane-previa" class="tl-body" hidden>',
    '    <div id="tl-prev" class="tl-prev-wrap"></div>',
    '  </div>',
    '  <div class="tl-foot">',
    '    <button type="button" id="tl-ins-md" class="btn-sec">📋 Inserir Markdown</button>',
    '    <button type="button" id="tl-ins-html" class="btn-primary">⏳ Inserir Timeline</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function limparForm() {
    editandoId = null;
    modal.querySelector('#tl-data').value = '';
    modal.querySelector('#tl-titulo').value = '';
    modal.querySelector('#tl-desc').value = '';
    modal.querySelector('#tl-status').value = 'planejado';
    modal.querySelector('#tl-form-tit').textContent = 'Adicionar novo marco';
    modal.querySelector('#tl-tab-form').textContent = '＋ Novo marco';
    modal.querySelector('#tl-add').textContent = '＋ Adicionar marco';
    modal.querySelector('#tl-cancel-edit').hidden = true;
  }

  function abrirEdicao(ev) {
    editandoId = ev.id;
    modal.querySelector('#tl-data').value = ev.data || '';
    modal.querySelector('#tl-titulo').value = ev.titulo || '';
    modal.querySelector('#tl-desc').value = ev.desc || '';
    modal.querySelector('#tl-status').value = ev.status || 'planejado';
    modal.querySelector('#tl-form-tit').textContent = 'Editar marco';
    modal.querySelector('#tl-tab-form').textContent = '✎ Editando';
    modal.querySelector('#tl-add').textContent = '💾 Atualizar marco';
    modal.querySelector('#tl-cancel-edit').hidden = false;
    trocarAba('form');
  }

  function trocarAba(nova) {
    aba = nova;
    modal.querySelectorAll('[data-tltab]').forEach((b) => b.classList.toggle('ativo', b.dataset.tltab === aba));
    modal.querySelector('#tl-pane-marcos').hidden = aba !== 'marcos';
    modal.querySelector('#tl-pane-form').hidden = aba !== 'form';
    modal.querySelector('#tl-pane-previa').hidden = aba !== 'previa';
    if (aba === 'previa') {
      modal.querySelector('#tl-prev').innerHTML = dados.eventos.length
        ? gerarHtmlSeguro()
        : '<small style="color:var(--muted);">Adicione marcos para ver a prévia.</small>';
    }
  }

  function render() {
    modal.querySelector('#tl-tit-geral').value = dados.titulo || '';
    modal.querySelector('#tl-tab-marcos').textContent = '📋 Marcos (' + dados.eventos.length + ')';

    const list = modal.querySelector('#tl-pane-marcos');
    list.innerHTML = '';

    if (!dados.eventos.length) {
      const box = document.createElement('div');
      box.style.cssText = 'text-align:center; padding:24px 10px; display:flex; flex-direction:column; gap:8px; align-items:center;';
      box.innerHTML = '<small style="color:var(--muted);">Nenhum marco na linha do tempo.</small>';
      const bAdd = document.createElement('button');
      bAdd.type = 'button'; bAdd.className = 'btn-primary'; bAdd.textContent = '＋ Criar primeiro marco';
      bAdd.onclick = () => { limparForm(); trocarAba('form'); };
      box.appendChild(bAdd);
      list.appendChild(box);
    } else {
      dados.eventos.forEach((ev, idx) => {
        const sm = STATUS_META[ev.status] || STATUS_META.planejado;
        const row = document.createElement('div');
        row.className = 'tl-row ' + sm.cls;

        const info = document.createElement('div');
        info.className = 'tl-row-info';
        const t = document.createElement('strong');
        t.textContent = ev.data + ' — ' + ev.titulo;
        const d = document.createElement('small');
        d.textContent = sm.label + (ev.desc ? ' · ' + ev.desc : '');
        info.append(t, d);

        const acts = document.createElement('div');
        acts.className = 'tl-acts';

        const bSt = document.createElement('button');
        bSt.type = 'button'; bSt.className = 'tl-mini'; bSt.title = 'Alternar status';
        bSt.textContent = ev.status === 'concluido' ? '✅' : ev.status === 'andamento' ? '⚡' : '📌';
        bSt.onclick = () => {
          const pos = STATUS_ORDEM.indexOf(ev.status);
          ev.status = STATUS_ORDEM[(pos + 1) % STATUS_ORDEM.length];
          salvar(); render();
        };

        const bEdit = document.createElement('button');
        bEdit.type = 'button'; bEdit.className = 'tl-mini'; bEdit.title = 'Editar'; bEdit.textContent = '✎';
        bEdit.onclick = () => abrirEdicao(ev);

        const bUp = document.createElement('button');
        bUp.type = 'button'; bUp.className = 'tl-mini'; bUp.title = 'Subir'; bUp.textContent = '↑';
        bUp.disabled = idx === 0;
        bUp.onclick = () => {
          const tmp = dados.eventos[idx - 1];
          dados.eventos[idx - 1] = dados.eventos[idx];
          dados.eventos[idx] = tmp;
          salvar(); render();
        };

        const bDn = document.createElement('button');
        bDn.type = 'button'; bDn.className = 'tl-mini'; bDn.title = 'Descer'; bDn.textContent = '↓';
        bDn.disabled = idx === dados.eventos.length - 1;
        bDn.onclick = () => {
          const tmp = dados.eventos[idx + 1];
          dados.eventos[idx + 1] = dados.eventos[idx];
          dados.eventos[idx] = tmp;
          salvar(); render();
        };

        const bDel = document.createElement('button');
        bDel.type = 'button'; bDel.className = 'tl-mini del'; bDel.title = 'Excluir'; bDel.textContent = '🗑';
        bDel.onclick = () => {
          dados.eventos.splice(idx, 1);
          salvar(); render();
        };

        acts.append(bSt, bEdit, bUp, bDn, bDel);
        row.append(info, acts);
        list.appendChild(row);
      });
    }

    if (aba === 'previa') {
      modal.querySelector('#tl-prev').innerHTML = dados.eventos.length ? gerarHtmlSeguro() : '<small style="color:var(--muted);">Prévia vazia.</small>';
    }
  }

  modal.querySelector('#tl-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('[data-tltab]').forEach((b) => {
    b.onclick = () => {
      if (b.dataset.tltab === 'form' && !editandoId) limparForm();
      trocarAba(b.dataset.tltab);
    };
  });

  modal.querySelector('#tl-tit-geral').addEventListener('input', (e) => {
    dados.titulo = e.target.value;
    salvar();
    if (aba === 'previa') {
      modal.querySelector('#tl-prev').innerHTML = dados.eventos.length ? gerarHtmlSeguro() : '';
    }
  });

  modal.querySelector('#tl-cancel-edit').onclick = () => {
    limparForm();
    trocarAba('marcos');
  };

  modal.querySelector('#tl-add').onclick = () => {
    const dt = modal.querySelector('#tl-data').value.trim() || ('Marco ' + (dados.eventos.length + 1));
    const tit = modal.querySelector('#tl-titulo').value.trim();
    if (!tit) { SEI.notify('⚠️ Informe o título do marco'); return; }
    const desc = modal.querySelector('#tl-desc').value.trim();
    const status = modal.querySelector('#tl-status').value;

    if (editandoId) {
      const alvo = dados.eventos.find((e) => e.id === editandoId);
      if (alvo) {
        alvo.data = dt; alvo.titulo = tit; alvo.desc = desc; alvo.status = status;
      }
      SEI.notify('✓ Marco atualizado');
    } else {
      dados.eventos.push({ id: 'e' + Date.now().toString(36), data: dt, titulo: tit, desc, status });
      SEI.notify('✓ Marco adicionado');
    }
    salvar();
    limparForm();
    render();
    trocarAba('marcos');
  };

  modal.querySelector('#tl-ins-html').onclick = () => {
    if (!dados.eventos.length) { SEI.notify('⚠️ Adicione ao menos um marco'); return; }
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n' + gerarHtmlSeguro() + '\n');
      modal.hidden = true;
    }
  };
  modal.querySelector('#tl-ins-md').onclick = () => {
    if (!dados.eventos.length) { SEI.notify('⚠️ Adicione ao menos um marco'); return; }
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n' + gerarMarkdownTabela() + '\n');
      modal.hidden = true;
    }
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'linha-do-tempo',
      icon: '⏳',
      label: 'Linha do Tempo',
      onClick: () => { limparForm(); render(); trocarAba('marcos'); modal.hidden = false; },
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
