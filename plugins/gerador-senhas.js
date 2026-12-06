// @nome: Gerador de Senhas
// @versao: 1.0
// @icone: 🔑
// @categoria: Segurança
// @descricao: Gera senhas fortes e frases-chave memoráveis 100% offline usando crypto.getRandomValues, com cálculo real de entropia (bits) e cópia rápida.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-pwd-modal';
  const STYLE_ID = 'sei-plg-pwd-style';

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .pwd-card { max-width: 440px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow-y: auto; }',
    '#' + MODAL_ID + ' .pwd-card > * { flex-shrink: 0; }',
    '.pwd-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.pwd-head h3 { margin: 0; font-size: 0.96rem; }',
    '.pwd-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 11px; font-family: ui-monospace, Consolas, monospace; font-size: 1rem; font-weight: 700; word-break: break-all; text-align: center; color: var(--accent); min-height: 46px; }',
    '.pwd-meter { height: 7px; border-radius: 999px; background: var(--bg); border: 1px solid var(--border); overflow: hidden; }',
    '.pwd-meter-fill { height: 100%; width: 0%; transition: width 0.2s, background 0.2s; }',
    '.pwd-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6px; }',
    '.pwd-hist { display: flex; flex-direction: column; gap: 4px; max-height: 110px; overflow-y: auto; }',
    '.pwd-hitem { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding: 5px 8px; border-radius: 7px; border: 1px solid var(--border); background: var(--bg); font-family: ui-monospace, Consolas, monospace; font-size: 0.75rem; }',
    '.pwd-hitem span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }'
  ].join('\n');
  document.head.appendChild(st);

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

  let modo = 'senha'; // 'senha' | 'frase'
  let historicoSessao = [];

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card pwd-card">',
    '  <div class="pwd-head">',
    '    <h3>🔑 Gerador de Senhas</h3>',
    '    <button type="button" class="btn-ui" id="pwd-fechar">✕</button>',
    '  </div>',
    '  <div style="display:flex; gap:6px;">',
    '    <button type="button" class="chip ativo" data-pm="senha" style="flex:1; text-align:center;">🔐 Senha aleatória</button>',
    '    <button type="button" class="chip" data-pm="frase" style="flex:1; text-align:center;">💬 Frase-chave</button>',
    '  </div>',
    '  <div id="pwd-out" class="pwd-box"></div>',
    '  <div class="pwd-meter"><div id="pwd-fill" class="pwd-meter-fill"></div></div>',
    '  <small id="pwd-ent" style="color:var(--muted); text-align:center;"></small>',
    '  <div id="pwd-opt-senha" style="display:flex; flex-direction:column; gap:8px;">',
    '    <label style="font-size:0.8rem; display:flex; justify-content:space-between;"><span>Tamanho</span><strong id="pwd-len-v">16</strong></label>',
    '    <input type="range" id="pwd-len" min="8" max="48" value="16" />',
    '    <div class="pwd-grid">',
    '      <label class="check-row"><input type="checkbox" id="pwd-up" checked /> Maiúsculas (A–Z)</label>',
    '      <label class="check-row"><input type="checkbox" id="pwd-lo" checked /> Minúsculas (a–z)</label>',
    '      <label class="check-row"><input type="checkbox" id="pwd-nu" checked /> Números (0–9)</label>',
    '      <label class="check-row"><input type="checkbox" id="pwd-sy" checked /> Símbolos (!@#$)</label>',
    '    </div>',
    '    <label class="check-row"><input type="checkbox" id="pwd-amb" checked /> Evitar ambíguos (0, O, l, 1, I)</label>',
    '  </div>',
    '  <div id="pwd-opt-frase" style="display:flex; flex-direction:column; gap:8px;" hidden>',
    '    <label style="font-size:0.8rem; display:flex; justify-content:space-between;"><span>Quantidade de palavras</span><strong id="pwd-wlen-v">5</strong></label>',
    '    <input type="range" id="pwd-wlen" min="3" max="8" value="5" />',
    '    <div class="pwd-grid">',
    '      <label class="check-row"><input type="checkbox" id="pwd-wcap" checked /> Capitalizar</label>',
    '      <label class="check-row"><input type="checkbox" id="pwd-wnum" checked /> Incluir número</label>',
    '    </div>',
    '  </div>',
    '  <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '    <button type="button" id="pwd-gerar" class="btn-primary" style="flex:1;">🎲 Gerar nova</button>',
    '    <button type="button" id="pwd-copiar" class="btn-sec">📋 Copiar</button>',
    '    <button type="button" id="pwd-inserir" class="btn-sec">＋ Inserir</button>',
    '  </div>',
    '  <small style="color:var(--muted);">💡 Dica: proteja senhas sensíveis no plugin 🔒 Cofre Cripto (AES-256). Histórico abaixo existe só nesta sessão.</small>',
    '  <div id="pwd-hist" class="pwd-hist"></div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const outEl = modal.querySelector('#pwd-out');
  const fillEl = modal.querySelector('#pwd-fill');
  const entEl = modal.querySelector('#pwd-ent');
  const histEl = modal.querySelector('#pwd-hist');

  function renderHistorico() {
    histEl.innerHTML = '';
    for (const s of historicoSessao) {
      const row = document.createElement('div');
      row.className = 'pwd-hitem';
      const sp = document.createElement('span');
      sp.textContent = s;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn-sec'; b.style.cssText = 'padding:2px 6px; font-size:0.7rem;'; b.textContent = '📋';
      b.onclick = () => copiarTexto(s);
      row.append(sp, b);
      histEl.appendChild(row);
    }
  }

  async function copiarTexto(txt) {
    try {
      await navigator.clipboard.writeText(txt);
      if (typeof SEI.notify === 'function') SEI.notify('🔑 Copiado para a área de transferência!');
    } catch (e) {
      if (typeof SEI.notify === 'function') SEI.notify('⚠️ Copie manualmente o texto exibido.');
    }
  }

  function gerar() {
    let resultado = '';
    let bits = 0;

    if (modo === 'senha') {
      const len = Number(modal.querySelector('#pwd-len').value) || 16;
      const semAmb = modal.querySelector('#pwd-amb').checked;
      const f = (s) => (semAmb ? s.replace(/[0Ol1I]/g, '') : s);
      const grupos = [];
      if (modal.querySelector('#pwd-up').checked) grupos.push(f('ABCDEFGHIJKLMNOPQRSTUVWXYZ'));
      if (modal.querySelector('#pwd-lo').checked) grupos.push(f('abcdefghijklmnopqrstuvwxyz'));
      if (modal.querySelector('#pwd-nu').checked) grupos.push(f('0123456789'));
      if (modal.querySelector('#pwd-sy').checked) grupos.push('!@#$%&*()-_=+[]{}?');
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
      const qtd = Number(modal.querySelector('#pwd-wlen').value) || 5;
      const cap = modal.querySelector('#pwd-wcap').checked;
      const num = modal.querySelector('#pwd-wnum').checked;
      const escolhidas = [];
      for (let i = 0; i < qtd; i++) {
        let w = PALAVRAS[randInt(PALAVRAS.length)];
        if (cap) w = w.charAt(0).toUpperCase() + w.slice(1);
        escolhidas.push(w);
      }
      if (num) escolhidas.push(String(10 + randInt(90)));
      resultado = escolhidas.join('-');
      bits = Math.round(qtd * Math.log2(PALAVRAS.length) + (num ? Math.log2(90) : 0));
    }

    outEl.textContent = resultado;
    const pct = Math.min(100, Math.round((bits / 100) * 100));
    const nivel = bits >= 80 ? 'Muito forte' : bits >= 60 ? 'Forte' : bits >= 45 ? 'Moderada' : 'Fraca';
    const cor = bits >= 80 ? 'var(--ok)' : bits >= 60 ? 'var(--accent)' : bits >= 45 ? 'var(--warn)' : 'var(--danger)';
    fillEl.style.width = pct + '%';
    fillEl.style.background = cor;
    entEl.textContent = 'Entropia estimada: ~' + bits + ' bits (' + nivel + ')';

    historicoSessao.unshift(resultado);
    historicoSessao = historicoSessao.slice(0, 6);
    renderHistorico();
  }

  modal.querySelectorAll('[data-pm]').forEach((b) => {
    b.onclick = () => {
      modo = b.dataset.pm;
      modal.querySelectorAll('[data-pm]').forEach((x) => x.classList.toggle('ativo', x.dataset.pm === modo));
      modal.querySelector('#pwd-opt-senha').hidden = modo !== 'senha';
      modal.querySelector('#pwd-opt-frase').hidden = modo !== 'frase';
      gerar();
    };
  });
  modal.querySelector('#pwd-len').oninput = (e) => { modal.querySelector('#pwd-len-v').textContent = e.target.value; gerar(); };
  modal.querySelector('#pwd-wlen').oninput = (e) => { modal.querySelector('#pwd-wlen-v').textContent = e.target.value; gerar(); };
  modal.querySelectorAll('input[type="checkbox"]').forEach((c) => { c.onchange = gerar; });
  modal.querySelector('#pwd-gerar').onclick = gerar;
  modal.querySelector('#pwd-copiar').onclick = () => copiarTexto(outEl.textContent);
  modal.querySelector('#pwd-inserir').onclick = () => {
    if (outEl.textContent && typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('`' + outEl.textContent + '`');
      modal.hidden = true;
    }
  };
  modal.querySelector('#pwd-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'gerador-senhas',
      icon: '🔑',
      label: 'Gerador de Senhas',
      onClick: () => { gerar(); modal.hidden = false; },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      historicoSessao = [];
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
