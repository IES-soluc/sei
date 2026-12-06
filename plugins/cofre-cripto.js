// @nome: Cofre Cripto (AES-256)
// @versao: 1.0
// @icone: 🔐
// @categoria: Segurança
// @descricao: Criptografe e descriptografe trechos sensíveis com senha usando AES-GCM 256-bit (Web Crypto nativo 100% offline) e detecte blocos trancados direto da nota aberta.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-cofre-modal';
  const STYLE_ID = 'sei-plg-cofre-style';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .cf-card { max-width: 460px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .field { min-width: 0; }',
    '#' + MODAL_ID + ' input, #' + MODAL_ID + ' select, #' + MODAL_ID + ' textarea { width: 100%; min-width: 0; box-sizing: border-box; }',
    '.cf-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.cf-head h3 { margin: 0; font-size: 0.96rem; }',
    '.cf-tabs { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6px; flex-shrink: 0; }',
    '.cf-tabs .chip { text-align: center; padding: 6px 6px; font-size: 0.78rem; }',
    '.cf-body { flex: 1; min-height: 200px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.cf-key-row { display: flex; gap: 6px; align-items: center; min-width: 0; }',
    '.cf-key-row input { flex: 1; }',
    '.cf-out { width: 100%; min-height: 95px; padding: 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-family: ui-monospace, Consolas, monospace; font-size: 0.8rem; line-height: 1.45; resize: vertical; }',
    '.cf-st { font-size: 0.76rem; color: var(--muted); min-height: 1.1em; }',
    '.cf-st.ok { color: var(--ok); }',
    '.cf-st.err { color: var(--danger); }',
    '.cf-acts { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }'
  ].join('\n');
  document.head.appendChild(st);

  function bytesParaB64(bytes) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function b64ParaBytes(b64) {
    const bin = atob(String(b64 || '').replace(/\s+/g, ''));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function derivarChave(senha, salt) {
    const enc = new TextEncoder();
    const keyMat = await crypto.subtle.importKey('raw', enc.encode(senha), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' },
      keyMat,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function criptografarTexto(texto, senha) {
    if (!window.crypto || !crypto.subtle) {
      throw new Error('Web Crypto requer HTTPS ou localhost.');
    }
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const chave = await derivarChave(senha, salt);
    const enc = new TextEncoder();
    const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, chave, enc.encode(texto));
    const cipherBytes = new Uint8Array(cipherBuf);
    const pacote = new Uint8Array(16 + 12 + cipherBytes.length);
    pacote.set(salt, 0);
    pacote.set(iv, 16);
    pacote.set(cipherBytes, 28);
    return '🔐SEI-COFRE[v1:' + bytesParaB64(pacote) + ']';
  }

  async function descriptografarPacote(bloco, senha) {
    if (!window.crypto || !crypto.subtle) {
      throw new Error('Web Crypto requer HTTPS ou localhost.');
    }
    const m = String(bloco || '').match(/SEI-COFRE\[v1:([A-Za-z0-9+/=\s]+)\]/);
    const b64 = m ? m[1] : String(bloco || '').trim();
    if (!b64) throw new Error('Cole um bloco 🔐SEI-COFRE[v1:...] válido.');
    const pacote = b64ParaBytes(b64);
    if (pacote.length < 29) throw new Error('Bloco criptografado inválido ou incompleto.');
    const salt = pacote.subarray(0, 16);
    const iv = pacote.subarray(16, 28);
    const dados = pacote.subarray(28);
    const chave = await derivarChave(senha, salt);
    try {
      const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, chave, dados);
      return new TextDecoder().decode(plainBuf);
    } catch (e) {
      throw new Error('Senha incorreta ou conteúdo adulterado.');
    }
  }

  function extrairBlocosDaNota() {
    const cmEl = document.querySelector('#editor-wrap .CodeMirror');
    const cm = cmEl && cmEl.CodeMirror ? cmEl.CodeMirror : null;
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const texto = cm ? cm.getValue() : String((nota && nota.content) || '');
    const re = /(?:🔐)?SEI-COFRE\[v1:[A-Za-z0-9+/=]+\]/g;
    const out = [];
    let m;
    while ((m = re.exec(texto)) !== null) {
      out.push(m[0]);
    }
    return out;
  }

  let aba = 'enc';
  let blocosNota = [];

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card cf-card">',
    '  <div class="cf-head">',
    '    <h3>🔐 Cofre de Trechos (AES-256)</h3>',
    '    <button type="button" class="btn-ui" id="cf-fechar">✕</button>',
    '  </div>',
    '  <div class="cf-tabs">',
    '    <button type="button" class="chip ativo" data-cftab="enc">🔒 Criptografar</button>',
    '    <button type="button" class="chip" data-cftab="dec" id="cf-tab-dec">🔓 Descriptografar</button>',
    '  </div>',
    '  <div id="cf-pane-enc" class="cf-body">',
    '    <div class="field"><label for="cf-rotulo">Rótulo visível opcional</label><input id="cf-rotulo" type="text" placeholder="Ex.: Senhas do servidor / Diário privado" /></div>',
    '    <div class="field"><label for="cf-plain">Texto secreto</label><textarea id="cf-plain" rows="4" placeholder="Escreva ou cole o texto que deseja proteger..."></textarea></div>',
    '    <div class="field"><label for="cf-pass-enc">Senha de proteção</label><div class="cf-key-row"><input id="cf-pass-enc" type="password" autocomplete="new-password" placeholder="Crie uma senha forte..." /><button type="button" class="btn-ui" id="cf-eye-enc">👁</button></div></div>',
    '    <div class="cf-acts"><button type="button" id="cf-btn-enc" class="btn-primary">🔒 Criptografar</button></div>',
    '    <div id="cf-st-enc" class="cf-st">A senha nunca é salva. Se perdê-la, não há como recuperar.</div>',
    '    <textarea id="cf-out-enc" class="cf-out" readonly placeholder="O bloco criptografado aparecerá aqui..."></textarea>',
    '    <div class="cf-acts">',
    '      <button type="button" id="cf-copy-enc" class="btn-sec" disabled>📋 Copiar</button>',
    '      <button type="button" id="cf-ins-enc" class="btn-primary" disabled>＋ Inserir na nota</button>',
    '    </div>',
    '  </div>',
    '  <div id="cf-pane-dec" class="cf-body" hidden>',
    '    <div id="cf-nota-box" class="field" hidden>',
    '      <label for="cf-sel-bloco">Blocos encontrados na nota atual</label>',
    '      <select id="cf-sel-bloco"></select>',
    '    </div>',
    '    <div class="field"><label for="cf-cipher">Bloco criptografado (🔐SEI-COFRE[v1:...])</label><textarea id="cf-cipher" rows="3" placeholder="Cole o bloco criptografado ou escolha um da nota acima..."></textarea></div>',
    '    <div class="field"><label for="cf-pass-dec">Senha</label><div class="cf-key-row"><input id="cf-pass-dec" type="password" autocomplete="off" placeholder="Digite a senha..." /><button type="button" class="btn-ui" id="cf-eye-dec">👁</button></div></div>',
    '    <div class="cf-acts"><button type="button" id="cf-btn-dec" class="btn-primary">🔓 Descriptografar</button></div>',
    '    <div id="cf-st-dec" class="cf-st"></div>',
    '    <textarea id="cf-out-dec" class="cf-out" readonly placeholder="O texto original aparecerá aqui..."></textarea>',
    '    <div class="cf-acts">',
    '      <button type="button" id="cf-copy-dec" class="btn-sec" disabled>📋 Copiar texto</button>',
    '      <button type="button" id="cf-limpar-dec" class="btn-sec">🧹 Limpar tela</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function limparSenhas() {
    modal.querySelector('#cf-pass-enc').value = '';
    modal.querySelector('#cf-pass-dec').value = '';
    modal.querySelector('#cf-out-dec').value = '';
    modal.querySelector('#cf-copy-dec').disabled = true;
  }

  function atualizarBlocosDaNota() {
    blocosNota = extrairBlocosDaNota();
    const tabDec = modal.querySelector('#cf-tab-dec');
    tabDec.textContent = blocosNota.length ? ('🔓 Descriptografar (' + blocosNota.length + ')') : '🔓 Descriptografar';
    const box = modal.querySelector('#cf-nota-box');
    const sel = modal.querySelector('#cf-sel-bloco');
    sel.innerHTML = '';
    if (!blocosNota.length) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    blocosNota.forEach((b, i) => {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = 'Bloco #' + (i + 1) + ' (' + b.slice(0, 28) + '...)';
      sel.appendChild(opt);
    });
    modal.querySelector('#cf-cipher').value = blocosNota[0];
  }

  function trocarAba(nova) {
    aba = nova;
    modal.querySelectorAll('[data-cftab]').forEach((b) => b.classList.toggle('ativo', b.dataset.cftab === aba));
    modal.querySelector('#cf-pane-enc').hidden = aba !== 'enc';
    modal.querySelector('#cf-pane-dec').hidden = aba !== 'dec';
    if (aba === 'dec') atualizarBlocosDaNota();
  }

  modal.querySelector('#cf-fechar').onclick = () => { limparSenhas(); modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) { limparSenhas(); modal.hidden = true; } };
  modal.querySelectorAll('[data-cftab]').forEach((b) => { b.onclick = () => trocarAba(b.dataset.cftab); });

  modal.querySelector('#cf-eye-enc').onclick = () => {
    const inp = modal.querySelector('#cf-pass-enc');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  };
  modal.querySelector('#cf-eye-dec').onclick = () => {
    const inp = modal.querySelector('#cf-pass-dec');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  };
  modal.querySelector('#cf-sel-bloco').onchange = (e) => {
    const idx = Number(e.target.value);
    if (blocosNota[idx]) modal.querySelector('#cf-cipher').value = blocosNota[idx];
  };

  modal.querySelector('#cf-btn-enc').onclick = async () => {
    const plain = modal.querySelector('#cf-plain').value;
    const senha = modal.querySelector('#cf-pass-enc').value;
    const rotulo = modal.querySelector('#cf-rotulo').value.trim();
    const stEl = modal.querySelector('#cf-st-enc');
    if (!plain.trim()) { stEl.className = 'cf-st err'; stEl.textContent = '⚠️ Digite o texto secreto.'; return; }
    if (senha.length < 4) { stEl.className = 'cf-st err'; stEl.textContent = '⚠️ Use uma senha com pelo menos 4 caracteres.'; return; }

    stEl.className = 'cf-st'; stEl.textContent = '⏳ Criptografando localmente (AES-256)...';
    try {
      const bloco = await criptografarTexto(plain, senha);
      const saida = rotulo ? ('**' + rotulo + ':**\n`' + bloco + '`') : ('`' + bloco + '`');
      modal.querySelector('#cf-out-enc').value = saida;
      modal.querySelector('#cf-copy-enc').disabled = false;
      modal.querySelector('#cf-ins-enc').disabled = false;
      stEl.className = 'cf-st ok';
      stEl.textContent = '✓ Criptografado com sucesso (PBKDF2 + AES-GCM 256-bit).';
    } catch (e) {
      stEl.className = 'cf-st err';
      stEl.textContent = '⚠️ ' + ((e && e.message) || 'Falha ao criptografar.');
    }
  };

  modal.querySelector('#cf-copy-enc').onclick = async () => {
    const v = modal.querySelector('#cf-out-enc').value;
    if (!v) return;
    try { await navigator.clipboard.writeText(v); SEI.notify('📋 Bloco criptografado copiado!'); } catch (e) {}
  };
  modal.querySelector('#cf-ins-enc').onclick = () => {
    const v = modal.querySelector('#cf-out-enc').value;
    if (!v || typeof SEI.insertInNote !== 'function') return;
    SEI.insertInNote('\n' + v + '\n');
    modal.querySelector('#cf-plain').value = '';
    limparSenhas();
    modal.hidden = true;
  };

  modal.querySelector('#cf-btn-dec').onclick = async () => {
    const cipher = modal.querySelector('#cf-cipher').value.trim();
    const senha = modal.querySelector('#cf-pass-dec').value;
    const stEl = modal.querySelector('#cf-st-dec');
    if (!cipher) { stEl.className = 'cf-st err'; stEl.textContent = '⚠️ Cole ou selecione um bloco criptografado.'; return; }
    if (!senha) { stEl.className = 'cf-st err'; stEl.textContent = '⚠️ Digite a senha.'; return; }

    stEl.className = 'cf-st'; stEl.textContent = '⏳ Descriptografando...';
    try {
      const plain = await descriptografarPacote(cipher, senha);
      modal.querySelector('#cf-out-dec').value = plain;
      modal.querySelector('#cf-copy-dec').disabled = false;
      stEl.className = 'cf-st ok';
      stEl.textContent = '✓ Conteúdo destrancado localmente!';
    } catch (e) {
      modal.querySelector('#cf-out-dec').value = '';
      modal.querySelector('#cf-copy-dec').disabled = true;
      stEl.className = 'cf-st err';
      stEl.textContent = '⚠️ ' + ((e && e.message) || 'Falha ao descriptografar.');
    }
  };

  modal.querySelector('#cf-copy-dec').onclick = async () => {
    const v = modal.querySelector('#cf-out-dec').value;
    if (!v) return;
    try { await navigator.clipboard.writeText(v); SEI.notify('📋 Texto descriptografado copiado!'); } catch (e) {}
  };
  modal.querySelector('#cf-limpar-dec').onclick = () => {
    limparSenhas();
    modal.querySelector('#cf-st-dec').textContent = 'Tela limpa.';
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) { limparSenhas(); modal.hidden = true; } };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'cofre-cripto',
      icon: '🔐',
      label: 'Cofre Cripto (AES-256)',
      onClick: () => {
        atualizarBlocosDaNota();
        const cmEl = document.querySelector('#editor-wrap .CodeMirror');
        const sel = cmEl && cmEl.CodeMirror ? cmEl.CodeMirror.getSelection() : '';
        if (sel && /SEI-COFRE\[v1:/.test(sel)) {
          trocarAba('dec');
          modal.querySelector('#cf-cipher').value = sel.trim();
        } else if (sel) {
          trocarAba('enc');
          modal.querySelector('#cf-plain').value = sel;
        } else {
          trocarAba(blocosNota.length ? 'dec' : 'enc');
        }
        modal.hidden = false;
      },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      limparSenhas();
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
