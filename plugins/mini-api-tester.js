// @nome: Mini-API Tester
// @versao: 1.1
// @icone: 🔌
// @categoria: Utilitários
// @descricao: Cliente HTTP/REST local com coleções salvas em SEI.storage, variáveis de ambiente ({{BASE_URL}}, {{TOKEN}}), prévia da URL resolvida, headers, body JSON, visualizador formatado com status/latência, gerador de cURL e documentação automática em nota.
// @permissoes: notas=editar, acervo=bloqueado, workspace=atual, ia=off, busca=bloqueada, armazenamento=5mb

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-api-modal';
  const STYLE_ID = 'sei-plg-api-style';
  const TOOL_ID = 'mini-api-tester';

  const store = (typeof SEI !== 'undefined' && SEI.storage && typeof SEI.storage.scope === 'function')
    ? SEI.storage.scope('api_tester:')
    : null;

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .ap-card { max-width: 960px; width: 97vw; max-height: 94dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .ap-card > * { flex-shrink: 0; }',
    '.ap-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.ap-head h3 { margin: 0; font-size: 0.98rem; }',
    '.ap-tabs { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--border); padding-bottom: 6px; }',
    '.ap-tabs::-webkit-scrollbar { display: none; }',
    '.ap-tabs .chip { flex: 1 0 auto; text-align: center; padding: 6px 12px; font-size: 0.77rem; white-space: nowrap; }',
    '#' + MODAL_ID + ' .ap-body { flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 9px; padding-right: 2px; }',
    '.ap-row { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.ap-between { display: flex; gap: 6px; align-items: center; justify-content: space-between; flex-wrap: wrap; }',
    '.ap-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 10px; display: flex; flex-direction: column; gap: 8px; }',
    '.ap-inp, .ap-sel, .ap-ta { padding: 7px 9px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.82rem; box-sizing: border-box; min-width: 0; }',
    '.ap-ta { width: 100%; font-family: ui-monospace, Consolas, monospace; font-size: 0.79rem; line-height: 1.45; resize: vertical; }',
    '.ap-inp:focus, .ap-sel:focus, .ap-ta:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '.ap-url-bar { display: flex; gap: 6px; align-items: center; }',
    '.ap-method { width: 104px; font-weight: 700; font-family: ui-monospace, Consolas, monospace; }',
    '.ap-url { flex: 1; font-family: ui-monospace, Consolas, monospace; }',
    '.ap-url-prev { font-family: ui-monospace, Consolas, monospace; font-size: 0.71rem; color: var(--muted); word-break: break-all; padding: 2px 4px; }',
    '.ap-kv { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr) auto; gap: 5px; align-items: center; }',
    '.ap-badge { font-size: 0.71rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--border); background: var(--panel); color: var(--muted); font-family: ui-monospace, Consolas, monospace; white-space: nowrap; }',
    '.ap-badge.ok { color: var(--ok); border-color: var(--ok); background: rgba(22, 163, 74, 0.14); }',
    '.ap-badge.warn { color: var(--warn); border-color: var(--warn); background: rgba(217, 119, 6, 0.14); }',
    '.ap-badge.err { color: var(--danger); border-color: var(--danger); background: rgba(224, 69, 94, 0.14); }',
    '.ap-badge.ac { color: var(--accent); border-color: var(--accent); background: var(--hover); }',
    '.ap-pre { margin: 0; padding: 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-family: ui-monospace, Consolas, monospace; font-size: 0.77rem; line-height: 1.45; max-height: 280px; overflow: auto; white-space: pre-wrap; word-break: break-word; }',
    '.ap-item { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); font-size: 0.8rem; }',
    '.ap-mini { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 6px; padding: 3px 7px; font-size: 0.72rem; cursor: pointer; }',
    '.ap-mini:hover { border-color: var(--accent); color: var(--accent); }',
    '.ap-mini.del:hover { border-color: var(--danger); color: var(--danger); }',
    '.ap-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.ap-empty { text-align: center; color: var(--muted); font-size: 0.8rem; padding: 16px 8px; }',
    '@media (max-width: 600px) { .ap-url-bar { flex-wrap: wrap; } .ap-method { width: 100%; } .ap-kv { grid-template-columns: minmax(0, 1fr); } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  const METODOS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'];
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
      envs: [
        { k: 'BASE_URL', v: 'https://jsonplaceholder.typicode.com' },
        { k: 'TOKEN', v: '' },
      ],
      colecao: [
        {
          id: 'req_exemplo',
          nome: 'Exemplo GET Post #1',
          method: 'GET',
          url: '{{BASE_URL}}/posts/1',
          headers: [{ k: 'Accept', v: 'application/json' }],
          body: '',
        },
        {
          id: 'req_viacep',
          nome: 'Exemplo ViaCEP (Itabuna)',
          method: 'GET',
          url: 'https://viacep.com.br/ws/45600000/json/',
          headers: [{ k: 'Accept', v: 'application/json' }],
          body: '',
        },
      ],
      hist: [],
      updatedAt: 0,
    };
  }

  let db = estadoPadrao();
  let abaAtiva = 'req';
  let subReq = 'headers';
  let subResp = 'body';
  let carregado = false;
  let enviando = false;

  let reqAtual = {
    id: '',
    nome: 'Exemplo GET Post #1',
    method: 'GET',
    url: '{{BASE_URL}}/posts/1',
    headers: [{ k: 'Accept', v: 'application/json' }],
    body: '{\n  "title": "teste",\n  "ok": true\n}',
  };

  let respAtual = null;

  function resolverVars(txt) {
    let out = String(txt || '');
    for (const ev of db.envs) {
      if (!ev || !ev.k) continue;
      out = out.split('{{' + ev.k + '}}').join(String(ev.v || ''));
    }
    return out;
  }

  async function carregarDB() {
    if (!store) { carregado = true; return; }
    try {
      const s = await store.get('state:' + wsKey(), null);
      if (s && typeof s === 'object') {
        const def = estadoPadrao();
        db = {
          envs: Array.isArray(s.envs) ? s.envs : def.envs,
          colecao: Array.isArray(s.colecao) ? s.colecao : def.colecao,
          hist: Array.isArray(s.hist) ? s.hist.slice(0, 25) : [],
          updatedAt: Number(s.updatedAt) || Date.now(),
        };
      } else {
        db = estadoPadrao();
      }
    } catch (e) {
      db = estadoPadrao();
    }
    carregado = true;
  }

  async function salvarDB() {
    db.updatedAt = Date.now();
    if (!store) return;
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.armazenamento === 'off') {
      setStatus('🔒 Armazenamento bloqueado — coleções ficam só nesta sessão.');
      return;
    }
    try { await store.set('state:' + wsKey(), db); }
    catch (e) { if (e && e.message) setStatus('⚠️ ' + e.message); }
  }

  function gerarCurl() {
    const urlRes = resolverVars(reqAtual.url).trim();
    const parts = ['curl -X ' + reqAtual.method + " '" + urlRes.replace(/'/g, "'\\''") + "'"];
    for (const h of reqAtual.headers || []) {
      if (!h.k || !h.k.trim()) continue;
      parts.push("  -H '" + h.k.trim() + ': ' + resolverVars(h.v).replace(/'/g, "'\\''") + "'");
    }
    if (reqAtual.method !== 'GET' && reqAtual.method !== 'HEAD' && (reqAtual.body || '').trim()) {
      parts.push("  -d '" + resolverVars(reqAtual.body).replace(/'/g, "'\\''") + "'");
    }
    return parts.join(' \\\n');
  }

  function gerarDocMarkdown() {
    const urlRes = resolverVars(reqAtual.url).trim();
    let md = '# 🔌 API: ' + (reqAtual.nome || reqAtual.method + ' ' + urlRes) + '\n\n';
    md += '- **Método:** `' + reqAtual.method + '`\n';
    md += '- **URL:** `' + urlRes + '`\n';
    if (respAtual && !respAtual.erro) {
      md += '- **Status:** `' + respAtual.status + ' ' + respAtual.statusText + '` · **Tempo:** `' + respAtual.ms + ' ms`\n';
    }
    md += '\n## 📤 cURL\n```bash\n' + gerarCurl() + '\n```\n';
    if (respAtual) {
      md += '\n## 📥 Resposta\n```' + (respAtual.isJson ? 'json' : 'text') + '\n' + String(respAtual.body || respAtual.erro || '').slice(0, 6000) + '\n```\n';
    }
    return md;
  }

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card ap-card">' +
      '<div class="ap-head">' +
        '<h3>🔌 Mini-API Tester</h3>' +
        '<button type="button" class="btn-ui" id="ap-fechar">✕</button>' +
      '</div>' +
      '<div class="ap-tabs" id="ap-tabs">' +
        '<button type="button" class="chip ativo" data-tab="req">🚀 Req</button>' +
        '<button type="button" class="chip" data-tab="col">📁 Coleções</button>' +
        '<button type="button" class="chip" data-tab="env">⚙️ {{ENV}}</button>' +
      '</div>' +
      '<div class="ap-body" id="ap-body"></div>' +
      '<div class="ap-foot">' +
        '<small id="ap-status" style="color:var(--muted); font-size:0.74rem;">Pronto · suporta {{VARIAVEIS}}</small>' +
        '<div class="ap-row" id="ap-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#ap-body');
  const statusEl = modal.querySelector('#ap-status');
  const footActs = modal.querySelector('#ap-foot-acts');
  const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

  // ---------- ABA 1: REQUISIÇÃO HTTP/REST ----------
  async function enviarRequisicao() {
    if (enviando) return;
    const urlRes = resolverVars(reqAtual.url).trim();
    if (!urlRes || !/^https?:\/\//i.test(urlRes)) {
      setStatus('⚠️ Informe uma URL válida iniciando com http:// ou https://');
      return;
    }

    const hdrs = {};
    for (const h of reqAtual.headers || []) {
      const k = String(h.k || '').trim();
      if (k) hdrs[k] = resolverVars(h.v);
    }

    const opts = { method: reqAtual.method, headers: hdrs };
    if (reqAtual.method !== 'GET' && reqAtual.method !== 'HEAD' && (reqAtual.body || '').trim()) {
      opts.body = resolverVars(reqAtual.body);
      if (!Object.keys(hdrs).some((k) => k.toLowerCase() === 'content-type')) {
        opts.headers['Content-Type'] = 'application/json';
      }
    }

    enviando = true;
    renderRequisicao();
    setStatus('⏳ Enviando ' + reqAtual.method + ' ' + urlRes + '...');
    const t0 = performance.now();

    try {
      const res = await fetch(urlRes, opts);
      const ms = Math.round(performance.now() - t0);
      const rawText = await res.text();
      let formatted = rawText;
      let isJson = false;
      try {
        const parsed = JSON.parse(rawText);
        formatted = JSON.stringify(parsed, null, 2);
        isJson = true;
      } catch (e) {}

      const hList = [];
      res.headers.forEach((v, k) => hList.push([k, v]));
      respAtual = {
        ok: res.ok,
        status: res.status,
        statusText: res.statusText || '',
        ms,
        size: rawText.length,
        headers: hList,
        body: formatted,
        isJson,
        erro: '',
      };

      db.hist.unshift({
        id: uid('hs'),
        data: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        method: reqAtual.method,
        url: reqAtual.url,
        status: res.status,
        ms,
      });
      db.hist = db.hist.slice(0, 25);
      await salvarDB();
      setStatus('✓ ' + res.status + ' ' + (res.statusText || '') + ' em ' + ms + ' ms');
    } catch (e) {
      const ms = Math.round(performance.now() - t0);
      respAtual = {
        ok: false,
        status: 0,
        statusText: 'Erro de rede / CORS',
        ms,
        size: 0,
        headers: [],
        body: '',
        isJson: false,
        erro: ((e && e.message) || 'Falha na requisição') + '\n\nURL tentada: ' + urlRes + '\n💡 Dica: no navegador, APIs externas precisam permitir CORS (Access-Control-Allow-Origin) ou rodar em localhost.',
      };
      setStatus('⚠️ Falha na requisição (' + ms + ' ms)');
    } finally {
      enviando = false;
      renderRequisicao();
    }
  }

  function renderRequisicao() {
    footActs.innerHTML = '';
    const urlResolvida = resolverVars(reqAtual.url).trim();
    const temVar = reqAtual.url.includes('{{');

    const statusBadge = respAtual
      ? (respAtual.erro
          ? '<span class="ap-badge err">ERRO</span>'
          : '<span class="ap-badge ' + (respAtual.status < 300 ? 'ok' : respAtual.status < 400 ? 'warn' : 'err') + '">' + respAtual.status + ' ' + esc(respAtual.statusText) + '</span>')
      : '';

    bodyEl.innerHTML =
      '<div class="ap-box">' +
        '<div class="ap-row">' +
          '<input id="ap-nome" class="ap-inp" style="flex:1; min-width:150px;" value="' + esc(reqAtual.nome) + '" placeholder="Nome da requisição..." />' +
          '<button type="button" id="ap-save-col" class="btn-sec">💾 Salvar</button>' +
          '<button type="button" id="ap-copy-curl" class="btn-sec">📋 cURL</button>' +
        '</div>' +
        '<div class="ap-url-bar">' +
          '<select id="ap-method" class="ap-sel ap-method">' + METODOS.map((m) => '<option value="' + m + '"' + (m === reqAtual.method ? ' selected' : '') + '>' + m + '</option>').join('') + '</select>' +
          '<input id="ap-url" class="ap-inp ap-url" value="' + esc(reqAtual.url) + '" placeholder="https://api.exemplo.com/v1/recurso ou {{BASE_URL}}/rota" />' +
          '<button type="button" id="ap-send" class="btn-primary"' + (enviando ? ' disabled' : '') + '>' + (enviando ? '⏳...' : '▶ Enviar') + '</button>' +
        '</div>' +
        '<div id="ap-url-prev" class="ap-url-prev"' + (temVar ? '' : ' hidden') + '>→ ' + esc(urlResolvida) + '</div>' +
        '<div class="ap-row" id="ap-req-sub">' +
          '<button type="button" class="chip ' + (subReq === 'headers' ? 'ativo' : '') + '" data-sr="headers">Headers (' + reqAtual.headers.length + ')</button>' +
          '<button type="button" class="chip ' + (subReq === 'body' ? 'ativo' : '') + '" data-sr="body">Body (JSON/Texto)</button>' +
        '</div>' +
        '<div id="ap-req-pane"></div>' +
      '</div>' +
      '<div class="ap-box">' +
        '<div class="ap-between">' +
          '<div class="ap-row">' +
            '<strong style="font-size:0.83rem;">📥 Resposta</strong>' +
            statusBadge +
            (respAtual ? '<span class="ap-badge ac">⏱ ' + respAtual.ms + ' ms</span>' : '') +
            (respAtual && respAtual.size ? '<span class="ap-badge">' + (respAtual.size / 1024).toFixed(1) + ' KB</span>' : '') +
          '</div>' +
          (respAtual ? '<div class="ap-row" id="ap-resp-sub"><button type="button" class="chip ' + (subResp === 'body' ? 'ativo' : '') + '" data-sp="body">Body</button><button type="button" class="chip ' + (subResp === 'headers' ? 'ativo' : '') + '" data-sp="headers">Headers (' + respAtual.headers.length + ')</button><button type="button" id="ap-copy-resp" class="ap-mini">📋</button></div>' : '') +
        '</div>' +
        '<pre class="ap-pre" id="ap-resp-pre"></pre>' +
      '</div>';

    const reqPane = bodyEl.querySelector('#ap-req-pane');
    if (subReq === 'headers') {
      reqPane.innerHTML =
        '<div id="ap-hdrs" style="display:flex; flex-direction:column; gap:5px;"></div>' +
        '<div class="ap-row" style="margin-top:4px;"><button type="button" id="ap-add-h" class="ap-mini">＋ Header</button><button type="button" id="ap-add-auth" class="ap-mini">🔑 + Bearer {{TOKEN}}</button></div>';
      const hBox = reqPane.querySelector('#ap-hdrs');
      reqAtual.headers.forEach((h, idx) => {
        const row = document.createElement('div');
        row.className = 'ap-kv';
        row.innerHTML =
          '<input class="ap-inp h-k" value="' + esc(h.k) + '" placeholder="Header (ex.: Authorization)" />' +
          '<input class="ap-inp h-v" value="' + esc(h.v) + '" placeholder="Valor (ex.: Bearer {{TOKEN}})" />' +
          '<button type="button" class="ap-mini del h-rm">✕</button>';
        row.querySelector('.h-k').oninput = (e) => { h.k = e.target.value; };
        row.querySelector('.h-v').oninput = (e) => { h.v = e.target.value; };
        row.querySelector('.h-rm').onclick = () => { reqAtual.headers.splice(idx, 1); renderRequisicao(); };
        hBox.appendChild(row);
      });
      reqPane.querySelector('#ap-add-h').onclick = () => { reqAtual.headers.push({ k: '', v: '' }); renderRequisicao(); };
      reqPane.querySelector('#ap-add-auth').onclick = () => { reqAtual.headers.push({ k: 'Authorization', v: 'Bearer {{TOKEN}}' }); renderRequisicao(); };
    } else {
      reqPane.innerHTML =
        '<textarea id="ap-body-ta" class="ap-ta" rows="6" placeholder=\'{"chave": "valor"}\'></textarea>' +
        '<div class="ap-row" style="justify-content:flex-end; margin-top:4px;"><button type="button" id="ap-fmt-json" class="ap-mini">{ } Formatar JSON</button></div>';
      const ta = reqPane.querySelector('#ap-body-ta');
      ta.value = reqAtual.body || '';
      ta.oninput = () => { reqAtual.body = ta.value; };
      reqPane.querySelector('#ap-fmt-json').onclick = () => {
        try {
          ta.value = JSON.stringify(JSON.parse(ta.value), null, 2);
          reqAtual.body = ta.value;
          setStatus('✓ JSON formatado!');
        } catch (e) { setStatus('⚠️ JSON inválido: ' + e.message); }
      };
    }

    const pre = bodyEl.querySelector('#ap-resp-pre');
    if (!respAtual) {
      pre.textContent = 'Clique em "▶ Enviar" para testar o endpoint.';
    } else if (respAtual.erro) {
      pre.textContent = respAtual.erro;
    } else if (subResp === 'headers') {
      pre.textContent = respAtual.headers.map(([k, v]) => k + ': ' + v).join('\n') || '(sem headers expostos pelo CORS)';
    } else {
      pre.textContent = respAtual.body || '(corpo vazio)';
    }

    const urlPrevEl = bodyEl.querySelector('#ap-url-prev');
    bodyEl.querySelector('#ap-nome').oninput = (e) => { reqAtual.nome = e.target.value; };
    bodyEl.querySelector('#ap-method').onchange = (e) => { reqAtual.method = e.target.value; };
    bodyEl.querySelector('#ap-url').oninput = (e) => {
      reqAtual.url = e.target.value;
      if (urlPrevEl) {
        const hasV = reqAtual.url.includes('{{');
        urlPrevEl.hidden = !hasV;
        if (hasV) urlPrevEl.textContent = '→ ' + resolverVars(reqAtual.url).trim();
      }
    };
    bodyEl.querySelector('#ap-url').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); enviarRequisicao(); } };
    bodyEl.querySelector('#ap-send').onclick = enviarRequisicao;

    bodyEl.querySelector('#ap-req-sub').onclick = (e) => {
      const b = e.target.closest('[data-sr]');
      if (b) { subReq = b.getAttribute('data-sr'); renderRequisicao(); }
    };
    const rSub = bodyEl.querySelector('#ap-resp-sub');
    if (rSub) {
      rSub.onclick = (e) => {
        const b = e.target.closest('[data-sp]');
        if (b) { subResp = b.getAttribute('data-sp'); renderRequisicao(); }
      };
      bodyEl.querySelector('#ap-copy-resp').onclick = async () => {
        try { await navigator.clipboard.writeText(pre.textContent); SEI.notify('📋 Resposta copiada!'); } catch (e) {}
      };
    }

    bodyEl.querySelector('#ap-copy-curl').onclick = async () => {
      try { await navigator.clipboard.writeText(gerarCurl()); SEI.notify('📋 Comando cURL copiado!'); } catch (e) {}
    };

    bodyEl.querySelector('#ap-save-col').onclick = async () => {
      const copia = {
        id: reqAtual.id || uid('req'),
        nome: (reqAtual.nome || reqAtual.url).trim().slice(0, 70),
        method: reqAtual.method,
        url: reqAtual.url.trim(),
        headers: (reqAtual.headers || []).map((h) => ({ k: h.k, v: h.v })),
        body: reqAtual.body || '',
      };
      reqAtual.id = copia.id;
      const ix = db.colecao.findIndex((x) => x.id === copia.id);
      if (ix >= 0) db.colecao[ix] = copia;
      else db.colecao.unshift(copia);
      await salvarDB();
      setStatus('✓ "' + copia.nome + '" salva na coleção!');
    };

    const bIns = document.createElement('button');
    bIns.type = 'button'; bIns.className = 'btn-sec'; bIns.textContent = '＋ Inserir na nota';
    bIns.onclick = () => {
      if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('\n' + gerarDocMarkdown())) {
        SEI.notify('🔌 Documentação inserida na nota!');
      }
    };
    const bNova = document.createElement('button');
    bNova.type = 'button'; bNova.className = 'btn-primary'; bNova.textContent = '📄 Criar nota da API';
    bNova.onclick = async () => {
      try {
        await SEI.createNote({ title: 'API — ' + (reqAtual.nome || reqAtual.method).slice(0, 55), content: gerarDocMarkdown(), tags: ['api', 'dev'], open: true });
        modal.hidden = true;
      } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar nota.')); }
    };
    footActs.append(bIns, bNova);
  }

  // ---------- ABA 2: COLEÇÕES & HISTÓRICO ----------
  function renderColecoes() {
    footActs.innerHTML = '';
    bodyEl.innerHTML =
      '<div class="ap-box">' +
        '<div class="ap-between"><strong style="font-size:0.83rem;">📁 Requisições Salvas (' + db.colecao.length + ')</strong><button type="button" id="cl-new" class="btn-primary" style="padding:4px 9px; font-size:0.75rem;">＋ Nova em branco</button></div>' +
        '<div id="cl-list" style="display:flex; flex-direction:column; gap:5px;"></div>' +
      '</div>' +
      '<div class="ap-box">' +
        '<div class="ap-between"><strong style="font-size:0.83rem;">🕘 Histórico Recente (' + db.hist.length + ')</strong>' + (db.hist.length ? '<button type="button" id="cl-clr-h" class="ap-mini">Limpar</button>' : '') + '</div>' +
        '<div id="cl-hist" style="display:flex; flex-direction:column; gap:5px;"></div>' +
      '</div>';

    const listEl = bodyEl.querySelector('#cl-list');
    if (!db.colecao.length) {
      listEl.innerHTML = '<div class="ap-empty">Nenhuma requisição salva.</div>';
    } else {
      for (const r of db.colecao) {
        const row = document.createElement('div');
        row.className = 'ap-item';
        row.innerHTML =
          '<div style="flex:1; min-width:0; cursor:pointer;" class="cl-open">' +
            '<span class="ap-badge ac">' + esc(r.method) + '</span> <strong>' + esc(r.nome) + '</strong>' +
            '<div style="font-size:0.72rem; color:var(--muted); font-family:ui-monospace,Consolas,monospace; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' + esc(r.url) + '</div>' +
          '</div>' +
          '<button type="button" class="ap-mini del cl-del">🗑</button>';
        row.querySelector('.cl-open').onclick = () => {
          reqAtual = { id: r.id, nome: r.nome, method: r.method, url: r.url, headers: (r.headers || []).map((h) => ({ k: h.k, v: h.v })), body: r.body || '' };
          abaAtiva = 'req';
          renderAbaAtiva();
        };
        row.querySelector('.cl-del').onclick = async () => {
          db.colecao = db.colecao.filter((x) => x.id !== r.id);
          await salvarDB();
          renderColecoes();
        };
        listEl.appendChild(row);
      }
    }

    const histEl = bodyEl.querySelector('#cl-hist');
    if (!db.hist.length) {
      histEl.innerHTML = '<div class="ap-empty" style="padding:10px;">Nenhuma requisição executada ainda.</div>';
    } else {
      for (const h of db.hist) {
        const row = document.createElement('div');
        row.className = 'ap-item';
        row.style.cursor = 'pointer';
        row.innerHTML =
          '<div style="flex:1; min-width:0;"><span class="ap-badge">' + esc(h.method) + '</span> <span style="font-family:ui-monospace,Consolas,monospace; font-size:0.75rem;">' + esc(h.url) + '</span></div>' +
          '<div class="ap-row"><span class="ap-badge ' + (h.status < 300 ? 'ok' : 'err') + '">' + h.status + '</span><small style="color:var(--muted); font-size:0.71rem;">' + h.ms + 'ms · ' + esc(h.data) + '</small></div>';
        row.onclick = () => { reqAtual.method = h.method; reqAtual.url = h.url; abaAtiva = 'req'; renderAbaAtiva(); };
        histEl.appendChild(row);
      }
    }

    bodyEl.querySelector('#cl-new').onclick = () => {
      reqAtual = { id: '', nome: 'Nova Requisição', method: 'GET', url: '{{BASE_URL}}/', headers: [{ k: 'Accept', v: 'application/json' }], body: '' };
      respAtual = null;
      abaAtiva = 'req';
      renderAbaAtiva();
    };
    const bClr = bodyEl.querySelector('#cl-clr-h');
    if (bClr) bClr.onclick = async () => { db.hist = []; await salvarDB(); renderColecoes(); };
    setStatus(db.colecao.length + ' salva(s) · ' + db.hist.length + ' no histórico');
  }

  // ---------- ABA 3: VARIÁVEIS DE AMBIENTE ----------
  function renderEnv() {
    footActs.innerHTML = '';
    bodyEl.innerHTML =
      '<div class="ap-box">' +
        '<div class="ap-between"><strong style="font-size:0.83rem;">⚙️ Variáveis de Ambiente</strong><button type="button" id="ev-add" class="btn-sec">＋ Nova Variável</button></div>' +
        '<small style="color:var(--muted); font-size:0.73rem;">Use <code>{{CHAVE}}</code> na URL, nos Headers ou no Body. Elas são substituídas automaticamente na hora do envio.</small>' +
        '<div id="ev-list" style="display:flex; flex-direction:column; gap:6px;"></div>' +
      '</div>';

    const list = bodyEl.querySelector('#ev-list');
    db.envs.forEach((ev, idx) => {
      const row = document.createElement('div');
      row.className = 'ap-kv';
      row.innerHTML =
        '<input class="ap-inp e-k" value="' + esc(ev.k) + '" placeholder="NOME_VAR" />' +
        '<input class="ap-inp e-v" value="' + esc(ev.v) + '" placeholder="Valor..." />' +
        '<button type="button" class="ap-mini del e-rm">✕</button>';
      row.querySelector('.e-k').onchange = async (e) => { ev.k = e.target.value.trim(); await salvarDB(); };
      row.querySelector('.e-v').onchange = async (e) => { ev.v = e.target.value; await salvarDB(); };
      row.querySelector('.e-rm').onclick = async () => { db.envs.splice(idx, 1); await salvarDB(); renderEnv(); };
      list.appendChild(row);
    });

    bodyEl.querySelector('#ev-add').onclick = async () => {
      db.envs.push({ k: 'VAR_' + (db.envs.length + 1), v: '' });
      await salvarDB();
      renderEnv();
    };
    setStatus(db.envs.length + ' variável(is) configurada(s)');
  }

  // ---------- Navegação e Ciclo de Vida ----------
  function renderAbaAtiva() {
    modal.querySelectorAll('#ap-tabs [data-tab]').forEach((b) => {
      b.classList.toggle('ativo', b.getAttribute('data-tab') === abaAtiva);
    });
    if (abaAtiva === 'req') renderRequisicao();
    else if (abaAtiva === 'col') renderColecoes();
    else renderEnv();
  }

  modal.querySelector('#ap-tabs').onclick = (e) => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    abaAtiva = b.getAttribute('data-tab');
    renderAbaAtiva();
  };
  modal.querySelector('#ap-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.on === 'function') {
    SEI.on('onWorkspaceChange', async () => {
      carregado = false;
      if (!modal.hidden) { await carregarDB(); renderAbaAtiva(); }
    });
  }

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '🔌',
      label: 'API Tester',
      title: 'Abrir Mini-API Tester (HTTP/REST · Coleções · cURL)',
      onClick: async () => {
        if (!carregado) await carregarDB();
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
