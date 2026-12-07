// @nome: Cofre & Senhas (AES-256)
// @versao: 2.0
// @icone: 🔐
// @categoria: Segurança
// @descricao: Criptografe e descriptografe trechos sensíveis com AES-GCM 256-bit (Web Crypto nativo 100% offline), detecte blocos trancados na nota e gere senhas fortes ou frases-chave com cálculo de entropia no mesmo lugar.
// @permissoes: notas=atual, acervo=bloqueado, workspace=bloqueado, ia=off, busca=bloqueada, armazenamento=off

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-cofre-modal';
  const STYLE_ID = 'sei-plg-cofre-style';

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .cf-card { max-width: 500px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .cf-card > * { flex-shrink: 0; }',
    '#' + MODAL_ID + ' .field { min-width: 0; }',
    '#' + MODAL_ID + ' input, #' + MODAL_ID + ' select, #' + MODAL_ID + ' textarea { width: 100%; min-width: 0; box-sizing: border-box; }',
    '.cf-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.cf-head h3 { margin: 0; font-size: 0.96rem; }',
    '.cf-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }',
    '.cf-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.76rem; }',
    '#' + MODAL_ID + ' .cf-body { flex: 1 1 auto; min-height: 200px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.cf-key-row { display: flex; gap: 6px; align-items: center; min-width: 0; }',
    '.cf-key-row input { flex: 1; }',
    '.cf-out { width: 100%; min-height: 88px; padding: 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-family: ui-monospace, Consolas, monospace; font-size: 0.8rem; line-height: 1.45; resize: vertical; }',
    '.cf-st { font-size: 0.76rem; color: var(--muted); min-height: 1.1em; }',
    '.cf-st.ok { color: var(--ok); }',
    '.cf-st.err { color: var(--danger); }',
    '.cf-acts { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }',
    '.cf-pwd-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 11px; font-family: ui-monospace, Consolas, monospace; font-size: 0.98rem; font-weight: 700; word-break: break-all; text-align: center; color: var(--accent); min-height: 44px; user-select: all; }',
    '.cf-meter { height: 6px; border-radius: 999px; background: var(--bg); border: 1px solid var(--border); overflow: hidden; }',
    '.cf-meter-fill { height: 100%; width: 0%; transition: width 0.2s, background 0.2s; }',
    '.cf-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }',
    '.cf-hist { display: flex; flex-direction: column; gap: 4px; max-height: 105px; overflow-y: auto; }',
    '.cf-hitem { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding: 5px 8px; border-radius: 7px; border: 1px solid var(--border); background: var(--bg); font-family: ui-monospace, Consolas, monospace; font-size: 0.74rem; }',
    '.cf-hitem span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Web Crypto (PBKDF2 + AES-GCM 256-bit — 100% compatível com SEI-COFRE[v1:...]) ----------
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

  // ---------- Gerador Criptográfico (crypto.getRandomValues) ----------
  const PALAVRAS = [
    'abacaxi','alvorada','ancora','arara','aurora','bambu','bussola','cacau','camaleao','canela',
    'cascata','cedro','ciclone','colibri','cometa','coral','cristal','duna','eclipse','esmeralda',
    'estrela','falcao','farol','floresta','foguete','galaxia','girassol','granito','horizonte','ilha',
    'ipe','jabuti','jaguar','jasmin','lagoa','lanterna','lince','loto','luar','mangue',
    'mare','meteoro','mirante','montanha','neblina','oceano','onca','orquidea','palmeira','pantera',
    'pedra','pelicano','pimenta','pinheiro','planeta','ponte','prisma','quati','raio','recife',
    'relampago','riacho','rocha','sabia','safira','savana','semente','serra','silencio','solsticio',
    'talisma','tamandua','tempestade','tigre','topazio','torre','trovao','tucano','universo','vale',
    'vento','vereda','violeta','vulcao','zafira','zenite','brisa','caju','dalia','enigma',
    'faisca','geada','harpa','iguana','jambo','kripton','lenda','mosaico','nectar','oasis'
  ];

  function randInt(max) {
    const arr = new Uint32Array(1);
    const lim = Math.floor(0x100000000 / max) * max;
    let v;
    do { crypto.getRandomValues(arr); v = arr[0]; } while (v >= lim);
    return v % max;
  }

  function estimarEntropiaSenha(s) {
    const str = String(s || '');
    if (!str) return 0;
    let pool = 0;
    if (/[a-z]/.test(str)) pool += 26;
    if (/[A-Z]/.test(str)) pool += 26;
    if (/[0-9]/.test(str)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(str)) pool += 32;
    return pool > 0 ? Math.round(str.length * Math.log2(pool)) : 0;
  }

  function infoForcaBits(bits) {
    const pct = Math.min(100, Math.round((bits / 100) * 100));
    const nivel = bits >= 80 ? 'Muito forte' : bits >= 60 ? 'Forte' : bits >= 45 ? 'Moderada' : 'Fraca';
    const cor = bits >= 80 ? 'var(--ok)' : bits >= 60 ? 'var(--accent)' : bits >= 45 ? 'var(--warn)' : 'var(--danger)';
    return { pct, nivel, cor };
  }

  function extrairBlocosDaNota() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas === 'bloqueado') return [];
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const texto = String((nota && nota.content) || '');
    const re = /(?:🔐)?SEI-COFRE\[v1:[A-Za-z0-9+/=]+\]/g;
    const out = [];
    let m;
    while ((m = re.exec(texto)) !== null) out.push(m[0]);
    return out;
  }

  function inserirSeguroNaNota(texto) {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas === 'bloqueado') {
      SEI.notify('🔒 Libere permissão de Notas (Só nota aberta) no botão 🔒 deste plugin.');
      return false;
    }
    return typeof SEI.insertInNote === 'function' ? SEI.insertInNote(texto) : false;
  }

  async function copiarSeguro(txt, msgOk) {
    if (!txt) return;
    try {
      await navigator.clipboard.writeText(txt);
      if (typeof SEI.notify === 'function') SEI.notify(msgOk || '📋 Copiado!');
    } catch (e) {
      if (typeof SEI.notify === 'function') SEI.notify('⚠️ Copie manualmente o conteúdo exibido.');
    }
  }

  // ---------- Estado ----------
  let aba = 'enc';
  let modoPwd = 'senha';
  let blocosNota = [];
  let historicoSessao = [];

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card cf-card">',
    '  <div class="cf-head">',
    '    <h3>🔐 Cofre &amp; Senhas (AES-256)</h3>',
    '    <button type="button" class="btn-ui" id="cf-fechar">✕</button>',
    '  </div>',
    '  <div class="cf-tabs">',
    '    <button type="button" class="chip ativo" data-cftab="enc">🔒 Criptografar</button>',
    '    <button type="button" class="chip" data-cftab="dec" id="cf-tab-dec">🔓 Abrir</button>',
    '    <button type="button" class="chip" data-cftab="pwd">🔑 Gerar Senha</button>',
    '  </div>',

    '  <!-- ABA 1: CRIPTOGRAFAR -->',
    '  <div id="cf-pane-enc" class="cf-body">',
    '    <div class="field"><label for="cf-rotulo">Rótulo visível opcional</label><input id="cf-rotulo" type="text" placeholder="Ex.: Senhas do servidor / Chaves privadas" /></div>',
    '    <div class="field"><label for="cf-plain">Texto secreto</label><textarea id="cf-plain" rows="4" placeholder="Escreva ou cole o conteúdo que deseja proteger..."></textarea></div>',
    '    <div class="field">',
    '      <label for="cf-pass-enc">Senha de proteção</label>',
    '      <div class="cf-key-row">',
    '        <input id="cf-pass-enc" type="password" autocomplete="new-password" placeholder="Crie ou gere uma senha forte..." />',
    '        <button type="button" class="btn-ui" id="cf-eye-enc" title="Mostrar/ocultar senha">👁</button>',
    '        <button type="button" class="btn-ui" id="cf-gen-pass" title="Ir ao Gerador de Senhas">🎲</button>',
    '      </div>',
    '      <div class="cf-meter" style="margin-top:4px;"><div id="cf-enc-fill" class="cf-meter-fill"></div></div>',
    '      <small id="cf-enc-ent" style="color:var(--muted); font-size:0.71rem;"></small>',
    '    </div>',
    '    <div class="cf-acts"><button type="button" id="cf-btn-enc" class="btn-primary">🔒 Criptografar (AES-256)</button></div>',
    '    <div id="cf-st-enc" class="cf-st">A senha nunca é salva em disco. Se perdê-la, não há recuperação.</div>',
    '    <textarea id="cf-out-enc" class="cf-out" readonly placeholder="O bloco 🔐SEI-COFRE[v1:...] aparecerá aqui..."></textarea>',
    '    <div class="cf-acts">',
    '      <button type="button" id="cf-copy-enc" class="btn-sec" disabled>📋 Copiar</button>',
    '      <button type="button" id="cf-ins-enc" class="btn-primary" disabled>＋ Inserir na nota</button>',
    '    </div>',
    '  </div>',

    '  <!-- ABA 2: DESCRIPTOGRAFAR -->',
    '  <div id="cf-pane-dec" class="cf-body" hidden>',
    '    <div id="cf-nota-box" class="field" hidden>',
    '      <label for="cf-sel-bloco">Blocos encontrados na nota aberta</label>',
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

    '  <!-- ABA 3: GERADOR DE SENHAS -->',
    '  <div id="cf-pane-pwd" class="cf-body" hidden>',
    '    <div style="display:flex; gap:6px;">',
    '      <button type="button" class="chip ativo" data-pm="senha" style="flex:1; text-align:center;">🔐 Senha aleatória</button>',
    '      <button type="button" class="chip" data-pm="frase" style="flex:1; text-align:center;">💬 Frase-chave</button>',
    '    </div>',
    '    <div id="cf-pwd-out" class="cf-pwd-box"></div>',
    '    <div class="cf-meter"><div id="cf-pwd-fill" class="cf-meter-fill"></div></div>',
    '    <small id="cf-pwd-ent" style="color:var(--muted); text-align:center;"></small>',
    '    <div id="cf-opt-senha" style="display:flex; flex-direction:column; gap:7px;">',
    '      <label style="font-size:0.78rem; display:flex; justify-content:space-between;"><span>Tamanho</span><strong id="cf-len-v">18</strong></label>',
    '      <input type="range" id="cf-len" min="8" max="48" value="18" />',
    '      <div class="cf-grid2">',
    '        <label class="check-row"><input type="checkbox" id="cf-up" checked /> Maiúsculas (A–Z)</label>',
    '        <label class="check-row"><input type="checkbox" id="cf-lo" checked /> Minúsculas (a–z)</label>',
    '        <label class="check-row"><input type="checkbox" id="cf-nu" checked /> Números (0–9)</label>',
    '        <label class="check-row"><input type="checkbox" id="cf-sy" checked /> Símbolos (!@#$)</label>',
    '      </div>',
    '      <label class="check-row"><input type="checkbox" id="cf-amb" checked /> Evitar ambíguos (0, O, l, 1, I)</label>',
    '    </div>',
    '    <div id="cf-opt-frase" style="display:flex; flex-direction:column; gap:7px;" hidden>',
    '      <label style="font-size:0.78rem; display:flex; justify-content:space-between;"><span>Palavras</span><strong id="cf-wlen-v">5</strong></label>',
    '      <input type="range" id="cf-wlen" min="3" max="8" value="5" />',
    '      <div class="cf-grid2">',
    '        <label class="check-row"><input type="checkbox" id="cf-wcap" checked /> Capitalizar</label>',
    '        <label class="check-row"><input type="checkbox" id="cf-wnum" checked /> Incluir número</label>',
    '      </div>',
    '      <div class="field"><label for="cf-wsep">Separador</label><select id="cf-wsep"><option value="-">Hífen (-)</option><option value="_">Underline (_)</option><option value=".">Ponto (.)</option><option value=" ">Espaço</option></select></div>',
    '    </div>',
    '    <div class="cf-acts" style="justify-content:space-between;">',
    '      <button type="button" id="cf-pwd-gerar" class="btn-primary" style="flex:1;">🎲 Gerar nova</button>',
    '      <button type="button" id="cf-pwd-copy" class="btn-sec">📋 Copiar</button>',
    '      <button type="button" id="cf-pwd-ins" class="btn-sec">＋ Inserir</button>',
    '    </div>',
    '    <div class="cf-acts" style="justify-content:stretch;">',
    '      <button type="button" id="cf-pwd-to-secret" class="btn-sec" style="flex:1;" title="Coloca a senha gerada no texto secreto para criptografar">🔒 Proteger no Cofre</button>',
    '      <button type="button" id="cf-pwd-to-key" class="btn-sec" style="flex:1;" title="Usa a senha gerada como chave de criptografia">🗝️ Usar como chave</button>',
    '    </div>',
    '    <small style="color:var(--muted); font-size:0.72rem;">Histórico temporário (apenas nesta sessão — apagado ao fechar):</small>',
    '    <div id="cf-pwd-hist" class="cf-hist"></div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  // ---------- Helpers UI ----------
  function limparSensiveis() {
    modal.querySelector('#cf-pass-enc').value = '';
    modal.querySelector('#cf-pass-dec').value = '';
    modal.querySelector('#cf-out-dec').value = '';
    modal.querySelector('#cf-copy-dec').disabled = true;
    modal.querySelector('#cf-enc-fill').style.width = '0%';
    modal.querySelector('#cf-enc-ent').textContent = '';
    historicoSessao = [];
    modal.querySelector('#cf-pwd-hist').innerHTML = '';
  }

  function fecharModal() {
    limparSensiveis();
    modal.hidden = true;
  }

  function atualizarForcaChaveEnc() {
    const s = modal.querySelector('#cf-pass-enc').value;
    const fill = modal.querySelector('#cf-enc-fill');
    const lbl = modal.querySelector('#cf-enc-ent');
    if (!s) { fill.style.width = '0%'; lbl.textContent = ''; return; }
    const bits = estimarEntropiaSenha(s);
    const info = infoForcaBits(bits);
    fill.style.width = info.pct + '%';
    fill.style.background = info.cor;
    lbl.textContent = 'Força da senha: ' + info.nivel + ' (~' + bits + ' bits)';
  }

  function atualizarBlocosDaNota() {
    blocosNota = extrairBlocosDaNota();
    const tabDec = modal.querySelector('#cf-tab-dec');
    tabDec.textContent = blocosNota.length ? ('🔓 Abrir (' + blocosNota.length + ')') : '🔓 Abrir';
    const box = modal.querySelector('#cf-nota-box');
    const sel = modal.querySelector('#cf-sel-bloco');
    sel.innerHTML = '';
    if (!blocosNota.length) { box.hidden = true; return; }
    box.hidden = false;
    blocosNota.forEach((b, i) => {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = 'Bloco #' + (i + 1) + ' (' + b.slice(0, 28) + '...)';
      sel.appendChild(opt);
    });
    modal.querySelector('#cf-cipher').value = blocosNota[0];
  }

  function renderHistoricoPwd() {
    const histEl = modal.querySelector('#cf-pwd-hist');
    histEl.innerHTML = '';
    for (const s of historicoSessao) {
      const row = document.createElement('div');
      row.className = 'cf-hitem';
      const sp = document.createElement('span');
      sp.textContent = s;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn-sec'; b.style.cssText = 'padding:2px 6px; font-size:0.7rem;'; b.textContent = '📋';
      b.onclick = () => copiarSeguro(s, '🔑 Senha copiada!');
      row.append(sp, b);
      histEl.appendChild(row);
    }
  }

  function gerarSenha() {
    let resultado = '';
    let bits = 0;

    if (modoPwd === 'senha') {
      const len = Number(modal.querySelector('#cf-len').value) || 18;
      const semAmb = modal.querySelector('#cf-amb').checked;
      const f = (s) => (semAmb ? s.replace(/[0Ol1I]/g, '') : s);
      const grupos = [];
      if (modal.querySelector('#cf-up').checked) grupos.push(f('ABCDEFGHIJKLMNOPQRSTUVWXYZ'));
      if (modal.querySelector('#cf-lo').checked) grupos.push(f('abcdefghijklmnopqrstuvwxyz'));
      if (modal.querySelector('#cf-nu').checked) grupos.push(f('0123456789'));
      if (modal.querySelector('#cf-sy').checked) grupos.push('!@#$%&*()-_=+[]{}?');
      if (!grupos.length) grupos.push(f('abcdefghijklmnopqrstuvwxyz0123456789'));

      const pool = grupos.join('');
      const chars = [];
      for (const g of grupos) if (chars.length < len) chars.push(g[randInt(g.length)]);
      while (chars.length < len) chars.push(pool[randInt(pool.length)]);
      for (let i = chars.length - 1; i > 0; i--) {
        const j = randInt(i + 1);
        const tmp = chars[i]; chars[i] = chars[j]; chars[j] = tmp;
      }
      resultado = chars.join('');
      bits = Math.round(len * Math.log2(pool.length));
    } else {
      const qtd = Number(modal.querySelector('#cf-wlen').value) || 5;
      const cap = modal.querySelector('#cf-wcap').checked;
      const num = modal.querySelector('#cf-wnum').checked;
      const sep = modal.querySelector('#cf-wsep').value;
      const escolhidas = [];
      for (let i = 0; i < qtd; i++) {
        let w = PALAVRAS[randInt(PALAVRAS.length)];
        if (cap) w = w.charAt(0).toUpperCase() + w.slice(1);
        escolhidas.push(w);
      }
      if (num) escolhidas.push(String(10 + randInt(90)));
      resultado = escolhidas.join(sep);
      bits = Math.round(qtd * Math.log2(PALAVRAS.length) + (num ? Math.log2(90) : 0));
    }

    const info = infoForcaBits(bits);
    modal.querySelector('#cf-pwd-out').textContent = resultado;
    const fill = modal.querySelector('#cf-pwd-fill');
    fill.style.width = info.pct + '%';
    fill.style.background = info.cor;
    modal.querySelector('#cf-pwd-ent').textContent = 'Entropia estimada: ~' + bits + ' bits (' + info.nivel + ')';

    historicoSessao.unshift(resultado);
    historicoSessao = historicoSessao.slice(0, 6);
    renderHistoricoPwd();
  }

  function trocarAba(nova) {
    aba = nova;
    modal.querySelectorAll('[data-cftab]').forEach((b) => b.classList.toggle('ativo', b.dataset.cftab === aba));
    modal.querySelector('#cf-pane-enc').hidden = aba !== 'enc';
    modal.querySelector('#cf-pane-dec').hidden = aba !== 'dec';
    modal.querySelector('#cf-pane-pwd').hidden = aba !== 'pwd';
    if (aba === 'dec') atualizarBlocosDaNota();
    if (aba === 'pwd' && !modal.querySelector('#cf-pwd-out').textContent) gerarSenha();
  }

  // ---------- Eventos ----------
  modal.querySelector('#cf-fechar').onclick = fecharModal;
  modal.onclick = (e) => { if (e.target === modal) fecharModal(); };
  modal.querySelectorAll('[data-cftab]').forEach((b) => { b.onclick = () => trocarAba(b.dataset.cftab); });

  modal.querySelector('#cf-eye-enc').onclick = () => {
    const inp = modal.querySelector('#cf-pass-enc');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  };
  modal.querySelector('#cf-eye-dec').onclick = () => {
    const inp = modal.querySelector('#cf-pass-dec');
    inp.type = inp.type === 'password' ? 'text' : 'password';
  };
  modal.querySelector('#cf-pass-enc').addEventListener('input', atualizarForcaChaveEnc);
  modal.querySelector('#cf-gen-pass').onclick = () => { trocarAba('pwd'); gerarSenha(); };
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
      stEl.textContent = '✓ Criptografado (PBKDF2 120k + AES-GCM 256-bit).';
    } catch (e) {
      stEl.className = 'cf-st err';
      stEl.textContent = '⚠️ ' + ((e && e.message) || 'Falha ao criptografar.');
    }
  };

  modal.querySelector('#cf-copy-enc').onclick = () => copiarSeguro(modal.querySelector('#cf-out-enc').value, '📋 Bloco criptografado copiado!');
  modal.querySelector('#cf-ins-enc').onclick = () => {
    const v = modal.querySelector('#cf-out-enc').value;
    if (!v) return;
    if (inserirSeguroNaNota('\n' + v + '\n')) {
      modal.querySelector('#cf-plain').value = '';
      fecharModal();
    }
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

  modal.querySelector('#cf-copy-dec').onclick = () => copiarSeguro(modal.querySelector('#cf-out-dec').value, '📋 Texto descriptografado copiado!');
  modal.querySelector('#cf-limpar-dec').onclick = () => {
    modal.querySelector('#cf-pass-dec').value = '';
    modal.querySelector('#cf-out-dec').value = '';
    modal.querySelector('#cf-copy-dec').disabled = true;
    modal.querySelector('#cf-st-dec').textContent = 'Tela limpa.';
  };

  // Eventos Aba Gerador
  modal.querySelectorAll('[data-pm]').forEach((b) => {
    b.onclick = () => {
      modoPwd = b.dataset.pm;
      modal.querySelectorAll('[data-pm]').forEach((x) => x.classList.toggle('ativo', x.dataset.pm === modoPwd));
      modal.querySelector('#cf-opt-senha').hidden = modoPwd !== 'senha';
      modal.querySelector('#cf-opt-frase').hidden = modoPwd !== 'frase';
      gerarSenha();
    };
  });
  modal.querySelector('#cf-len').oninput = (e) => { modal.querySelector('#cf-len-v').textContent = e.target.value; gerarSenha(); };
  modal.querySelector('#cf-wlen').oninput = (e) => { modal.querySelector('#cf-wlen-v').textContent = e.target.value; gerarSenha(); };
  modal.querySelector('#cf-wsep').onchange = gerarSenha;
  modal.querySelectorAll('#cf-pane-pwd input[type="checkbox"]').forEach((c) => { c.onchange = gerarSenha; });
  modal.querySelector('#cf-pwd-gerar').onclick = gerarSenha;
  modal.querySelector('#cf-pwd-copy').onclick = () => copiarSeguro(modal.querySelector('#cf-pwd-out').textContent, '🔑 Senha copiada!');
  modal.querySelector('#cf-pwd-ins').onclick = () => {
    const v = modal.querySelector('#cf-pwd-out').textContent;
    if (v && inserirSeguroNaNota('`' + v + '`')) fecharModal();
  };
  modal.querySelector('#cf-pwd-to-secret').onclick = () => {
    const v = modal.querySelector('#cf-pwd-out').textContent;
    if (!v) return;
    const plainEl = modal.querySelector('#cf-plain');
    plainEl.value = plainEl.value.trim() ? (plainEl.value.trimEnd() + '\nSenha: ' + v) : ('Senha: ' + v);
    trocarAba('enc');
    modal.querySelector('#cf-pass-enc').focus();
    SEI.notify('🔒 Senha enviada para o texto secreto — defina a senha mestra do cofre.');
  };
  modal.querySelector('#cf-pwd-to-key').onclick = () => {
    const v = modal.querySelector('#cf-pwd-out').textContent;
    if (!v) return;
    const passEl = modal.querySelector('#cf-pass-enc');
    passEl.value = v;
    passEl.type = 'text';
    atualizarForcaChaveEnc();
    copiarSeguro(v, '🗝️ Definida como chave do cofre e copiada!');
    trocarAba('enc');
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) fecharModal(); };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'cofre-cripto',
      icon: '🔐',
      label: 'Cofre & Senhas',
      title: 'Abrir Cofre AES-256 e Gerador de Senhas',
      onClick: () => {
        atualizarBlocosDaNota();
        trocarAba(blocosNota.length ? 'dec' : 'enc');
        modal.hidden = false;
      },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      limparSensiveis();
      document.removeEventListener('keydown', onEsc);
      if (modal.parentNode) modal.parentNode.removeChild(modal);
      if (st.parentNode) st.parentNode.removeChild(st);
    });
  }
})();
