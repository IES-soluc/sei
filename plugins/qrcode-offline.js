// @nome: QR Code Offline
// @versao: 1.0
// @icone: 📱
// @categoria: Utilitários
// @descricao: Gera QR Codes 100% offline (sem internet) para links, textos, redes Wi-Fi ou WhatsApp, com download em PNG e inserção direta na nota.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-qr-modal';
  const STYLE_ID = 'sei-plg-qr-style';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .qr-card { max-width: 440px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .field { min-width: 0; }',
    '#' + MODAL_ID + ' input, #' + MODAL_ID + ' select, #' + MODAL_ID + ' textarea { width: 100%; min-width: 0; box-sizing: border-box; }',
    '.qr-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.qr-head h3 { margin: 0; font-size: 0.96rem; }',
    '.qr-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; flex-shrink: 0; }',
    '.qr-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.74rem; }',
    '.qr-body { flex: 1; min-height: 200px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.qr-grid2 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; min-width: 0; }',
    '.qr-stage { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px; background: var(--bg); border: 1px solid var(--border); border-radius: 10px; }',
    '#qr-canvas { width: 210px; height: 210px; max-width: 100%; border-radius: 8px; background: #ffffff; image-rendering: pixelated; }',
    '.qr-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; flex-shrink: 0; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Motor QR Code ISO/IEC 18004 (Byte UTF-8 · ECC Nível L · Versões 1..10) ----------
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    return a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsEncode(data, ecCount) {
    let poly = [1];
    for (let i = 0; i < ecCount; i++) {
      const nxt = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        nxt[j] ^= poly[j];
        nxt[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = nxt;
    }
    const res = new Uint8Array(data.length + ecCount);
    res.set(data, 0);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 1; j < poly.length; j++) {
          res[i + j] ^= gfMul(poly[j], coef);
        }
      }
    }
    return res.subarray(data.length);
  }

  // [versao, totalDataCW, ecPerBlock, b1, d1, b2, d2, alignCoords]
  const QR_SPEC_L = [
    [1,  19,  7,  1, 19, 0,  0, []],
    [2,  34, 10,  1, 34, 0,  0, [6, 18]],
    [3,  55, 15,  1, 55, 0,  0, [6, 22]],
    [4,  80, 20,  1, 80, 0,  0, [6, 26]],
    [5, 108, 26,  1, 108, 0, 0, [6, 30]],
    [6, 136, 18,  2, 68, 0,  0, [6, 34]],
    [7, 156, 20,  2, 78, 0,  0, [6, 22, 38]],
    [8, 194, 24,  2, 97, 0,  0, [6, 24, 42]],
    [9, 232, 30,  2, 116, 0, 0, [6, 26, 46]],
    [10, 274, 18, 2, 68, 2, 69, [6, 28, 50]],
  ];

  function gerarMatrizQR(texto) {
    const bytes = new TextEncoder().encode(String(texto || ''));
    if (!bytes.length) throw new Error('Digite um conteúdo para gerar o QR Code.');

    let spec = null;
    for (const s of QR_SPEC_L) {
      const ver = s[0];
      const capBits = s[1] * 8;
      const lenBits = ver <= 9 ? 8 : 16;
      if (4 + lenBits + bytes.length * 8 <= capBits) { spec = s; break; }
    }
    if (!spec) throw new Error('Texto muito longo (limite offline: 271 bytes). Encurte o texto.');

    const [ver, totalDataCW, ecPB, b1, d1, b2, d2, alignCoords] = spec;
    const size = 17 + 4 * ver;

    // 1. Empacota bits em modo Byte (0100)
    const bits = [];
    const pushBits = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1); };
    pushBits(0x4, 4);
    pushBits(bytes.length, ver <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    const capBits = totalDataCW * 8;
    pushBits(0, Math.min(4, capBits - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCW = new Uint8Array(totalDataCW);
    let bi = 0;
    for (let i = 0; i < bits.length; i += 8) {
      let v = 0;
      for (let k = 0; k < 8; k++) v = (v << 1) | bits[i + k];
      dataCW[bi++] = v;
    }
    const padBytes = [0xec, 0x11];
    let pi = 0;
    while (bi < totalDataCW) dataCW[bi++] = padBytes[pi++ & 1];

    // 2. Divide em blocos, calcula RS e intercala
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    const addBlocks = (qtd, tam) => {
      for (let i = 0; i < qtd; i++) {
        const blk = dataCW.subarray(offset, offset + tam);
        offset += tam;
        dataBlocks.push(blk);
        ecBlocks.push(rsEncode(blk, ecPB));
      }
    };
    addBlocks(b1, d1);
    addBlocks(b2, d2);

    const stream = [];
    const maxDataLen = Math.max(d1, d2);
    for (let i = 0; i < maxDataLen; i++) {
      for (const blk of dataBlocks) if (i < blk.length) stream.push(blk[i]);
    }
    for (let i = 0; i < ecPB; i++) {
      for (const blk of ecBlocks) stream.push(blk[i]);
    }

    // 3. Monta matriz base e marca módulos de função
    const mat = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, val) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        mat[r][c] = val ? 1 : 0;
        isFunc[r][c] = 1;
      }
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr, c = c0 + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const on = (dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6) &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFunc(r, c, on ? 1 : 0);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0 ? 1 : 0);
      setFunc(i, 6, i % 2 === 0 ? 1 : 0);
    }

    // Alignment patterns
    for (let i = 0; i < alignCoords.length; i++) {
      for (let j = 0; j < alignCoords.length; j++) {
        const r = alignCoords[i], c = alignCoords[j];
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const on = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(r + dr, c + dc, on ? 1 : 0);
          }
        }
      }
    }

    // Reserva áreas de Formato e Dark Module
    for (let i = 0; i <= 8; i++) {
      if (i !== 6) { setFunc(8, i, 0); setFunc(i, 8, 0); }
    }
    for (let i = 0; i < 8; i++) setFunc(8, size - 1 - i, 0);
    for (let i = 0; i < 7; i++) setFunc(size - 1 - i, 8, 0);
    setFunc(size - 8, 8, 1);

    // Informação de versão (>= 7)
    if (ver >= 7) {
      let rem = ver << 12;
      for (let i = 5; i >= 0; i--) {
        if ((rem >> (i + 12)) & 1) rem ^= 0x1f25 << i;
      }
      const vBits = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >> i) & 1;
        const a = Math.floor(i / 3);
        const b = size - 11 + (i % 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    // 4. Posiciona os bits de dados em zigue-zague
    let bitIdx = 0;
    const totalBits = stream.length * 8;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const upward = ((right + 1) & 2) === 0;
        const r = upward ? (size - 1 - vert) : vert;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (isFunc[r][c]) continue;
          let bit = 0;
          if (bitIdx < totalBits) {
            bit = (stream[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          mat[r][c] = bit;
        }
      }
    }

    // 5. Escolhe a melhor máscara (0..7) minimizando penalidade
    const maskFn = [
      (r, c) => (r + c) % 2 === 0,
      (r) => r % 2 === 0,
      (_, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
    ];

    function aplicarFormato(grid, mask) {
      // ECC Level L = 01 (1)
      const data = (1 << 3) | mask;
      let rem = data << 10;
      for (let i = 4; i >= 0; i--) {
        if ((rem >> (i + 10)) & 1) rem ^= 0x537 << i;
      }
      const bitsFmt = ((data << 10) | rem) ^ 0x5412;
      for (let i = 0; i <= 5; i++) grid[8][i] = (bitsFmt >> (14 - i)) & 1;
      grid[8][7] = (bitsFmt >> 8) & 1;
      grid[8][8] = (bitsFmt >> 7) & 1;
      grid[7][8] = (bitsFmt >> 6) & 1;
      for (let i = 9; i < 15; i++) grid[14 - i][8] = (bitsFmt >> (14 - i)) & 1;
      for (let i = 0; i < 8; i++) grid[8][size - 1 - i] = (bitsFmt >> i) & 1;
      for (let i = 8; i < 15; i++) grid[size - 15 + i][8] = (bitsFmt >> i) & 1;
      grid[size - 8][8] = 1;
    }

    function penalidade(grid) {
      let pen = 0;
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 1; c < size; c++) {
          if (grid[r][c] === grid[r][c - 1]) {
            run++;
            if (run === 5) pen += 3;
            else if (run > 5) pen += 1;
          } else run = 1;
        }
      }
      for (let c = 0; c < size; c++) {
        let run = 1;
        for (let r = 1; r < size; r++) {
          if (grid[r][c] === grid[r - 1][c]) {
            run++;
            if (run === 5) pen += 3;
            else if (run > 5) pen += 1;
          } else run = 1;
        }
      }
      for (let r = 0; r < size - 1; r++) {
        for (let c = 0; c < size - 1; c++) {
          const v = grid[r][c];
          if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) pen += 3;
        }
      }
      return pen;
    }

    let melhorGrid = null;
    let menorPen = Infinity;
    for (let m = 0; m < 8; m++) {
      const g = mat.map((row) => new Uint8Array(row));
      const fn = maskFn[m];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!isFunc[r][c] && fn(r, c)) g[r][c] ^= 1;
        }
      }
      aplicarFormato(g, m);
      const p = penalidade(g);
      if (p < menorPen) { menorPen = p; melhorGrid = g; }
    }

    return { grid: melhorGrid, size, ver, bytesLen: bytes.length };
  }

  let aba = 'texto';
  let ultimoQR = null;

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card qr-card">',
    '  <div class="qr-head">',
    '    <h3>📱 Gerador de QR Code Offline</h3>',
    '    <button type="button" class="btn-ui" id="qr-fechar">✕</button>',
    '  </div>',
    '  <div class="qr-tabs">',
    '    <button type="button" class="chip ativo" data-qrtab="texto">🔗 Texto / Link</button>',
    '    <button type="button" class="chip" data-qrtab="wifi">📶 Wi-Fi</button>',
    '    <button type="button" class="chip" data-qrtab="wa">💬 WhatsApp</button>',
    '  </div>',
    '  <div class="qr-body">',
    '    <div id="qr-pane-texto" class="field">',
    '      <label for="qr-txt">Texto, URL ou chave PIX</label>',
    '      <textarea id="qr-txt" rows="3" placeholder="https://... ou qualquer texto (até 271 bytes)"></textarea>',
    '    </div>',
    '    <div id="qr-pane-wifi" class="cfg-group" hidden>',
    '      <div class="field"><label for="qr-w-ssid">Nome da rede (SSID)</label><input id="qr-w-ssid" type="text" placeholder="Ex.: WiFi-Escritorio" /></div>',
    '      <div class="qr-grid2">',
    '        <div class="field"><label for="qr-w-pass">Senha</label><input id="qr-w-pass" type="text" placeholder="Senha do Wi-Fi" /></div>',
    '        <div class="field"><label for="qr-w-sec">Segurança</label><select id="qr-w-sec"><option value="WPA">WPA / WPA2</option><option value="WEP">WEP</option><option value="nopass">Aberta</option></select></div>',
    '      </div>',
    '    </div>',
    '    <div id="qr-pane-wa" class="cfg-group" hidden>',
    '      <div class="field"><label for="qr-wa-num">Número com DDD (apenas dígitos)</label><input id="qr-wa-num" type="tel" placeholder="Ex.: 5573982567621" /></div>',
    '      <div class="field"><label for="qr-wa-msg">Mensagem inicial (opcional)</label><input id="qr-wa-msg" type="text" placeholder="Olá! Vim pelo QR Code." /></div>',
    '    </div>',
    '    <div class="qr-stage">',
    '      <canvas id="qr-canvas" width="260" height="260"></canvas>',
    '      <small id="qr-info" style="color:var(--muted); text-align:center;"></small>',
    '    </div>',
    '  </div>',
    '  <div class="qr-foot">',
    '    <button type="button" id="qr-png" class="btn-sec" disabled>⬇ Baixar PNG</button>',
    '    <button type="button" id="qr-inserir" class="btn-primary" disabled>🖼 Inserir na nota</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#qr-canvas');
  const ctx = canvas.getContext('2d');
  const infoEl = modal.querySelector('#qr-info');
  const btnPng = modal.querySelector('#qr-png');
  const btnIns = modal.querySelector('#qr-inserir');

  function escWifi(s) { return String(s || '').replace(/([\\;,:"])/g, '\\$1'); }

  function obterPayload() {
    if (aba === 'wifi') {
      const ssid = modal.querySelector('#qr-w-ssid').value.trim();
      if (!ssid) return '';
      const pass = modal.querySelector('#qr-w-pass').value;
      const sec = modal.querySelector('#qr-w-sec').value;
      return 'WIFI:T:' + sec + ';S:' + escWifi(ssid) + ';' + (sec !== 'nopass' ? ('P:' + escWifi(pass) + ';') : '') + ';';
    }
    if (aba === 'wa') {
      const num = modal.querySelector('#qr-wa-num').value.replace(/\D+/g, '');
      if (!num) return '';
      const msg = modal.querySelector('#qr-wa-msg').value.trim();
      return 'https://wa.me/' + num + (msg ? ('?text=' + encodeURIComponent(msg)) : '');
    }
    return modal.querySelector('#qr-txt').value.trim();
  }

  function atualizarQR() {
    const payload = obterPayload();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (!payload) {
      ultimoQR = null;
      btnPng.disabled = true;
      btnIns.disabled = true;
      infoEl.style.color = 'var(--muted)';
      infoEl.textContent = 'Preencha os campos acima para gerar o QR Code offline.';
      return;
    }

    try {
      const qr = gerarMatrizQR(payload);
      ultimoQR = qr;
      const quiet = 4;
      const totalMod = qr.size + quiet * 2;
      const scale = Math.max(4, Math.floor(320 / totalMod));
      const dim = totalMod * scale;
      canvas.width = dim;
      canvas.height = dim;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, dim, dim);
      ctx.fillStyle = '#111111';
      for (let r = 0; r < qr.size; r++) {
        for (let c = 0; c < qr.size; c++) {
          if (qr.grid[r][c]) {
            ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
          }
        }
      }

      btnPng.disabled = false;
      btnIns.disabled = false;
      infoEl.style.color = 'var(--ok)';
      infoEl.textContent = '✓ Pronto (QR v' + qr.ver + ' · ' + qr.bytesLen + '/271 bytes · 100% offline)';
    } catch (e) {
      ultimoQR = null;
      btnPng.disabled = true;
      btnIns.disabled = true;
      infoEl.style.color = 'var(--danger)';
      infoEl.textContent = '⚠️ ' + ((e && e.message) || 'Erro ao gerar QR Code');
    }
  }

  function trocarAba(nova) {
    aba = nova;
    modal.querySelectorAll('[data-qrtab]').forEach((b) => b.classList.toggle('ativo', b.dataset.qrtab === aba));
    modal.querySelector('#qr-pane-texto').hidden = aba !== 'texto';
    modal.querySelector('#qr-pane-wifi').hidden = aba !== 'wifi';
    modal.querySelector('#qr-pane-wa').hidden = aba !== 'wa';
    atualizarQR();
  }

  modal.querySelector('#qr-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('[data-qrtab]').forEach((b) => { b.onclick = () => trocarAba(b.dataset.qrtab); });
  modal.querySelectorAll('input, textarea, select').forEach((el) => el.addEventListener('input', atualizarQR));

  btnPng.onclick = () => {
    if (!ultimoQR) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'sei-qrcode.png';
    a.click();
    SEI.notify('⬇ QR Code baixado (PNG)');
  };

  btnIns.onclick = () => {
    if (!ultimoQR || typeof SEI.insertInNote !== 'function') return;
    const payload = obterPayload();
    const legenda = payload.slice(0, 60).replace(/[\[\]()]/g, '');
    SEI.insertInNote('\n![QR Code: ' + legenda + '](' + canvas.toDataURL('image/png') + ')\n');
    modal.hidden = true;
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'qrcode-offline',
      icon: '📱',
      label: 'QR Code Offline',
      onClick: () => {
        const cmEl = document.querySelector('#editor-wrap .CodeMirror');
        const sel = cmEl && cmEl.CodeMirror ? cmEl.CodeMirror.getSelection().trim() : '';
        if (sel && sel.length <= 250) {
          modal.querySelector('#qr-txt').value = sel;
          trocarAba('texto');
        } else {
          atualizarQR();
        }
        modal.hidden = false;
      },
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
