// @nome: Estatísticas e Foco
// @versao: 1.0
// @icone: ⏱️
// @categoria: Produtividade
// @descricao: Painel com tempo estimado de leitura, palavras, caracteres, tarefas pendentes/concluídas, top palavras, meta de palavras e modo foco sem distrações.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-stats-modal';
  const STYLE_ID = 'sei-plg-stats-style';
  const FOCUS_CLASS = 'sei-plg-foco-ativo';
  const STORAGE_KEY = 'sei:plg:stats:meta';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();
  document.body.classList.remove(FOCUS_CLASS);

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .st-card { max-width: 430px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; }',
    '.st-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.st-head h3 { margin: 0; font-size: 0.96rem; }',
    '.st-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }',
    '.st-kpi { background: var(--bg); border: 1px solid var(--border); border-radius: 9px; padding: 9px 7px; text-align: center; display: flex; flex-direction: column; gap: 2px; }',
    '.st-kpi strong { font-size: 1.15rem; color: var(--accent); }',
    '.st-kpi small { font-size: 0.7rem; color: var(--muted); }',
    '.st-bar-bg { height: 8px; background: var(--bg-soft); border-radius: 999px; overflow: hidden; }',
    '.st-bar-fill { height: 100%; background: var(--accent); transition: width 0.2s; }',
    '.st-top-words { display: flex; gap: 5px; flex-wrap: wrap; }',
    'body.' + FOCUS_CLASS + ' aside, body.' + FOCUS_CLASS + ' .mobile-nav, body.' + FOCUS_CLASS + ' #backlinks { display: none !important; }',
    'body.' + FOCUS_CLASS + ' main { padding-bottom: 0 !important; }',
    'body.' + FOCUS_CLASS + ' .wrap { max-width: 780px; width: 100%; margin: 0 auto; }',
    '#sei-plg-foco-sair { position: fixed; right: 14px; bottom: 14px; z-index: 95; box-shadow: var(--shadow); }'
  ].join('\n');
  document.head.appendChild(st);

  let metaPalavras = 500;
  try { metaPalavras = Math.max(50, Number(localStorage.getItem(STORAGE_KEY)) || 500); } catch (e) {}

  const STOPWORDS = new Set([
    'de','da','do','das','dos','a','o','as','os','e','em','no','na','nos','nas','um','uma','uns','umas',
    'para','por','com','sem','que','se','ou','ao','aos','como','mais','mas','foi','ser','ter','sua','seu',
    'suas','seus','sao','nao','sim','isso','este','esta','esse','essa','pelo','pela','entre','sobre','ate'
  ]);

  const btnSairFoco = document.createElement('button');
  btnSairFoco.id = 'sei-plg-foco-sair';
  btnSairFoco.type = 'button';
  btnSairFoco.className = 'btn-primary sei-plg-ui';
  btnSairFoco.textContent = '✕ Sair do Modo Foco';
  btnSairFoco.hidden = true;
  document.body.appendChild(btnSairFoco);

  function definirModoFoco(ativo) {
    document.body.classList.toggle(FOCUS_CLASS, !!ativo);
    btnSairFoco.hidden = !ativo;
    const btnTog = modal.querySelector('#st-foco-btn');
    if (btnTog) btnTog.textContent = ativo ? '👁 Desativar Modo Foco' : '🎯 Ativar Modo Foco';
  }
  btnSairFoco.onclick = () => definirModoFoco(false);

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card st-card">',
    '  <div class="st-head">',
    '    <h3>⏱️ Estatísticas e Foco</h3>',
    '    <button type="button" class="btn-ui" id="st-fechar">✕</button>',
    '  </div>',
    '  <small id="st-nota-tit" style="color:var(--muted);"></small>',
    '  <div class="st-grid" id="st-kpis"></div>',
    '  <div class="cfg-group">',
    '    <div class="cfg-group-head">',
    '      <strong>🎯 Meta de palavras</strong>',
    '      <input id="st-meta" type="number" min="50" step="50" style="width:85px; padding:4px 7px; border-radius:6px; border:1px solid var(--border); background:var(--panel); color:var(--text); font-size:0.8rem;" />',
    '    </div>',
    '    <div class="st-bar-bg"><div id="st-meta-bar" class="st-bar-fill" style="width:0%;"></div></div>',
    '    <small id="st-meta-lbl" style="color:var(--muted);"></small>',
    '  </div>',
    '  <div class="cfg-group">',
    '    <strong style="font-size:0.84rem;">🔤 Palavras mais usadas</strong>',
    '    <div id="st-words" class="st-top-words"></div>',
    '  </div>',
    '  <div class="modal-foot">',
    '    <button type="button" id="st-foco-btn" class="btn-primary">🎯 Ativar Modo Foco</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function analisarNota() {
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const raw = String((nota && nota.content) || '');
    modal.querySelector('#st-nota-tit').textContent = nota ? ('📝 ' + (nota.title || 'Sem título')) : 'Nenhuma nota aberta';

    const limpo = raw
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[#*_~`>\[\]()]/g, ' ');

    const palavrasArr = limpo.trim() ? limpo.trim().split(/\s+/).filter(Boolean) : [];
    const palavras = palavrasArr.length;
    const chars = raw.length;
    const paragrafos = raw.trim() ? raw.trim().split(/\n\s*\n+/).filter((p) => p.trim()).length : 0;
    const minLeitura = palavras ? Math.max(1, Math.ceil(palavras / 200)) : 0;

    let tarefasTotal = 0;
    let tarefasFeitas = 0;
    for (const l of raw.split(/\r?\n/)) {
      const m = l.match(/^\s*(?:[-*+]|\d+\.)\s*\[([ xX]?)\]/);
      if (m) {
        tarefasTotal += 1;
        if (m[1].toLowerCase() === 'x') tarefasFeitas += 1;
      }
    }

    const links = (raw.match(/\[\[[^\[\]]+?\]\]/g) || []).length;
    const kpis = [
      { v: String(palavras), l: 'Palavras' },
      { v: minLeitura ? minLeitura + ' min' : '0 min', l: 'Leitura' },
      { v: String(chars), l: 'Caracteres' },
      { v: String(paragrafos), l: 'Parágrafos' },
      { v: tarefasTotal ? (tarefasFeitas + '/' + tarefasTotal) : '0', l: 'Tarefas' },
      { v: String(links), l: 'Links [[]]' },
    ];

    const grid = modal.querySelector('#st-kpis');
    grid.innerHTML = '';
    for (const k of kpis) {
      const box = document.createElement('div');
      box.className = 'st-kpi';
      const s = document.createElement('strong'); s.textContent = k.v;
      const sm = document.createElement('small'); sm.textContent = k.l;
      box.append(s, sm);
      grid.appendChild(box);
    }

    const metaInp = modal.querySelector('#st-meta');
    metaInp.value = String(metaPalavras);
    const pct = Math.min(100, Math.round((palavras / Math.max(1, metaPalavras)) * 100));
    modal.querySelector('#st-meta-bar').style.width = pct + '%';
    modal.querySelector('#st-meta-lbl').textContent = palavras + ' / ' + metaPalavras + ' palavras (' + pct + '%)';

    const freq = new Map();
    for (const w of palavrasArr) {
      const norm = w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
      if (norm.length < 4 || STOPWORDS.has(norm)) continue;
      freq.set(norm, (freq.get(norm) || 0) + 1);
    }
    const top = Array.from(freq.entries()).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const wBox = modal.querySelector('#st-words');
    wBox.innerHTML = '';
    if (!top.length) {
      wBox.innerHTML = '<small style="color:var(--muted);">Escreva mais texto para ver os termos principais.</small>';
    } else {
      for (const [palavra, qtd] of top) {
        const ch = document.createElement('span');
        ch.className = 'chip';
        ch.textContent = palavra + ' (' + qtd + ')';
        wBox.appendChild(ch);
      }
    }

    const emFoco = document.body.classList.contains(FOCUS_CLASS);
    modal.querySelector('#st-foco-btn').textContent = emFoco ? '👁 Desativar Modo Foco' : '🎯 Ativar Modo Foco';
  }

  modal.querySelector('#st-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelector('#st-meta').addEventListener('input', (e) => {
    metaPalavras = Math.max(50, Number(e.target.value) || 500);
    try { localStorage.setItem(STORAGE_KEY, String(metaPalavras)); } catch (err) {}
    analisarNota();
  });
  modal.querySelector('#st-foco-btn').onclick = () => {
    const proximo = !document.body.classList.contains(FOCUS_CLASS);
    definirModoFoco(proximo);
    if (proximo) modal.hidden = true;
  };

  const onEsc = (e) => {
    if (e.key === 'Escape') {
      if (!modal.hidden) modal.hidden = true;
      else if (document.body.classList.contains(FOCUS_CLASS)) definirModoFoco(false);
    }
  };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'estatisticas-foco',
      icon: '⏱️',
      label: 'Estatísticas e Foco',
      onClick: () => { analisarNota(); modal.hidden = false; },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      definirModoFoco(false);
      document.removeEventListener('keydown', onEsc);
      btnSairFoco.remove();
      modal.remove();
      st.remove();
    });
  }
})();
