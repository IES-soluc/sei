// @nome: Voz — Ditado e Leitura
// @versao: 1.0
// @icone: 🎙️
// @categoria: Mídia
// @descricao: Dite texto direto na nota usando o microfone do navegador e ouça a nota atual em voz alta com controle de velocidade e seleção de voz.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-voz-modal';
  const STYLE_ID = 'sei-plg-voz-style';
  const STORAGE_KEY = 'sei:plg:voz:cfg';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .vz-card { max-width: 440px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; }',
    '.vz-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.vz-head h3 { margin: 0; font-size: 0.96rem; }',
    '.vz-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }',
    '.vz-tabs .chip { text-align: center; padding: 6px 8px; }',
    '.vz-txt { width: 100%; min-height: 120px; padding: 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.86rem; line-height: 1.45; resize: vertical; }',
    '.vz-status { font-size: 0.78rem; color: var(--muted); min-height: 1.2em; }',
    '.vz-status.rec { color: var(--danger); font-weight: 600; }',
    '.vz-status.ok { color: var(--ok); }',
    '.vz-row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }',
    '.vz-prog { font-size: 0.76rem; color: var(--muted); background: var(--panel); border: 1px solid var(--border); border-radius: 8px; padding: 8px 10px; line-height: 1.4; max-height: 95px; overflow-y: auto; }'
  ].join('\n');
  document.head.appendChild(st);

  function carregarCfg() {
    try {
      const c = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        lang: c.lang || 'pt-BR',
        rate: Number(c.rate) || 1.0,
        voiceName: c.voiceName || '',
      };
    } catch (e) {
      return { lang: 'pt-BR', rate: 1.0, voiceName: '' };
    }
  }

  let cfg = carregarCfg();
  function salvarCfg() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const synth = window.speechSynthesis || null;

  let aba = 'ditado';
  let rec = null;
  let gravando = false;
  let textoFinal = '';

  let blocosFala = [];
  let idxBloco = 0;
  let lendo = false;
  let pausado = false;

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card vz-card">',
    '  <div class="vz-head">',
    '    <h3>🎙️ Voz — Ditado e Leitura</h3>',
    '    <button type="button" class="btn-ui" id="vz-fechar">✕</button>',
    '  </div>',
    '  <div class="vz-tabs">',
    '    <button type="button" class="chip ativo" data-vztab="ditado">🎙️ Ditado (Falar → Texto)</button>',
    '    <button type="button" class="chip" data-vztab="leitura">🔊 Leitura (Nota → Áudio)</button>',
    '  </div>',
    '  <div id="vz-pane-ditado" class="cfg-group">',
    '    <div class="field">',
    '      <label for="vz-lang">Idioma do reconhecimento</label>',
    '      <select id="vz-lang">',
    '        <option value="pt-BR">Português (Brasil)</option>',
    '        <option value="pt-PT">Português (Portugal)</option>',
    '        <option value="en-US">Inglês (EUA)</option>',
    '        <option value="es-ES">Espanhol</option>',
    '      </select>',
    '    </div>',
    '    <div class="vz-row">',
    '      <button type="button" id="vz-rec-btn" class="btn-primary">🎙️ Iniciar ditado</button>',
    '      <button type="button" id="vz-limpar" class="btn-sec">🧹 Limpar</button>',
    '    </div>',
    '    <div id="vz-rec-st" class="vz-status">Pronto para ouvir.</div>',
    '    <textarea id="vz-texto" class="vz-txt" placeholder="O texto ditado aparecerá aqui. Você pode revisar antes de inserir na nota..."></textarea>',
    '    <div class="vz-row" style="justify-content:flex-end;">',
    '      <button type="button" id="vz-inserir" class="btn-primary">＋ Inserir na nota</button>',
    '    </div>',
    '  </div>',
    '  <div id="vz-pane-leitura" class="cfg-group" hidden>',
    '    <div class="field">',
    '      <label for="vz-voz-sel">Voz do aparelho</label>',
    '      <select id="vz-voz-sel"></select>',
    '    </div>',
    '    <div class="field">',
    '      <label for="vz-rate">Velocidade: <span id="vz-rate-val">1.0x</span></label>',
    '      <input id="vz-rate" type="range" min="0.6" max="2.0" step="0.1" value="1.0" />',
    '    </div>',
    '    <div class="vz-row">',
    '      <button type="button" id="vz-play" class="btn-primary">▶ Ouvir nota atual</button>',
    '      <button type="button" id="vz-pause" class="btn-sec" disabled>⏸ Pausar</button>',
    '      <button type="button" id="vz-stop" class="btn-sec" disabled>⏹ Parar</button>',
    '    </div>',
    '    <div id="vz-read-st" class="vz-status">Toque em "Ouvir nota atual" para iniciar.</div>',
    '    <div id="vz-read-prev" class="vz-prog">Nenhum trecho em reprodução.</div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const langSel = modal.querySelector('#vz-lang');
  const recBtn = modal.querySelector('#vz-rec-btn');
  const recSt = modal.querySelector('#vz-rec-st');
  const txtArea = modal.querySelector('#vz-texto');
  const vozSel = modal.querySelector('#vz-voz-sel');
  const rateInp = modal.querySelector('#vz-rate');
  const rateVal = modal.querySelector('#vz-rate-val');
  const playBtn = modal.querySelector('#vz-play');
  const pauseBtn = modal.querySelector('#vz-pause');
  const stopBtn = modal.querySelector('#vz-stop');
  const readSt = modal.querySelector('#vz-read-st');
  const readPrev = modal.querySelector('#vz-read-prev');

  langSel.value = cfg.lang;
  rateInp.value = String(cfg.rate);
  rateVal.textContent = cfg.rate.toFixed(1) + 'x';

  function pararDitado() {
    gravando = false;
    if (rec) {
      try { rec.onend = null; rec.stop(); } catch (e) {}
      rec = null;
    }
    recBtn.textContent = '🎙️ Iniciar ditado';
    recSt.className = 'vz-status';
    recSt.textContent = 'Ditado parado.';
  }

  function iniciarDitado() {
    if (!SpeechRec) {
      recSt.className = 'vz-status rec';
      recSt.textContent = '⚠️ Reconhecimento de voz não suportado neste navegador (use Chrome/Edge).';
      return;
    }
    pararLeitura();
    textoFinal = txtArea.value ? (txtArea.value.trimEnd() + ' ') : '';
    try {
      rec = new SpeechRec();
      rec.lang = langSel.value || 'pt-BR';
      rec.continuous = true;
      rec.interimResults = true;

      rec.onstart = () => {
        gravando = true;
        recBtn.textContent = '⏹ Parar ditado';
        recSt.className = 'vz-status rec';
        recSt.textContent = '● Ouvindo... fale normalmente.';
      };

      rec.onresult = (ev) => {
        let interim = '';
        for (let i = ev.resultIndex; i < ev.results.length; i++) {
          const t = ev.results[i][0].transcript;
          if (ev.results[i].isFinal) {
            textoFinal += t.trim() + ' ';
          } else {
            interim += t;
          }
        }
        txtArea.value = (textoFinal + interim).trimStart();
        txtArea.scrollTop = txtArea.scrollHeight;
      };

      rec.onerror = (ev) => {
        recSt.className = 'vz-status rec';
        recSt.textContent = '⚠️ Erro no microfone: ' + ((ev && ev.error) || 'permissão negada');
        gravando = false;
        recBtn.textContent = '🎙️ Iniciar ditado';
      };

      rec.onend = () => {
        if (gravando) {
          try { rec.start(); } catch (e) { pararDitado(); }
        }
      };

      rec.start();
    } catch (e) {
      recSt.className = 'vz-status rec';
      recSt.textContent = '⚠️ Não foi possível iniciar o microfone.';
    }
  }

  function carregarVozes() {
    if (!synth) return;
    const vozes = synth.getVoices() || [];
    vozSel.innerHTML = '';
    if (!vozes.length) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = 'Voz padrão do sistema';
      vozSel.appendChild(opt);
      return;
    }
    const ordenadas = vozes.slice().sort((a, b) => {
      const aPt = /^pt/i.test(a.lang) ? 0 : 1;
      const bPt = /^pt/i.test(b.lang) ? 0 : 1;
      return aPt - bPt || a.name.localeCompare(b.name);
    });
    for (const v of ordenadas) {
      const opt = document.createElement('option');
      opt.value = v.name;
      opt.textContent = v.name + ' (' + v.lang + ')';
      if (cfg.voiceName && v.name === cfg.voiceName) opt.selected = true;
      vozSel.appendChild(opt);
    }
  }

  function limparMarkdownParaFala(md) {
    return String(md || '')
      .replace(/```[\s\S]*?```/g, ' bloco de código. ')
      .replace(/!\[\[acervo:[^\]]+\]\]/g, ' anexo. ')
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/<[^>]+>/g, ' ')
      .replace(/^\s*[-*+]\s*\[[ xX]?\]\s*/gm, 'Tarefa: ')
      .replace(/[#*_~`>]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function dividirEmBlocosFala(texto) {
    const bruto = String(texto || '').replace(/([.!?])\s+/g, '$1\n').split(/\n+/);
    const out = [];
    let atual = '';
    for (const parte of bruto) {
      const p = parte.trim();
      if (!p) continue;
      if ((atual + ' ' + p).length > 220 && atual) {
        out.push(atual.trim());
        atual = p;
      } else {
        atual = atual ? (atual + ' ' + p) : p;
      }
    }
    if (atual.trim()) out.push(atual.trim());
    return out;
  }

  function atualizarBotoesLeitura() {
    playBtn.disabled = lendo && !pausado;
    pauseBtn.disabled = !lendo;
    pauseBtn.textContent = pausado ? '▶ Retomar' : '⏸ Pausar';
    stopBtn.disabled = !lendo;
  }

  function pararLeitura() {
    lendo = false;
    pausado = false;
    blocosFala = [];
    idxBloco = 0;
    if (synth) {
      try { synth.cancel(); } catch (e) {}
    }
    readSt.className = 'vz-status';
    readSt.textContent = 'Leitura parada.';
    atualizarBotoesLeitura();
  }

  function falarProximoBloco() {
    if (!lendo || !synth) return;
    if (idxBloco >= blocosFala.length) {
      lendo = false;
      pausado = false;
      readSt.className = 'vz-status ok';
      readSt.textContent = '✓ Leitura concluída.';
      atualizarBotoesLeitura();
      return;
    }
    const trecho = blocosFala[idxBloco];
    readPrev.textContent = trecho;
    readSt.className = 'vz-status ok';
    readSt.textContent = '🔊 Lendo trecho ' + (idxBloco + 1) + ' de ' + blocosFala.length + '...';

    const utt = new SpeechSynthesisUtterance(trecho);
    utt.rate = Number(rateInp.value) || 1.0;
    utt.lang = 'pt-BR';
    const vozes = synth.getVoices() || [];
    const escolhida = vozes.find((v) => v.name === vozSel.value) || vozes.find((v) => /^pt/i.test(v.lang));
    if (escolhida) {
      utt.voice = escolhida;
      utt.lang = escolhida.lang;
    }
    utt.onend = () => {
      if (!lendo) return;
      idxBloco += 1;
      falarProximoBloco();
    };
    utt.onerror = () => {
      if (!lendo) return;
      idxBloco += 1;
      falarProximoBloco();
    };
    synth.speak(utt);
  }

  function iniciarLeituraNota() {
    if (!synth) {
      readSt.className = 'vz-status rec';
      readSt.textContent = '⚠️ Leitura em voz alta não suportada neste navegador.';
      return;
    }
    pararDitado();
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const limpo = nota ? limparMarkdownParaFala((nota.title ? nota.title + '. ' : '') + (nota.content || '')) : '';
    if (!limpo) {
      readSt.className = 'vz-status rec';
      readSt.textContent = '⚠️ Abra uma nota com texto primeiro.';
      return;
    }
    try { synth.cancel(); } catch (e) {}
    blocosFala = dividirEmBlocosFala(limpo);
    idxBloco = 0;
    lendo = true;
    pausado = false;
    atualizarBotoesLeitura();
    falarProximoBloco();
  }

  function trocarAba(nova) {
    aba = nova;
    modal.querySelectorAll('[data-vztab]').forEach((b) => b.classList.toggle('ativo', b.dataset.vztab === aba));
    modal.querySelector('#vz-pane-ditado').hidden = aba !== 'ditado';
    modal.querySelector('#vz-pane-leitura').hidden = aba !== 'leitura';
  }

  modal.querySelector('#vz-fechar').onclick = () => { pararDitado(); modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) { pararDitado(); modal.hidden = true; } };
  modal.querySelectorAll('[data-vztab]').forEach((b) => { b.onclick = () => trocarAba(b.dataset.vztab); });

  langSel.onchange = () => { cfg.lang = langSel.value; salvarCfg(); };
  vozSel.onchange = () => { cfg.voiceName = vozSel.value; salvarCfg(); };
  rateInp.oninput = () => {
    cfg.rate = Number(rateInp.value) || 1.0;
    rateVal.textContent = cfg.rate.toFixed(1) + 'x';
    salvarCfg();
  };

  recBtn.onclick = () => { if (gravando) pararDitado(); else iniciarDitado(); };
  modal.querySelector('#vz-limpar').onclick = () => { textoFinal = ''; txtArea.value = ''; };
  modal.querySelector('#vz-inserir').onclick = () => {
    const val = txtArea.value.trim();
    if (!val) { SEI.notify('⚠️ Nada para inserir'); return; }
    pararDitado();
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote(val);
      modal.hidden = true;
    }
  };

  playBtn.onclick = iniciarLeituraNota;
  pauseBtn.onclick = () => {
    if (!synth || !lendo) return;
    if (pausado) {
      try { synth.resume(); } catch (e) {}
      pausado = false;
      readSt.textContent = '🔊 Retomando leitura...';
    } else {
      try { synth.pause(); } catch (e) {}
      pausado = true;
      readSt.textContent = '⏸ Leitura pausada.';
    }
    atualizarBotoesLeitura();
  };
  stopBtn.onclick = pararLeitura;

  carregarVozes();
  if (synth && 'onvoiceschanged' in synth) synth.onvoiceschanged = carregarVozes;

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) { pararDitado(); modal.hidden = true; } };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'voz-ditado-leitura',
      icon: '🎙️',
      label: 'Voz (Ditado e Leitura)',
      onClick: () => { carregarVozes(); modal.hidden = false; },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      pararDitado();
      pararLeitura();
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
