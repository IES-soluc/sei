// @nome: Orçamento e Recibo
// @versao: 1.0
// @icone: 🧾
// @categoria: Dados
// @descricao: Monte orçamentos ou recibos de pagamento com itens, quantidades, desconto e dados do emissor salvos localmente, prontos para inserir na nota ou exportar em PDF.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-orc-modal';
  const STYLE_ID = 'sei-plg-orc-style';
  const STORAGE_KEY = 'sei:plg:orcrec:v1';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .orc-card { max-width: 540px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .field { min-width: 0; }',
    '#' + MODAL_ID + ' input, #' + MODAL_ID + ' select, #' + MODAL_ID + ' textarea { width: 100%; min-width: 0; box-sizing: border-box; }',
    '.orc-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.orc-head h3 { margin: 0; font-size: 0.96rem; }',
    '.orc-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; flex-shrink: 0; }',
    '.orc-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.76rem; }',
    '.orc-body { flex: 1; min-height: 220px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 8px; padding-right: 2px; }',
    '.orc-grid2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; min-width: 0; }',
    '.orc-grid3 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr); gap: 7px; min-width: 0; }',
    '.orc-item { flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 8px; background: var(--bg); }',
    '.orc-item-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }',
    '.orc-item-info strong { font-size: 0.84rem; word-break: break-word; }',
    '.orc-item-info small { font-size: 0.73rem; color: var(--muted); }',
    '.orc-tot-box { flex-shrink: 0; background: var(--bg); border: 1px solid var(--border); border-left: 3px solid var(--ok); border-radius: 9px; padding: 9px 11px; display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }',
    '.orc-tot-box strong { font-size: 1.05rem; color: var(--accent); }',
    '.orc-prev { background: var(--bg); border: 1px solid var(--border); border-radius: 9px; padding: 10px 12px; font-size: 0.8rem; white-space: pre-wrap; line-height: 1.45; font-family: ui-monospace, Consolas, monospace; }',
    '.orc-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; flex-shrink: 0; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  const fmtBRL = (v) => (Number.isFinite(v) ? v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : 'R$ 0,00');

  function carregarEstado() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        tipo: raw.tipo === 'recibo' ? 'recibo' : 'orcamento',
        numero: raw.numero || '001',
        emissor: raw.emissor || '',
        emissorDoc: raw.emissorDoc || '',
        emissorContato: raw.emissorContato || '',
        cliente: raw.cliente || '',
        clienteDoc: raw.clienteDoc || '',
        descontoTipo: raw.descontoTipo === 'pct' ? 'pct' : 'brl',
        descontoVal: Number(raw.descontoVal) || 0,
        obs: raw.obs || 'Validade da proposta: 7 dias.',
        itens: Array.isArray(raw.itens) ? raw.itens : [
          { id: 'i1', desc: 'Consultoria / Serviço', qtd: 1, unit: 250 },
        ],
      };
    } catch (e) {
      return {
        tipo: 'orcamento', numero: '001', emissor: '', emissorDoc: '', emissorContato: '',
        cliente: '', clienteDoc: '', descontoTipo: 'brl', descontoVal: 0,
        obs: 'Validade da proposta: 7 dias.', itens: [],
      };
    }
  }

  let dados = carregarEstado();
  let aba = 'itens';

  function salvarEstado() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(dados)); } catch (e) {}
  }

  function calcularTotais() {
    const subtotal = dados.itens.reduce((acc, it) => acc + (Number(it.qtd) || 0) * (Number(it.unit) || 0), 0);
    const dv = Math.max(0, Number(dados.descontoVal) || 0);
    const desconto = dados.descontoTipo === 'pct' ? subtotal * (Math.min(100, dv) / 100) : Math.min(subtotal, dv);
    const total = Math.max(0, subtotal - desconto);
    return { subtotal, desconto, total };
  }

  function gerarMarkdownDocumento() {
    const { subtotal, desconto, total } = calcularTotais();
    const hoje = new Date().toLocaleDateString('pt-BR');
    const ehRecibo = dados.tipo === 'recibo';
    const titulo = (ehRecibo ? '🧾 RECIBO DE PAGAMENTO' : '🧾 ORÇAMENTO') + (dados.numero ? (' Nº ' + dados.numero) : '');

    const linhas = ['# ' + titulo, '', '**Data:** ' + hoje];
    if (dados.emissor) linhas.push('**Emissor:** ' + dados.emissor + (dados.emissorDoc ? (' · CPF/CNPJ: ' + dados.emissorDoc) : ''));
    if (dados.emissorContato) linhas.push('**Contato / PIX:** ' + dados.emissorContato);
    if (dados.cliente) linhas.push('**Cliente:** ' + dados.cliente + (dados.clienteDoc ? (' · CPF/CNPJ: ' + dados.clienteDoc) : ''));

    if (ehRecibo) {
      linhas.push(
        '',
        '> Declaro ter recebido de **' + (dados.cliente || '____________________') + '** a importância de **' + fmtBRL(total) + '** referente aos itens/serviços discriminados abaixo.'
      );
    }

    linhas.push('', '| Item / Descrição | Qtd | Valor Unit. | Subtotal |', '| :--- | :---: | :---: | :---: |');
    for (const it of dados.itens) {
      const desc = String(it.desc || 'Item').replace(/\|/g, '/');
      const sub = (Number(it.qtd) || 0) * (Number(it.unit) || 0);
      linhas.push('| ' + desc + ' | ' + it.qtd + ' | ' + fmtBRL(Number(it.unit) || 0) + ' | ' + fmtBRL(sub) + ' |');
    }

    linhas.push('');
    if (desconto > 0) {
      linhas.push('- **Subtotal:** ' + fmtBRL(subtotal));
      linhas.push('- **Desconto:** − ' + fmtBRL(desconto) + (dados.descontoTipo === 'pct' ? (' (' + dados.descontoVal + '%)') : ''));
    }
    linhas.push('- **TOTAL:** **' + fmtBRL(total) + '**');

    if (dados.obs && dados.obs.trim()) {
      linhas.push('', '**Observações:** ' + dados.obs.trim());
    }
    if (ehRecibo) {
      linhas.push('', '---', '', 'Assinatura: ______________________________________  ', (dados.emissor || 'Emissor'));
    }
    return linhas.join('\n');
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card orc-card">',
    '  <div class="orc-head">',
    '    <h3>🧾 Orçamento e Recibo</h3>',
    '    <button type="button" class="btn-ui" id="orc-fechar">✕</button>',
    '  </div>',
    '  <div class="orc-tabs">',
    '    <button type="button" class="chip ativo" data-otab="itens" id="orc-tab-itens">📋 Itens (0)</button>',
    '    <button type="button" class="chip" data-otab="dados">👤 Dados</button>',
    '    <button type="button" class="chip" data-otab="previa">👁 Prévia</button>',
    '  </div>',
    '  <div id="orc-pane-itens" class="orc-body">',
    '    <div class="cfg-group">',
    '      <div class="field"><label for="orc-i-desc">Descrição do item ou serviço</label><input id="orc-i-desc" type="text" placeholder="Ex.: Manutenção preventiva" /></div>',
    '      <div class="orc-grid3">',
    '        <div class="field"><label for="orc-i-qtd">Qtd</label><input id="orc-i-qtd" type="number" step="any" min="0.01" value="1" /></div>',
    '        <div class="field"><label for="orc-i-unit">Unitário (R$)</label><input id="orc-i-unit" type="number" step="any" min="0" value="0" /></div>',
    '        <div class="field" style="justify-content:flex-end;"><button type="button" id="orc-add-item" class="btn-primary">＋ Item</button></div>',
    '      </div>',
    '    </div>',
    '    <div id="orc-itens-list" style="display:flex; flex-direction:column; gap:6px;"></div>',
    '    <div class="orc-grid2">',
    '      <div class="field"><label for="orc-desc-val">Desconto</label><input id="orc-desc-val" type="number" step="any" min="0" value="0" /></div>',
    '      <div class="field"><label for="orc-desc-tipo">Tipo desconto</label><select id="orc-desc-tipo"><option value="brl">R$ (Reais)</option><option value="pct">% (Percentual)</option></select></div>',
    '    </div>',
    '  </div>',
    '  <div id="orc-pane-dados" class="orc-body" hidden>',
    '    <div class="orc-grid2">',
    '      <div class="field"><label for="orc-tipo">Documento</label><select id="orc-tipo"><option value="orcamento">Orçamento</option><option value="recibo">Recibo de Pagamento</option></select></div>',
    '      <div class="field"><label for="orc-num">Número</label><input id="orc-num" type="text" placeholder="001" /></div>',
    '    </div>',
    '    <div class="cfg-group">',
    '      <strong style="font-size:0.82rem;">Seus dados (salvos neste aparelho)</strong>',
    '      <div class="field"><label for="orc-emissor">Nome / Empresa</label><input id="orc-emissor" type="text" placeholder="Sua empresa ou nome" /></div>',
    '      <div class="orc-grid2">',
    '        <div class="field"><label for="orc-edoc">CPF / CNPJ</label><input id="orc-edoc" type="text" placeholder="Opcional" /></div>',
    '        <div class="field"><label for="orc-econt">WhatsApp / PIX</label><input id="orc-econt" type="text" placeholder="Opcional" /></div>',
    '      </div>',
    '    </div>',
    '    <div class="cfg-group">',
    '      <strong style="font-size:0.82rem;">Cliente</strong>',
    '      <div class="orc-grid2">',
    '        <div class="field"><label for="orc-cli">Nome do cliente</label><input id="orc-cli" type="text" placeholder="Nome / Empresa" /></div>',
    '        <div class="field"><label for="orc-cdoc">CPF / CNPJ</label><input id="orc-cdoc" type="text" placeholder="Opcional" /></div>',
    '      </div>',
    '      <div class="field"><label for="orc-obs">Observações / Prazo</label><textarea id="orc-obs" rows="2"></textarea></div>',
    '    </div>',
    '  </div>',
    '  <div id="orc-pane-previa" class="orc-body" hidden>',
    '    <div id="orc-prev" class="orc-prev"></div>',
    '  </div>',
    '  <div class="orc-tot-box">',
    '    <small id="orc-tot-sub" style="color:var(--muted);"></small>',
    '    <strong id="orc-tot-val">R$ 0,00</strong>',
    '  </div>',
    '  <div class="orc-foot">',
    '    <button type="button" id="orc-inserir" class="btn-sec">＋ Inserir na nota</button>',
    '    <button type="button" id="orc-nova-nota" class="btn-primary">📄 Criar nova nota</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function preencherCamposDados() {
    modal.querySelector('#orc-tipo').value = dados.tipo;
    modal.querySelector('#orc-num').value = dados.numero;
    modal.querySelector('#orc-emissor').value = dados.emissor;
    modal.querySelector('#orc-edoc').value = dados.emissorDoc;
    modal.querySelector('#orc-econt').value = dados.emissorContato;
    modal.querySelector('#orc-cli').value = dados.cliente;
    modal.querySelector('#orc-cdoc').value = dados.clienteDoc;
    modal.querySelector('#orc-obs').value = dados.obs;
    modal.querySelector('#orc-desc-val').value = String(dados.descontoVal || 0);
    modal.querySelector('#orc-desc-tipo').value = dados.descontoTipo;
  }

  function render() {
    modal.querySelector('#orc-tab-itens').textContent = '📋 Itens (' + dados.itens.length + ')';
    const list = modal.querySelector('#orc-itens-list');
    list.innerHTML = '';

    if (!dados.itens.length) {
      list.innerHTML = '<small style="color:var(--muted); text-align:center; padding:10px;">Adicione itens ou serviços acima.</small>';
    } else {
      dados.itens.forEach((it, idx) => {
        const sub = (Number(it.qtd) || 0) * (Number(it.unit) || 0);
        const row = document.createElement('div');
        row.className = 'orc-item';
        const info = document.createElement('div');
        info.className = 'orc-item-info';
        const t = document.createElement('strong');
        t.textContent = it.desc;
        const sm = document.createElement('small');
        sm.textContent = it.qtd + ' × ' + fmtBRL(Number(it.unit) || 0) + ' = ' + fmtBRL(sub);
        info.append(t, sm);

        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn-mini del';
        del.style.opacity = '1';
        del.textContent = '🗑';
        del.onclick = () => { dados.itens.splice(idx, 1); salvarEstado(); render(); };

        row.append(info, del);
        list.appendChild(row);
      });
    }

    const { subtotal, desconto, total } = calcularTotais();
    modal.querySelector('#orc-tot-sub').textContent =
      (dados.tipo === 'recibo' ? 'Recibo' : 'Orçamento') +
      ' · Sub: ' + fmtBRL(subtotal) +
      (desconto > 0 ? (' · Desc: −' + fmtBRL(desconto)) : '');
    modal.querySelector('#orc-tot-val').textContent = fmtBRL(total);

    if (aba === 'previa') {
      modal.querySelector('#orc-prev').textContent = gerarMarkdownDocumento();
    }
  }

  function trocarAba(nova) {
    aba = nova;
    modal.querySelectorAll('[data-otab]').forEach((b) => b.classList.toggle('ativo', b.dataset.otab === aba));
    modal.querySelector('#orc-pane-itens').hidden = aba !== 'itens';
    modal.querySelector('#orc-pane-dados').hidden = aba !== 'dados';
    modal.querySelector('#orc-pane-previa').hidden = aba !== 'previa';
    if (aba === 'previa') modal.querySelector('#orc-prev').textContent = gerarMarkdownDocumento();
  }

  function bindCampo(selId, key, ehNum) {
    const el = modal.querySelector('#' + selId);
    el.addEventListener('input', () => {
      dados[key] = ehNum ? (Number(el.value) || 0) : el.value;
      salvarEstado();
      render();
    });
  }
  bindCampo('orc-tipo', 'tipo', false);
  bindCampo('orc-num', 'numero', false);
  bindCampo('orc-emissor', 'emissor', false);
  bindCampo('orc-edoc', 'emissorDoc', false);
  bindCampo('orc-econt', 'emissorContato', false);
  bindCampo('orc-cli', 'cliente', false);
  bindCampo('orc-cdoc', 'clienteDoc', false);
  bindCampo('orc-obs', 'obs', false);
  bindCampo('orc-desc-val', 'descontoVal', true);
  bindCampo('orc-desc-tipo', 'descontoTipo', false);

  modal.querySelector('#orc-add-item').onclick = () => {
    const desc = modal.querySelector('#orc-i-desc').value.trim();
    const qtd = Number(modal.querySelector('#orc-i-qtd').value) || 1;
    const unit = Number(modal.querySelector('#orc-i-unit').value) || 0;
    if (!desc) { SEI.notify('⚠️ Informe a descrição do item'); return; }
    dados.itens.push({ id: 'i' + Date.now().toString(36), desc, qtd, unit });
    modal.querySelector('#orc-i-desc').value = '';
    modal.querySelector('#orc-i-qtd').value = '1';
    modal.querySelector('#orc-i-unit').value = '0';
    salvarEstado();
    render();
  };

  modal.querySelector('#orc-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('[data-otab]').forEach((b) => { b.onclick = () => trocarAba(b.dataset.otab); });

  modal.querySelector('#orc-inserir').onclick = () => {
    if (!dados.itens.length) { SEI.notify('⚠️ Adicione ao menos um item'); return; }
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n' + gerarMarkdownDocumento() + '\n');
      modal.hidden = true;
    }
  };

  modal.querySelector('#orc-nova-nota').onclick = async () => {
    if (!dados.itens.length) { SEI.notify('⚠️ Adicione ao menos um item'); return; }
    if (typeof SEI.createNote === 'function') {
      const pref = dados.tipo === 'recibo' ? 'Recibo' : 'Orçamento';
      const tit = pref + (dados.numero ? (' #' + dados.numero) : '') + (dados.cliente ? (' — ' + dados.cliente) : '');
      await SEI.createNote({
        title: tit.slice(0, 75),
        content: gerarMarkdownDocumento(),
        tags: [dados.tipo, 'financeiro'],
        open: true,
      });
      modal.hidden = true;
      SEI.notify('🧾 ' + pref + ' salvo em nova nota (pronto para Exportar PDF)!');
    }
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'orcamento-recibo',
      icon: '🧾',
      label: 'Orçamento e Recibo',
      onClick: () => { preencherCamposDados(); render(); trocarAba('itens'); modal.hidden = false; },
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
