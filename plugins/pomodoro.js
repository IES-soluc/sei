// @nome: Timer Pomodoro
// @versao: 1.1
// @icone: 🍅
// @categoria: Produtividade
// @descricao: Cronômetro Pomodoro configurável (foco e pausa) com alerta sonoro offline, zerar contador de ciclos e timestamp completo (data e hora) na nota.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-pomo-modal';
  const STYLE_ID = 'sei-plg-pomo-style';
  const STORAGE_KEY = 'sei:plg:pomodoro:cfg';

  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '#' + MODAL_ID + ' .pomo-card { max-width: 365px; padding: 14px; gap: 10px; }',
      '.pomo-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
      '.pomo-head h3 { margin: 0; font-size: 0.96rem; }',
      '.pomo-modes { display: flex; gap: 6px; }',
      '.pomo-modes .chip { flex: 1; text-align: center; }',
      '.pomo-clock-box {',
      '  background: var(--bg); border: 1px solid var(--border); border-radius: 12px;',
      '  padding: 16px 12px; text-align: center; display: flex; flex-direction: column; gap: 6px;',
      '}',
      '.pomo-time {',
      '  font-family: ui-monospace, Consolas, monospace; font-size: 2.6rem; font-weight: 700;',
      '  letter-spacing: 2px; color: var(--text); line-height: 1.1;',
      '}',
      '.pomo-prog-bg { height: 6px; background: var(--bg-soft); border-radius: 999px; overflow: hidden; }',
      '.pomo-prog-bar { height: 100%; width: 0%; background: var(--accent); transition: width 0.3s linear; }',
      '.pomo-meta-row { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 0.76rem; color: var(--muted); }',
      '.pomo-zerar-btn {',
      '  border: 1px solid var(--border); background: var(--panel); color: var(--muted);',
      '  border-radius: 999px; padding: 2px 8px; font-size: 0.7rem; cursor: pointer;',
      '}',
      '.pomo-zerar-btn:hover { border-color: var(--danger); color: var(--danger); }',
      '.pomo-actions { display: flex; gap: 6px; }',
      '.pomo-actions button { flex: 1; }',
      '.pomo-cfg { display: flex; gap: 8px; align-items: center; font-size: 0.78rem; color: var(--muted); }',
      '.pomo-cfg input {',
      '  width: 58px; padding: 4px 6px; border: 1px solid var(--border); border-radius: 6px;',
      '  background: var(--bg); color: var(--text); text-align: center;',
      '}',
    ].join('\n');
    document.head.appendChild(st);
  }

  let cfg = { foco: 25, pausa: 5, som: true, ciclos: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object') cfg = Object.assign(cfg, saved);
  } catch (e) {}

  function salvarCfg() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  function dataHoraAgora() {
    const d = new Date();
    const data = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const hora = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    return data + ' às ' + hora;
  }

  let modo = 'foco';
  let totalSeg = cfg.foco * 60;
  let restSeg = totalSeg;
  let timerId = null;
  let ultimoBlocoConcluido = null;

  function tocarBip() {
    if (!cfg.som) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [0, 0.22, 0.44].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = idx === 2 ? 880 : 660;
        gain.gain.setValueAtTime(0.14, ctx.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + offset);
        osc.stop(ctx.currentTime + offset + 0.19);
      });
    } catch (e) {}
  }

  let modal = document.getElementById(MODAL_ID);
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card pomo-card">' +
      '<div class="pomo-head">' +
        '<h3>🍅 Timer Pomodoro</h3>' +
        '<button type="button" id="pomo-close" class="btn-ui">✕</button>' +
      '</div>' +
      '<div class="pomo-modes">' +
        '<button type="button" id="pomo-m-foco" class="chip ativo">🎯 Foco</button>' +
        '<button type="button" id="pomo-m-pausa" class="chip">☕ Pausa</button>' +
      '</div>' +
      '<div class="pomo-clock-box">' +
        '<div id="pomo-time" class="pomo-time">25:00</div>' +
        '<div class="pomo-prog-bg"><div id="pomo-bar" class="pomo-prog-bar"></div></div>' +
        '<div class="pomo-meta-row">' +
          '<span id="pomo-meta">Modo Foco · Ciclos: 0</span>' +
          '<button type="button" id="pomo-zerar-ciclos" class="pomo-zerar-btn" title="Zerar contador de ciclos">↺ Zerar ciclos</button>' +
        '</div>' +
      '</div>' +
      '<div class="pomo-actions">' +
        '<button type="button" id="pomo-toggle" class="btn-primary">▶ Iniciar</button>' +
        '<button type="button" id="pomo-reset" class="btn-sec">↺ Reiniciar</button>' +
      '</div>' +
      '<button type="button" id="pomo-insert" class="btn-sec">📎 Registrar sessão na nota (data e hora)</button>' +
      '<div class="pomo-cfg">' +
        '<label>Foco (min) <input id="pomo-in-foco" type="number" min="1" max="120" /></label>' +
        '<label>Pausa (min) <input id="pomo-in-pausa" type="number" min="1" max="60" /></label>' +
        '<label style="margin-left:auto; display:flex; align-items:center; gap:4px; cursor:pointer;">' +
          '<input id="pomo-in-som" type="checkbox" style="width:auto;" /> Som' +
        '</label>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const timeEl = modal.querySelector('#pomo-time');
  const barEl = modal.querySelector('#pomo-bar');
  const metaEl = modal.querySelector('#pomo-meta');
  const toggleBtn = modal.querySelector('#pomo-toggle');
  const btnFoco = modal.querySelector('#pomo-m-foco');
  const btnPausa = modal.querySelector('#pomo-m-pausa');
  const inFoco = modal.querySelector('#pomo-in-foco');
  const inPausa = modal.querySelector('#pomo-in-pausa');
  const inSom = modal.querySelector('#pomo-in-som');

  inFoco.value = cfg.foco;
  inPausa.value = cfg.pausa;
  inSom.checked = !!cfg.som;

  function formatar(seg) {
    const m = Math.floor(seg / 60);
    const s = seg % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function atualizarUI() {
    timeEl.textContent = formatar(restSeg);
    const pct = totalSeg > 0 ? Math.min(100, Math.round(((totalSeg - restSeg) / totalSeg) * 100)) : 0;
    barEl.style.width = pct + '%';
    metaEl.textContent = (modo === 'foco' ? 'Modo Foco' : 'Modo Pausa') + ' · Ciclos: ' + cfg.ciclos;
    btnFoco.classList.toggle('ativo', modo === 'foco');
    btnPausa.classList.toggle('ativo', modo === 'pausa');
    toggleBtn.textContent = timerId ? '⏸ Pausar' : '▶ Iniciar';
  }

  function pararTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function trocarModo(novoModo) {
    pararTimer();
    modo = novoModo;
    totalSeg = (modo === 'foco' ? cfg.foco : cfg.pausa) * 60;
    restSeg = totalSeg;
    atualizarUI();
  }

  function concluirCiclo() {
    pararTimer();
    tocarBip();
    const stamp = dataHoraAgora();
    if (modo === 'foco') {
      cfg.ciclos += 1;
      salvarCfg();
      ultimoBlocoConcluido = '🍅 Sessão de foco: ' + cfg.foco + ' min [' + stamp + ']';
      SEI.notify('🍅 Foco concluído! Hora da pausa.');
      trocarModo('pausa');
    } else {
      SEI.notify('☕ Pausa concluída! Pronto para novo foco.');
      trocarModo('foco');
    }
  }

  toggleBtn.onclick = () => {
    if (timerId) {
      pararTimer();
      atualizarUI();
      return;
    }
    timerId = setInterval(() => {
      if (restSeg > 0) {
        restSeg -= 1;
        atualizarUI();
      }
      if (restSeg <= 0) concluirCiclo();
    }, 1000);
    atualizarUI();
  };

  modal.querySelector('#pomo-reset').onclick = () => trocarModo(modo);

  modal.querySelector('#pomo-zerar-ciclos').onclick = () => {
    cfg.ciclos = 0;
    salvarCfg();
    atualizarUI();
    SEI.notify('↺ Contador de ciclos zerado');
  };

  btnFoco.onclick = () => trocarModo('foco');
  btnPausa.onclick = () => trocarModo('pausa');

  inFoco.onchange = () => {
    cfg.foco = Math.max(1, Math.min(120, parseInt(inFoco.value, 10) || 25));
    inFoco.value = cfg.foco;
    salvarCfg();
    if (modo === 'foco' && !timerId) trocarModo('foco');
  };
  inPausa.onchange = () => {
    cfg.pausa = Math.max(1, Math.min(60, parseInt(inPausa.value, 10) || 5));
    inPausa.value = cfg.pausa;
    salvarCfg();
    if (modo === 'pausa' && !timerId) trocarModo('pausa');
  };
  inSom.onchange = () => { cfg.som = inSom.checked; salvarCfg(); };

  modal.querySelector('#pomo-insert').onclick = () => {
    const stamp = dataHoraAgora();
    const decorridoMin = Math.max(1, Math.round((totalSeg - restSeg) / 60));
    const linha = ultimoBlocoConcluido || ('🍅 Sessão de foco: ' + decorridoMin + ' min [' + stamp + ']');
    ultimoBlocoConcluido = null;
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote('\n- ' + linha + '\n');
      modal.hidden = true;
    }
  };

  modal.querySelector('#pomo-close').onclick = () => { modal.hidden = true; };
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });

  const onKey = (e) => {
    if (!modal.hidden && e.key === 'Escape') { e.stopPropagation(); modal.hidden = true; }
  };
  document.addEventListener('keydown', onKey);

  atualizarUI();

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'timer-pomodoro',
      icon: '🍅',
      label: 'Timer Pomodoro',
      onClick: () => { modal.hidden = !modal.hidden; },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      pararTimer();
      document.removeEventListener('keydown', onKey);
      if (modal.parentNode) modal.remove();
      const s = document.getElementById(STYLE_ID);
      if (s) s.remove();
    });
  }
})();
