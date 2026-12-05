// @nome: Editor de Imagem (Paint)
// @versao: 1.1
// @icone: 🎨
// @categoria: Mídia
// @descricao: Desenho livre offline com pincel, borracha, formas, texto, abrir imagem do aparelho, desfazer, baixar PNG e inserir leve (WebP/JPEG) na nota.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-paint-modal';
  const STYLE_ID = 'sei-plg-paint-style';

  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '#' + MODAL_ID + ' .paint-card { max-width: 720px; width: 96vw; max-height: 92vh; padding: 12px; gap: 8px; display: flex; flex-direction: column; }',
      '.paint-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
      '.paint-head h3 { margin: 0; font-size: 0.96rem; }',
      '.paint-tools { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }',
      '.paint-tools .chip { padding: 4px 8px; font-size: 0.76rem; }',
      '.paint-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 0.76rem; color: var(--muted); }',
      '.paint-canvas-wrap {',
      '  flex: 1; min-height: 260px; max-height: 56vh; overflow: auto;',
      '  background: repeating-conic-gradient(#80808022 0% 25%, transparent 0% 50%) 50% / 16px 16px;',
      '  border: 1px solid var(--border); border-radius: 10px;',
      '  display: flex; align-items: center; justify-content: center; padding: 6px;',
      '}',
      '#sei-paint-canvas {',
      '  max-width: 100%; height: auto; border-radius: 6px;',
      '  box-shadow: 0 2px 10px rgba(0,0,0,0.22); touch-action: none; cursor: crosshair;',
      '}',
      '.paint-foot { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }',
      '.paint-swatch {',
      '  width: 20px; height: 20px; border-radius: 50%; border: 1px solid var(--border);',
      '  cursor: pointer; padding: 0; flex-shrink: 0;',
      '}',
    ].join('\n');
    document.head.appendChild(st);
  }

  let modal = document.getElementById(MODAL_ID);
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card paint-card">' +
      '<div class="paint-head">' +
        '<h3>🎨 Editor de Imagem (Paint)</h3>' +
        '<div style="display:flex; gap:5px;">' +
          '<button type="button" id="pt-undo" class="btn-ui" title="Desfazer">↩</button>' +
          '<button type="button" id="pt-clear" class="btn-ui" title="Limpar tela">🗑</button>' +
          '<button type="button" id="pt-close" class="btn-ui">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="paint-tools" id="pt-tools">' +
        '<button type="button" class="chip ativo" data-tool="brush">✏️ Pincel</button>' +
        '<button type="button" class="chip" data-tool="eraser">🧽 Borracha</button>' +
        '<button type="button" class="chip" data-tool="line">📏 Linha</button>' +
        '<button type="button" class="chip" data-tool="rect">▭ Retângulo</button>' +
        '<button type="button" class="chip" data-tool="circle">◯ Círculo</button>' +
        '<button type="button" class="chip" data-tool="text">🔤 Texto</button>' +
      '</div>' +
      '<div class="paint-row">' +
        '<label style="display:flex; align-items:center; gap:4px;">Cor <input id="pt-color" type="color" value="#f97316" style="width:26px; height:24px; border:0; background:none; cursor:pointer;" /></label>' +
        '<div id="pt-swatches" style="display:flex; gap:4px;"></div>' +
        '<label style="display:flex; align-items:center; gap:4px;">Espessura <input id="pt-size" type="range" min="1" max="36" value="4" style="width:82px;" /><span id="pt-size-lbl">4px</span></label>' +
        '<select id="pt-bg" style="padding:3px 6px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); font-size:0.75rem;">' +
          '<option value="#ffffff">Fundo Branco</option>' +
          '<option value="#11111b">Fundo Escuro</option>' +
          '<option value="transparent">Transparente</option>' +
        '</select>' +
      '</div>' +
      '<div class="paint-canvas-wrap">' +
        '<canvas id="sei-paint-canvas" width="900" height="560"></canvas>' +
      '</div>' +
      '<div class="paint-foot">' +
        '<input id="pt-file" type="file" accept="image/*" hidden />' +
        '<button type="button" id="pt-open" class="btn-sec">📂 Abrir imagem</button>' +
        '<button type="button" id="pt-download" class="btn-sec">⬇ Baixar PNG</button>' +
        '<button type="button" id="pt-insert" class="btn-primary">📎 Inserir na nota</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#sei-paint-canvas');
  const ctx = canvas.getContext('2d');
  const colorInp = modal.querySelector('#pt-color');
  const sizeInp = modal.querySelector('#pt-size');
  const sizeLbl = modal.querySelector('#pt-size-lbl');
  const bgSel = modal.querySelector('#pt-bg');
  const fileInp = modal.querySelector('#pt-file');
  const swatchesBox = modal.querySelector('#pt-swatches');

  let ferramenta = 'brush';
  let desenhando = false;
  let inicioX = 0;
  let inicioY = 0;
  let snapshotForma = null;
  const pilhaUndo = [];

  ['#11111b', '#ffffff', '#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'].forEach((cor) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'paint-swatch';
    b.style.background = cor;
    b.title = cor;
    b.onclick = () => { colorInp.value = cor; };
    swatchesBox.appendChild(b);
  });

  function salvarUndo() {
    try {
      pilhaUndo.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (pilhaUndo.length > 20) pilhaUndo.shift();
    } catch (e) {}
  }

  function limparTela(comUndo) {
    if (comUndo) salvarUndo();
    const bg = bgSel.value;
    if (bg === 'transparent') {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    } else {
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
    }
  }

  limparTela(false);

  function pontoNoCanvas(ev) {
    const rect = canvas.getBoundingClientRect();
    const sx = canvas.width / rect.width;
    const sy = canvas.height / rect.height;
    return { x: (ev.clientX - rect.left) * sx, y: (ev.clientY - rect.top) * sy };
  }

  function aplicarEstiloTraco() {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = parseInt(sizeInp.value, 10) || 4;
    if (ferramenta === 'eraser') {
      if (bgSel.value === 'transparent') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = bgSel.value;
      }
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = colorInp.value;
      ctx.fillStyle = colorInp.value;
    }
  }

  canvas.addEventListener('pointerdown', (ev) => {
    ev.preventDefault();
    const pt = pontoNoCanvas(ev);
    if (ferramenta === 'text') {
      const texto = prompt('Digite o texto para inserir no desenho:');
      if (texto && texto.trim()) {
        salvarUndo();
        ctx.save();
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = colorInp.value;
        const tamFonte = Math.max(14, (parseInt(sizeInp.value, 10) || 4) * 5);
        ctx.font = 'bold ' + tamFonte + 'px system-ui, sans-serif';
        ctx.fillText(texto, pt.x, pt.y);
        ctx.restore();
      }
      return;
    }
    salvarUndo();
    desenhando = true;
    inicioX = pt.x;
    inicioY = pt.y;
    canvas.setPointerCapture(ev.pointerId);
    aplicarEstiloTraco();
    if (ferramenta === 'brush' || ferramenta === 'eraser') {
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      ctx.lineTo(pt.x + 0.1, pt.y + 0.1);
      ctx.stroke();
    } else {
      snapshotForma = ctx.getImageData(0, 0, canvas.width, canvas.height);
    }
  });

  canvas.addEventListener('pointermove', (ev) => {
    if (!desenhando) return;
    ev.preventDefault();
    const pt = pontoNoCanvas(ev);
    aplicarEstiloTraco();
    if (ferramenta === 'brush' || ferramenta === 'eraser') {
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
      return;
    }
    if (snapshotForma) ctx.putImageData(snapshotForma, 0, 0);
    ctx.beginPath();
    if (ferramenta === 'line') {
      ctx.moveTo(inicioX, inicioY);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    } else if (ferramenta === 'rect') {
      ctx.strokeRect(inicioX, inicioY, pt.x - inicioX, pt.y - inicioY);
    } else if (ferramenta === 'circle') {
      const rx = (pt.x - inicioX) / 2;
      const ry = (pt.y - inicioY) / 2;
      ctx.ellipse(inicioX + rx, inicioY + ry, Math.abs(rx), Math.abs(ry), 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  });

  function finalizarDesenho() {
    if (!desenhando) return;
    desenhando = false;
    snapshotForma = null;
    ctx.globalCompositeOperation = 'source-over';
  }
  canvas.addEventListener('pointerup', finalizarDesenho);
  canvas.addEventListener('pointercancel', finalizarDesenho);

  modal.querySelector('#pt-tools').addEventListener('click', (ev) => {
    const btn = ev.target.closest('button[data-tool]');
    if (!btn) return;
    ferramenta = btn.dataset.tool;
    modal.querySelectorAll('#pt-tools button').forEach((b) => b.classList.toggle('ativo', b === btn));
  });

  sizeInp.oninput = () => { sizeLbl.textContent = sizeInp.value + 'px'; };
  bgSel.onchange = () => limparTela(true);
  modal.querySelector('#pt-undo').onclick = () => {
    if (!pilhaUndo.length) { SEI.notify('Nada para desfazer'); return; }
    ctx.putImageData(pilhaUndo.pop(), 0, 0);
  };
  modal.querySelector('#pt-clear').onclick = () => { limparTela(true); SEI.notify('🎨 Tela limpa'); };
  modal.querySelector('#pt-open').onclick = () => fileInp.click();
  fileInp.onchange = () => {
    const arq = fileInp.files && fileInp.files[0];
    if (!arq) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        salvarUndo();
        const maxW = 1200;
        const escala = img.width > maxW ? (maxW / img.width) : 1;
        canvas.width = Math.max(200, Math.round(img.width * escala));
        canvas.height = Math.max(150, Math.round(img.height * escala));
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        SEI.notify('✓ Imagem carregada no editor');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(arq);
    fileInp.value = '';
  };

  modal.querySelector('#pt-download').onclick = () => {
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'sei-desenho-' + Date.now() + '.png';
    a.click();
    SEI.notify('⬇ PNG baixado');
  };

  modal.querySelector('#pt-insert').onclick = () => {
    const maxW = 720;
    const escala = canvas.width > maxW ? (maxW / canvas.width) : 1;
    const w = Math.max(120, Math.round(canvas.width * escala));
    const h = Math.max(90, Math.round(canvas.height * escala));
    const tmp = document.createElement('canvas');
    tmp.width = w;
    tmp.height = h;
    const tctx = tmp.getContext('2d');
    if (bgSel.value !== 'transparent') {
      tctx.fillStyle = bgSel.value;
      tctx.fillRect(0, 0, w, h);
    }
    tctx.drawImage(canvas, 0, 0, w, h);
    let dataUrl = '';
    try { dataUrl = tmp.toDataURL('image/webp', 0.72); } catch (e) {}
    if (!dataUrl || !dataUrl.startsWith('data:image/webp')) {
      dataUrl = tmp.toDataURL('image/jpeg', 0.72);
    }
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n![Desenho SEI](' + dataUrl + ')\n');
      modal.hidden = true;
    }
  };

  modal.querySelector('#pt-close').onclick = () => { modal.hidden = true; };
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });
  const onKey = (e) => { if (!modal.hidden && e.key === 'Escape') { e.stopPropagation(); modal.hidden = true; } };
  document.addEventListener('keydown', onKey);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({ id: 'editor-imagem-paint', icon: '🎨', label: 'Editor de Imagem (Paint)', onClick: () => { modal.hidden = !modal.hidden; } });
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
