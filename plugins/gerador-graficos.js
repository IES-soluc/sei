// @nome: Gerador de Gráficos
// @versao: 1.0
// @icone: 📊
// @categoria: Visualização
// @descricao: Cria gráficos de Barras, Linha ou Pizza/Rosca 100% offline em Canvas (importando tabelas Markdown da nota aberta ou digitando dados) para baixar PNG ou inserir na nota.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-chart-modal';
  const STYLE_ID = 'sei-plg-chart-style';
  const STORAGE_KEY = 'sei:plg:graficos:v1';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .ch-card { max-width: 560px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .field { min-width: 0; }',
    '#' + MODAL_ID + ' input, #' + MODAL_ID + ' select { width: 100%; min-width: 0; box-sizing: border-box; }',
    '.ch-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.ch-head h3 { margin: 0; font-size: 0.96rem; }',
    '.ch-tabs { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6px; flex-shrink: 0; }',
    '.ch-tabs .chip { text-align: center; padding: 6px 6px; font-size: 0.78rem; }',
    '.ch-body { flex: 1; min-height: 220px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.ch-grid2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; min-width: 0; }',
    '.ch-add-grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) auto; gap: 6px; align-items: end; min-width: 0; }',
    '.ch-row { flex-shrink: 0; display: flex; align-items: center; gap: 7px; padding: 7px 9px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg); }',
    '.ch-dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }',
    '.ch-row-lbl { flex: 1; min-width: 0; font-size: 0.83rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
    '.ch-row-val { font-family: ui-monospace, Consolas, monospace; font-size: 0.82rem; font-weight: 700; color: var(--accent); flex-shrink: 0; }',
    '.ch-stage { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 8px; display: flex; flex-direction: column; align-items: center; gap: 6px; }',
    '#ch-canvas { width: 100%; max-width: 520px; height: auto; border-radius: 8px; display: block; }',
    '.ch-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; flex-shrink: 0; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  const PALETA_BASE = ['#f97316', '#0ea5e9', '#10b981', '#8b5cf6', '#eab308', '#ec4899', '#14b8a6', '#ef4444'];

  function estadoPadrao() {
    return {
      titulo: 'Desempenho Mensal',
      tipo: 'barras', // 'barras' | 'linha' | 'pizza' | 'rosca'
      itens: [
        { label: 'Jan', val: 42 },
        { label: 'Fev', val: 58 },
        { label: 'Mar', val: 51 },
        { label: 'Abr', val: 76 },
      ],
    };
  }

  function carregar() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && Array.isArray(raw.itens)) return raw;
    } catch (e) {}
    return estadoPadrao();
  }

  let dados = carregar();
  let aba = 'grafico'; // 'grafico' | 'dados'

  function salvar() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(dados)); } catch (e) {}
  }

  function parsearNumeroBR(str) {
    let s = String(str || '').replace(/R\$|%|\s/g, '').trim();
    if (!s) return NaN;
    if (s.includes(',') && s.includes('.')) {
      if (s.lastIndexOf(',') > s.lastIndexOf('.')) s = s.replace(/\./g, '').replace(',', '.');
      else s = s.replace(/,/g, '');
    } else if (s.includes(',')) {
      s = s.replace(',', '.');
    }
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function importarTabelaDaNota() {
    const cmEl = document.querySelector('#editor-wrap .CodeMirror');
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const texto = cmEl && cmEl.CodeMirror ? cmEl.CodeMirror.getValue() : String((nota && nota.content) || '');
    const linhas = texto.split(/\r?\n/);
    const encontrados = [];

    for (let i = 0; i < linhas.length; i++) {
      const l = linhas[i].trim();
      if (!l.includes('|')) continue;
      if (/^\|?[\s:-]+\|[\s|:-]*$/.test(l)) continue;
      const cols = l.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.replace(/[*_`]/g, '').trim());
      if (cols.length < 2) continue;
      const lbl = cols[0];
      let num = NaN;
      for (let k = 1; k < cols.length; k++) {
        const cand = parsearNumeroBR(cols[k]);
        if (Number.isFinite(cand)) { num = cand; break; }
      }
      if (lbl && Number.isFinite(num)) {
        encontrados.push({ label: lbl.slice(0, 26), val: num });
      }
    }
    return encontrados;
  }

  function corItem(idx) {
    if (idx === 0) {
      const acc = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      if (acc) return acc;
    }
    return PALETA_BASE[idx % PALETA_BASE.length];
  }

  function fmtVal(v) {
    return Number(v).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card ch-card">',
    '  <div class="ch-head">',
    '    <h3>📊 Gerador de Gráficos</h3>',
    '    <button type="button" class="btn-ui" id="ch-fechar">✕</button>',
    '  </div>',
    '  <div class="ch-tabs">',
    '    <button type="button" class="chip ativo" data-chtab="grafico">📊 Gráfico</button>',
    '    <button type="button" class="chip" data-chtab="dados" id="ch-tab-dados">📋 Dados (0)</button>',
    '  </div>',
    '  <div id="ch-pane-grafico" class="ch-body">',
    '    <div class="ch-grid2">',
    '      <div class="field"><label for="ch-tit">Título do gráfico</label><input id="ch-tit" type="text" placeholder="Título..." /></div>',
    '      <div class="field"><label for="ch-tipo">Tipo</label><select id="ch-tipo"><option value="barras">📊 Barras</option><option value="linha">📈 Linha</option><option value="pizza">🥧 Pizza</option><option value="rosca">🍩 Rosca</option></select></div>',
    '    </div>',
    '    <div class="ch-stage">',
    '      <canvas id="ch-canvas" width="640" height="390"></canvas>',
    '    </div>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:space-between; align-items:center;">',
    '      <button type="button" id="ch-imp-nota" class="btn-sec">📥 Ler tabela da nota</button>',
    '      <button type="button" id="ch-ir-dados" class="btn-sec">✎ Editar valores</button>',
    '    </div>',
    '  </div>',
    '  <div id="ch-pane-dados" class="ch-body" hidden>',
    '    <div class="cfg-group">',
    '      <div class="ch-add-grid">',
    '        <div class="field"><label for="ch-lbl">Rótulo</label><input id="ch-lbl" type="text" placeholder="Ex.: Maio" /></div>',
    '        <div class="field"><label for="ch-val">Valor</label><input id="ch-val" type="number" step="any" placeholder="0" /></div>',
    '        <button type="button" id="ch-add" class="btn-primary">＋</button>',
    '      </div>',
    '    </div>',
    '    <div id="ch-list" style="display:flex; flex-direction:column; gap:5px;"></div>',
    '    <div style="display:flex; justify-content:flex-end;">',
    '      <button type="button" id="ch-limpar" class="btn-sec">🧹 Limpar todos</button>',
    '    </div>',
    '  </div>',
    '  <div class="ch-foot">',
    '    <button type="button" id="ch-png" class="btn-sec">⬇ Baixar PNG</button>',
    '    <button type="button" id="ch-inserir" class="btn-primary">🖼 Inserir imagem na nota</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#ch-canvas');
  const ctx = canvas.getContext('2d');

  function desenharGrafico() {
    const W = 640;
    const H = 390;
    canvas.width = W;
    canvas.height = H;

    const cs = getComputedStyle(document.documentElement);
    const panel = cs.getPropertyValue('--panel').trim() || '#181825';
    const textCol = cs.getPropertyValue('--text').trim() || '#cdd6f4';
    const muted = cs.getPropertyValue('--muted').trim() || '#9399b2';
    const border = cs.getPropertyValue('--border').trim() || '#313244';
    const accent = cs.getPropertyValue('--accent').trim() || '#f97316';

    ctx.fillStyle = panel;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = textCol;
    ctx.font = '700 18px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(String(dados.titulo || 'Gráfico').slice(0, 48), W / 2, 16);

    const itens = dados.itens || [];
    if (!itens.length) {
      ctx.fillStyle = muted;
      ctx.font = '500 14px system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText('Adicione valores na aba "Dados" ou leia uma tabela da nota.', W / 2, H / 2);
      return;
    }

    if (dados.tipo === 'pizza' || dados.tipo === 'rosca') {
      const positivos = itens.map((it, idx) => ({ label: it.label, val: Math.max(0, Number(it.val) || 0), cor: corItem(idx) }));
      const soma = positivos.reduce((acc, x) => acc + x.val, 0);
      if (soma <= 0) {
        ctx.fillStyle = muted;
        ctx.font = '500 14px system-ui, sans-serif';
        ctx.textBaseline = 'middle';
        ctx.fillText('Informe valores maiores que zero para Pizza/Rosca.', W / 2, H / 2);
        return;
      }

      const cx = 195;
      const cy = 212;
      const raio = 122;
      let ang = -Math.PI / 2;

      for (const p of positivos) {
        const fatia = (p.val / soma) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, raio, ang, ang + fatia);
        ctx.closePath();
        ctx.fillStyle = p.cor;
        ctx.fill();
        ctx.strokeStyle = panel;
        ctx.lineWidth = 2;
        ctx.stroke();
        ang += fatia;
      }

      if (dados.tipo === 'rosca') {
        ctx.beginPath();
        ctx.arc(cx, cy, raio * 0.54, 0, Math.PI * 2);
        ctx.fillStyle = panel;
        ctx.fill();
        ctx.fillStyle = textCol;
        ctx.font = '700 16px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(fmtVal(soma), cx, cy - 6);
        ctx.fillStyle = muted;
        ctx.font = '500 11px system-ui, sans-serif';
        ctx.fillText('Total', cx, cy + 13);
      }

      // Legenda à direita
      const lx = 352;
      let ly = 72;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      for (const p of positivos.slice(0, 10)) {
        const pct = ((p.val / soma) * 100).toFixed(1) + '%';
        ctx.fillStyle = p.cor;
        ctx.fillRect(lx, ly - 6, 12, 12);
        ctx.fillStyle = textCol;
        ctx.font = '600 13px system-ui, sans-serif';
        ctx.fillText(String(p.label).slice(0, 18), lx + 18, ly);
        ctx.fillStyle = muted;
        ctx.font = '500 12px ui-monospace, Consolas, monospace';
        ctx.fillText(fmtVal(p.val) + ' (' + pct + ')', lx + 18, ly + 15);
        ly += 31;
      }
      return;
    }

    // Barras ou Linha
    const padL = 64, padR = 24, padT = 56, padB = 64;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const vals = itens.map((x) => Number(x.val) || 0);
    const maxV = Math.max(0, ...vals);
    const minV = Math.min(0, ...vals);
    const span = (maxV - minV) || 1;
    const yDe = (v) => padT + plotH - ((v - minV) / span) * plotH;

    // Linhas horizontais de grade
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.fillStyle = muted;
    ctx.font = '500 11px ui-monospace, Consolas, monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let g = 0; g <= 4; g++) {
      const v = minV + (span * g) / 4;
      const y = yDe(v);
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();
      ctx.fillText(fmtVal(v), padL - 8, y);
    }

    const yZero = yDe(0);
    const stepX = plotW / itens.length;

    if (dados.tipo === 'barras') {
      const barW = Math.min(54, Math.max(14, stepX * 0.62));
      itens.forEach((it, idx) => {
        const v = Number(it.val) || 0;
        const cx = padL + stepX * (idx + 0.5);
        const yV = yDe(v);
        const top = Math.min(yV, yZero);
        const h = Math.max(2, Math.abs(yZero - yV));

        ctx.fillStyle = corItem(idx);
        ctx.beginPath();
        ctx.rect(cx - barW / 2, top, barW, h);
        ctx.fill();

        ctx.fillStyle = textCol;
        ctx.font = '600 11px ui-monospace, Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = v >= 0 ? 'bottom' : 'top';
        ctx.fillText(fmtVal(v), cx, v >= 0 ? top - 4 : top + h + 4);

        ctx.fillStyle = muted;
        ctx.font = '500 12px system-ui, sans-serif';
        ctx.textBaseline = 'top';
        ctx.fillText(String(it.label).slice(0, 12), cx, H - padB + 10);
      });
    } else {
      // Linha + pontos
      const pts = itens.map((it, idx) => ({
        x: padL + (itens.length === 1 ? plotW / 2 : (plotW * idx) / (itens.length - 1)),
        y: yDe(Number(it.val) || 0),
        val: Number(it.val) || 0,
        label: it.label,
      }));

      ctx.beginPath();
      pts.forEach((p, idx) => { if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.stroke();

      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = panel;
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = textCol;
        ctx.font = '600 11px ui-monospace, Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(fmtVal(p.val), p.x, p.y - 8);

        ctx.fillStyle = muted;
        ctx.font = '500 12px system-ui, sans-serif';
        ctx.textBaseline = 'top';
        ctx.fillText(String(p.label).slice(0, 12), p.x, H - padB + 10);
      });
    }
  }

  function renderListaDados() {
    modal.querySelector('#ch-tab-dados').textContent = '📋 Dados (' + dados.itens.length + ')';
    const list = modal.querySelector('#ch-list');
    list.innerHTML = '';
    if (!dados.itens.length) {
      list.innerHTML = '<small style="color:var(--muted); text-align:center; padding:12px;">Nenhum item cadastrado.</small>';
      return;
    }
    dados.itens.forEach((it, idx) => {
      const row = document.createElement('div');
      row.className = 'ch-row';
      const dot = document.createElement('span');
      dot.className = 'ch-dot';
      dot.style.background = corItem(idx);
      const lbl = document.createElement('span');
      lbl.className = 'ch-row-lbl';
      lbl.textContent = it.label;
      const val = document.createElement('span');
      val.className = 'ch-row-val';
      val.textContent = fmtVal(it.val);
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'btn-mini del'; del.style.opacity = '1'; del.textContent = '🗑';
      del.onclick = () => { dados.itens.splice(idx, 1); salvar(); render(); };
      row.append(dot, lbl, val, del);
      list.appendChild(row);
    });
  }

  function render() {
    modal.querySelector('#ch-tit').value = dados.titulo || '';
    modal.querySelector('#ch-tipo').value = dados.tipo || 'barras';
    renderListaDados();
    desenharGrafico();
  }

  function trocarAba(nova) {
    aba = nova;
    modal.querySelectorAll('[data-chtab]').forEach((b) => b.classList.toggle('ativo', b.dataset.chtab === aba));
    modal.querySelector('#ch-pane-grafico').hidden = aba !== 'grafico';
    modal.querySelector('#ch-pane-dados').hidden = aba !== 'dados';
    if (aba === 'grafico') desenharGrafico();
  }

  modal.querySelector('#ch-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('[data-chtab]').forEach((b) => { b.onclick = () => trocarAba(b.dataset.chtab); });
  modal.querySelector('#ch-ir-dados').onclick = () => trocarAba('dados');

  modal.querySelector('#ch-tit').addEventListener('input', (e) => { dados.titulo = e.target.value; salvar(); desenharGrafico(); });
  modal.querySelector('#ch-tipo').onchange = (e) => { dados.tipo = e.target.value; salvar(); desenharGrafico(); };

  modal.querySelector('#ch-add').onclick = () => {
    const lbl = modal.querySelector('#ch-lbl').value.trim();
    const val = Number(modal.querySelector('#ch-val').value);
    if (!lbl || !Number.isFinite(val)) { SEI.notify('⚠️ Preencha rótulo e valor numérico'); return; }
    dados.itens.push({ label: lbl.slice(0, 26), val });
    modal.querySelector('#ch-lbl').value = '';
    modal.querySelector('#ch-val').value = '';
    salvar();
    render();
  };

  modal.querySelector('#ch-limpar').onclick = () => { dados.itens = []; salvar(); render(); };

  modal.querySelector('#ch-imp-nota').onclick = () => {
    const imp = importarTabelaDaNota();
    if (!imp.length) {
      SEI.notify('⚠️ Nenhuma tabela Markdown com números encontrada na nota atual.');
      return;
    }
    dados.itens = imp.slice(0, 20);
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    if (nota && nota.title) dados.titulo = nota.title.slice(0, 42);
    salvar();
    render();
    SEI.notify('📊 ' + dados.itens.length + ' linha(s) importada(s) da tabela!');
  };

  modal.querySelector('#ch-png').onclick = () => {
    desenharGrafico();
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'sei-grafico.png';
    a.click();
    SEI.notify('⬇ Gráfico baixado (PNG)');
  };

  modal.querySelector('#ch-inserir').onclick = () => {
    if (!dados.itens.length || typeof SEI.insertInNote !== 'function') return;
    desenharGrafico();
    let imgUrl = '';
    try { imgUrl = canvas.toDataURL('image/webp', 0.85); } catch (e) {}
    if (!imgUrl || !imgUrl.startsWith('data:image/webp')) imgUrl = canvas.toDataURL('image/png');
    const alt = String(dados.titulo || 'Gráfico SEI').replace(/[\[\]()]/g, '');
    SEI.insertInNote('\n![' + alt + '](' + imgUrl + ')\n');
    modal.hidden = true;
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'gerador-graficos',
      icon: '📊',
      label: 'Gerador de Gráficos',
      onClick: () => { render(); trocarAba('grafico'); modal.hidden = false; },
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
