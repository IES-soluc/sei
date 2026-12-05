// @nome: Financeira e Conversor
// @versao: 1.1
// @icone: 💰
// @categoria: Utilitários
// @descricao: Juros compostos, parcelamento (Tabela Price), regra de três/porcentagem e conversor de medidas (incluindo hectares, alqueires e arrobas) com layout responsivo mobile e inserção na nota.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-fin-modal';
  const STYLE_ID = 'sei-plg-fin-style';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .fin-card { max-width: 440px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; overflow-x: hidden; }',
    '#' + MODAL_ID + ' .cfg-group { min-width: 0; overflow: hidden; }',
    '#' + MODAL_ID + ' .field { min-width: 0; }',
    '#' + MODAL_ID + ' .field label { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
    '#' + MODAL_ID + ' input, #' + MODAL_ID + ' select { width: 100%; min-width: 0; max-width: 100%; box-sizing: border-box; }',
    '.fin-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.fin-head h3 { margin: 0; font-size: 0.96rem; }',
    '.fin-tabs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; }',
    '.fin-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.74rem; }',
    '.fin-grid2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; min-width: 0; }',
    '.fin-conv-row { display: flex; align-items: flex-end; gap: 6px; min-width: 0; }',
    '.fin-conv-row .field { flex: 1; }',
    '.fin-res { background: var(--bg); border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 10px; padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; font-size: 0.84rem; word-break: break-word; }',
    '.fin-res strong { font-size: 1.08rem; color: var(--accent); }',
    '@media (max-width: 480px) { .fin-tabs { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }',
    '@media (max-width: 340px) { .fin-grid2 { grid-template-columns: minmax(0, 1fr); } }'
  ].join('\n');
  document.head.appendChild(st);

  const fmtBRL = (v) => (Number.isFinite(v) ? v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '—');
  const fmtNum = (v, dec = 4) => (Number.isFinite(v) ? Number(v.toFixed(dec)).toLocaleString('pt-BR', { maximumFractionDigits: dec }) : '—');

  const UNIDADES = {
    comprimento: {
      nome: 'Comprimento',
      itens: [
        { id: 'mm', nome: 'Milímetro (mm)', fator: 0.001 },
        { id: 'cm', nome: 'Centímetro (cm)', fator: 0.01 },
        { id: 'm',  nome: 'Metro (m)', fator: 1 },
        { id: 'km', nome: 'Quilômetro (km)', fator: 1000 },
        { id: 'pol', nome: 'Polegada (in)', fator: 0.0254 },
        { id: 'ft', nome: 'Pé (ft)', fator: 0.3048 },
        { id: 'mi', nome: 'Milha (mi)', fator: 1609.344 },
      ],
    },
    massa: {
      nome: 'Massa / Peso',
      itens: [
        { id: 'mg', nome: 'Miligrama (mg)', fator: 0.000001 },
        { id: 'g',  nome: 'Grama (g)', fator: 0.001 },
        { id: 'kg', nome: 'Quilograma (kg)', fator: 1 },
        { id: 'arr', nome: 'Arroba (@ 15 kg)', fator: 15 },
        { id: 'sc60', nome: 'Saca (60 kg)', fator: 60 },
        { id: 't',  nome: 'Tonelada (t)', fator: 1000 },
        { id: 'lb', nome: 'Libra (lb)', fator: 0.45359237 },
      ],
    },
    area: {
      nome: 'Área (Urbana e Rural)',
      itens: [
        { id: 'm2', nome: 'Metro quadrado (m²)', fator: 1 },
        { id: 'tar', nome: 'Tarefa baiana (4.356 m²)', fator: 4356 },
        { id: 'ha', nome: 'Hectare (ha)', fator: 10000 },
        { id: 'alq_sp', nome: 'Alqueire Paulista (2,42 ha)', fator: 24200 },
        { id: 'alq_mg', nome: 'Alqueire Mineiro (4,84 ha)', fator: 48400 },
        { id: 'alq_ba', nome: 'Alqueire Baiano (9,68 ha)', fator: 96800 },
        { id: 'km2', nome: 'Quilômetro quadrado (km²)', fator: 1000000 },
      ],
    },
    volume: {
      nome: 'Volume',
      itens: [
        { id: 'ml', nome: 'Mililitro (mL)', fator: 0.001 },
        { id: 'l',  nome: 'Litro (L)', fator: 1 },
        { id: 'm3', nome: 'Metro cúbico (m³)', fator: 1000 },
      ],
    },
  };

  let aba = 'juros';
  let ultimoMd = '';

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card fin-card">',
    '  <div class="fin-head">',
    '    <h3>💰 Financeira e Conversor</h3>',
    '    <button type="button" class="btn-ui" id="fin-fechar">✕</button>',
    '  </div>',
    '  <div class="fin-tabs">',
    '    <button type="button" class="chip ativo" data-ftab="juros">📈 Juros</button>',
    '    <button type="button" class="chip" data-ftab="price">🏦 Parcelas</button>',
    '    <button type="button" class="chip" data-ftab="regra3">📐 Regra 3</button>',
    '    <button type="button" class="chip" data-ftab="conv">📏 Medidas</button>',
    '  </div>',
    '  <div id="fin-pane-juros" class="cfg-group">',
    '    <div class="fin-grid2">',
    '      <div class="field"><label for="fj-cap">Valor inicial (R$)</label><input id="fj-cap" type="number" step="any" value="1000" /></div>',
    '      <div class="field"><label for="fj-ap">Aporte mensal (R$)</label><input id="fj-ap" type="number" step="any" value="200" /></div>',
    '    </div>',
    '    <div class="fin-grid2">',
    '      <div class="field"><label for="fj-taxa">Taxa (%)</label><input id="fj-taxa" type="number" step="any" value="1" /></div>',
    '      <div class="field"><label for="fj-tper">Período</label><select id="fj-tper"><option value="m">% ao mês</option><option value="a">% ao ano</option></select></div>',
    '    </div>',
    '    <div class="fin-grid2">',
    '      <div class="field"><label for="fj-prazo">Prazo</label><input id="fj-prazo" type="number" step="1" value="24" /></div>',
    '      <div class="field"><label for="fj-pper">Unidade</label><select id="fj-pper"><option value="m">Meses</option><option value="a">Anos</option></select></div>',
    '    </div>',
    '  </div>',
    '  <div id="fin-pane-price" class="cfg-group" hidden>',
    '    <div class="field"><label for="fp-val">Valor financiado (R$)</label><input id="fp-val" type="number" step="any" value="10000" /></div>',
    '    <div class="fin-grid2">',
    '      <div class="field"><label for="fp-taxa">Taxa (%)</label><input id="fp-taxa" type="number" step="any" value="1.5" /></div>',
    '      <div class="field"><label for="fp-tper">Período</label><select id="fp-tper"><option value="m">% ao mês</option><option value="a">% ao ano</option></select></div>',
    '    </div>',
    '    <div class="field"><label for="fp-n">Número de parcelas (meses)</label><input id="fp-n" type="number" step="1" min="1" value="12" /></div>',
    '  </div>',
    '  <div id="fin-pane-regra3" class="cfg-group" hidden>',
    '    <div class="fin-grid2">',
    '      <div class="field"><label for="fr-a">A (referência)</label><input id="fr-a" type="number" step="any" value="100" /></div>',
    '      <div class="field"><label for="fr-b">B (equivale a)</label><input id="fr-b" type="number" step="any" value="250" /></div>',
    '    </div>',
    '    <div class="fin-grid2">',
    '      <div class="field"><label for="fr-c">C (novo valor)</label><input id="fr-c" type="number" step="any" value="35" /></div>',
    '      <div class="field"><label for="fr-tipo">Proporção</label><select id="fr-tipo"><option value="direta">Direta</option><option value="inversa">Inversa</option></select></div>',
    '    </div>',
    '  </div>',
    '  <div id="fin-pane-conv" class="cfg-group" hidden>',
    '    <div class="fin-grid2">',
    '      <div class="field"><label for="fc-cat">Grandeza</label><select id="fc-cat"></select></div>',
    '      <div class="field"><label for="fc-val">Valor</label><input id="fc-val" type="number" step="any" value="1" /></div>',
    '    </div>',
    '    <div class="field"><label for="fc-de">De</label><select id="fc-de"></select></div>',
    '    <div class="fin-conv-row">',
    '      <div class="field"><label for="fc-para">Para</label><select id="fc-para"></select></div>',
    '      <button type="button" id="fc-inverter" class="btn-sec" title="Inverter unidades">⇅</button>',
    '    </div>',
    '  </div>',
    '  <div id="fin-res" class="fin-res"></div>',
    '  <div class="modal-foot">',
    '    <button type="button" id="fin-inserir" class="btn-primary">＋ Inserir demonstrativo na nota</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const catSel = modal.querySelector('#fc-cat');
  Object.keys(UNIDADES).forEach((k) => {
    const opt = document.createElement('option');
    opt.value = k;
    opt.textContent = UNIDADES[k].nome;
    catSel.appendChild(opt);
  });
  catSel.value = 'area';

  function popularUnidades() {
    const grp = UNIDADES[catSel.value] || UNIDADES.comprimento;
    const sDe = modal.querySelector('#fc-de');
    const sPara = modal.querySelector('#fc-para');
    sDe.innerHTML = ''; sPara.innerHTML = '';
    grp.itens.forEach((u) => {
      const o1 = document.createElement('option'); o1.value = u.id; o1.textContent = u.nome;
      const o2 = document.createElement('option'); o2.value = u.id; o2.textContent = u.nome;
      sDe.appendChild(o1); sPara.appendChild(o2);
    });
    if (grp.itens.length > 2) { sDe.selectedIndex = 2; sPara.selectedIndex = 0; }
    calcular();
  }

  function calcular() {
    const res = modal.querySelector('#fin-res');
    if (aba === 'juros') {
      const cap = Number(modal.querySelector('#fj-cap').value) || 0;
      const ap = Number(modal.querySelector('#fj-ap').value) || 0;
      const tBruta = (Number(modal.querySelector('#fj-taxa').value) || 0) / 100;
      const i = modal.querySelector('#fj-tper').value === 'a' ? Math.pow(1 + tBruta, 1 / 12) - 1 : tBruta;
      const n = Math.max(0, Math.round((Number(modal.querySelector('#fj-prazo').value) || 0) * (modal.querySelector('#fj-pper').value === 'a' ? 12 : 1)));
      const mont = i === 0 ? cap + ap * n : cap * Math.pow(1 + i, n) + ap * ((Math.pow(1 + i, n) - 1) / i);
      const inv = cap + ap * n;
      const juros = mont - inv;
      res.innerHTML =
        '<span>Montante final (' + n + ' meses):</span><strong>' + fmtBRL(mont) + '</strong>' +
        '<span>Total investido: ' + fmtBRL(inv) + ' · Juros: ' + fmtBRL(juros) + '</span>';
      ultimoMd =
        '### 📈 Simulação de Juros Compostos\n' +
        '- **Capital inicial:** ' + fmtBRL(cap) + ' | **Aporte mensal:** ' + fmtBRL(ap) + '\n' +
        '- **Taxa:** ' + (tBruta * 100).toFixed(2) + '% ' + (modal.querySelector('#fj-tper').value === 'a' ? 'a.a.' : 'a.m.') + ' | **Prazo:** ' + n + ' meses\n' +
        '- **Total investido:** ' + fmtBRL(inv) + ' | **Juros ganhos:** ' + fmtBRL(juros) + '\n' +
        '- **Montante final:** **' + fmtBRL(mont) + '**';
    } else if (aba === 'price') {
      const pv = Number(modal.querySelector('#fp-val').value) || 0;
      const tBruta = (Number(modal.querySelector('#fp-taxa').value) || 0) / 100;
      const i = modal.querySelector('#fp-tper').value === 'a' ? Math.pow(1 + tBruta, 1 / 12) - 1 : tBruta;
      const n = Math.max(1, Math.round(Number(modal.querySelector('#fp-n').value) || 1));
      const pmt = i === 0 ? pv / n : pv * (i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
      const tot = pmt * n;
      const jur = tot - pv;
      res.innerHTML =
        '<span>Parcela mensal (' + n + 'x):</span><strong>' + fmtBRL(pmt) + '</strong>' +
        '<span>Total pago: ' + fmtBRL(tot) + ' · Juros totais: ' + fmtBRL(jur) + '</span>';
      ultimoMd =
        '### 🏦 Simulação de Parcelamento (Price)\n' +
        '- **Valor financiado:** ' + fmtBRL(pv) + ' em **' + n + 'x** (' + (tBruta * 100).toFixed(2) + '% ' + (modal.querySelector('#fp-tper').value === 'a' ? 'a.a.' : 'a.m.') + ')\n' +
        '- **Parcela mensal:** **' + fmtBRL(pmt) + '**\n' +
        '- **Total pago:** ' + fmtBRL(tot) + ' (**Juros:** ' + fmtBRL(jur) + ')';
    } else if (aba === 'regra3') {
      const a = Number(modal.querySelector('#fr-a').value) || 0;
      const b = Number(modal.querySelector('#fr-b').value) || 0;
      const c = Number(modal.querySelector('#fr-c').value) || 0;
      const inv = modal.querySelector('#fr-tipo').value === 'inversa';
      const x = inv ? (c !== 0 ? (a * b) / c : NaN) : (a !== 0 ? (b * c) / a : NaN);
      const pct = a !== 0 ? ((c - a) / a) * 100 : NaN;
      res.innerHTML =
        '<span>Resultado (X):</span><strong>' + fmtNum(x, 4) + '</strong>' +
        '<span>Variação de A para C: ' + (Number.isFinite(pct) ? (pct >= 0 ? '+' : '') + fmtNum(pct, 2) + '%' : '—') + '</span>';
      ultimoMd =
        '### 📐 Regra de Três (' + (inv ? 'Inversa' : 'Direta') + ')\n' +
        '- ' + fmtNum(a) + ' está para ' + fmtNum(b) + ', assim como ' + fmtNum(c) + ' está para **' + fmtNum(x) + '**';
    } else {
      const grp = UNIDADES[catSel.value] || UNIDADES.comprimento;
      const val = Number(modal.querySelector('#fc-val').value) || 0;
      const uDe = grp.itens.find((u) => u.id === modal.querySelector('#fc-de').value) || grp.itens[0];
      const uPara = grp.itens.find((u) => u.id === modal.querySelector('#fc-para').value) || grp.itens[0];
      const out = (val * uDe.fator) / uPara.fator;
      res.innerHTML =
        '<span>' + fmtNum(val) + ' ' + uDe.nome + ' =</span>' +
        '<strong>' + fmtNum(out, 6) + ' ' + uPara.nome + '</strong>';
      ultimoMd = '- **Conversão:** ' + fmtNum(val) + ' ' + uDe.nome + ' = **' + fmtNum(out, 6) + ' ' + uPara.nome + '**';
    }
  }

  function trocarAba(nova) {
    aba = nova;
    modal.querySelectorAll('[data-ftab]').forEach((b) => b.classList.toggle('ativo', b.dataset.ftab === aba));
    ['juros', 'price', 'regra3', 'conv'].forEach((k) => {
      modal.querySelector('#fin-pane-' + k).hidden = k !== aba;
    });
    calcular();
  }

  modal.querySelector('#fin-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('[data-ftab]').forEach((b) => { b.onclick = () => trocarAba(b.dataset.ftab); });
  catSel.onchange = popularUnidades;
  modal.querySelector('#fc-inverter').onclick = () => {
    const sDe = modal.querySelector('#fc-de');
    const sPara = modal.querySelector('#fc-para');
    const tmp = sDe.value;
    sDe.value = sPara.value;
    sPara.value = tmp;
    calcular();
  };
  modal.querySelectorAll('input, select').forEach((el) => {
    if (el !== catSel) el.addEventListener('input', calcular);
  });
  modal.querySelector('#fin-inserir').onclick = () => {
    if (ultimoMd && typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n' + ultimoMd + '\n');
      modal.hidden = true;
    }
  };

  popularUnidades();
  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'calculadora-financeira',
      icon: '💰',
      label: 'Financeira e Conversor',
      onClick: () => { calcular(); modal.hidden = false; },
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
