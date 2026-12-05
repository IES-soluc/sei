// @nome: Modelos de Notas
// @versao: 1.0
// @icone: 📋
// @categoria: Produtividade
// @descricao: Biblioteca de templates prontos (Reunião, Estudo, Projeto, Diário) e modelos personalizados salvos localmente para inserir na nota em 1 toque.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-tpl-modal';
  const STYLE_ID = 'sei-plg-tpl-style';
  const STORAGE_KEY = 'sei:plg:modelos:custom';

  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '#' + MODAL_ID + ' .tpl-card { max-width: 420px; padding: 14px; gap: 10px; max-height: 85vh; display: flex; flex-direction: column; }',
      '.tpl-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
      '.tpl-head h3 { margin: 0; font-size: 0.96rem; }',
      '.tpl-list { overflow-y: auto; display: flex; flex-direction: column; gap: 6px; max-height: 46vh; }',
      '.tpl-item {',
      '  display: flex; align-items: center; justify-content: space-between; gap: 8px;',
      '  padding: 9px 10px; border: 1px solid var(--border); border-radius: 9px; background: var(--bg);',
      '}',
      '.tpl-item-info { flex: 1; min-width: 0; }',
      '.tpl-item-info strong { display: block; font-size: 0.85rem; color: var(--text); }',
      '.tpl-item-info small { display: block; font-size: 0.72rem; color: var(--muted); }',
      '.tpl-form { display: flex; flex-direction: column; gap: 6px; border-top: 1px solid var(--border); padding-top: 8px; }',
      '.tpl-form input, .tpl-form textarea {',
      '  width: 100%; box-sizing: border-box; padding: 7px 9px; border: 1px solid var(--border);',
      '  border-radius: 7px; background: var(--bg); color: var(--text); font-size: 0.82rem; font-family: inherit;',
      '}',
    ].join('\n');
    document.head.appendChild(st);
  }

  function dataHoje() {
    return new Date().toLocaleDateString('pt-BR');
  }

  const MODELOS_PADRAO = [
    {
      id: 'reuniao',
      nome: '🤝 Ata de Reunião',
      desc: 'Participantes, pauta, decisões e próximos passos',
      corpo: () =>
        '## 🤝 Ata de Reunião — ' + dataHoje() + '\n\n' +
        '- **Participantes:** \n' +
        '- **Objetivo:** \n\n' +
        '### 📌 Pauta\n- \n\n' +
        '### ✅ Decisões e Tarefas\n- [ ] Tarefa 1 — *Responsável*\n- [ ] Tarefa 2 — *Responsável*\n',
    },
    {
      id: 'estudo',
      nome: '📚 Resumo de Estudo (Cornell)',
      desc: 'Conceitos-chave, anotações e perguntas de revisão',
      corpo: () =>
        '## 📚 Estudo — ' + dataHoje() + '\n\n' +
        '### 🔑 Conceitos-Chave\n- \n\n' +
        '### 📝 Anotações\n\n\n' +
        '### ❓ Perguntas para Revisão\n- P: \n  R: \n',
    },
    {
      id: 'projeto',
      nome: '🚀 Planejamento de Projeto',
      desc: 'Escopo, entregas, riscos e checklist',
      corpo: () =>
        '## 🚀 Projeto — ' + dataHoje() + '\n\n' +
        '- **Objetivo:** \n' +
        '- **Prazo:** \n\n' +
        '### 📦 Entregas\n- [ ] Etapa 1\n- [ ] Etapa 2\n- [ ] Etapa 3\n\n' +
        '### ⚠️ Riscos / Observações\n- \n',
    },
    {
      id: 'diario',
      nome: '🗓️ Diário Rápido',
      desc: 'Prioridades do dia, registro e aprendizado',
      corpo: () =>
        '## 🗓️ ' + dataHoje() + '\n\n' +
        '### 🎯 3 Prioridades de Hoje\n- [ ] \n- [ ] \n- [ ] \n\n' +
        '### 💡 Notas & Aprendizados\n- \n',
    },
  ];

  function lerCustom() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function salvarCustom(arr) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); } catch (e) {}
  }

  let modal = document.getElementById(MODAL_ID);
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card tpl-card">' +
      '<div class="tpl-head">' +
        '<h3>📋 Modelos de Notas</h3>' +
        '<button type="button" id="tpl-close" class="btn-ui">✕</button>' +
      '</div>' +
      '<div id="tpl-list" class="tpl-list"></div>' +
      '<div class="tpl-form">' +
        '<strong style="font-size:0.82rem;">＋ Salvar novo modelo personalizado</strong>' +
        '<input id="tpl-new-nome" type="text" placeholder="Nome do modelo (ex.: Ficha de Leitura)" />' +
        '<textarea id="tpl-new-corpo" rows="3" placeholder="Texto em Markdown (use {{data}} para inserir a data de hoje)"></textarea>' +
        '<button type="button" id="tpl-add" class="btn-primary">💾 Salvar modelo</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const listEl = modal.querySelector('#tpl-list');
  const nomeInp = modal.querySelector('#tpl-new-nome');
  const corpoInp = modal.querySelector('#tpl-new-corpo');

  function inserirTexto(txt) {
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote(txt);
      modal.hidden = true;
    }
  }

  function renderLista() {
    listEl.innerHTML = '';
    const custom = lerCustom();

    for (const m of MODELOS_PADRAO) {
      const row = document.createElement('div');
      row.className = 'tpl-item';
      const info = document.createElement('div');
      info.className = 'tpl-item-info';
      const st = document.createElement('strong');
      st.textContent = m.nome;
      const sm = document.createElement('small');
      sm.textContent = m.desc;
      info.append(st, sm);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-sec';
      btn.textContent = '📎 Inserir';
      btn.onclick = () => inserirTexto(m.corpo());

      row.append(info, btn);
      listEl.appendChild(row);
    }

    for (const c of custom) {
      const row = document.createElement('div');
      row.className = 'tpl-item';
      const info = document.createElement('div');
      info.className = 'tpl-item-info';
      const st = document.createElement('strong');
      st.textContent = '⭐ ' + c.nome;
      const sm = document.createElement('small');
      sm.textContent = 'Modelo personalizado';
      info.append(st, sm);

      const boxBtns = document.createElement('div');
      boxBtns.style.cssText = 'display:flex; gap:4px;';

      const btnIns = document.createElement('button');
      btnIns.type = 'button';
      btnIns.className = 'btn-sec';
      btnIns.textContent = '📎 Inserir';
      btnIns.onclick = () => inserirTexto(String(c.corpo || '').replace(/\{\{data\}\}/gi, dataHoje()));

      const btnDel = document.createElement('button');
      btnDel.type = 'button';
      btnDel.className = 'btn-ui';
      btnDel.title = 'Excluir modelo';
      btnDel.textContent = '🗑';
      btnDel.onclick = () => {
        const atual = lerCustom().filter((x) => x.id !== c.id);
        salvarCustom(atual);
        renderLista();
      };

      boxBtns.append(btnIns, btnDel);
      row.append(info, boxBtns);
      listEl.appendChild(row);
    }
  }

  modal.querySelector('#tpl-add').onclick = () => {
    const nome = nomeInp.value.trim();
    const corpo = corpoInp.value;
    if (!nome || !corpo.trim()) {
      SEI.notify('⚠️ Preencha o nome e o texto do modelo.');
      return;
    }
    const lista = lerCustom();
    lista.unshift({ id: 'tpl_' + Date.now(), nome, corpo });
    salvarCustom(lista);
    nomeInp.value = '';
    corpoInp.value = '';
    renderLista();
    SEI.notify('✓ Modelo "' + nome + '" salvo!');
  };

  modal.querySelector('#tpl-close').onclick = () => { modal.hidden = true; };
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });

  const onKey = (e) => {
    if (!modal.hidden && e.key === 'Escape') { e.stopPropagation(); modal.hidden = true; }
  };
  document.addEventListener('keydown', onKey);

  renderLista();

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'modelos-notas',
      icon: '📋',
      label: 'Modelos de Notas',
      onClick: () => {
        renderLista();
        modal.hidden = !modal.hidden;
      },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      document.removeEventListener('keydown', onKey);
      if (modal.parentNode) modal.remove();
      const s = document.getElementById(STYLE_ID);
      if (s) s.remove();
    });
  }
})();
