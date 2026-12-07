// @nome: Estúdio de Diagramas
// @versao: 2.0
// @icone: 🧠
// @categoria: Visualização
// @descricao: Suíte visual em 3 abas: Mapa Mental & Fluxograma interativo (pinça/zoom, setas, PNG e exportação em tópicos), Canvas Livre de Notas (cartões ligados a notas reais com abertura direta via SEI.openNote) e Linha do Tempo de marcos em HTML ou Markdown.
// @permissoes: notas=editar, acervo=bloqueado, workspace=atual, ia=off, busca=bloqueada, armazenamento=5mb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-diag-modal';
  const STYLE_ID = 'sei-plg-diag-style';
  const TOOL_ID = 'mapa-mental';
  const LEGACY_MM_LS = 'sei:plg:mapamental:v1';
  const LEGACY_TL_LS = 'sei:plg:timeline:v1';

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('diagramas:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .dg-card { max-width: 920px; width: 97vw; max-height: 93dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .dg-card > * { flex-shrink: 0; }',
    '.dg-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.dg-head h3 { margin: 0; font-size: 0.98rem; }',
    '.dg-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; border-bottom: 1px solid var(--border); padding-bottom: 6px; }',
    '.dg-tabs .chip { text-align: center; padding: 6px 4px; font-size: 0.77rem; }',
    '#' + MODAL_ID + ' .dg-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.dg-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.dg-between { display: flex; gap: 6px; align-items: center; justify-content: space-between; flex-wrap: wrap; }',
    '.dg-inp, .dg-sel { padding: 6px 8px; border-radius: 7px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.81rem; box-sizing: border-box; min-width: 0; }',
    '.dg-inp:focus, .dg-sel:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.dg-stage { position: relative; border: 1px solid var(--border); border-radius: 10px; background: var(--bg); min-height: 330px; height: 48dvh; overflow: hidden; touch-action: none; }',
    '.dg-svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }',
    '.dg-world { position: absolute; top: 0; left: 0; transform-origin: 0 0; }',
    '.dg-node { position: absolute; min-width: 112px; max-width: 210px; padding: 7px 10px; border-radius: 9px; border: 1.5px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.79rem; box-shadow: 0 2px 8px rgba(0,0,0,0.08); cursor: grab; user-select: none; }',
    '.dg-node:active { cursor: grabbing; }',
    '.dg-node.sel { border-color: var(--accent); box-shadow: 0 0 0 2px var(--hover); }',
    '.dg-node.raiz { border-color: var(--accent); background: var(--hover); font-weight: 700; }',
    '.dg-node-tit { display: block; word-break: break-word; line-height: 1.3; }',
    '.dg-node-sub { display: block; font-size: 0.67rem; color: var(--accent); margin-top: 3px; cursor: pointer; text-decoration: underline; }',
    '.dg-tl-list { display: flex; flex-direction: column; gap: 7px; }',
    '.dg-tl-item { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; padding: 9px 11px; border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 9px; background: var(--bg); }',
    '.dg-tl-item.st-done { border-left-color: var(--ok); }',
    '.dg-tl-item.st-doing { border-left-color: var(--warn); }',
    '.dg-badge { font-size: 0.69rem; padding: 2px 7px; border-radius: 999px; border: 1px solid var(--border); background: var(--panel); color: var(--muted); white-space: nowrap; }',
    '.dg-mini { border: 1px solid var(--border); background: var(--panel); color: var(--text); border-radius: 6px; padding: 3px 7px; font-size: 0.72rem; cursor: pointer; }',
    '.dg-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.dg-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.dg-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.dg-empty { text-align: center; color: var(--muted); font-size: 0.8rem; padding: 18px 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  const uid = (p) => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function wsKey() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.workspace === 'bloqueado') return 'ws_default';
    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    return (ws && ws.id) ? String(ws.id) : 'ws_default';
  }

  function estadoPadrao() {
    return {
      mapa: {
        nodes: [
          { id: 'n_root', text: 'Ideia Central', x: 240, y: 120, parent: null },
          { id: 'n_1', text: 'Ramo 1', x: 90, y: 220, parent: 'n_root' },
          { id: 'n_2', text: 'Ramo 2', x: 390, y: 220, parent: 'n_root' },
        ],
      },
      canvas: {
        cards: [],
        edges: [],
      },
      timeline: [
        { id: uid('tl'), date: new Date().toISOString().slice(0, 10), title: 'Marco Inicial', desc: 'Início do planejamento', status: 'doing' },
      ],
      updatedAt: 0,
    };
  }

  let dados = estadoPadrao();
  let abaAtiva = 'mapa';
  let selMapaId = 'n_root';
  let selCanvasId = '';
  let conectarFromId = '';
  let zoomMapa = 1;
  let carregado = false;

  async function carregarDados() {
    let salvo = null;
    if (store) {
      try { salvo = await store.get('state:' + wsKey(), null); } catch (e) {}
    }
    if (!salvo) {
      try {
        const mm = JSON.parse(localStorage.getItem(LEGACY_MM_LS) || 'null');
        const tl = JSON.parse(localStorage.getItem(LEGACY_TL_LS) || 'null');
        if (mm || tl) {
          salvo = {
            mapa: mm && Array.isArray(mm.nodes) && mm.nodes.length ? { nodes: mm.nodes } : estadoPadrao().mapa,
            canvas: estadoPadrao().canvas,
            timeline: Array.isArray(tl) && tl.length ? tl : estadoPadrao().timeline,
          };
        }
      } catch (e) {}
    }
    const def = estadoPadrao();
    if (salvo && typeof salvo === 'object') {
      dados = {
        mapa: salvo.mapa && Array.isArray(salvo.mapa.nodes) && salvo.mapa.nodes.length ? salvo.mapa : def.mapa,
        canvas: salvo.canvas && Array.isArray(salvo.canvas.cards) ? { cards: salvo.canvas.cards, edges: Array.isArray(salvo.canvas.edges) ? salvo.canvas.edges : [] } : def.canvas,
        timeline: Array.isArray(salvo.timeline) ? salvo.timeline : def.timeline,
        updatedAt: Number(salvo.updatedAt) || Date.now(),
      };
    } else {
      dados = def;
    }
    if (!dados.mapa.nodes.some((n) => n.id === selMapaId)) selMapaId = dados.mapa.nodes[0].id;
    carregado = true;
  }

  async function salvarDados() {
    dados.updatedAt = Date.now();
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') return;
    try { await store.set('state:' + wsKey(), dados); } catch (e) {}
  }

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card dg-card">' +
      '<div class="dg-head">' +
        '<h3>🧠 Estúdio de Diagramas</h3>' +
        '<button type="button" class="btn-ui" id="dg-fechar">✕</button>' +
      '</div>' +
      '<div class="dg-tabs" id="dg-tabs">' +
        '<button type="button" class="chip ativo" data-tab="mapa">🧠 Mapa &amp; Fluxo</button>' +
        '<button type="button" class="chip" data-tab="canvas">🗂️ Canvas de Notas</button>' +
        '<button type="button" class="chip" data-tab="timeline">⏳ Linha do Tempo</button>' +
      '</div>' +
      '<div class="dg-body" id="dg-body"></div>' +
      '<div class="dg-foot">' +
        '<small id="dg-status" style="color:var(--muted); font-size:0.74rem;">Pronto</small>' +
        '<div class="dg-row" id="dg-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#dg-body');
  const statusEl = modal.querySelector('#dg-status');
  const footActs = modal.querySelector('#dg-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  function configurarArrasteNo(elNo, noObj, onMove, onClick) {
    let dragging = false, moved = 0, sx = 0, sy = 0, ox = 0, oy = 0;
    elNo.onpointerdown = (e) => {
      if (e.target && e.target.closest && e.target.closest('.dg-node-sub')) return;
      e.stopPropagation();
      dragging = true; moved = 0;
      sx = e.clientX; sy = e.clientY;
      ox = noObj.x; oy = noObj.y;
      try { elNo.setPointerCapture(e.pointerId); } catch (err) {}
    };
    elNo.onpointermove = (e) => {
      if (!dragging) return;
      const dx = (e.clientX - sx) / zoomMapa;
      const dy = (e.clientY - sy) / zoomMapa;
      moved += Math.abs(dx) + Math.abs(dy);
      noObj.x = Math.round(ox + dx);
      noObj.y = Math.round(oy + dy);
      elNo.style.left = noObj.x + 'px';
      elNo.style.top = noObj.y + 'px';
      if (typeof onMove === 'function') onMove();
    };
    const fim = async () => {
      if (!dragging) return;
      dragging = false;
      if (moved < 5) {
        if (typeof onClick === 'function') onClick();
      } else {
        await salvarDados();
      }
    };
    elNo.onpointerup = fim;
    elNo.onpointercancel = fim;
  }

  // ---------- ABA 1: MAPA MENTAL & FLUXOGRAMA ----------
  function renderMapa() {
    footActs.innerHTML = '';
    bodyEl.innerHTML =
      '<div class="dg-between">' +
        '<div class="dg-row">' +
          '<input id="mm-txt" class="dg-inp" type="text" placeholder="Texto do novo nó..." style="min-width:150px;" />' +
          '<button type="button" id="mm-add" class="btn-primary">＋ Nó filho</button>' +
          '<button type="button" id="mm-edit" class="btn-sec">✎ Renomear</button>' +
          '<button type="button" id="mm-del" class="btn-sec" style="color:var(--danger);">🗑 Remover</button>' +
        '</div>' +
        '<div class="dg-row">' +
          '<button type="button" id="mm-zout" class="dg-mini">−</button>' +
          '<span id="mm-zlbl" style="font-size:0.74rem; color:var(--muted);">' + Math.round(zoomMapa * 100) + '%</span>' +
          '<button type="button" id="mm-zin" class="dg-mini">＋</button>' +
          '<button type="button" id="mm-reset" class="btn-sec">⟳ Reset</button>' +
        '</div>' +
      '</div>' +
      '<div class="dg-stage" id="mm-stage">' +
        '<svg class="dg-svg" id="mm-svg"></svg>' +
        '<div class="dg-world" id="mm-world"></div>' +
      '</div>';

    const world = bodyEl.querySelector('#mm-world');
    const svg = bodyEl.querySelector('#mm-svg');
    world.style.transform = 'scale(' + zoomMapa + ')';

    const desenharConexoes = () => {
      const porId = new Map(dados.mapa.nodes.map((n) => [n.id, n]));
      let paths = '';
      for (const n of dados.mapa.nodes) {
        if (!n.parent || !porId.has(n.parent)) continue;
        const p = porId.get(n.parent);
        const x1 = (p.x + 55) * zoomMapa, y1 = (p.y + 16) * zoomMapa;
        const x2 = (n.x + 55) * zoomMapa, y2 = (n.y + 16) * zoomMapa;
        const cx = (x1 + x2) / 2;
        paths += '<path d="M ' + x1 + ' ' + y1 + ' C ' + cx + ' ' + y1 + ', ' + cx + ' ' + y2 + ', ' + x2 + ' ' + y2 + '" fill="none" stroke="var(--accent)" stroke-width="2" opacity="0.65" />';
      }
      svg.innerHTML = paths;
    };

    const desenharNos = () => {
      world.innerHTML = '';
      for (const n of dados.mapa.nodes) {
        const el = document.createElement('div');
        el.className = 'dg-node' + (n.id === selMapaId ? ' sel' : '') + (!n.parent ? ' raiz' : '');
        el.style.left = n.x + 'px';
        el.style.top = n.y + 'px';
        el.innerHTML = '<span class="dg-node-tit">' + esc(n.text) + '</span>';
        configurarArrasteNo(el, n, desenharConexoes, () => { selMapaId = n.id; desenharNos(); });
        world.appendChild(el);
      }
      desenharConexoes();
    };

    desenharNos();

    bodyEl.querySelector('#mm-add').onclick = async () => {
      const inp = bodyEl.querySelector('#mm-txt');
      const txt = inp.value.trim() || 'Novo Nó';
      const pai = dados.mapa.nodes.find((x) => x.id === selMapaId) || dados.mapa.nodes[0];
      const novo = {
        id: uid('n'),
        text: txt.slice(0, 60),
        x: (pai ? pai.x : 200) + 40,
        y: (pai ? pai.y : 120) + 75,
        parent: pai ? pai.id : null,
      };
      dados.mapa.nodes.push(novo);
      selMapaId = novo.id;
      inp.value = '';
      await salvarDados();
      desenharNos();
    };

    bodyEl.querySelector('#mm-edit').onclick = async () => {
      const no = dados.mapa.nodes.find((x) => x.id === selMapaId);
      if (!no) return;
      const novoTxt = prompt('Novo texto do nó:', no.text);
      if (!novoTxt || !novoTxt.trim()) return;
      no.text = novoTxt.trim().slice(0, 60);
      await salvarDados();
      desenharNos();
    };

    bodyEl.querySelector('#mm-del').onclick = async () => {
      if (dados.mapa.nodes.length <= 1) return;
      const alvo = dados.mapa.nodes.find((x) => x.id === selMapaId);
      if (!alvo) return;
      const fallbackPai = alvo.parent || dados.mapa.nodes.find((x) => x.id !== alvo.id).id;
      for (const ch of dados.mapa.nodes) if (ch.parent === alvo.id) ch.parent = fallbackPai;
      dados.mapa.nodes = dados.mapa.nodes.filter((x) => x.id !== alvo.id);
      selMapaId = dados.mapa.nodes[0].id;
      await salvarDados();
      desenharNos();
    };

    bodyEl.querySelector('#mm-zin').onclick = () => { zoomMapa = Math.min(1.8, Number((zoomMapa + 0.15).toFixed(2))); renderMapa(); };
    bodyEl.querySelector('#mm-zout').onclick = () => { zoomMapa = Math.max(0.5, Number((zoomMapa - 0.15).toFixed(2))); renderMapa(); };
    bodyEl.querySelector('#mm-reset').onclick = async () => { zoomMapa = 1; dados.mapa = estadoPadrao().mapa; selMapaId = 'n_root'; await salvarDados(); renderMapa(); };

    const bMd = document.createElement('button');
    bMd.type = 'button'; bMd.className = 'btn-primary'; bMd.textContent = '📝 Inserir tópicos na nota';
    bMd.onclick = () => {
      const porPai = new Map();
      for (const n of dados.mapa.nodes) {
        const k = n.parent || '__raiz__';
        if (!porPai.has(k)) porPai.set(k, []);
        porPai.get(k).push(n);
      }
      const linhas = ['## 🧠 Mapa Mental'];
      const walk = (node, prof) => {
        linhas.push('  '.repeat(prof) + '- ' + node.text);
        for (const ch of (porPai.get(node.id) || [])) walk(ch, prof + 1);
      };
      for (const r of (porPai.get('__raiz__') || [])) walk(r, 0);
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + linhas.join('\n') + '\n')) {
        SEI.notify('🧠 Mapa mental inserido na nota!');
        modal.hidden = true;
      }
    };
    footActs.appendChild(bMd);
    setStatus('Arraste nós livremente · ' + dados.mapa.nodes.length + ' nó(s)');
  }

  // ---------- ABA 2: CANVAS LIVRE DE NOTAS ----------
  function renderCanvasNotas() {
    footActs.innerHTML = '';
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    const notas = (!perms || (perms.notas !== 'bloqueado' && perms.notas !== 'atual' && perms.workspace !== 'bloqueado')) && typeof SEI.listNotes === 'function'
      ? SEI.listNotes()
      : [];

    bodyEl.innerHTML =
      '<div class="dg-between">' +
        '<div class="dg-row">' +
          '<select id="cv-nota-sel" class="dg-sel" style="max-width:240px;">' +
            '<option value="">＋ Adicionar nota ao Canvas...</option>' +
            notas.map((n) => '<option value="' + esc(n.id) + '">' + esc(n.title || 'Sem título') + '</option>').join('') +
          '</select>' +
          '<button type="button" id="cv-conectar" class="btn-sec">' + (conectarFromId ? '🔗 Clique no 2º cartão...' : '🔗 Ligar cartões') + '</button>' +
          (selCanvasId ? '<button type="button" id="cv-rem" class="btn-sec" style="color:var(--danger);">🗑 Remover</button>' : '') +
        '</div>' +
        '<small style="color:var(--muted); font-size:0.73rem;">Clique em "Abrir nota" no cartão para navegar</small>' +
      '</div>' +
      '<div class="dg-stage" id="cv-stage">' +
        '<svg class="dg-svg" id="cv-svg"></svg>' +
        '<div class="dg-world" id="cv-world"></div>' +
      '</div>';

    const world = bodyEl.querySelector('#cv-world');
    const svg = bodyEl.querySelector('#cv-svg');

    const desenharLinhasCanvas = () => {
      const mapC = new Map(dados.canvas.cards.map((c) => [c.id, c]));
      let paths = '';
      for (const e of dados.canvas.edges) {
        const a = mapC.get(e.from), b = mapC.get(e.to);
        if (!a || !b) continue;
        paths += '<line x1="' + (a.x + 65) + '" y1="' + (a.y + 22) + '" x2="' + (b.x + 65) + '" y2="' + (b.y + 22) + '" stroke="var(--accent-2)" stroke-width="2" stroke-dasharray="5 3" />';
      }
      svg.innerHTML = paths;
    };

    const desenharCartoes = () => {
      world.innerHTML = '';
      if (!dados.canvas.cards.length) {
        world.innerHTML = '<div class="dg-empty" style="width:420px; padding:40px 16px;">Selecione uma nota acima para fixá-la como cartão neste Canvas 2D e ligar ideias visualmente.</div>';
        svg.innerHTML = '';
        return;
      }
      dados.canvas.cards.forEach((c) => {
        const el = document.createElement('div');
        el.className = 'dg-node' + (c.id === selCanvasId || c.id === conectarFromId ? ' sel' : '');
        el.style.left = c.x + 'px';
        el.style.top = c.y + 'px';
        el.innerHTML =
          '<span class="dg-node-tit">📝 ' + esc(c.title) + '</span>' +
          '<span class="dg-node-sub" data-open="' + esc(c.noteId) + '">Abrir nota ↗</span>';

        const sub = el.querySelector('.dg-node-sub');
        if (sub) {
          sub.onclick = async (ev) => {
            ev.stopPropagation();
            if (typeof SEI.openNote === 'function') {
              try { await SEI.openNote(c.noteId); modal.hidden = true; }
              catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Sem permissão.')); }
            }
          };
        }

        configurarArrasteNo(
          el,
          c,
          desenharLinhasCanvas,
          async () => {
            if (conectarFromId) {
              if (conectarFromId !== c.id) {
                const ja = dados.canvas.edges.some((ed) => (ed.from === conectarFromId && ed.to === c.id) || (ed.from === c.id && ed.to === conectarFromId));
                if (!ja) dados.canvas.edges.push({ from: conectarFromId, to: c.id });
                await salvarDados();
              }
              conectarFromId = '';
              renderCanvasNotas();
            } else {
              selCanvasId = c.id;
              desenharCartoes();
            }
          }
        );
        world.appendChild(el);
      });
      desenharLinhasCanvas();
    };

    desenharCartoes();

    bodyEl.querySelector('#cv-nota-sel').onchange = async (e) => {
      const nid = e.target.value;
      if (!nid) return;
      const n = notas.find((x) => x.id === nid);
      if (!n) return;
      const i = dados.canvas.cards.length;
      const novo = {
        id: uid('cv'),
        noteId: n.id,
        title: (n.title || 'Sem título').slice(0, 45),
        x: 35 + ((i % 4) * 165),
        y: 35 + (Math.floor(i / 4) * 110),
      };
      dados.canvas.cards.push(novo);
      selCanvasId = novo.id;
      await salvarDados();
      renderCanvasNotas();
    };

    bodyEl.querySelector('#cv-conectar').onclick = () => {
      if (!selCanvasId) { setStatus('Selecione um cartão primeiro.'); return; }
      conectarFromId = conectarFromId ? '' : selCanvasId;
      renderCanvasNotas();
    };

    const bRem = bodyEl.querySelector('#cv-rem');
    if (bRem) {
      bRem.onclick = async () => {
        dados.canvas.cards = dados.canvas.cards.filter((x) => x.id !== selCanvasId);
        dados.canvas.edges = dados.canvas.edges.filter((ed) => ed.from !== selCanvasId && ed.to !== selCanvasId);
        selCanvasId = '';
        await salvarDados();
        renderCanvasNotas();
      };
    }

    setStatus(dados.canvas.cards.length + ' nota(s) no Canvas · ' + dados.canvas.edges.length + ' ligação(ões)');
  }

  // ---------- ABA 3: LINHA DO TEMPO (TIMELINE) ----------
  function renderTimeline() {
    footActs.innerHTML = '';
    const ordenados = dados.timeline.slice().sort((a, b) => (a.date || '').localeCompare(b.date || ''));

    bodyEl.innerHTML =
      '<form id="tl-form" class="dg-row">' +
        '<input id="tl-dt" class="dg-inp" type="date" value="' + new Date().toISOString().slice(0, 10) + '" />' +
        '<input id="tl-tit" class="dg-inp" style="flex:1; min-width:140px;" type="text" placeholder="Título do marco..." />' +
        '<select id="tl-st" class="dg-sel"><option value="planned">⚪ Planejado</option><option value="doing">🟡 Em andamento</option><option value="done">🟢 Concluído</option></select>' +
        '<button type="submit" class="btn-primary">＋ Marco</button>' +
      '</form>' +
      '<input id="tl-desc" class="dg-inp" type="text" placeholder="Descrição curta opcional do marco..." />' +
      '<div class="dg-tl-list" id="tl-list"></div>';

    const listEl = bodyEl.querySelector('#tl-list');
    if (!ordenados.length) {
      listEl.innerHTML = '<div class="dg-empty">Nenhum marco na linha do tempo ainda.</div>';
    } else {
      for (const it of ordenados) {
        const row = document.createElement('div');
        row.className = 'dg-tl-item st-' + (it.status || 'planned');
        const stLbl = it.status === 'done' ? '🟢 Concluído' : it.status === 'doing' ? '🟡 Em andamento' : '⚪ Planejado';
        row.innerHTML =
          '<div style="flex:1; min-width:0;">' +
            '<div class="dg-row"><span class="dg-badge">📅 ' + esc(it.date || '—') + '</span><strong>' + esc(it.title) + '</strong><span class="dg-badge">' + stLbl + '</span></div>' +
            (it.desc ? '<small style="display:block; color:var(--muted); margin-top:4px; font-size:0.75rem;">' + esc(it.desc) + '</small>' : '') +
          '</div>' +
          '<button type="button" class="dg-mini del">🗑</button>';
        row.querySelector('.dg-mini.del').onclick = async () => {
          dados.timeline = dados.timeline.filter((x) => x.id !== it.id);
          await salvarDados();
          renderTimeline();
        };
        listEl.appendChild(row);
      }
    }

    bodyEl.querySelector('#tl-form').onsubmit = async (e) => {
      e.preventDefault();
      const tit = bodyEl.querySelector('#tl-tit').value.trim();
      if (!tit) return;
      dados.timeline.push({
        id: uid('tl'),
        date: bodyEl.querySelector('#tl-dt').value || '',
        title: tit.slice(0, 80),
        desc: bodyEl.querySelector('#tl-desc').value.trim().slice(0, 180),
        status: bodyEl.querySelector('#tl-st').value,
      });
      bodyEl.querySelector('#tl-tit').value = '';
      bodyEl.querySelector('#tl-desc').value = '';
      await salvarDados();
      renderTimeline();
    };

    const bMd = document.createElement('button');
    bMd.type = 'button'; bMd.className = 'btn-sec'; bMd.textContent = '📝 Inserir em Markdown';
    bMd.onclick = () => {
      const md = '## ⏳ Linha do Tempo\n\n' + ordenados.map((x) => '- **' + (x.date || '—') + '** — **' + x.title + '**' + (x.desc ? ': ' + x.desc : '')).join('\n') + '\n';
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + md)) {
        SEI.notify('⏳ Linha do tempo inserida!');
        modal.hidden = true;
      }
    };
    const bHtml = document.createElement('button');
    bHtml.type = 'button'; bHtml.className = 'btn-primary'; bHtml.textContent = '✨ Inserir cartão HTML';
    bHtml.onclick = () => {
      const itensHtml = ordenados.map((x) => '<li><strong>' + esc(x.date || '—') + '</strong> — ' + esc(x.title) + (x.desc ? ' <small>(' + esc(x.desc) + ')</small>' : '') + '</li>').join('');
      const html = '<div style="background:var(--bg-soft); padding:12px 14px; border-radius:10px; border-left:4px solid var(--accent);"><strong>⏳ Linha do Tempo</strong><ul>' + itensHtml + '</ul></div>';
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + html + '\n')) {
        SEI.notify('⏳ Linha do tempo HTML inserida!');
        modal.hidden = true;
      }
    };
    footActs.append(bMd, bHtml);
    setStatus(ordenados.length + ' marco(s) cronológico(s)');
  }

  // ---------- Navegação e Ciclo de Vida ----------
  function renderAbaAtiva() {
    modal.querySelectorAll('#dg-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'mapa') renderMapa();
    else if (abaAtiva === 'canvas') renderCanvasNotas();
    else renderTimeline();
  }

  modal.querySelector('#dg-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    conectarFromId = '';
    renderAbaAtiva();
  };
  modal.querySelector('#dg-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.on === 'function') {
    SEI.on('onWorkspaceChange', async () => {
      carregado = false;
      if (!modal.hidden) { await carregarDados(); renderAbaAtiva(); }
    });
  }

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '🧠',
      label: 'Estúdio de Diagramas',
      title: 'Abrir Mapa Mental, Canvas de Notas & Linha do Tempo',
      onClick: async () => {
        if (!carregado) await carregarDados();
        modal.hidden = false;
        renderAbaAtiva();
      },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      document.removeEventListener('keydown', onEsc);
      if (modal.parentNode) modal.parentNode.removeChild(modal);
      if (st.parentNode) st.parentNode.removeChild(st);
    });
  }
})();
