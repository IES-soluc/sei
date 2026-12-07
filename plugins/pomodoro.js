// @nome: Estúdio de Foco
// @versao: 2.2
// @icone: 🍅
// @categoria: Produtividade
// @descricao: Suíte de concentração em 3 abas: Timer Pomodoro configurável, Estatísticas/Meta da nota e Modo Zen com Mixer Estéreo 100% offline de 12 sons realistas (Chuva, Trovões, Ondas, Lareira, Vento/Folhas, Noite/Grilos, Riacho, Trem Noturno, Cafeteria, Ruído Marrom, Binaural Alfa e Pad Generativo) + 6 Cenas Prontas.
// @permissoes: notas=atual, acervo=bloqueado, workspace=bloqueado, ia=off, busca=bloqueada, armazenamento=512kb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-foco-modal';
  const STYLE_ID = 'sei-plg-foco-style';
  const HUD_ID = 'sei-plg-foco-hud';
  const ZEN_CLASS = 'sei-plg-zen-ativo';
  const TOOL_ID = 'pomodoro';

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('foco:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID, '#' + HUD_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });
  document.body.classList.remove(ZEN_CLASS);

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .fc-card { max-width: 560px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .fc-card > * { flex-shrink: 0; }',
    '.fc-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.fc-head h3 { margin: 0; font-size: 0.98rem; }',
    '.fc-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; border-bottom: 1px solid var(--border); padding-bottom: 6px; }',
    '.fc-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.76rem; }',
    '#' + MODAL_ID + ' .fc-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 10px; padding-right: 2px; }',
    '.fc-modes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 5px; }',
    '.fc-modes .chip { text-align: center; padding: 5px 4px; font-size: 0.74rem; }',
    '.fc-clock-box { background: var(--bg); border: 1px solid var(--border); border-radius: 12px; padding: 14px 12px; text-align: center; display: flex; flex-direction: column; gap: 7px; }',
    '.fc-time { font-family: ui-monospace, Consolas, monospace; font-size: 2.65rem; font-weight: 700; letter-spacing: 2px; color: var(--text); line-height: 1.05; }',
    '.fc-prog-bg { height: 7px; background: var(--bg-soft); border-radius: 999px; overflow: hidden; border: 1px solid var(--border); }',
    '.fc-prog-bar { height: 100%; width: 0%; background: var(--accent); transition: width 0.25s linear; }',
    '.fc-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.fc-row-center { display: flex; gap: 8px; align-items: center; justify-content: center; flex-wrap: wrap; font-size: 0.76rem; color: var(--muted); }',
    '.fc-cfg-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }',
    '.fc-field { display: flex; flex-direction: column; gap: 3px; min-width: 0; }',
    '.fc-field label { font-size: 0.72rem; color: var(--muted); font-weight: 600; }',
    '.fc-field input { width: 100%; min-width: 0; padding: 6px 8px; border: 1px solid var(--border); border-radius: 7px; background: var(--bg); color: var(--text); font-size: 0.84rem; text-align: center; }',
    '.fc-kpi-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }',
    '.fc-kpi { background: var(--bg); border: 1px solid var(--border); border-radius: 9px; padding: 8px 6px; text-align: center; display: flex; flex-direction: column; gap: 2px; min-width: 0; }',
    '.fc-kpi strong { font-size: 1.08rem; color: var(--accent); word-break: break-word; }',
    '.fc-kpi small { font-size: 0.69rem; color: var(--muted); }',
    '.fc-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.fc-presets { display: flex; gap: 5px; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; }',
    '.fc-presets::-webkit-scrollbar { display: none; }',
    '.fc-presets .chip { flex-shrink: 0; font-size: 0.74rem; padding: 5px 9px; }',
    '.fc-mixer { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }',
    '.fc-track { border: 1px solid var(--border); background: var(--panel); border-radius: 10px; padding: 8px 9px; display: flex; flex-direction: column; gap: 5px; transition: border-color 0.15s, background 0.15s; }',
    '.fc-track.ativo { border-color: var(--accent); background: var(--hover); }',
    '.fc-track-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; cursor: pointer; user-select: none; }',
    '.fc-track-name { font-size: 0.79rem; font-weight: 600; color: var(--text); display: flex; align-items: center; gap: 5px; min-width: 0; }',
    '.fc-track.ativo .fc-track-name { color: var(--accent); }',
    '.fc-track-pct { font-family: ui-monospace, Consolas, monospace; font-size: 0.69rem; color: var(--muted); }',
    '.fc-track-desc { font-size: 0.67rem; color: var(--muted); line-height: 1.25; }',
    '.fc-track input[type="range"] { width: 100%; margin: 0; accent-color: var(--accent); cursor: pointer; height: 16px; }',
    '.fc-words { display: flex; gap: 5px; flex-wrap: wrap; }',
    '.fc-mini-btn { border: 1px solid var(--border); background: var(--panel); color: var(--muted); border-radius: 999px; padding: 2px 8px; font-size: 0.7rem; cursor: pointer; }',
    '.fc-mini-btn:hover { border-color: var(--danger); color: var(--danger); }',
    'body.' + ZEN_CLASS + ' aside, body.' + ZEN_CLASS + ' #chat-drawer, body.' + ZEN_CLASS + ' .mobile-nav, body.' + ZEN_CLASS + ' #backlinks { display: none !important; }',
    'body.' + ZEN_CLASS + ' main { padding-bottom: 0 !important; }',
    'body.' + ZEN_CLASS + ' .wrap { max-width: 780px; width: 100%; margin: 0 auto; }',
    '#' + HUD_ID + ' { position: fixed; right: 14px; bottom: calc(14px + var(--safe-bottom)); z-index: 48; background: var(--panel); border: 1px solid var(--accent); border-radius: 999px; padding: 6px 10px; box-shadow: var(--shadow); display: flex; align-items: center; gap: 7px; font-size: 0.78rem; }',
    '#' + HUD_ID + ' .fc-hud-time { font-family: ui-monospace, Consolas, monospace; font-weight: 700; color: var(--accent); cursor: pointer; }',
    '#' + HUD_ID + ' button { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 999px; padding: 3px 8px; font-size: 0.72rem; cursor: pointer; }',
    '#' + HUD_ID + ' button:hover { border-color: var(--accent); color: var(--accent); }',
    '@media (max-width: 520px) { .fc-kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .fc-mixer { grid-template-columns: minmax(0, 1fr); } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Catálogo de 12 Sons + 6 Cenas ----------
  const CATALOGO_SONS = [
    { id: 'chuva', ico: '🌧️', nome: 'Chuva na Mata', desc: 'Cortina estéreo + gotas em folhas' },
    { id: 'trovao', ico: '⛈️', nome: 'Trovões Distantes', desc: 'Ressonância grave com ecos suaves' },
    { id: 'ondas', ico: '🌊', nome: 'Ondas do Mar', desc: 'Maré assimétrica + espuma recuando' },
    { id: 'lareira', ico: '🔥', nome: 'Lareira & Brasas', desc: 'Chama quente + estalos de madeira' },
    { id: 'vento', ico: '🍃', nome: 'Vento & Folhas', desc: 'Rajadas estéreo + farfalhar de copa' },
    { id: 'noite', ico: '🦗', nome: 'Noite & Grilos', desc: 'Canto rítmico estéreo na mata' },
    { id: 'riacho', ico: '🏞️', nome: 'Riacho Corrente', desc: 'Água fluindo + borbulhar cristalino' },
    { id: 'trem', ico: '🚂', nome: 'Trem Noturno', desc: 'Cabine grave + cadência nos trilhos' },
    { id: 'cafe', ico: '☕', nome: 'Cafeteria', desc: 'Murmúrio quente + vapor e xícaras' },
    { id: 'marrom', ico: '🌫️', nome: 'Ruído Marrom', desc: 'Grave aveludado p/ foco profundo' },
    { id: 'binaural', ico: '🧠', nome: 'Binaural Alfa', desc: 'Estéreo 174/182 Hz (8 Hz · fones)' },
    { id: 'pad', ico: '🎹', nome: 'Pad Generativo', desc: 'Acordes suaves em lenta evolução' },
  ];

  const CENAS = [
    { id: 'cabana', label: '🌧️ Cabana na Chuva', mix: { chuva: 0.65, lareira: 0.6, trovao: 0.45 } },
    { id: 'floresta', label: '🌲 Noite na Mata', mix: { riacho: 0.5, vento: 0.4, noite: 0.45 } },
    { id: 'praia', label: '🌊 Praia Serena', mix: { ondas: 0.78, vento: 0.28 } },
    { id: 'cafe_chuva', label: '☕ Café Chuvoso', mix: { cafe: 0.65, chuva: 0.42 } },
    { id: 'viagem', label: '🚂 Viagem Noturna', mix: { trem: 0.7, chuva: 0.35 } },
    { id: 'deep', label: '🧠 Deep Work', mix: { marrom: 0.5, binaural: 0.4, pad: 0.35 } },
  ];

  // ---------- Estado e Persistência ----------
  function hojeISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  let cfg = {
    foco: 25,
    pausa: 5,
    pausaLonga: 15,
    somBip: true,
    ciclos: 0,
    minutosHoje: 0,
    dataHoje: hojeISO(),
    metaPalavras: 500,
    volumeAmbiente: 0.65,
    ultimoMix: { chuva: 0.65, lareira: 0.6 },
  };

  let abaAtiva = 'pomo';
  let modo = 'foco';
  let totalSeg = cfg.foco * 60;
  let restSeg = totalSeg;
  let timerId = null;
  let zenAtivo = false;
  let carregado = false;

  const activeTracks = new Map();

  async function carregarCfg() {
    if (!store) return;
    try {
      const s = await store.get('cfg', null);
      if (s && typeof s === 'object') {
        cfg = Object.assign(cfg, s);
        if (cfg.dataHoje !== hojeISO()) {
          cfg.dataHoje = hojeISO();
          cfg.minutosHoje = 0;
        }
        if (!timerId) {
          totalSeg = duracaoModo(modo);
          restSeg = totalSeg;
        }
      }
    } catch (e) {}
    carregado = true;
  }

  async function salvarCfg() {
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') return;
    try { await store.set('cfg', cfg); } catch (e) {}
  }

  function persistirUltimoMix() {
    if (activeTracks.size > 0) {
      const snap = {};
      activeTracks.forEach((tr, id) => { snap[id] = Number(tr.vol.toFixed(2)); });
      cfg.ultimoMix = snap;
      salvarCfg();
    }
  }

  function duracaoModo(m) {
    if (m === 'pausa') return Math.max(1, Number(cfg.pausa) || 5) * 60;
    if (m === 'longa') return Math.max(1, Number(cfg.pausaLonga) || 15) * 60;
    return Math.max(1, Number(cfg.foco) || 25) * 60;
  }

  function fmtMMSS(seg) {
    const s = Math.max(0, Math.floor(seg));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function dataHoraAgora() {
    const d = new Date();
    return d.toLocaleDateString('pt-BR') + ' às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  // =========================================================================
  // MOTOR ACÚSTICO ESTÉREO PROCEDURAL v2.2 (Web Audio API — 100% OFFLINE)
  // =========================================================================
  let audioCtx = null;
  let masterGain = null;
  let masterComp = null;
  const noiseCache = { brown: null, pink: null, white: null };

  function garantirAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      audioCtx = new AC();
      masterComp = audioCtx.createDynamicsCompressor();
      masterComp.threshold.value = -10;
      masterComp.knee.value = 18;
      masterComp.ratio.value = 4;
      masterComp.attack.value = 0.01;
      masterComp.release.value = 0.25;

      masterGain = audioCtx.createGain();
      masterGain.gain.value = Math.max(0, Math.min(1, Number(cfg.volumeAmbiente) || 0.65));

      masterComp.connect(masterGain);
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function obterRuidoEstereo(ctx, tipo) {
    if (noiseCache[tipo]) return noiseCache[tipo];
    const sr = ctx.sampleRate || 44100;
    const dur = tipo === 'white' ? 6 : 10;
    const len = sr * dur;
    const fadeLen = Math.floor(sr * 0.4);
    const buf = ctx.createBuffer(2, len, sr);

    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      const raw = new Float32Array(len + fadeLen);
      if (tipo === 'brown') {
        let last = 0;
        for (let i = 0; i < raw.length; i++) {
          const w = Math.random() * 2 - 1;
          last = (last + 0.018 * w) / 1.018;
          raw[i] = last * 3.2;
        }
      } else if (tipo === 'pink') {
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < raw.length; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + w * 0.0555179;
          b1 = 0.99332 * b1 + w * 0.0750759;
          b2 = 0.96900 * b2 + w * 0.1538520;
          b3 = 0.86650 * b3 + w * 0.3104856;
          b4 = 0.55000 * b4 + w * 0.5329522;
          b5 = -0.7616 * b5 - w * 0.0168980;
          raw[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.065;
          b6 = w * 0.115926;
        }
      } else {
        for (let i = 0; i < raw.length; i++) raw[i] = (Math.random() * 2 - 1) * 0.65;
      }
      for (let i = 0; i < len; i++) {
        if (i < fadeLen) {
          const t = i / fadeLen;
          const a = Math.sin(t * Math.PI * 0.5);
          const b = Math.cos(t * Math.PI * 0.5);
          data[i] = raw[i] * a + raw[len + i] * b;
        } else {
          data[i] = raw[i];
        }
      }
    }
    noiseCache[tipo] = buf;
    return buf;
  }

  function criarPanner(ctx, panVal) {
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, panVal || 0));
      return p;
    }
    return ctx.createGain();
  }

  function criarLoopFonte(ctx, tipo) {
    const src = ctx.createBufferSource();
    src.buffer = obterRuidoEstereo(ctx, tipo);
    src.loop = true;
    const offset = Math.random() * Math.max(0.5, src.buffer.duration - 0.5);
    src.start(0, offset);
    return src;
  }

  function tocarBip() {
    if (!cfg.somBip) return;
    const ctx = garantirAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      [587.33, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.2);
        g.gain.setValueAtTime(0.0001, now + idx * 0.2);
        g.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.2 + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.2 + 0.28);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now + idx * 0.2); osc.stop(now + idx * 0.2 + 0.3);
      });
    } catch (e) {}
  }

  function pararFaixa(id) {
    const tr = activeTracks.get(id);
    if (!tr) return;
    activeTracks.delete(id);
    tr.alive = false;
    for (const tm of tr.timers) {
      try { clearTimeout(tm); clearInterval(tm); } catch (e) {}
    }
    tr.timers = [];
    try {
      if (audioCtx && tr.gain) {
        tr.gain.gain.cancelScheduledValues(audioCtx.currentTime);
        tr.gain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.05);
      }
    } catch (e) {}
    const nodesSnapshot = tr.nodes.slice();
    setTimeout(() => {
      for (const nd of nodesSnapshot) {
        try { if (typeof nd.stop === 'function') nd.stop(); } catch (e) {}
        try { if (typeof nd.disconnect === 'function') nd.disconnect(); } catch (e) {}
      }
    }, 220);
  }

  function pararTodasFaixas() {
    Array.from(activeTracks.keys()).forEach((id) => pararFaixa(id));
    atualizarHUD();
  }

  function iniciarFaixa(id, volInicial) {
    const ctx = garantirAudio();
    if (!ctx) { SEI.notify('⚠️ Web Audio não suportado neste navegador.'); return; }
    if (activeTracks.has(id)) pararFaixa(id);

    const vol = Math.max(0.05, Math.min(1, Number(volInicial) || 0.6));
    const trackGain = ctx.createGain();
    trackGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    trackGain.gain.setTargetAtTime(vol, ctx.currentTime, 0.2);
    trackGain.connect(masterComp);

    const tr = { id, vol, gain: trackGain, nodes: [trackGain], timers: [], alive: true };
    activeTracks.set(id, tr);

    const reg = (...ns) => { for (const n of ns) tr.nodes.push(n); };
    const sched = (fn, ms) => {
      const tid = setTimeout(() => { if (tr.alive) fn(); }, ms);
      tr.timers.push(tid);
      return tid;
    };

    try {
      if (id === 'chuva') {
        const bed = criarLoopFonte(ctx, 'pink');
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 180;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400;
        const notch = ctx.createBiquadFilter(); notch.type = 'peaking'; notch.frequency.value = 450; notch.gain.value = -4;
        const bedG = ctx.createGain(); bedG.gain.value = 0.52;
        bed.connect(hp); hp.connect(notch); notch.connect(lp); lp.connect(bedG); bedG.connect(trackGain);
        reg(bed, hp, notch, lp, bedG);

        const oscilarChuva = () => {
          if (!tr.alive) return;
          const dur = 3.5 + Math.random() * 5;
          const alvo = 0.42 + Math.random() * 0.24;
          bedG.gain.setTargetAtTime(alvo, ctx.currentTime, dur * 0.4);
          lp.frequency.setTargetAtTime(2400 + Math.random() * 1900, ctx.currentTime, dur * 0.4);
          sched(oscilarChuva, dur * 1000);
        };
        oscilarChuva();

        const whiteBuf = obterRuidoEstereo(ctx, 'white');
        const gota = () => {
          if (!tr.alive) return;
          const now = ctx.currentTime;
          const b = ctx.createBufferSource();
          b.buffer = whiteBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.value = 1600 + Math.random() * 3800;
          bp.Q.value = 1.4 + Math.random() * 2.5;
          const pan = criarPanner(ctx, Math.random() * 1.8 - 0.9);
          const g = ctx.createGain();
          const dur = 0.008 + Math.random() * 0.018;
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.14 + Math.random() * 0.22, now + 0.002);
          g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
          b.connect(bp); bp.connect(pan); pan.connect(g); g.connect(trackGain);
          b.start(now, Math.random() * 4.5, dur + 0.01);
          sched(gota, 28 + Math.random() * 95);
        };
        gota();
        sched(gota, 45);
      }

      else if (id === 'trovao') {
        const brownBuf = obterRuidoEstereo(ctx, 'brown');
        const pinkBuf = obterRuidoEstereo(ctx, 'pink');

        const dispararTrovao = () => {
          if (!tr.alive) return;
          const now = ctx.currentTime;
          const panBase = Math.random() * 1.2 - 0.6;
          const durTot = 4.2 + Math.random() * 3.8;

          const src = ctx.createBufferSource();
          src.buffer = brownBuf;
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(340 + Math.random() * 180, now);
          lp.frequency.exponentialRampToValueAtTime(55, now + durTot);
          const pan = criarPanner(ctx, panBase);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.85 + Math.random() * 0.3, now + 0.25);
          g.gain.linearRampToValueAtTime(0.45, now + 1.1);
          g.gain.linearRampToValueAtTime(0.68, now + 1.7);
          g.gain.exponentialRampToValueAtTime(0.0001, now + durTot);

          src.connect(lp); lp.connect(pan); pan.connect(g); g.connect(trackGain);
          src.start(now, Math.random() * 4, durTot + 0.2);

          const cr = ctx.createBufferSource();
          cr.buffer = pinkBuf;
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass'; bp.frequency.value = 520 + Math.random() * 350; bp.Q.value = 0.8;
          const cg = ctx.createGain();
          cg.gain.setValueAtTime(0.0001, now);
          cg.gain.linearRampToValueAtTime(0.32, now + 0.08);
          cg.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
          cr.connect(bp); bp.connect(pan); pan.connect(cg); cg.connect(trackGain);
          cr.start(now, Math.random() * 5, 1.5);

          sched(dispararTrovao, 9000 + Math.random() * 16000);
        };
        sched(dispararTrovao, 700);
      }

      else if (id === 'ondas') {
        const base = criarLoopFonte(ctx, 'brown');
        const blp = ctx.createBiquadFilter(); blp.type = 'lowpass'; blp.frequency.value = 170;
        const bg = ctx.createGain(); bg.gain.value = 0.28;
        base.connect(blp); blp.connect(bg); bg.connect(trackGain);
        reg(base, blp, bg);

        const swell = criarLoopFonte(ctx, 'brown');
        const sLp = ctx.createBiquadFilter(); sLp.type = 'lowpass'; sLp.frequency.value = 180;
        const sG = ctx.createGain(); sG.gain.value = 0.08;
        swell.connect(sLp); sLp.connect(sG); sG.connect(trackGain);

        const foam = criarLoopFonte(ctx, 'pink');
        const fHp = ctx.createBiquadFilter(); fHp.type = 'highpass'; fHp.frequency.value = 450;
        const fLp = ctx.createBiquadFilter(); fLp.type = 'lowpass'; fLp.frequency.value = 1600;
        const fG = ctx.createGain(); fG.gain.value = 0.02;
        foam.connect(fHp); fHp.connect(fLp); fLp.connect(fG); fG.connect(trackGain);
        reg(swell, sLp, sG, foam, fHp, fLp, fG);

        const cicloOnda = () => {
          if (!tr.alive) return;
          const now = ctx.currentTime;
          const subida = 2.6 + Math.random() * 1.8;
          const quebra = 1.1 + Math.random() * 0.7;
          const recuo = 3.8 + Math.random() * 2.4;
          const pausa = 0.8 + Math.random() * 1.4;
          const total = subida + quebra + recuo + pausa;

          sG.gain.cancelScheduledValues(now);
          sG.gain.setValueAtTime(Math.max(0.08, sG.gain.value), now);
          sG.gain.linearRampToValueAtTime(0.68, now + subida);
          sG.gain.linearRampToValueAtTime(0.42, now + subida + quebra);
          sG.gain.exponentialRampToValueAtTime(0.1, now + subida + quebra + recuo);

          sLp.frequency.cancelScheduledValues(now);
          sLp.frequency.setValueAtTime(160, now);
          sLp.frequency.exponentialRampToValueAtTime(520, now + subida + 0.3);
          sLp.frequency.exponentialRampToValueAtTime(140, now + subida + quebra + recuo);

          fG.gain.cancelScheduledValues(now);
          fG.gain.setValueAtTime(0.02, now);
          fG.gain.linearRampToValueAtTime(0.12, now + subida * 0.8);
          fG.gain.linearRampToValueAtTime(0.46, now + subida + quebra * 0.5);
          fG.gain.exponentialRampToValueAtTime(0.025, now + subida + quebra + recuo);

          fLp.frequency.cancelScheduledValues(now);
          fLp.frequency.setValueAtTime(1100, now);
          fLp.frequency.exponentialRampToValueAtTime(3600, now + subida + quebra * 0.4);
          fLp.frequency.exponentialRampToValueAtTime(900, now + subida + quebra + recuo);

          sched(cicloOnda, total * 1000);
        };
        cicloOnda();
      }

      else if (id === 'lareira') {
        const brasa = criarLoopFonte(ctx, 'brown');
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 145;
        const bg = ctx.createGain(); bg.gain.value = 0.65;
        brasa.connect(lp); lp.connect(bg); bg.connect(trackGain);
        reg(brasa, lp, bg);

        const tremerChama = () => {
          if (!tr.alive) return;
          const dur = 0.14 + Math.random() * 0.28;
          bg.gain.setTargetAtTime(0.48 + Math.random() * 0.38, ctx.currentTime, dur * 0.5);
          lp.frequency.setTargetAtTime(115 + Math.random() * 75, ctx.currentTime, dur * 0.5);
          sched(tremerChama, dur * 1000);
        };
        tremerChama();

        const whiteBuf = obterRuidoEstereo(ctx, 'white');
        const estalo = (delayMs, forte) => {
          sched(() => {
            const now = ctx.currentTime;
            const b = ctx.createBufferSource();
            b.buffer = whiteBuf;
            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.value = forte ? (1100 + Math.random() * 1400) : (2600 + Math.random() * 3400);
            bp.Q.value = forte ? 2.6 : 4.2;
            const pan = criarPanner(ctx, Math.random() * 1.2 - 0.6);
            const g = ctx.createGain();
            const dur = forte ? (0.01 + Math.random() * 0.018) : (0.004 + Math.random() * 0.008);
            g.gain.setValueAtTime(0.0001, now);
            g.gain.linearRampToValueAtTime(forte ? (0.5 + Math.random() * 0.4) : (0.2 + Math.random() * 0.25), now + 0.0015);
            g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            b.connect(bp); bp.connect(pan); pan.connect(g); g.connect(trackGain);
            b.start(now, Math.random() * 4.5, dur + 0.01);
          }, delayMs);
        };

        const loopEstalos = () => {
          if (!tr.alive) return;
          const qtd = Math.random() < 0.35 ? 3 : (Math.random() < 0.6 ? 2 : 1);
          for (let k = 0; k < qtd; k++) estalo(k * (35 + Math.random() * 80), k === 0 && Math.random() < 0.55);
          sched(loopEstalos, 180 + Math.random() * 850);
        };
        loopEstalos();
      }

      else if (id === 'vento') {
        const criarCanalVento = (panPos) => {
          const src = criarLoopFonte(ctx, 'pink');
          const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 380; bp.Q.value = 1.9;
          const pan = criarPanner(ctx, panPos);
          const g = ctx.createGain(); g.gain.value = 0.24;
          src.connect(bp); bp.connect(pan); pan.connect(g); g.connect(trackGain);
          reg(src, bp, pan, g);

          const leaf = criarLoopFonte(ctx, 'pink');
          const lBp = ctx.createBiquadFilter(); lBp.type = 'bandpass'; lBp.frequency.value = 3400; lBp.Q.value = 0.9;
          const lG = ctx.createGain(); lG.gain.value = 0.04;
          leaf.connect(lBp); lBp.connect(pan); pan.connect(lG); lG.connect(trackGain);
          reg(leaf, lBp, lG);

          const rajada = () => {
            if (!tr.alive) return;
            const dur = 2.8 + Math.random() * 4.8;
            const intensidade = 0.15 + Math.random() * 0.45;
            g.gain.setTargetAtTime(intensidade, ctx.currentTime, dur * 0.4);
            bp.frequency.setTargetAtTime(240 + intensidade * 780, ctx.currentTime, dur * 0.4);
            lG.gain.setTargetAtTime(intensidade > 0.35 ? intensidade * 0.35 : 0.03, ctx.currentTime, dur * 0.35);
            sched(rajada, dur * 1000);
          };
          rajada();
        };
        criarCanalVento(-0.55);
        criarCanalVento(0.55);
      }

      else if (id === 'noite') {
        const ar = criarLoopFonte(ctx, 'pink');
        const alp = ctx.createBiquadFilter(); alp.type = 'lowpass'; alp.frequency.value = 380;
        const ag = ctx.createGain(); ag.gain.value = 0.12;
        ar.connect(alp); alp.connect(ag); ag.connect(trackGain);
        reg(ar, alp, ag);

        const iniciarGrilo = (freqBase, panPos, volGrilo) => {
          const cantar = () => {
            if (!tr.alive) return;
            const now = ctx.currentTime;
            const pulsos = 3 + (Math.random() < 0.4 ? 1 : 0);
            for (let p = 0; p < pulsos; p++) {
              const t0 = now + p * 0.046;
              const osc = ctx.createOscillator();
              const osc2 = ctx.createOscillator();
              const bp = ctx.createBiquadFilter();
              const pan = criarPanner(ctx, panPos);
              const g = ctx.createGain();
              osc.type = 'sine'; osc.frequency.value = freqBase;
              osc2.type = 'triangle'; osc2.frequency.value = freqBase * 2;
              bp.type = 'bandpass'; bp.frequency.value = freqBase; bp.Q.value = 6;

              g.gain.setValueAtTime(0.0001, t0);
              g.gain.linearRampToValueAtTime(volGrilo, t0 + 0.006);
              g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.032);

              osc.connect(bp); osc2.connect(bp); bp.connect(pan); pan.connect(g); g.connect(trackGain);
              osc.start(t0); osc2.start(t0);
              osc.stop(t0 + 0.036); osc2.stop(t0 + 0.036);
            }
            sched(cantar, 580 + Math.random() * 950);
          };
          sched(cantar, Math.random() * 900);
        };
        iniciarGrilo(4020, -0.68, 0.055);
        iniciarGrilo(4340, 0.62, 0.048);
        iniciarGrilo(3780, 0.15, 0.032);
      }

      else if (id === 'riacho') {
        const corpo = criarLoopFonte(ctx, 'pink');
        const bp1 = ctx.createBiquadFilter(); bp1.type = 'bandpass'; bp1.frequency.value = 680; bp1.Q.value = 0.7;
        const g1 = ctx.createGain(); g1.gain.value = 0.42;
        corpo.connect(bp1); bp1.connect(g1); g1.connect(trackGain);

        const brilho = criarLoopFonte(ctx, 'pink');
        const hp2 = ctx.createBiquadFilter(); hp2.type = 'highpass'; hp2.frequency.value = 1400;
        const lp2 = ctx.createBiquadFilter(); lp2.type = 'lowpass'; lp2.frequency.value = 4800;
        const g2 = ctx.createGain(); g2.gain.value = 0.24;
        brilho.connect(hp2); hp2.connect(lp2); lp2.connect(g2); g2.connect(trackGain);
        reg(corpo, bp1, g1, brilho, hp2, lp2, g2);

        const bolha = () => {
          if (!tr.alive) return;
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const pan = criarPanner(ctx, Math.random() * 1.4 - 0.7);
          const g = ctx.createGain();
          const f0 = 420 + Math.random() * 880;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f0, now);
          osc.frequency.exponentialRampToValueAtTime(f0 * (1.35 + Math.random() * 0.45), now + 0.055);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.025 + Math.random() * 0.035, now + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
          osc.connect(pan); pan.connect(g); g.connect(trackGain);
          osc.start(now); osc.stop(now + 0.07);
          sched(bolha, 85 + Math.random() * 210);
        };
        bolha();
      }

      else if (id === 'trem') {
        const cab = criarLoopFonte(ctx, 'brown');
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 155;
        const cg = ctx.createGain(); cg.gain.value = 0.65;
        cab.connect(lp); lp.connect(cg); cg.connect(trackGain);

        const ar = criarLoopFonte(ctx, 'pink');
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 820; bp.Q.value = 0.9;
        const ag = ctx.createGain(); ag.gain.value = 0.1;
        ar.connect(bp); bp.connect(ag); ag.connect(trackGain);
        reg(cab, lp, cg, ar, bp, ag);

        const brownBuf = obterRuidoEstereo(ctx, 'brown');
        const batidaTrilho = (delaySec, ganho) => {
          const t0 = ctx.currentTime + delaySec;
          const b = ctx.createBufferSource();
          b.buffer = brownBuf;
          const f = ctx.createBiquadFilter();
          f.type = 'bandpass'; f.frequency.value = 125 + Math.random() * 35; f.Q.value = 1.6;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.linearRampToValueAtTime(ganho, t0 + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.11);
          b.connect(f); f.connect(g); g.connect(trackGain);
          b.start(t0, Math.random() * 5, 0.14);
        };
        const cadencia = () => {
          if (!tr.alive) return;
          batidaTrilho(0.0, 0.55);
          batidaTrilho(0.17, 0.42);
          batidaTrilho(0.56, 0.52);
          batidaTrilho(0.73, 0.38);
          sched(cadencia, 2150);
        };
        cadencia();
      }

      else if (id === 'cafe') {
        const m1 = criarLoopFonte(ctx, 'pink');
        const f1 = ctx.createBiquadFilter(); f1.type = 'bandpass'; f1.frequency.value = 460; f1.Q.value = 1.4;
        const g1 = ctx.createGain(); g1.gain.value = 0.36;
        m1.connect(f1); f1.connect(g1); g1.connect(trackGain);

        const m2 = criarLoopFonte(ctx, 'pink');
        const f2 = ctx.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 1050; f2.Q.value = 1.8;
        const g2 = ctx.createGain(); g2.gain.value = 0.18;
        m2.connect(f2); f2.connect(g2); g2.connect(trackGain);
        reg(m1, f1, g1, m2, f2, g2);

        const modularConversas = () => {
          if (!tr.alive) return;
          const dur = 1.4 + Math.random() * 2.5;
          g1.gain.setTargetAtTime(0.28 + Math.random() * 0.2, ctx.currentTime, dur * 0.5);
          f2.frequency.setTargetAtTime(820 + Math.random() * 480, ctx.currentTime, dur * 0.5);
          sched(modularConversas, dur * 1000);
        };
        modularConversas();

        const xicara = () => {
          if (!tr.alive) return;
          const now = ctx.currentTime;
          const pan = criarPanner(ctx, Math.random() * 1.4 - 0.7);
          [2240, 3680].forEach((fr, ix) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'sine'; osc.frequency.value = fr + Math.random() * 180;
            g.gain.setValueAtTime(0.0001, now);
            g.gain.linearRampToValueAtTime(ix === 0 ? 0.032 : 0.018, now + 0.003);
            g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
            osc.connect(pan); pan.connect(g); g.connect(trackGain);
            osc.start(now); osc.stop(now + 0.16);
          });
          sched(xicara, 4500 + Math.random() * 9000);
        };
        sched(xicara, 2500);

        const pinkBuf = obterRuidoEstereo(ctx, 'pink');
        const vapor = () => {
          if (!tr.alive) return;
          const now = ctx.currentTime;
          const s = ctx.createBufferSource(); s.buffer = pinkBuf;
          const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2600;
          const pan = criarPanner(ctx, Math.random() * 0.8 - 0.4);
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.12, now + 0.4);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
          s.connect(hp); hp.connect(pan); pan.connect(g); g.connect(trackGain);
          s.start(now, Math.random() * 4, 2.3);
          sched(vapor, 12000 + Math.random() * 16000);
        };
        sched(vapor, 6000);
      }

      else if (id === 'marrom') {
        const src = criarLoopFonte(ctx, 'brown');
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 310;
        const warm = ctx.createBiquadFilter(); warm.type = 'lowshelf'; warm.frequency.value = 110; warm.gain.value = 4;
        const g = ctx.createGain(); g.gain.value = 0.62;
        src.connect(lp); lp.connect(warm); warm.connect(g); g.connect(trackGain);
        reg(src, lp, warm, g);
      }

      else if (id === 'binaural') {
        const oscL = ctx.createOscillator(); oscL.type = 'sine'; oscL.frequency.value = 174;
        const oscR = ctx.createOscillator(); oscR.type = 'sine'; oscR.frequency.value = 182;
        const panL = criarPanner(ctx, -1);
        const panR = criarPanner(ctx, 1);
        const gBin = ctx.createGain(); gBin.gain.value = 0.16;

        const osc5 = ctx.createOscillator(); osc5.type = 'sine'; osc5.frequency.value = 261.6;
        const g5 = ctx.createGain(); g5.gain.value = 0.045;

        oscL.connect(panL); panL.connect(gBin);
        oscR.connect(panR); panR.connect(gBin);
        gBin.connect(trackGain);
        osc5.connect(g5); g5.connect(trackGain);
        oscL.start(); oscR.start(); osc5.start();
        reg(oscL, oscR, panL, panR, gBin, osc5, g5);
      }

      else if (id === 'pad') {
        const ACORDES = [
          [130.81, 196.00, 246.94, 293.66],
          [110.00, 164.81, 220.00, 246.94],
          [87.31, 130.81, 164.81, 220.00],
          [98.00, 146.83, 196.00, 246.94],
        ];
        let acIdx = 0;
        const tocarAcorde = () => {
          if (!tr.alive) return;
          const now = ctx.currentTime;
          const notas = ACORDES[acIdx % ACORDES.length];
          acIdx++;
          const dur = 9.5;
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(280, now);
          lp.frequency.linearRampToValueAtTime(620, now + dur * 0.45);
          lp.frequency.linearRampToValueAtTime(240, now + dur);

          const g = ctx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.09, now + 3.0);
          g.gain.linearRampToValueAtTime(0.08, now + dur - 3.2);
          g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
          lp.connect(g); g.connect(trackGain);

          notas.forEach((freq, ix) => {
            const osc = ctx.createOscillator();
            osc.type = ix === 0 ? 'sine' : 'triangle';
            osc.frequency.value = freq;
            osc.detune.value = (ix % 2 === 0 ? -4 : 4);
            const pan = criarPanner(ctx, (ix - 1.5) * 0.45);
            osc.connect(pan); pan.connect(lp);
            osc.start(now); osc.stop(now + dur + 0.1);
          });
          sched(tocarAcorde, 6800);
        };
        tocarAcorde();
      }

      persistirUltimoMix();
      atualizarHUD();
    } catch (e) {
      pararFaixa(id);
    }
  }

  function alterarVolumeFaixa(id, vol) {
    const v = Math.max(0, Math.min(1, Number(vol) || 0));
    if (v <= 0.01) {
      pararFaixa(id);
      atualizarHUD();
      return;
    }
    const tr = activeTracks.get(id);
    if (!tr) {
      iniciarFaixa(id, v);
      return;
    }
    tr.vol = v;
    if (audioCtx && tr.gain) tr.gain.gain.setTargetAtTime(v, audioCtx.currentTime, 0.06);
    persistirUltimoMix();
  }

  function aplicarCena(mixObj) {
    pararTodasFaixas();
    for (const [id, v] of Object.entries(mixObj || {})) {
      if (v > 0.01) iniciarFaixa(id, v);
    }
    atualizarHUD();
  }

  function atualizarVolumeMaster(v) {
    cfg.volumeAmbiente = Math.max(0, Math.min(1, Number(v) || 0));
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(cfg.volumeAmbiente, audioCtx.currentTime, 0.06);
    }
    salvarCfg();
  }

  // ---------- HUD Flutuante ----------
  const hud = document.createElement('div');
  hud.id = HUD_ID;
  hud.className = 'sei-plg-ui';
  hud.hidden = true;
  hud.innerHTML =
    '<span id="fc-hud-ico">🍅</span>' +
    '<span class="fc-hud-time" id="fc-hud-time" title="Abrir Estúdio de Foco">25:00</span>' +
    '<button type="button" id="fc-hud-play">▶</button>' +
    '<button type="button" id="fc-hud-som" title="Silenciar sons" hidden>🔊</button>' +
    '<button type="button" id="fc-hud-zen" hidden>✕ Sair do Zen</button>';
  document.body.appendChild(hud);

  function atualizarHUD() {
    const temSom = activeTracks.size > 0;
    const mostrar = Boolean(zenAtivo || timerId || temSom);
    hud.hidden = !mostrar;
    if (!mostrar) return;
    hud.querySelector('#fc-hud-ico').textContent = modo === 'foco' ? '🍅' : '☕';
    hud.querySelector('#fc-hud-time').textContent = fmtMMSS(restSeg);
    hud.querySelector('#fc-hud-play').textContent = timerId ? '⏸' : '▶';
    const bSom = hud.querySelector('#fc-hud-som');
    bSom.hidden = !temSom;
    bSom.textContent = '🔊 ' + activeTracks.size;
    hud.querySelector('#fc-hud-zen').hidden = !zenAtivo;
  }

  function definirModoZen(ativo) {
    zenAtivo = !!ativo;
    document.body.classList.toggle(ZEN_CLASS, zenAtivo);
    atualizarHUD();
    if (!modal.hidden && abaAtiva === 'zen') renderZen();
  }

  // ---------- Controle do Timer ----------
  function pausarTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    atualizarHUD();
    if (!modal.hidden && abaAtiva === 'pomo') atualizarDisplayPomo();
  }

  function iniciarOuPausarTimer() {
    if (timerId) { pausarTimer(); return; }
    timerId = setInterval(() => {
      restSeg -= 1;
      if (restSeg <= 0) {
        restSeg = 0;
        pausarTimer();
        tocarBip();
        if (modo === 'foco') {
          cfg.ciclos = (Number(cfg.ciclos) || 0) + 1;
          if (cfg.dataHoje !== hojeISO()) { cfg.dataHoje = hojeISO(); cfg.minutosHoje = 0; }
          cfg.minutosHoje = (Number(cfg.minutosHoje) || 0) + (Number(cfg.foco) || 25);
          salvarCfg();
          SEI.notify('🍅 Ciclo de foco concluído (' + cfg.foco + ' min)! Hora da pausa.');
        } else {
          SEI.notify('☕ Pausa concluída! Pronto para o próximo foco.');
        }
        if (!modal.hidden && abaAtiva === 'pomo') renderPomodoro();
        return;
      }
      atualizarHUD();
      if (!modal.hidden && abaAtiva === 'pomo') atualizarDisplayPomo();
    }, 1000);
    atualizarHUD();
    if (!modal.hidden && abaAtiva === 'pomo') atualizarDisplayPomo();
  }

  function trocarModoPomo(novoModo) {
    pausarTimer();
    modo = novoModo;
    totalSeg = duracaoModo(modo);
    restSeg = totalSeg;
    atualizarHUD();
    if (!modal.hidden && abaAtiva === 'pomo') renderPomodoro();
  }

  // ---------- Estatísticas ----------
  const STOPWORDS = new Set([
    'de','da','do','das','dos','a','o','as','os','e','em','no','na','nos','nas','um','uma','uns','umas',
    'para','por','com','sem','que','se','ou','ao','aos','como','mais','mas','foi','ser','ter','sua','seu',
    'suas','seus','sao','nao','sim','isso','este','esta','esse','essa','pelo','pela','entre','sobre','ate',
    'tambem','muito','pode','fazer','quando','onde','qual','quais','todo','toda','todos','todas','aqui'
  ]);

  function analisarNotaAtual() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas === 'bloqueado') return { bloqueado: true };
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const raw = String((nota && nota.content) || '');
    const limpo = raw.replace(/```[\s\S]*?```/g, ' ').replace(/<[^>]+>/g, ' ');
    const palavrasArr = limpo.match(/[a-zA-ZÀ-ÿ0-9]+(?:-[a-zA-ZÀ-ÿ0-9]+)*/g) || [];
    const palavras = palavrasArr.length;
    const chars = raw.length;
    const charsSemEsp = raw.replace(/\s+/g, '').length;
    const paragrafos = raw.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean).length;
    const minLeitura = Math.max(1, Math.ceil(palavras / 200));
    const minFala = Math.max(1, Math.ceil(palavras / 130));
    const tarefasTodas = raw.match(/^\s*(?:[-*+]|\d+\.)\s*\[[ xX]\]/gm) || [];
    const tarefasFeitas = raw.match(/^\s*(?:[-*+]|\d+\.)\s*\[[xX]\]/gm) || [];
    const links = (raw.match(/\[\[[^\[\]]+?\]\]/g) || []).length;
    const tags = (limpo.match(/(?:^|[\s(])#[a-zA-Z0-9À-ÿ_-]{2,32}/g) || []).length;

    const freq = new Map();
    for (const w of palavrasArr) {
      const n = w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      if (n.length < 3 || STOPWORDS.has(n) || /^\d+$/.test(n)) continue;
      freq.set(n, (freq.get(n) || 0) + 1);
    }
    const top = Array.from(freq.entries()).sort((a, b) => b[1] - a[1]).slice(0, 10);

    return {
      bloqueado: false,
      titulo: (nota && nota.title) || 'Nota atual',
      palavras, chars, charsSemEsp, paragrafos, minLeitura, minFala,
      tarefasTotal: tarefasTodas.length, tarefasFeitas: tarefasFeitas.length,
      links, tags, top,
    };
  }

  function inserirSeguro(texto) {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas === 'bloqueado') {
      SEI.notify('🔒 Libere Notas = "Só nota aberta" no botão 🔒 deste plugin.');
      return false;
    }
    return typeof SEI.insertInNote === 'function' ? SEI.insertInNote(texto) : false;
  }

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card fc-card">' +
      '<div class="fc-head">' +
        '<h3>🍅 Estúdio de Foco</h3>' +
        '<button type="button" class="btn-ui" id="fc-fechar">✕</button>' +
      '</div>' +
      '<div class="fc-tabs" id="fc-tabs">' +
        '<button type="button" class="chip ativo" data-tab="pomo">🍅 Pomodoro</button>' +
        '<button type="button" class="chip" data-tab="stats">📊 Estatísticas</button>' +
        '<button type="button" class="chip" data-tab="zen">🎧 Zen &amp; Mixer</button>' +
      '</div>' +
      '<div class="fc-body" id="fc-body"></div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#fc-body');

  function atualizarDisplayPomo() {
    const tEl = bodyEl.querySelector('#fc-time');
    const barEl = bodyEl.querySelector('#fc-pbar');
    const playEl = bodyEl.querySelector('#fc-play');
    if (tEl) tEl.textContent = fmtMMSS(restSeg);
    if (barEl) {
      const pct = totalSeg > 0 ? Math.min(100, Math.round(((totalSeg - restSeg) / totalSeg) * 100)) : 0;
      barEl.style.width = pct + '%';
    }
    if (playEl) playEl.textContent = timerId ? '⏸ Pausar' : '▶ Iniciar';
  }

  function renderPomodoro() {
    bodyEl.innerHTML =
      '<div class="fc-modes" id="fc-modes">' +
        '<button type="button" class="chip ' + (modo === 'foco' ? 'ativo' : '') + '" data-m="foco">🍅 Foco (' + cfg.foco + 'm)</button>' +
        '<button type="button" class="chip ' + (modo === 'pausa' ? 'ativo' : '') + '" data-m="pausa">☕ Pausa (' + cfg.pausa + 'm)</button>' +
        '<button type="button" class="chip ' + (modo === 'longa' ? 'ativo' : '') + '" data-m="longa">🌿 Longa (' + cfg.pausaLonga + 'm)</button>' +
      '</div>' +
      '<div class="fc-clock-box">' +
        '<div id="fc-time" class="fc-time">' + fmtMMSS(restSeg) + '</div>' +
        '<div class="fc-prog-bg"><div id="fc-pbar" class="fc-prog-bar"></div></div>' +
        '<div class="fc-row-center">' +
          '<span>Ciclos: <strong>' + cfg.ciclos + '</strong> · Hoje: <strong>' + cfg.minutosHoje + ' min</strong></span>' +
          '<button type="button" class="fc-mini-btn" id="fc-zerar">Zerar</button>' +
        '</div>' +
      '</div>' +
      '<div class="fc-row">' +
        '<button type="button" id="fc-play" class="btn-primary" style="flex:2;">' + (timerId ? '⏸ Pausar' : '▶ Iniciar') + '</button>' +
        '<button type="button" id="fc-reset" class="btn-sec" style="flex:1;">⟳ Reiniciar</button>' +
      '</div>' +
      '<div class="fc-box">' +
        '<div class="fc-cfg-grid">' +
          '<div class="fc-field"><label>Foco (min)</label><input id="fc-in-foco" type="number" min="1" max="120" value="' + cfg.foco + '" /></div>' +
          '<div class="fc-field"><label>Pausa (min)</label><input id="fc-in-pausa" type="number" min="1" max="60" value="' + cfg.pausa + '" /></div>' +
          '<div class="fc-field"><label>Longa (min)</label><input id="fc-in-longa" type="number" min="5" max="90" value="' + cfg.pausaLonga + '" /></div>' +
        '</div>' +
        '<label class="check-row"><input id="fc-in-bip" type="checkbox"' + (cfg.somBip ? ' checked' : '') + ' /> Alerta sonoro ao concluir bloco</label>' +
      '</div>' +
      '<div class="fc-row" style="justify-content:space-between;">' +
        '<button type="button" id="fc-zen-atalho" class="btn-sec">' + (zenAtivo ? '👁 Sair do Modo Zen' : '🧘 Entrar no Modo Zen') + '</button>' +
        '<button type="button" id="fc-log-nota" class="btn-primary">📝 Registrar na nota</button>' +
      '</div>';

    atualizarDisplayPomo();
    bodyEl.querySelector('#fc-modes').onclick = (e) => {
      const b = e.target.closest('[data-m]');
      if (b) trocarModoPomo(b.getAttribute('data-m'));
    };
    bodyEl.querySelector('#fc-play').onclick = iniciarOuPausarTimer;
    bodyEl.querySelector('#fc-reset').onclick = () => trocarModoPomo(modo);
    bodyEl.querySelector('#fc-zerar').onclick = async () => {
      cfg.ciclos = 0; cfg.minutosHoje = 0;
      await salvarCfg();
      renderPomodoro();
    };
    const aplicarCfg = async () => {
      cfg.foco = Math.max(1, Math.min(120, Number(bodyEl.querySelector('#fc-in-foco').value) || 25));
      cfg.pausa = Math.max(1, Math.min(60, Number(bodyEl.querySelector('#fc-in-pausa').value) || 5));
      cfg.pausaLonga = Math.max(5, Math.min(90, Number(bodyEl.querySelector('#fc-in-longa').value) || 15));
      cfg.somBip = bodyEl.querySelector('#fc-in-bip').checked;
      if (!timerId) { totalSeg = duracaoModo(modo); restSeg = totalSeg; atualizarDisplayPomo(); atualizarHUD(); }
      await salvarCfg();
    };
    ['#fc-in-foco', '#fc-in-pausa', '#fc-in-longa', '#fc-in-bip'].forEach((s) => {
      bodyEl.querySelector(s).onchange = aplicarCfg;
    });
    bodyEl.querySelector('#fc-zen-atalho').onclick = () => {
      definirModoZen(!zenAtivo);
      if (zenAtivo) modal.hidden = true;
      else renderPomodoro();
    };
    bodyEl.querySelector('#fc-log-nota').onclick = () => {
      const linha = '\n- 🍅 Sessão de foco registrada em **' + dataHoraAgora() + '** (' + cfg.ciclos + ' ciclo(s) · ' + cfg.minutosHoje + ' min hoje)\n';
      if (inserirSeguro(linha)) SEI.notify('🍅 Registro inserido na nota!');
    };
  }

  function renderStats() {
    const d = analisarNotaAtual();
    if (d.bloqueado) {
      bodyEl.innerHTML = '<small style="color:var(--muted); text-align:center; padding:18px;">🔒 Libere permissão de Notas (Só nota aberta) no botão 🔒 deste plugin para ver estatísticas.</small>';
      return;
    }
    const meta = Math.max(50, Number(cfg.metaPalavras) || 500);
    const pct = Math.min(100, Math.round((d.palavras / meta) * 100));

    bodyEl.innerHTML =
      '<div class="fc-kpi-grid">' +
        '<div class="fc-kpi"><strong>' + d.palavras.toLocaleString('pt-BR') + '</strong><small>Palavras</small></div>' +
        '<div class="fc-kpi"><strong>' + d.minLeitura + ' min</strong><small>Leitura (~200 ppm)</small></div>' +
        '<div class="fc-kpi"><strong>' + d.minFala + ' min</strong><small>Fala (~130 ppm)</small></div>' +
        '<div class="fc-kpi"><strong>' + d.chars.toLocaleString('pt-BR') + '</strong><small>Caracteres</small></div>' +
        '<div class="fc-kpi"><strong>' + d.tarefasFeitas + '/' + d.tarefasTotal + '</strong><small>Checklists</small></div>' +
        '<div class="fc-kpi"><strong>' + d.links + ' · ' + d.tags + '</strong><small>[[Links]] · #Tags</small></div>' +
      '</div>' +
      '<div class="fc-box">' +
        '<div class="fc-row" style="justify-content:space-between;">' +
          '<strong style="font-size:0.8rem;">🎯 Meta de palavras (' + pct + '%)</strong>' +
          '<input id="fc-meta" type="number" min="50" max="50000" step="50" value="' + meta + '" style="width:88px; padding:4px 6px; border-radius:6px; border:1px solid var(--border); background:var(--panel); text-align:center; font-size:0.8rem;" />' +
        '</div>' +
        '<div class="fc-prog-bg"><div class="fc-prog-bar" style="width:' + pct + '%; background:' + (pct >= 100 ? 'var(--ok)' : 'var(--accent)') + ';"></div></div>' +
        '<small style="color:var(--muted); font-size:0.73rem;">' + (pct >= 100 ? '🏆 Meta batida! (+' + (d.palavras - meta) + ' palavras)' : 'Faltam ' + (meta - d.palavras) + ' palavra(s) · ' + d.paragrafos + ' parágrafo(s) · ' + d.charsSemEsp.toLocaleString('pt-BR') + ' chars sem espaço') + '</small>' +
      '</div>' +
      '<div class="fc-box">' +
        '<strong style="font-size:0.8rem;">🔤 Top palavras da nota</strong>' +
        '<div class="fc-words">' +
          (d.top.length ? d.top.map(([w, c]) => '<span class="chip">' + w + ' (' + c + ')</span>').join('') : '<small style="color:var(--muted);">Escreva mais texto para gerar o ranking.</small>') +
        '</div>' +
      '</div>' +
      '<div class="fc-row" style="justify-content:flex-end;">' +
        '<button type="button" id="fc-stats-ins" class="btn-sec">＋ Inserir resumo na nota</button>' +
      '</div>';

    bodyEl.querySelector('#fc-meta').onchange = async (e) => {
      cfg.metaPalavras = Math.max(50, Number(e.target.value) || 500);
      await salvarCfg();
      renderStats();
    };
    bodyEl.querySelector('#fc-stats-ins').onclick = () => {
      const md = '\n> 📊 **Resumo da Nota:** ' + d.palavras + ' palavras · ' + d.minLeitura + ' min de leitura · ' + d.tarefasFeitas + '/' + d.tarefasTotal + ' tarefas concluídas\n';
      if (inserirSeguro(md)) SEI.notify('📊 Estatísticas inseridas!');
    };
  }

  function renderZen() {
    const qtdAtivos = activeTracks.size;
    bodyEl.innerHTML =
      '<div class="fc-box">' +
        '<div class="fc-row" style="justify-content:space-between;">' +
          '<strong style="font-size:0.84rem;">🧘 Modo Zen (Tela Limpa)</strong>' +
          '<button type="button" id="fc-zen-tog" class="' + (zenAtivo ? 'btn-sec' : 'btn-primary') + '" style="padding:5px 10px; font-size:0.76rem;">' + (zenAtivo ? '👁 Desativar Zen' : '🧘 Ativar Zen') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="fc-box">' +
        '<div class="fc-row" style="justify-content:space-between;">' +
          '<strong style="font-size:0.84rem;">🎧 Mixer Estéreo (' + qtdAtivos + ' ativo' + (qtdAtivos === 1 ? '' : 's') + ')</strong>' +
          '<div class="fc-row">' +
            (qtdAtivos === 0 && cfg.ultimoMix && Object.keys(cfg.ultimoMix).length ? '<button type="button" id="fc-resume-mix" class="fc-mini-btn">▶ Último mix</button>' : '') +
            (qtdAtivos > 0 ? '<button type="button" id="fc-mute-all" class="fc-mini-btn">🔇 Silenciar tudo</button>' : '') +
          '</div>' +
        '</div>' +
        '<label style="font-size:0.74rem; color:var(--muted); display:flex; align-items:center; gap:8px;">Volume Geral <input id="fc-vol" type="range" min="0" max="100" value="' + Math.round((cfg.volumeAmbiente || 0.65) * 100) + '" style="flex:1; accent-color:var(--accent);" /> <strong id="fc-vol-lbl">' + Math.round((cfg.volumeAmbiente || 0.65) * 100) + '%</strong></label>' +
        '<div class="fc-presets" id="fc-presets">' +
          CENAS.map((c) => '<button type="button" class="chip" data-cena="' + c.id + '">' + c.label + '</button>').join('') +
        '</div>' +
        '<div class="fc-mixer" id="fc-mixer"></div>' +
        '<small style="color:var(--muted); font-size:0.7rem;">💡 Combine vários sons (ex.: Chuva + Lareira + Trovões). Síntese estéreo em tempo real via Web Audio — 100% offline.</small>' +
      '</div>';

    const mixerEl = bodyEl.querySelector('#fc-mixer');
    for (const s of CATALOGO_SONS) {
      const tr = activeTracks.get(s.id);
      const ativo = Boolean(tr);
      const pct = ativo ? Math.round(tr.vol * 100) : 0;
      const card = document.createElement('div');
      card.className = 'fc-track' + (ativo ? ' ativo' : '');
      card.innerHTML =
        '<div class="fc-track-top" data-tog="' + s.id + '">' +
          '<span class="fc-track-name"><span>' + s.ico + '</span><span>' + s.nome + '</span></span>' +
          '<span class="fc-track-pct" id="fc-pct-' + s.id + '">' + (ativo ? (pct + '%') : 'OFF') + '</span>' +
        '</div>' +
        '<div class="fc-track-desc">' + s.desc + '</div>' +
        '<input type="range" min="0" max="100" value="' + pct + '" data-rng="' + s.id + '" />';

      card.querySelector('[data-tog]').onclick = () => {
        if (activeTracks.has(s.id)) pararFaixa(s.id);
        else iniciarFaixa(s.id, 0.6);
        atualizarHUD();
        renderZen();
      };
      const rng = card.querySelector('[data-rng]');
      rng.oninput = (e) => {
        const val = Number(e.target.value) || 0;
        const jaAtivo = activeTracks.has(s.id);
        alterarVolumeFaixa(s.id, val / 100);
        const pEl = card.querySelector('#fc-pct-' + s.id);
        if (pEl) pEl.textContent = val > 1 ? (val + '%') : 'OFF';
        card.classList.toggle('ativo', val > 1);
        if ((val > 1) !== jaAtivo) atualizarHUD();
      };
      mixerEl.appendChild(card);
    }

    bodyEl.querySelector('#fc-zen-tog').onclick = () => {
      definirModoZen(!zenAtivo);
      if (zenAtivo) modal.hidden = true;
    };
    const bMute = bodyEl.querySelector('#fc-mute-all');
    if (bMute) bMute.onclick = () => { pararTodasFaixas(); renderZen(); };
    const bRes = bodyEl.querySelector('#fc-resume-mix');
    if (bRes) bRes.onclick = () => { aplicarCena(cfg.ultimoMix); renderZen(); };

    bodyEl.querySelector('#fc-presets').onclick = (e) => {
      const b = e.target.closest('[data-cena]');
      if (!b) return;
      const cena = CENAS.find((c) => c.id === b.getAttribute('data-cena'));
      if (cena) { aplicarCena(cena.mix); renderZen(); }
    };

    bodyEl.querySelector('#fc-vol').oninput = (e) => {
      const pct = Number(e.target.value) || 0;
      bodyEl.querySelector('#fc-vol-lbl').textContent = pct + '%';
      atualizarVolumeMaster(pct / 100);
    };
  }

  function renderAbaAtiva() {
    modal.querySelectorAll('#fc-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'pomo') renderPomodoro();
    else if (abaAtiva === 'stats') renderStats();
    else renderZen();
  }

  // ---------- Eventos ----------
  modal.querySelector('#fc-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    renderAbaAtiva();
  };
  modal.querySelector('#fc-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  hud.querySelector('#fc-hud-time').onclick = () => { modal.hidden = false; renderAbaAtiva(); };
  hud.querySelector('#fc-hud-play').onclick = iniciarOuPausarTimer;
  hud.querySelector('#fc-hud-som').onclick = () => { pararTodasFaixas(); if (!modal.hidden && abaAtiva === 'zen') renderZen(); };
  hud.querySelector('#fc-hud-zen').onclick = () => definirModoZen(false);

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      if (!modal.hidden) modal.hidden = true;
      else if (zenAtivo) definirModoZen(false);
    }
  };
  document.addEventListener('keydown', onKeyDown);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '🍅',
      label: 'Estúdio de Foco',
      title: 'Abrir Estúdio de Foco (Pomodoro · Estatísticas · Modo Zen & Mixer)',
      onClick: async () => {
        if (!carregado) await carregarCfg();
        modal.hidden = false;
        renderAbaAtiva();
      },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      pausarTimer();
      pararTodasFaixas();
      if (audioCtx) { try { audioCtx.close(); } catch (e) {} audioCtx = null; }
      document.body.classList.remove(ZEN_CLASS);
      document.removeEventListener('keydown', onKeyDown);
      if (modal.parentNode) modal.parentNode.removeChild(modal);
      if (hud.parentNode) hud.parentNode.removeChild(hud);
      if (st.parentNode) st.parentNode.removeChild(st);
    });
  }
})();
