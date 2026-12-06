// @nome: Mapa Mental e Fluxograma
// @versao: 1.1
// @icone: 🗺️
// @categoria: Visualização
// @descricao: Crie mapas mentais e fluxogramas com zoom por pinça (2 dedos), arraste livre do fundo, tela cheia, setas, PNG e exportação em imagem ou tópicos na nota.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-map-modal';
  const STYLE_ID = 'sei-plg-map-style';
  const STORAGE_KEY = 'sei:plg:mapamental:v1';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .mm-card { max-width: 820px; width: 96vw; height: 90dvh; max-height: 92dvh; padding: 12px; gap: 8px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + '.mm-full { padding: 0; }',
    '#' + MODAL_ID + '.mm-full .mm-card { max-width: 100vw; width: 100vw; height: 100dvh; max-height: 100dvh; border-radius: 0; border: 0; }',
    '.mm-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.mm-head h3 { margin: 0; font-size: 0.96rem; }',
    '.mm-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; flex-shrink: 0; }',
    '.mm-inp { flex: 1; min-width: 130px; padding: 6px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.84rem; }',
    '.mm-sel { padding: 6px 8px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.78rem; }',
    '.mm-stage { position: relative; flex: 1; min-height: 220px; background: var(--bg); border: 1px solid var(--border); border-radius: 10px; overflow: hidden; }',
    '#mm-canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: grab; }',
    '#mm-canvas:active { cursor: grabbing; }',
    '.mm-zoom-bar { position: absolute; right: 8px; bottom: 8px; display: flex; gap: 4px; z-index: 5; background: var(--panel); border: 1px solid var(--border); border-radius: 9px; padding: 4px; box-shadow: var(--shadow); }',
    '.mm-zbtn { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 6px; min-width: 30px; height: 28px; font-size: 0.84rem; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }',
    '.mm-zbtn:hover { border-color: var(--accent); color: var(--accent); }',
    '.mm-zpct { font-size: 0.72rem; color: var(--muted); min-width: 38px; text-align: center; align-self: center; font-family: ui-monospace, Consolas, monospace; }',
    '.mm-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; flex-shrink: 0; }'
  ].join('\n');
  document.head.appendChild(st);

  function estadoPadrao() {
    return {
      nodes: [
        { id: 'n1', x: 0,    y: 0,    text: 'Ideia Central', shape: 'pill', color: '' },
        { id: 'n2', x: 0,    y: -115, text: 'Objetivo', shape: 'rect', color: '#0ea5e9' },
        { id: 'n3', x: 145,  y: 95,   text: 'Ações', shape: 'rect', color: '#10b981' },
        { id: 'n4', x: -145, y: 95,   text: 'Decisão?', shape: 'diamond', color: '#d97706' },
      ],
      edges: [
        { from: 'n1', to: 'n2' },
        { from: 'n1', to: 'n3' },
        { from: 'n1', to: 'n4' },
      ],
    };
  }

  function carregarEstado() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && Array.isArray(raw.nodes) && raw.nodes.length) {
        return { nodes: raw.nodes, edges: Array.isArray(raw.edges) ? raw.edges : [] };
      }
    } catch (e) {}
    return estadoPadrao();
  }

  let data = carregarEstado();
  let selId = data.nodes[0] ? data.nodes[0].id : null;
  let modoConectar = false;

  // Câmera (zoom + pan + pinça 2 dedos)
  let camS = 1;
  let camOx = 0;
  let camOy = 0;
  const ponteiros = new Map();
  let arrNo = null;
  let arrFundo = false;
  let pinchAtivo = false;
  let pinchDist = 0;
  let pinchMid = { x: 0, y: 0 };
  let ultX = 0;
  let ultY = 0;
  let offMundoX = 0;
  let offMundoY = 0;

  function salvarEstado() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card mm-card">',
    '  <div class="mm-head">',
    '    <h3>🗺️ Mapa Mental e Fluxograma</h3>',
    '    <div style="display:flex; gap:5px;">',
    '      <button type="button" class="btn-ui" id="mm-full-btn" title="Tela cheia">⛶</button>',
    '      <button type="button" class="btn-ui" id="mm-fechar" title="Fechar">✕</button>',
    '    </div>',
    '  </div>',
    '  <div class="mm-bar">',
    '    <input type="text" id="mm-txt" class="mm-inp" placeholder="Texto do bloco selecionado..." />',
    '    <select id="mm-shape" class="mm-sel" title="Formato">',
    '      <option value="rect">▭ Bloco</option>',
    '      <option value="pill">⬭ Central</option>',
    '      <option value="diamond">◇ Decisão</option>',
    '    </select>',
    '    <select id="mm-cor" class="mm-sel" title="Cor">',
    '      <option value="">Tema SEI</option>',
    '      <option value="#0ea5e9">Azul</option>',
    '      <option value="#10b981">Verde</option>',
    '      <option value="#d97706">Âmbar</option>',
    '      <option value="#e0455e">Vermelho</option>',
    '      <option value="#8b5cf6">Roxo</option>',
    '    </select>',
    '  </div>',
    '  <div class="mm-bar">',
    '    <button type="button" id="mm-add" class="btn-primary">＋ Novo bloco</button>',
    '    <button type="button" id="mm-conn" class="btn-sec">🔗 Conectar</button>',
    '    <button type="button" id="mm-layout" class="btn-sec">⟳ Organizar</button>',
    '    <button type="button" id="mm-del" class="btn-sec">🗑 Remover</button>',
    '    <button type="button" id="mm-reset" class="btn-sec">🧹 Resetar</button>',
    '  </div>',
    '  <div class="mm-stage">',
    '    <canvas id="mm-canvas"></canvas>',
    '    <div class="mm-zoom-bar">',
    '      <button type="button" class="mm-zbtn" id="mm-z-menos" title="Afastar">−</button>',
    '      <span class="mm-zpct" id="mm-z-pct">100%</span>',
    '      <button type="button" class="mm-zbtn" id="mm-z-mais" title="Aproximar">＋</button>',
    '      <button type="button" class="mm-zbtn" id="mm-z-fit" title="Ajustar à tela">⤢</button>',
    '    </div>',
    '  </div>',
    '  <div class="mm-foot">',
    '    <small id="mm-st" style="color:var(--muted);">Arraste blocos ou fundo · Pinça (2 dedos) para zoom.</small>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="mm-png" class="btn-sec">⬇ PNG</button>',
    '      <button type="button" id="mm-md" class="btn-sec">📝 Tópicos</button>',
    '      <button type="button" id="mm-img" class="btn-primary">🖼 Inserir na nota</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#mm-canvas');
  const ctx = canvas.getContext('2d');
  const txtInp = modal.querySelector('#mm-txt');
  const shapeSel = modal.querySelector('#mm-shape');
  const corSel = modal.querySelector('#mm-cor');
  const connBtn = modal.querySelector('#mm-conn');
  const stEl = modal.querySelector('#mm-st');
  const pctEl = modal.querySelector('#mm-z-pct');

  const getNo = (id) => data.nodes.find((n) => n.id === id) || null;
  const telaParaMundo = (px, py) => ({ x: (px - camOx) / camS, y: (py - camOy) / camS });

  function sincronizarCampos() {
    const n = getNo(selId);
    txtInp.value = n ? n.text : '';
    txtInp.disabled = !n;
    shapeSel.value = n ? (n.shape || 'rect') : 'rect';
    shapeSel.disabled = !n;
    corSel.value = n ? (n.color || '') : '';
    corSel.disabled = !n;
    connBtn.classList.toggle('ativo', modoConectar);
    connBtn.textContent = modoConectar ? '🔗 Toque no destino...' : '🔗 Conectar';
  }

  function medidasNo(c, n) {
    c.font = '600 13px system-ui, -apple-system, sans-serif';
    const wTxt = c.measureText(n.text || 'Bloco').width;
    const w = Math.max(88, Math.min(230, wTxt + 28));
    const h = n.shape === 'diamond' ? 54 : 38;
    return { w, h };
  }

  function desenharMundo(c, selAtivo) {
    const cs = getComputedStyle(document.documentElement);
    const accent = cs.getPropertyValue('--accent').trim() || '#f97316';
    const panel = cs.getPropertyValue('--panel').trim() || '#181825';
    const textCol = cs.getPropertyValue('--text').trim() || '#cdd6f4';

    // Arestas com seta
    for (const e of data.edges) {
      const a = getNo(e.from);
      const b = getNo(e.to);
      if (!a || !b) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ux = dx / dist;
      const uy = dy / dist;
      const mb = medidasNo(c, b);
      const recuo = Math.min(dist * 0.45, Math.max(mb.w, mb.h) * 0.42);
      const ex = b.x - ux * recuo;
      const ey = b.y - uy * recuo;

      c.strokeStyle = a.color || accent;
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(a.x, a.y);
      c.lineTo(ex, ey);
      c.stroke();

      const ang = Math.atan2(dy, dx);
      c.fillStyle = a.color || accent;
      c.beginPath();
      c.moveTo(ex, ey);
      c.lineTo(ex - 9 * Math.cos(ang - 0.42), ey - 9 * Math.sin(ang - 0.42));
      c.lineTo(ex - 9 * Math.cos(ang + 0.42), ey - 9 * Math.sin(ang + 0.42));
      c.closePath();
      c.fill();
    }

    // Nós
    for (const n of data.nodes) {
      const { w, h } = medidasNo(c, n);
      const x = n.x - w / 2;
      const y = n.y - h / 2;
      const cor = n.color || accent;
      const ativo = selAtivo && n.id === selId;

      c.fillStyle = panel;
      c.strokeStyle = cor;
      c.lineWidth = ativo ? 3 : 1.8;

      c.beginPath();
      if (n.shape === 'diamond') {
        c.moveTo(n.x, y);
        c.lineTo(x + w, n.y);
        c.lineTo(n.x, y + h);
        c.lineTo(x, n.y);
        c.closePath();
      } else {
        const r = n.shape === 'pill' ? h / 2 : 9;
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + h - r);
        c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        c.lineTo(x + r, y + h);
        c.quadraticCurveTo(x, y + h, x, y + h - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
      }
      c.fill();
      c.stroke();

      c.fillStyle = textCol;
      c.font = '600 13px system-ui, -apple-system, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(String(n.text || 'Bloco').slice(0, 30), n.x, n.y);
    }
  }

  function render() {
    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    if (!W || !H) return;

    const cs = getComputedStyle(document.documentElement);
    const bg = cs.getPropertyValue('--bg').trim() || '#11111b';
    const borderCol = cs.getPropertyValue('--border').trim() || '#313244';

    ctx.save();
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Grade infinita alinhada à câmera
    const step = 28 * camS;
    if (step >= 10) {
      ctx.fillStyle = borderCol;
      ctx.globalAlpha = 0.35;
      const sx0 = ((camOx % step) + step) % step;
      const sy0 = ((camOy % step) + step) % step;
      for (let gx = sx0; gx < W; gx += step) {
        for (let gy = sy0; gy < H; gy += step) {
          ctx.fillRect(gx, gy, 1.5, 1.5);
        }
      }
      ctx.globalAlpha = 1;
    }

    ctx.translate(camOx, camOy);
    ctx.scale(camS, camS);
    desenharMundo(ctx, true);
    ctx.restore();

    if (pctEl) pctEl.textContent = Math.round(camS * 100) + '%';
  }

  function redimensionar(ajustar) {
    const dpr = window.devicePixelRatio || 1;
    const W = Math.max(260, Math.round(canvas.clientWidth || 600));
    const H = Math.max(220, Math.round(canvas.clientHeight || 320));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (ajustar) ajustarCamera();
    else render();
  }

  function ajustarCamera() {
    const W = canvas.clientWidth || 600;
    const H = canvas.clientHeight || 320;
    if (!data.nodes.length) {
      camS = 1; camOx = W / 2; camOy = H / 2;
      render();
      return;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const n of data.nodes) {
      const { w, h } = medidasNo(ctx, n);
      minX = Math.min(minX, n.x - w / 2);
      maxX = Math.max(maxX, n.x + w / 2);
      minY = Math.min(minY, n.y - h / 2);
      maxY = Math.max(maxY, n.y + h / 2);
    }
    const bw = Math.max(120, maxX - minX);
    const bh = Math.max(100, maxY - minY);
    const pad = 42;
    camS = Math.min(1.6, Math.max(0.25, Math.min((W - pad) / bw, (H - pad) / bh)));
    camOx = W / 2 - ((minX + maxX) / 2) * camS;
    camOy = H / 2 - ((minY + maxY) / 2) * camS;
    render();
  }

  function zoomEmPonto(px, py, novaS) {
    novaS = Math.min(3.0, Math.max(0.22, novaS));
    camOx = px - (px - camOx) * (novaS / camS);
    camOy = py - (py - camOy) * (novaS / camS);
    camS = novaS;
    render();
  }

  function noNaPosicaoTela(px, py) {
    const m = telaParaMundo(px, py);
    const tol = 8 / Math.max(0.4, camS);
    for (let i = data.nodes.length - 1; i >= 0; i--) {
      const n = data.nodes[i];
      const { w, h } = medidasNo(ctx, n);
      if (Math.abs(m.x - n.x) <= w / 2 + tol && Math.abs(m.y - n.y) <= h / 2 + tol) return n;
    }
    return null;
  }

  function organizarRadial() {
    if (!data.nodes.length) return;
    data.nodes[0].x = 0;
    data.nodes[0].y = 0;
    const resto = data.nodes.slice(1);
    const raio = Math.max(150, 110 + resto.length * 16);
    resto.forEach((n, idx) => {
      const ang = (Math.PI * 2 * idx) / Math.max(1, resto.length) - Math.PI / 2;
      n.x = Math.round(Math.cos(ang) * raio);
      n.y = Math.round(Math.sin(ang) * (raio * 0.78));
    });
    salvarEstado();
    ajustarCamera();
  }

  function gerarImagemDataUrl(mime) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const n of data.nodes) {
      const { w, h } = medidasNo(ctx, n);
      minX = Math.min(minX, n.x - w / 2);
      maxX = Math.max(maxX, n.x + w / 2);
      minY = Math.min(minY, n.y - h / 2);
      maxY = Math.max(maxY, n.y + h / 2);
    }
    if (!Number.isFinite(minX)) { minX = -150; minY = -100; maxX = 150; maxY = 100; }
    const pad = 32;
    const W = Math.max(320, Math.round(maxX - minX + pad * 2));
    const H = Math.max(200, Math.round(maxY - minY + pad * 2));
    const tmp = document.createElement('canvas');
    tmp.width = W * 2;
    tmp.height = H * 2;
    const tctx = tmp.getContext('2d');
    const cs = getComputedStyle(document.documentElement);
    const bg = cs.getPropertyValue('--bg').trim() || '#11111b';

    tctx.scale(2, 2);
    tctx.fillStyle = bg;
    tctx.fillRect(0, 0, W, H);
    tctx.translate(-minX + pad, -minY + pad);
    desenharMundo(tctx, false);

    if (mime === 'image/png') return tmp.toDataURL('image/png');
    try {
      const webp = tmp.toDataURL('image/webp', 0.85);
      if (webp.startsWith('data:image/webp')) return webp;
    } catch (e) {}
    return tmp.toDataURL('image/png');
  }

  function gerarMarkdownArvore() {
    if (!data.nodes.length) return '';
    const filhos = new Map();
    const temPai = new Set();
    for (const e of data.edges) {
      if (!filhos.has(e.from)) filhos.set(e.from, []);
      filhos.get(e.from).push(e.to);
      temPai.add(e.to);
    }
    const raizes = data.nodes.filter((n) => !temPai.has(n.id));
    if (!raizes.length) raizes.push(data.nodes[0]);
    const visitados = new Set();
    const linhas = ['## 🗺️ Mapa Mental'];

    function walk(id, nivel) {
      if (visitados.has(id)) return;
      visitados.add(id);
      const n = getNo(id);
      if (!n) return;
      linhas.push('  '.repeat(nivel) + '- ' + (nivel === 0 ? '**' + n.text + '**' : n.text));
      for (const f of filhos.get(id) || []) walk(f, nivel + 1);
    }
    for (const r of raizes) walk(r.id, 0);
    for (const n of data.nodes) { if (!visitados.has(n.id)) walk(n.id, 0); }
    return linhas.join('\n');
  }

  // Eventos Pointer (1 dedo = bloco ou pan; 2 dedos = pinça zoom + pan)
  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    ponteiros.set(e.pointerId, { x: px, y: py });
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}

    if (ponteiros.size === 2) {
      arrNo = null;
      arrFundo = false;
      pinchAtivo = true;
      const pts = Array.from(ponteiros.values());
      pinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      pinchMid = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      return;
    }

    if (ponteiros.size === 1) {
      ultX = px;
      ultY = py;
      const hit = noNaPosicaoTela(px, py);

      if (modoConectar && hit && selId && hit.id !== selId) {
        const idxExist = data.edges.findIndex((ed) => ed.from === selId && ed.to === hit.id);
        if (idxExist >= 0) {
          data.edges.splice(idxExist, 1);
          stEl.textContent = 'Conexão removida.';
        } else {
          data.edges.push({ from: selId, to: hit.id });
          stEl.textContent = 'Blocos conectados!';
        }
        modoConectar = false;
        salvarEstado();
        sincronizarCampos();
        render();
        return;
      }

      if (hit) {
        selId = hit.id;
        arrNo = hit;
        const m = telaParaMundo(px, py);
        offMundoX = m.x - hit.x;
        offMundoY = m.y - hit.y;
        sincronizarCampos();
        render();
      } else {
        modoConectar = false;
        arrFundo = true;
        sincronizarCampos();
      }
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    if (ponteiros.has(e.pointerId)) ponteiros.set(e.pointerId, { x: px, y: py });

    if (pinchAtivo && ponteiros.size >= 2) {
      const pts = Array.from(ponteiros.values());
      const nd = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      const nm = { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 };
      camOx += nm.x - pinchMid.x;
      camOy += nm.y - pinchMid.y;
      zoomEmPonto(nm.x, nm.y, camS * (nd / pinchDist));
      pinchDist = nd;
      pinchMid = nm;
      return;
    }

    if (arrNo) {
      const m = telaParaMundo(px, py);
      arrNo.x = Math.round(m.x - offMundoX);
      arrNo.y = Math.round(m.y - offMundoY);
      render();
    } else if (arrFundo) {
      camOx += px - ultX;
      camOy += py - ultY;
      render();
    }
    ultX = px;
    ultY = py;
  });

  const fimPointer = (e) => {
    ponteiros.delete(e.pointerId);
    if (ponteiros.size < 2) pinchAtivo = false;
    if (ponteiros.size > 0) return;
    if (arrNo) { salvarEstado(); arrNo = null; }
    arrFundo = false;
  };
  canvas.addEventListener('pointerup', fimPointer);
  canvas.addEventListener('pointercancel', fimPointer);
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    zoomEmPonto(e.clientX - rect.left, e.clientY - rect.top, camS * Math.exp(-e.deltaY * 0.0015));
  }, { passive: false });

  // Controles de edição e zoom
  txtInp.addEventListener('input', () => {
    const n = getNo(selId);
    if (!n) return;
    n.text = txtInp.value;
    salvarEstado();
    render();
  });
  shapeSel.onchange = () => {
    const n = getNo(selId);
    if (!n) return;
    n.shape = shapeSel.value;
    salvarEstado();
    render();
  };
  corSel.onchange = () => {
    const n = getNo(selId);
    if (!n) return;
    n.color = corSel.value;
    salvarEstado();
    render();
  };

  modal.querySelector('#mm-z-mais').onclick = () => zoomEmPonto(canvas.clientWidth / 2, canvas.clientHeight / 2, camS * 1.25);
  modal.querySelector('#mm-z-menos').onclick = () => zoomEmPonto(canvas.clientWidth / 2, canvas.clientHeight / 2, camS * 0.8);
  modal.querySelector('#mm-z-fit').onclick = ajustarCamera;
  modal.querySelector('#mm-full-btn').onclick = () => {
    modal.classList.toggle('mm-full');
    setTimeout(() => redimensionar(false), 30);
  };

  modal.querySelector('#mm-add').onclick = () => {
    const pai = getNo(selId);
    const centro = telaParaMundo(canvas.clientWidth / 2, canvas.clientHeight / 2);
    const ang = Math.random() * Math.PI * 2;
    const novo = {
      id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 4),
      x: Math.round(pai ? pai.x + Math.cos(ang) * 145 : centro.x),
      y: Math.round(pai ? pai.y + Math.sin(ang) * 105 : centro.y),
      text: 'Novo bloco',
      shape: 'rect',
      color: pai ? pai.color : '',
    };
    data.nodes.push(novo);
    if (pai) data.edges.push({ from: pai.id, to: novo.id });
    selId = novo.id;
    salvarEstado();
    sincronizarCampos();
    render();
    txtInp.focus();
    txtInp.select();
  };

  connBtn.onclick = () => {
    if (!selId) return;
    modoConectar = !modoConectar;
    stEl.textContent = modoConectar ? 'Toque em outro bloco para conectar ou desconectar.' : 'Arraste blocos ou fundo · Pinça (2 dedos) para zoom.';
    sincronizarCampos();
  };

  modal.querySelector('#mm-layout').onclick = organizarRadial;
  modal.querySelector('#mm-del').onclick = () => {
    if (!selId) return;
    data.nodes = data.nodes.filter((n) => n.id !== selId);
    data.edges = data.edges.filter((e) => e.from !== selId && e.to !== selId);
    selId = data.nodes[0] ? data.nodes[0].id : null;
    modoConectar = false;
    salvarEstado();
    sincronizarCampos();
    render();
  };
  modal.querySelector('#mm-reset').onclick = () => {
    data = estadoPadrao();
    selId = data.nodes[0].id;
    modoConectar = false;
    salvarEstado();
    sincronizarCampos();
    ajustarCamera();
  };

  modal.querySelector('#mm-png').onclick = () => {
    const a = document.createElement('a');
    a.href = gerarImagemDataUrl('image/png');
    a.download = 'sei-mapa-mental.png';
    a.click();
    SEI.notify('⬇ Mapa Mental baixado (PNG)');
  };
  modal.querySelector('#mm-md').onclick = () => {
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n' + gerarMarkdownArvore() + '\n');
      modal.hidden = true;
    }
  };
  modal.querySelector('#mm-img').onclick = () => {
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n![Mapa Mental SEI](' + gerarImagemDataUrl('image/webp') + ')\n');
      modal.hidden = true;
    }
  };

  modal.querySelector('#mm-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onResize = () => { if (!modal.hidden) redimensionar(false); };
  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  window.addEventListener('resize', onResize);
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'mapa-mental',
      icon: '🗺️',
      label: 'Mapa Mental / Fluxograma',
      onClick: () => {
        modal.hidden = false;
        ponteiros.clear();
        arrNo = null; arrFundo = false; pinchAtivo = false;
        sincronizarCampos();
        setTimeout(() => redimensionar(true), 30);
      },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
