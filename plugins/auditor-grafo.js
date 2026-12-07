// @nome: Auditor do Grafo & Auto-Links
// @versao: 3.0
// @icone: 🔗
// @categoria: Produtividade
// @descricao: Audita a saúde do workspace (links quebrados, notas órfãs e vazias/curtas) e oferece Auto-Conectador [[Wikilinks]] na nota aberta (detecção offline de menções soltas + sugestões relacionadas via SEI.searchHybrid).
// @permissoes: notas=editar, acervo=bloqueado, workspace=atual, ia=off, busca=hibrida, armazenamento=off

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-aud-modal';
  const STYLE_ID = 'sei-plg-aud-style';
  const TOOL_ID = 'auditor-grafo';

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .aud-card { max-width: 720px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .aud-card > * { flex-shrink: 0; }',
    '.aud-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.aud-head h3 { margin: 0; font-size: 0.98rem; }',
    '.aud-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }',
    '.aud-kpi { background: var(--bg); border: 1px solid var(--border); border-radius: 9px; padding: 7px 5px; text-align: center; cursor: pointer; display: flex; flex-direction: column; gap: 1px; }',
    '.aud-kpi:hover { border-color: var(--accent); }',
    '.aud-kpi.ativo { border-color: var(--accent); background: var(--hover); }',
    '.aud-kpi strong { font-size: 1.08rem; color: var(--accent); }',
    '.aud-kpi small { font-size: 0.68rem; color: var(--muted); }',
    '.aud-row-bar { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }',
    '.aud-search { flex: 1; min-width: 150px; padding: 7px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.82rem; box-sizing: border-box; }',
    '.aud-search:focus { outline: 1px solid var(--accent); border-color: var(--accent); }',
    '#' + MODAL_ID + ' .aud-body { flex: 1 1 auto; min-height: 180px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 7px; padding-right: 2px; }',
    '.aud-item { flex-shrink: 0; display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; padding: 9px 10px; border-radius: 9px; border: 1px solid var(--border); background: var(--bg); }',
    '.aud-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }',
    '.aud-info strong { font-size: 0.84rem; word-break: break-word; }',
    '.aud-info small { font-size: 0.73rem; color: var(--muted); line-height: 1.38; word-break: break-word; }',
    '.aud-info mark { background: var(--sel); color: var(--text); border-radius: 3px; padding: 0 3px; }',
    '.aud-cits { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }',
    '.aud-cit-btn { border: 1px solid var(--border); background: var(--panel); color: var(--accent); border-radius: 6px; padding: 2px 7px; font-size: 0.71rem; cursor: pointer; max-width: 190px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.aud-cit-btn:hover { border-color: var(--accent); background: var(--hover); }',
    '.aud-acts { display: flex; flex-direction: column; gap: 4px; flex-shrink: 0; }',
    '.aud-box { border: 1px solid var(--border); border-radius: 9px; background: var(--panel); padding: 9px 10px; display: flex; flex-direction: column; gap: 7px; }',
    '.aud-badge { display: inline-block; font-size: 0.68rem; font-weight: 600; padding: 1px 6px; border-radius: 999px; background: var(--hover); color: var(--accent); }',
    '.aud-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }',
    '.aud-empty { text-align: center; color: var(--muted); font-size: 0.81rem; padding: 20px 10px; }',
    '@media (max-width: 560px) { .aud-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); } .aud-item { flex-direction: column; } .aud-acts { flex-direction: row; width: 100%; justify-content: flex-end; } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }

  function ehPalavraChar(ch) {
    return Boolean(ch && /[a-zA-Z0-9À-ÿ_]/.test(ch));
  }

  function extrairWikilinks(texto) {
    const limpo = String(texto || '')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/`[^`]*`/g, ' ')
      .replace(/<[^>]+>/g, ' ');
    const out = [];
    const re = /(!?)\[\[([^\[\]]+?)\]\]/g;
    let m;
    while ((m = re.exec(limpo)) !== null) {
      if (m[1] === '!') continue;
      const t = m[2].trim();
      if (t) out.push(t);
    }
    return out;
  }

  // Divide texto em segmentos protegidos (código, HTML, URLs, links Markdown e [[wikilinks]]) vs texto livre
  const RE_PROTEGIDO = /(```[\s\S]*?```|`[^`\n]*`|!?\[\[[^\[\]]+?\]\]|\[[^\]\n]+\]\([^\)\n]+\)|https?:\/\/[^\s)>]+|<[^>]+>)/g;

  function encontrarMencoesSoltasNaNota(notaAtual, todasNotas) {
    if (!notaAtual || typeof notaAtual.content !== 'string') return [];
    const linksJaExistentes = new Set(extrairWikilinks(notaAtual.content).map((x) => norm(x)));
    const titAtualNorm = norm(notaAtual.title || '');

    const candidatas = [];
    const vistos = new Set();
    for (const n of todasNotas) {
      if (!n || n.id === notaAtual.id || !n.title) continue;
      const tit = String(n.title).trim();
      const tn = norm(tit);
      if (tn.length < 3 || tn === titAtualNorm || linksJaExistentes.has(tn) || vistos.has(tn)) continue;
      vistos.add(tn);
      candidatas.push({ id: n.id, title: tit, normTitle: tn });
    }
    candidatas.sort((a, b) => b.normTitle.length - a.normTitle.length);
    if (!candidatas.length) return [];

    const partes = notaAtual.content.split(RE_PROTEGIDO);
    const achados = [];

    for (const cand of candidatas) {
      let totalHits = 0;
      let exemploPre = '', exemploMid = '', exemploPos = '';
      for (let p = 0; p < partes.length; p += 2) {
        const seg = partes[p];
        if (!seg) continue;
        const linhas = seg.split('\n');
        for (const linha of linhas) {
          if (/^\s*#{1,6}\s/.test(linha)) continue;
          const mapIdx = [];
          let normSeg = '';
          for (let i = 0; i < linha.length; i++) {
            const nc = linha[i].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
            for (let k = 0; k < nc.length; k++) {
              normSeg += nc[k];
              mapIdx.push(i);
            }
          }
          let pos = 0;
          while (pos <= normSeg.length - cand.normTitle.length) {
            const hit = normSeg.indexOf(cand.normTitle, pos);
            if (hit < 0) break;
            const start = mapIdx[hit];
            const end = mapIdx[hit + cand.normTitle.length - 1] + 1;
            const okIni = start === 0 || !ehPalavraChar(linha[start - 1]);
            const okFim = end >= linha.length || !ehPalavraChar(linha[end]);
            if (okIni && okFim) {
              totalHits++;
              if (!exemploMid) {
                const i0 = Math.max(0, start - 26);
                const i1 = Math.min(linha.length, end + 30);
                exemploPre = (i0 > 0 ? '…' : '') + linha.slice(i0, start);
                exemploMid = linha.slice(start, end);
                exemploPos = linha.slice(end, i1) + (i1 < linha.length ? '…' : '');
              }
              pos = hit + cand.normTitle.length;
            } else {
              pos = hit + 1;
            }
          }
        }
      }
      if (totalHits > 0) {
        achados.push({
          noteId: cand.id,
          title: cand.title,
          normTitle: cand.normTitle,
          count: totalHits,
          pre: exemploPre,
          mid: exemploMid,
          pos: exemploPos,
        });
      }
    }
    return achados;
  }

  function substituirMencoesPorWikilink(conteudo, alvoTitle, somentePrimeira) {
    const tn = norm(alvoTitle);
    if (!tn) return { texto: conteudo, qtd: 0 };
    const partes = String(conteudo || '').split(RE_PROTEGIDO);
    let qtd = 0;

    for (let p = 0; p < partes.length; p += 2) {
      if (somentePrimeira && qtd > 0) break;
      const seg = partes[p];
      if (!seg) continue;
      const linhas = seg.split('\n');
      for (let li = 0; li < linhas.length; li++) {
        if (somentePrimeira && qtd > 0) break;
        const linha = linhas[li];
        if (/^\s*#{1,6}\s/.test(linha)) continue;

        const mapIdx = [];
        let normSeg = '';
        for (let i = 0; i < linha.length; i++) {
          const nc = linha[i].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
          for (let k = 0; k < nc.length; k++) {
            normSeg += nc[k];
            mapIdx.push(i);
          }
        }

        const intervalos = [];
        let pos = 0;
        while (pos <= normSeg.length - tn.length) {
          const hit = normSeg.indexOf(tn, pos);
          if (hit < 0) break;
          const start = mapIdx[hit];
          const end = mapIdx[hit + tn.length - 1] + 1;
          const okIni = start === 0 || !ehPalavraChar(linha[start - 1]);
          const okFim = end >= linha.length || !ehPalavraChar(linha[end]);
          if (okIni && okFim) {
            intervalos.push({ start, end });
            if (somentePrimeira) break;
            pos = hit + tn.length;
          } else {
            pos = hit + 1;
          }
        }

        if (intervalos.length) {
          let novaL = '';
          let cur = 0;
          for (const iv of intervalos) {
            novaL += linha.slice(cur, iv.start) + '[[' + alvoTitle + ']]';
            cur = iv.end;
            qtd++;
          }
          novaL += linha.slice(cur);
          linhas[li] = novaL;
        }
      }
      partes[p] = linhas.join('\n');
    }
    return { texto: partes.join(''), qtd };
  }

  // ---------- Estado ----------
  let aba = 'quebrados'; // 'quebrados' | 'orfas' | 'curtas' | 'autolinks'
  let filtro = '';
  let resultado = { quebrados: [], orfas: [], curtas: [], mencoes: [], totalNotas: 0, wsNome: 'Geral', notaAtual: null, bloqueado: false };
  let sugestoesSem = [];
  let semPipeline = '';
  let semBuscando = false;

  function auditarWorkspace() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && (perms.notas === 'bloqueado' || perms.workspace === 'bloqueado')) {
      resultado = { quebrados: [], orfas: [], curtas: [], mencoes: [], totalNotas: 0, wsNome: '—', notaAtual: null, bloqueado: true };
      return;
    }

    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    const notas = typeof SEI.listNotes === 'function' ? SEI.listNotes() : [];
    const notaAtual = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const porTitulo = new Map();
    const grauEntrada = new Map();
    const grauSaida = new Map();

    for (const n of notas) {
      const k = norm(n.title);
      if (k) porTitulo.set(k, n);
      grauEntrada.set(n.id, 0);
      grauSaida.set(n.id, 0);
    }

    const mapaQuebrados = new Map();
    for (const n of notas) {
      const links = extrairWikilinks(n.content || '');
      for (const rawAlvo of links) {
        const k = norm(rawAlvo);
        if (!k || k === norm(n.title)) continue;
        const dest = porTitulo.get(k);
        if (dest) {
          grauSaida.set(n.id, (grauSaida.get(n.id) || 0) + 1);
          grauEntrada.set(dest.id, (grauEntrada.get(dest.id) || 0) + 1);
        } else {
          if (!mapaQuebrados.has(k)) mapaQuebrados.set(k, { titulo: rawAlvo.trim(), citacoes: [] });
          const entry = mapaQuebrados.get(k);
          if (!entry.citacoes.some((c) => c.id === n.id)) {
            entry.citacoes.push({ id: n.id, title: n.title || 'Sem título' });
          }
        }
      }
    }

    const quebrados = Array.from(mapaQuebrados.values()).sort((a, b) => b.citacoes.length - a.citacoes.length);
    const orfas = notas
      .filter((n) => (grauEntrada.get(n.id) || 0) === 0 && (grauSaida.get(n.id) || 0) === 0)
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const curtas = notas
      .filter((n) => String(n.content || '').replace(/#[^\s]+/g, '').trim().length < 60)
      .sort((a, b) => String(a.content || '').length - String(b.content || '').length);
    const mencoes = encontrarMencoesSoltasNaNota(notaAtual, notas);

    resultado = {
      quebrados,
      orfas,
      curtas,
      mencoes,
      totalNotas: notas.length,
      wsNome: (ws && ws.nome) || 'Workspace atual',
      notaAtual,
      bloqueado: false,
    };
  }

  // ---------- Modal ----------
  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card aud-card">' +
      '<div class="aud-head">' +
        '<h3>🔗 Auditor do Grafo &amp; Auto-Links</h3>' +
        '<button type="button" class="btn-ui" id="aud-fechar">✕</button>' +
      '</div>' +
      '<div class="aud-kpis" id="aud-kpis">' +
        '<button type="button" class="aud-kpi ativo" data-atab="quebrados"><strong id="aud-k-q">0</strong><small>👻 Quebrados</small></button>' +
        '<button type="button" class="aud-kpi" data-atab="orfas"><strong id="aud-k-o">0</strong><small>🏝️ Órfãs</small></button>' +
        '<button type="button" class="aud-kpi" data-atab="curtas"><strong id="aud-k-c">0</strong><small>📄 Vazias/Curtas</small></button>' +
        '<button type="button" class="aud-kpi" data-atab="autolinks"><strong id="aud-k-a">0</strong><small>✨ Auto-Links</small></button>' +
      '</div>' +
      '<div class="aud-row-bar">' +
        '<input id="aud-busca" class="aud-search" type="search" placeholder="Filtrar resultados..." />' +
        '<button type="button" id="aud-re" class="btn-sec">🔄 Reauditar</button>' +
      '</div>' +
      '<div class="aud-body" id="aud-body"></div>' +
      '<div class="aud-foot">' +
        '<small id="aud-stats" style="color:var(--muted); font-size:0.74rem;"></small>' +
        '<div class="aud-row-bar" id="aud-foot-acts"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#aud-body');
  const statsEl = modal.querySelector('#aud-stats');
  const footActs = modal.querySelector('#aud-foot-acts');

  async function abrirNota(id) {
    if (!id || typeof SEI.openNote !== 'function') return;
    try { await SEI.openNote(id); modal.hidden = true; }
    catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Sem permissão para abrir nota.')); }
  }

  async function criarNotaFantasma(item) {
    const backRefs = item.citacoes.map((c) => '- [[' + c.title + ']]').join('\n');
    const corpo = '# ' + item.titulo + '\n\nCriada a partir de link pendente no Grafo.\n\n## 🔗 Citada em\n' + backRefs + '\n';
    try {
      await SEI.createNote({ title: item.titulo, content: corpo, open: false });
      SEI.notify('✓ Nota "' + item.titulo + '" criada!');
      auditarWorkspace();
      render();
    } catch (e) {
      SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = "Ler e editar" para criar notas.'));
    }
  }

  async function aplicarAutoLink(item, somentePrimeira) {
    const n = resultado.notaAtual;
    if (!n || !n.id) return;
    const { texto, qtd } = substituirMencoesPorWikilink(n.content || '', item.title, somentePrimeira);
    if (!qtd) return;
    try {
      await SEI.updateNote(n.id, { content: texto });
      SEI.notify('🔗 ' + qtd + ' menção(ões) convertida(s) em [[' + item.title + ']]!');
      auditarWorkspace();
      render();
    } catch (e) {
      SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = "Ler e editar" no botão 🔒.'));
    }
  }

  async function aplicarTodosAutoLinks() {
    const n = resultado.notaAtual;
    if (!n || !n.id || !resultado.mencoes.length) return;
    let txt = n.content || '';
    let total = 0;
    for (const m of resultado.mencoes) {
      const r = substituirMencoesPorWikilink(txt, m.title, true);
      txt = r.texto;
      total += r.qtd;
    }
    if (!total) return;
    try {
      await SEI.updateNote(n.id, { content: txt });
      SEI.notify('⚡ ' + total + ' wikilink(s) aplicado(s) na nota!');
      auditarWorkspace();
      render();
    } catch (e) {
      SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = "Ler e editar" no botão 🔒.'));
    }
  }

  async function adicionarEmVerTambem(tituloAlvo) {
    const n = resultado.notaAtual;
    if (!n || !n.id) return;
    const linhaLink = '- [[' + tituloAlvo + ']]';
    let corpo = String(n.content || '').trimEnd();
    if (corpo.includes('[[' + tituloAlvo + ']]')) {
      SEI.notify('ℹ️ [[' + tituloAlvo + ']] já está conectado nesta nota.');
      return;
    }
    if (/^##\s+.*Ver também/im.test(corpo)) {
      corpo = corpo + '\n' + linhaLink + '\n';
    } else {
      corpo = corpo + '\n\n## 🔗 Ver também\n' + linhaLink + '\n';
    }
    try {
      await SEI.updateNote(n.id, { content: corpo });
      SEI.notify('🔗 [[' + tituloAlvo + ']] adicionado em "Ver também"!');
      sugestoesSem = sugestoesSem.filter((x) => x.title !== tituloAlvo);
      auditarWorkspace();
      render();
    } catch (e) {
      SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = "Ler e editar" no botão 🔒.'));
    }
  }

  async function executarBuscaSugestoesRelacionadas() {
    const n = resultado.notaAtual;
    if (!n) { SEI.notify('Abra uma nota primeiro.'); return; }
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.busca === 'bloqueada') {
      SEI.notify('🔒 Libere Busca & Rerank no botão 🔒 deste plugin para sugerir conexões.');
      return;
    }
    if (semBuscando) return;
    semBuscando = true;
    semPipeline = 'Buscando notas relacionadas...';
    render();

    const trecho = String(n.content || '').replace(/```[\s\S]*?```/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 260);
    const query = (n.title || '') + ' ' + trecho;

    try {
      const resp = await SEI.searchHybrid(query.trim(), { topK: 10, includeNotes: true, includeAcervo: false });
      const jaLinkados = new Set(extrairWikilinks(n.content || '').map((x) => norm(x)));
      const vistos = new Set([n.id]);
      const out = [];
      for (const r of (resp && resp.resultados) || []) {
        if (!r || r.sourceType !== 'nota' || vistos.has(r.id)) continue;
        if (jaLinkados.has(norm(r.title))) continue;
        vistos.add(r.id);
        out.push({ id: r.id, title: r.title || 'Sem título', snippet: String(r.text || '').replace(/\s+/g, ' ').slice(0, 120) });
      }
      sugestoesSem = out.slice(0, 7);
      semPipeline = (resp && resp.pipeline) || 'Busca Híbrida';
    } catch (e) {
      sugestoesSem = [];
      semPipeline = '⚠️ ' + ((e && e.message) || 'Falha na busca');
      if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) SEI.notify('🔒 ' + e.message);
    } finally {
      semBuscando = false;
      render();
    }
  }

  function render() {
    modal.querySelector('#aud-k-q').textContent = String(resultado.quebrados.length);
    modal.querySelector('#aud-k-o').textContent = String(resultado.orfas.length);
    modal.querySelector('#aud-k-c').textContent = String(resultado.curtas.length);
    modal.querySelector('#aud-k-a').textContent = String(resultado.mencoes.length);
    modal.querySelectorAll('[data-atab]').forEach((b) => b.classList.toggle('ativo', b.dataset.atab === aba));

    bodyEl.innerHTML = '';
    footActs.innerHTML = '';

    if (resultado.bloqueado) {
      bodyEl.innerHTML = '<div class="aud-empty">🔒 Libere <strong>Notas = Ler e editar</strong> e <strong>Workspace = Só atual</strong> no botão 🔒 deste plugin para auditar o Grafo.</div>';
      statsEl.textContent = 'Permissões pendentes';
      return;
    }

    const q = norm(filtro);
    statsEl.textContent = resultado.wsNome + ' · ' + resultado.totalNotas + ' nota(s) analisada(s)';

    // ---------- ABA 1: LINKS QUEBRADOS ----------
    if (aba === 'quebrados') {
      const lista = resultado.quebrados.filter((x) => !q || norm(x.titulo).includes(q) || x.citacoes.some((c) => norm(c.title).includes(q)));
      if (!lista.length) {
        bodyEl.innerHTML = '<div class="aud-empty">✅ Nenhum link quebrado encontrado! Seu Grafo está íntegro.</div>';
      } else {
        for (const item of lista) {
          const row = document.createElement('div');
          row.className = 'aud-item';
          const info = document.createElement('div');
          info.className = 'aud-info';
          info.innerHTML = '<strong>👻 [[' + esc(item.titulo) + ']]</strong><small>Citado em ' + item.citacoes.length + ' nota(s):</small>';
          const cits = document.createElement('div');
          cits.className = 'aud-cits';
          for (const c of item.citacoes) {
            const cb = document.createElement('button');
            cb.type = 'button'; cb.className = 'aud-cit-btn'; cb.textContent = '📝 ' + c.title;
            cb.onclick = () => abrirNota(c.id);
            cits.appendChild(cb);
          }
          info.appendChild(cits);

          const acts = document.createElement('div');
          acts.className = 'aud-acts';
          const bCriar = document.createElement('button');
          bCriar.type = 'button'; bCriar.className = 'btn-primary'; bCriar.style.cssText = 'padding:5px 9px; font-size:0.75rem;'; bCriar.textContent = '＋ Criar nota';
          bCriar.onclick = () => criarNotaFantasma(item);
          acts.appendChild(bCriar);

          row.append(info, acts);
          bodyEl.appendChild(row);
        }
      }
    }
    // ---------- ABA 2 & 3: ÓRFÃS / CURTAS ----------
    else if (aba === 'orfas' || aba === 'curtas') {
      const base = aba === 'orfas' ? resultado.orfas : resultado.curtas;
      const lista = base.filter((n) => !q || norm(n.title).includes(q));
      if (!lista.length) {
        bodyEl.innerHTML = '<div class="aud-empty">' + (aba === 'orfas' ? '✅ Todas as notas possuem conexões no Grafo!' : '✅ Nenhuma nota vazia ou muito curta.') + '</div>';
      } else {
        for (const n of lista) {
          const row = document.createElement('div');
          row.className = 'aud-item';
          const info = document.createElement('div');
          info.className = 'aud-info';
          const len = String(n.content || '').trim().length;
          info.innerHTML = '<strong>' + (aba === 'orfas' ? '🏝️ ' : '📄 ') + esc(n.title || 'Sem título') + '</strong>' +
            '<small>' + len + ' caracteres · ' + (aba === 'orfas' ? 'Sem links de entrada ou saída' : 'Conteúdo curto (< 60 chars)') + '</small>';

          const acts = document.createElement('div');
          acts.className = 'aud-acts';
          const bAbrir = document.createElement('button');
          bAbrir.type = 'button'; bAbrir.className = 'btn-primary'; bAbrir.style.cssText = 'padding:5px 9px; font-size:0.75rem;'; bAbrir.textContent = '📂 Abrir';
          bAbrir.onclick = () => abrirNota(n.id);
          const bLink = document.createElement('button');
          bLink.type = 'button'; bLink.className = 'btn-sec'; bLink.style.cssText = 'padding:4px 8px; font-size:0.73rem;'; bLink.textContent = '🔗 Inserir [[]]';
          bLink.onclick = () => {
            if (typeof SEI.insertInNote === 'function' && SEI.insertInNote('[[' + (n.title || 'Sem título') + ']]')) {
              SEI.notify('🔗 Link inserido na nota aberta!');
              modal.hidden = true;
            }
          };
          acts.append(bAbrir, bLink);
          row.append(info, acts);
          bodyEl.appendChild(row);
        }
      }
    }
    // ---------- ABA 4: AUTO-CONECTADOR [[WIKILINKS]] ----------
    else {
      const nAtual = resultado.notaAtual;
      if (!nAtual) {
        bodyEl.innerHTML = '<div class="aud-empty">Abra uma nota para detectar menções soltas e sugerir conexões.</div>';
      } else {
        const boxLex = document.createElement('div');
        boxLex.className = 'aud-box';
        const mencFilt = resultado.mencoes.filter((m) => !q || norm(m.title).includes(q));
        boxLex.innerHTML =
          '<div class="aud-row-bar" style="justify-content:space-between;">' +
            '<strong style="font-size:0.84rem;">🔍 Menções soltas em "' + esc((nAtual.title || 'Nota').slice(0, 36)) + '"</strong>' +
            (mencFilt.length ? '<button type="button" id="aud-link-all" class="btn-primary" style="padding:4px 9px; font-size:0.74rem;">⚡ Conectar todas (' + mencFilt.length + ')</button>' : '') +
          '</div>' +
          '<small style="color:var(--muted); font-size:0.73rem;">Encontra títulos de outras notas citados como texto comum (fora de código, links e títulos #).</small>';

        if (!mencFilt.length) {
          boxLex.innerHTML += '<div class="aud-empty" style="padding:10px;">✅ Nenhuma menção solta sem [[wikilink]] nesta nota.</div>';
        } else {
          for (const m of mencFilt) {
            const row = document.createElement('div');
            row.className = 'aud-item';
            const info = document.createElement('div');
            info.className = 'aud-info';
            info.innerHTML =
              '<strong>[[' + esc(m.title) + ']] <span class="aud-badge">' + m.count + 'x</span></strong>' +
              '<small>' + esc(m.pre) + '<mark>' + esc(m.mid) + '</mark>' + esc(m.pos) + '</small>';

            const acts = document.createElement('div');
            acts.className = 'aud-acts';
            const b1 = document.createElement('button');
            b1.type = 'button'; b1.className = 'btn-primary'; b1.style.cssText = 'padding:4px 8px; font-size:0.73rem;'; b1.textContent = '🔗 Linkar 1ª';
            b1.onclick = () => aplicarAutoLink(m, true);
            acts.appendChild(b1);
            if (m.count > 1) {
              const bAll = document.createElement('button');
              bAll.type = 'button'; bAll.className = 'btn-sec'; bAll.style.cssText = 'padding:4px 8px; font-size:0.72rem;'; bAll.textContent = 'Linkar ' + m.count + 'x';
              bAll.onclick = () => aplicarAutoLink(m, false);
              acts.appendChild(bAll);
            }
            row.append(info, acts);
            boxLex.appendChild(row);
          }
        }
        bodyEl.appendChild(boxLex);
        const btnAll = boxLex.querySelector('#aud-link-all');
        if (btnAll) btnAll.onclick = aplicarTodosAutoLinks;

        const boxSem = document.createElement('div');
        boxSem.className = 'aud-box';
        boxSem.innerHTML =
          '<div class="aud-row-bar" style="justify-content:space-between;">' +
            '<strong style="font-size:0.84rem;">🧠 Conexões Relacionadas (Busca Híbrida)</strong>' +
            '<button type="button" id="aud-run-sem" class="btn-sec" style="padding:4px 9px; font-size:0.74rem;"' + (semBuscando ? ' disabled' : '') + '>' + (semBuscando ? '⏳ Buscando...' : '🔎 Sugerir conexões') + '</button>' +
          '</div>' +
          (semPipeline ? '<small style="color:var(--accent); font-size:0.72rem;">⚡ Pipeline: ' + esc(semPipeline) + '</small>' : '<small style="color:var(--muted); font-size:0.73rem;">Usa SEI.searchHybrid para descobrir notas do mesmo assunto ainda não ligadas a esta.</small>');

        if (sugestoesSem.length) {
          for (const s of sugestoesSem) {
            const row = document.createElement('div');
            row.className = 'aud-item';
            const info = document.createElement('div');
            info.className = 'aud-info';
            info.innerHTML = '<strong>📝 ' + esc(s.title) + '</strong><small>' + esc(s.snippet) + '…</small>';
            const acts = document.createElement('div');
            acts.className = 'aud-acts';
            const bAdd = document.createElement('button');
            bAdd.type = 'button'; bAdd.className = 'btn-primary'; bAdd.style.cssText = 'padding:4px 8px; font-size:0.73rem;'; bAdd.textContent = '＋ Ver também';
            bAdd.onclick = () => adicionarEmVerTambem(s.title);
            const bOp = document.createElement('button');
            bOp.type = 'button'; bOp.className = 'btn-sec'; bOp.style.cssText = 'padding:4px 8px; font-size:0.72rem;'; bOp.textContent = '📂 Abrir';
            bOp.onclick = () => abrirNota(s.id);
            acts.append(bAdd, bOp);
            row.append(info, acts);
            boxSem.appendChild(row);
          }
        }
        bodyEl.appendChild(boxSem);
        boxSem.querySelector('#aud-run-sem').onclick = executarBuscaSugestoesRelacionadas;
      }
    }

    const bRel = document.createElement('button');
    bRel.type = 'button'; bRel.className = 'btn-sec'; bRel.textContent = '📄 Gerar relatório';
    bRel.onclick = async () => {
      const linhas = [
        '# 🔗 Auditoria do Grafo — ' + resultado.wsNome,
        '',
        '- **Notas analisadas:** ' + resultado.totalNotas,
        '- **Links quebrados:** ' + resultado.quebrados.length,
        '- **Notas órfãs:** ' + resultado.orfas.length,
        '- **Notas vazias/curtas:** ' + resultado.curtas.length,
        '',
        '## 👻 Links quebrados',
        resultado.quebrados.length ? resultado.quebrados.map((x) => '- [[' + x.titulo + ']] *(citado em: ' + x.citacoes.map((c) => c.title).join(', ') + ')*').join('\n') : '- *(nenhum)*',
        '',
        '## 🏝️ Notas órfãs',
        resultado.orfas.length ? resultado.orfas.map((n) => '- [[' + (n.title || 'Sem título') + ']]').join('\n') : '- *(nenhuma)*',
      ];
      try {
        await SEI.createNote({ title: 'Auditoria do Grafo ' + new Date().toISOString().slice(0, 10), content: linhas.join('\n'), tags: ['auditoria', 'grafo'], open: true });
        modal.hidden = true;
        SEI.notify('🔗 Relatório de auditoria criado!');
      } catch (e) { SEI.notify('🔒 ' + ((e && e.message) || 'Libere Notas = editar para criar relatório.')); }
    };
    footActs.appendChild(bRel);
  }

  // ---------- Eventos ----------
  modal.querySelector('#aud-kpis').onclick = (e) => {
    const b = e.target.closest('[data-atab]');
    if (!b) return;
    aba = b.getAttribute('data-atab');
    render();
  };
  modal.querySelector('#aud-busca').oninput = (e) => { filtro = e.target.value; render(); };
  modal.querySelector('#aud-re').onclick = () => { sugestoesSem = []; semPipeline = ''; auditarWorkspace(); render(); };
  modal.querySelector('#aud-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '🔗',
      label: 'Auditor & Auto-Links',
      title: 'Abrir Auditor do Grafo & Auto-Conectador de Wikilinks',
      onClick: () => {
        sugestoesSem = [];
        semPipeline = '';
        auditarWorkspace();
        render();
        modal.hidden = false;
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
