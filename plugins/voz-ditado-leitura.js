// @nome: Voz — Ditado e Leitura
// @versao: 2.0
// @icone: 🎙️
// @categoria: Mídia
// @descricao: Dite texto direto na nota usando o microfone do navegador (SpeechRecognition) e ouça a nota aberta em voz alta (SpeechSynthesis) com velocidade, tom, seleção de voz e preferências salvas em SEI.storage.
// @permissoes: notas=atual, acervo=bloqueado, workspace=bloqueado, ia=off, busca=bloqueada, armazenamento=512kb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-voz-modal';
  const STYLE_ID = 'sei-plg-voz-style';
  const TOOL_ID = 'voz-ditado-leitura';

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('voz:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .vz-card { max-width: 520px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .vz-card > * { flex-shrink: 0; }',
    '.vz-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.vz-head h3 { margin: 0; font-size: 0.98rem; }',
    '.vz-tabs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; border-bottom: 1px solid var(--border); padding-bottom: 6px; }',
    '.vz-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.78rem; }',
    '#' + MODAL_ID + ' .vz-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.vz-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.vz-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.vz-between { display: flex; gap: 6px; align-items: center; justify-content: space-between; flex-wrap: wrap; }',
    '.vz-sel, .vz-ta { width: 100%; min-width: 0; box-sizing: border-box; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.83rem; }',
    '.vz-ta { font-family: inherit; line-height: 1.5; resize: vertical; }',
    '.vz-rec-dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; background: var(--danger); margin-right: 4px; }',
    '.vz-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  let cfg = { lang: 'pt-BR', rate: 1.05, pitch: 1.0, voiceURI: '', autoPunct: true };
  let abaAtiva = 'ditado';
  let gravando = false;
  let rec = null;
  let textoDitado = '';
  let parcial = '';
  let lendo = false;
  let pausado = false;
  let carregado = false;

  async function carregarCfg() {
    if (!store) { carregado = true; return; }
    try {
      const s = await store.get('cfg', null);
      if (s && typeof s === 'object') cfg = Object.assign(cfg, s);
    } catch (e) {}
    carregado = true;
  }

  async function salvarCfg() {
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') return;
    try { await store.set('cfg', cfg); } catch (e) {}
  }

  function limparMarkdownParaLeitura(md) {
    return String(md || '')
      .replace(/```[\s\S]*?```/g, ' bloco de código. ')
      .replace(/!?\[\[([^\[\]]+?)\]\]/g, '$1')
      .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
      .replace(/[#*_`>~]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function pararDitado() {
    gravando = false;
    if (rec) {
      try { rec.onend = null; rec.stop(); } catch (e) {}
      rec = null;
    }
  }

  function pararLeitura() {
    lendo = false;
    pausado = false;
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card vz-card">' +
      '<div class="vz-head">' +
        '<h3>🎙️ Voz — Ditado e Leitura</h3>' +
        '<button type="button" class="btn-ui" id="vz-fechar">✕</button>' +
      '</div>' +
      '<div class="vz-tabs" id="vz-tabs">' +
        '<button type="button" class="chip ativo" data-tab="ditado">🎙️ Ditado (Microfone)</button>' +
        '<button type="button" class="chip" data-tab="leitura">🔊 Ouvir Nota</button>' +
      '</div>' +
      '<div class="vz-body" id="vz-body"></div>' +
      '<div class="vz-foot">' +
        '<small id="vz-status" style="color:var(--muted); font-size:0.74rem;">Pronto</small>' +
        '<div class="vz-row" id="vz-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#vz-body');
  const statusEl = modal.querySelector('#vz-status');
  const footActs = modal.querySelector('#vz-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  function renderDitado() {
    footActs.innerHTML = '';
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

    bodyEl.innerHTML =
      '<div class="vz-box">' +
        '<div class="vz-between">' +
          '<select id="vz-lang" class="vz-sel" style="width:160px;">' +
            '<option value="pt-BR"' + (cfg.lang === 'pt-BR' ? ' selected' : '') + '>🇧🇷 Português (BR)</option>' +
            '<option value="pt-PT"' + (cfg.lang === 'pt-PT' ? ' selected' : '') + '>🇵🇹 Português (PT)</option>' +
            '<option value="en-US"' + (cfg.lang === 'en-US' ? ' selected' : '') + '>🇺🇸 English (US)</option>' +
            '<option value="es-ES"' + (cfg.lang === 'es-ES' ? ' selected' : '') + '>🇪🇸 Español</option>' +
          '</select>' +
          '<button type="button" id="vz-rec-btn" class="' + (gravando ? 'btn-sec' : 'btn-primary') + '">' + (gravando ? '<span class="vz-rec-dot"></span>Parar ditado' : '🎙️ Iniciar ditado') + '</button>' +
        '</div>' +
        (!SR ? '<small style="color:var(--danger);">⚠️ Seu navegador não suporta SpeechRecognition (use Chrome/Edge).</small>' : '<small style="color:var(--muted); font-size:0.73rem;">Fale naturalmente. O texto aparece abaixo e você pode editar antes de inserir na nota.</small>') +
      '</div>' +
      '<textarea id="vz-ta" class="vz-ta" rows="8" placeholder="O texto ditado aparecerá aqui..."></textarea>' +
      (parcial ? '<small style="color:var(--accent); font-size:0.74rem;">… ' + parcial + '</small>' : '');

    const ta = bodyEl.querySelector('#vz-ta');
    ta.value = textoDitado;
    ta.oninput = () => { textoDitado = ta.value; };
    bodyEl.querySelector('#vz-lang').onchange = async (e) => { cfg.lang = e.target.value; await salvarCfg(); };

    const recBtn = bodyEl.querySelector('#vz-rec-btn');
    if (!SR) recBtn.disabled = true;
    recBtn.onclick = () => {
      if (gravando) {
        pararDitado();
        parcial = '';
        renderDitado();
        setStatus('Ditado pausado.');
        return;
      }
      try {
        rec = new SR();
        rec.lang = cfg.lang || 'pt-BR';
        rec.continuous = true;
        rec.interimResults = true;
        rec.onresult = (ev) => {
          let pTmp = '';
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const tr = ev.results[i][0].transcript;
            if (ev.results[i].isFinal) {
              textoDitado = (textoDitado ? textoDitado.trimEnd() + ' ' : '') + tr.trim();
            } else {
              pTmp += tr;
            }
          }
          parcial = pTmp;
          const curTa = bodyEl.querySelector('#vz-ta');
          if (curTa) curTa.value = textoDitado;
          setStatus(parcial ? ('🎙️ Ouvindo: ' + parcial.slice(0, 48)) : '🎙️ Ouvindo...');
        };
        rec.onerror = (ev) => {
          pararDitado();
          setStatus('⚠️ Erro no microfone: ' + (ev.error || 'permissão negada'));
          renderDitado();
        };
        rec.onend = () => {
          if (gravando) {
            try { rec.start(); } catch (e) { pararDitado(); renderDitado(); }
          }
        };
        gravando = true;
        rec.start();
        renderDitado();
        setStatus('🎙️ Microfone ativo — pode falar!');
      } catch (e) {
        pararDitado();
        setStatus('⚠️ Não foi possível iniciar o microfone.');
      }
    };

    const bClr = document.createElement('button');
    bClr.type = 'button'; bClr.className = 'btn-sec'; bClr.textContent = '🧹 Limpar';
    bClr.onclick = () => { textoDitado = ''; parcial = ''; renderDitado(); };

    const bIns = document.createElement('button');
    bIns.type = 'button'; bIns.className = 'btn-primary'; bIns.textContent = '＋ Inserir na nota';
    bIns.onclick = () => {
      const v = textoDitado.trim();
      if (!v) { setStatus('⚠️ Nenhum texto para inserir.'); return; }
      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (perms && perms.notas === 'bloqueado') { SEI.notify('🔒 Libere Notas = "Só nota aberta" no botão 🔒.'); return; }
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + v + '\n')) {
        SEI.notify('🎙️ Texto ditado inserido na nota!');
        pararDitado();
        modal.hidden = true;
      }
    };
    footActs.append(bClr, bIns);
  }

  function renderLeitura() {
    footActs.innerHTML = '';
    const synth = window.speechSynthesis;
    const vozes = synth ? synth.getVoices() : [];
    const vozesOrd = vozes.slice().sort((a, b) => {
      const aPt = /^pt/i.test(a.lang) ? 0 : 1;
      const bPt = /^pt/i.test(b.lang) ? 0 : 1;
      return aPt - bPt || a.name.localeCompare(b.name);
    });

    bodyEl.innerHTML =
      '<div class="vz-box">' +
        '<label style="font-size:0.74rem; color:var(--muted); font-weight:600;">Voz do sistema</label>' +
        '<select id="vz-voice" class="vz-sel">' +
          '<option value="">Padrão do navegador (pt-BR)</option>' +
          vozesOrd.map((v) => '<option value="' + v.voiceURI.replace(/"/g, '&quot;') + '"' + (v.voiceURI === cfg.voiceURI ? ' selected' : '') + '>' + v.name + ' (' + v.lang + ')</option>').join('') +
        '</select>' +
        '<label style="font-size:0.76rem; display:flex; justify-content:space-between;"><span>Velocidade</span><strong id="vz-rate-v">' + Number(cfg.rate).toFixed(2) + 'x</strong></label>' +
        '<input id="vz-rate" type="range" min="0.6" max="2.0" step="0.05" value="' + cfg.rate + '" />' +
        '<label style="font-size:0.76rem; display:flex; justify-content:space-between;"><span>Tom (Pitch)</span><strong id="vz-pitch-v">' + Number(cfg.pitch).toFixed(2) + '</strong></label>' +
        '<input id="vz-pitch" type="range" min="0.6" max="1.6" step="0.05" value="' + cfg.pitch + '" />' +
      '</div>' +
      '<div class="vz-row">' +
        '<button type="button" id="vz-play" class="btn-primary" style="flex:2;">' + (lendo ? (pausado ? '▶ Retomar' : '⏸ Pausar') : '🔊 Ler nota aberta') + '</button>' +
        '<button type="button" id="vz-stop" class="btn-sec" style="flex:1;"' + (!lendo ? ' disabled' : '') + '>⏹ Parar</button>' +
      '</div>';

    bodyEl.querySelector('#vz-voice').onchange = async (e) => { cfg.voiceURI = e.target.value; await salvarCfg(); };
    bodyEl.querySelector('#vz-rate').oninput = async (e) => {
      cfg.rate = Number(e.target.value) || 1;
      bodyEl.querySelector('#vz-rate-v').textContent = cfg.rate.toFixed(2) + 'x';
      await salvarCfg();
    };
    bodyEl.querySelector('#vz-pitch').oninput = async (e) => {
      cfg.pitch = Number(e.target.value) || 1;
      bodyEl.querySelector('#vz-pitch-v').textContent = cfg.pitch.toFixed(2);
      await salvarCfg();
    };

    bodyEl.querySelector('#vz-play').onclick = () => {
      if (!synth) { setStatus('⚠️ SpeechSynthesis não suportado.'); return; }
      if (lendo && !pausado) { synth.pause(); pausado = true; renderLeitura(); setStatus('Leitura pausada.'); return; }
      if (lendo && pausado) { synth.resume(); pausado = false; renderLeitura(); setStatus('🔊 Lendo nota...'); return; }

      const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
      if (perms && perms.notas === 'bloqueado') { SEI.notify('🔒 Libere Notas = "Só nota aberta" no botão 🔒.'); return; }
      const n = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
      const texto = limparMarkdownParaLeitura((n && n.content) || '');
      if (!texto) { setStatus('⚠️ Nota aberta está vazia.'); return; }

      pararLeitura();
      const u = new SpeechSynthesisUtterance(texto);
      u.lang = cfg.lang || 'pt-BR';
      u.rate = Number(cfg.rate) || 1;
      u.pitch = Number(cfg.pitch) || 1;
      const vObj = vozes.find((x) => x.voiceURI === cfg.voiceURI);
      if (vObj) u.voice = vObj;
      u.onend = () => { lendo = false; pausado = false; setStatus('✓ Leitura concluída.'); if (!modal.hidden && abaAtiva === 'leitura') renderLeitura(); };
      u.onerror = () => { lendo = false; pausado = false; setStatus('⚠️ Leitura interrompida.'); if (!modal.hidden && abaAtiva === 'leitura') renderLeitura(); };
      lendo = true; pausado = false;
      synth.speak(u);
      renderLeitura();
      setStatus('🔊 Lendo "' + ((n && n.title) || 'Nota') + '"...');
    };

    bodyEl.querySelector('#vz-stop').onclick = () => { pararLeitura(); renderLeitura(); setStatus('Leitura parada.'); };
  }

  function renderAbaAtiva() {
    modal.querySelectorAll('#vz-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'ditado') renderDitado();
    else renderLeitura();
  }

  modal.querySelector('#vz-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    renderAbaAtiva();
  };
  modal.querySelector('#vz-fechar').onclick = () => { pararDitado(); pararLeitura(); modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) { pararDitado(); pararLeitura(); modal.hidden = true; } };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) { pararDitado(); pararLeitura(); modal.hidden = true; } };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '🎙️',
      label: 'Voz (Ditado/Leitura)',
      title: 'Abrir Voz — Ditado por Microfone e Leitura em Voz Alta',
      onClick: async () => {
        if (!carregado) await carregarCfg();
        modal.hidden = false;
        renderAbaAtiva();
      },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      pararDitado();
      pararLeitura();
      document.removeEventListener('keydown', onEsc);
      if (modal.parentNode) modal.parentNode.removeChild(modal);
      if (st.parentNode) st.parentNode.removeChild(st);
    });
  }
})();
