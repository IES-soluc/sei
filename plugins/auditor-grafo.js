// @nome: Auditor do Grafo
// @versao: 2.0
// @icone: 🔗
// @categoria: Produtividade
// @descricao: Varre o workspace para encontrar links quebrados ([[fantasmas]]), notas órfãs e vazias, abrindo qualquer nota em 1 toque (SEI.openNote) ou criando notas faltantes.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-aud-modal';
  const STYLE_ID = 'sei-plg-aud-style';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .aud-card { max-width: 540px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .aud-card > * { flex-shrink: 0; }',
    '.aud-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.aud-head h3 { margin: 0; font-size: 0.96rem; }',
    '.aud-kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; }',
    '.aud-kpi { background: var(--bg); border: 1px solid var(--border); border-radius: 9px; padding: 8px 6px; text-align: center; cursor: pointer; }',
    '.aud-kpi.ativo { border-color: var(--accent); background: var(--hover); }',
    '.aud-kpi strong { display: block; font-size: 1.15rem; color: var(--accent); }',
    '.aud-kpi small { font-size: 0.7rem; color: var(--muted); }',
    '.aud-search { width: 100%; min-width: 0; padding: 7px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-size: 0.82rem; }',
    '#' + MODAL_ID + ' .aud-list { flex: 1 1 auto; min-height: 160px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 6px; padding-right: 2px; }',
    '.aud-row { flex-shrink: 0; display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; padding: 9px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); }',
    '.aud-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }',
    '.aud-info strong { font-size: 0.84rem; word-break: break-word; }',
    '.aud-info small { font-size: 0.73rem; color: var(--muted); line-height: 1.35; }',
    '.aud-cits { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }',
    '.aud-cit-btn { border: 1px solid var(--border); background: var(--panel); color: var(--accent); border-radius: 6px; padding: 2px 7px; font-size: 0.71rem; cursor: pointer; max-width: 180px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.aud-cit-btn:hover { border-color: var(--accent); background: var(--hover); }',
    '.aud-row-acts { display: flex; flex-direction: column; gap: 4px; flex-shrink: 0; }',
    '.aud-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  function norm(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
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

  let aba = 'quebrados'; // 'quebrados' | 'orfas' | 'curtas'
  let filtro = '';
  let resultado = { quebrados: [], orfas: [], curtas: [], totalNotas: 0, wsNome: 'Geral' };

  function auditarWorkspace() {
    const ws = typeof SEI.getWorkspace === 'function' ? SEI.getWorkspace() : null;
    const lista = typeof SEI.listNotes === 'function' ? SEI.listNotes(ws ? { workspaceId: ws.id } : undefined) : [];

    const porTitulo = new Map();
    for (const n of lista) porTitulo.set(norm(n.title), n);

    const inDeg = new Map();
    const outDeg = new Map();
    const quebradosMap = new Map();

    for (const n of lista) {
      inDeg.set(n.id, 0);
      outDeg.set(n.id, 0);
    }

    for (const n of lista) {
      const links = Array.from(new Set(extrairWikilinks(n.content || '')));
      for (const alvoBruto of links) {
        const chave = norm(alvoBruto);
        if (!chave || chave === norm(n.title)) continue;
        const dest = porTitulo.get(chave);
        if (dest) {
          outDeg.set(n.id, (outDeg.get(n.id) || 0) + 1);
          inDeg.set(dest.id, (inDeg.get(dest.id) || 0) + 1);
        } else {
          if (!quebradosMap.has(chave)) quebradosMap.set(chave, { titulo: alvoBruto, citacoes: [] });
          quebradosMap.get(chave).citacoes.push({ id: n.id, title: n.title || 'Sem título' });
        }
      }
    }

    const quebrados = Array.from(quebradosMap.values()).sort((a, b) => b.citacoes.length - a.citacoes.length);
    const orfas = lista.filter((n) => (inDeg.get(n.id) || 0) === 0 && (outDeg.get(n.id) || 0) === 0);
    const curtas = lista.filter((n) => String(n.content || '').trim().length < 25);

    resultado = {
      quebrados,
      orfas,
      curtas,
      totalNotas: lista.length,
      wsNome: (ws && (ws.nome || ws.name)) || 'Geral',
    };
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card aud-card">',
    '  <div class="aud-head">',
    '    <h3 id="aud-tit">🔗 Auditor do Grafo v2.0</h3>',
    '    <button type="button" class="btn-ui" id="aud-fechar">✕</button>',
    '  </div>',
    '  <div class="aud-kpis">',
    '    <div class="aud-kpi ativo" data-atab="quebrados"><strong id="aud-k-q">0</strong><small>Links quebrados</small></div>',
    '    <div class="aud-kpi" data-atab="orfas"><strong id="aud-k-o">0</strong><small>Notas órfãs</small></div>',
    '    <div class="aud-kpi" data-atab="curtas"><strong id="aud-k-c">0</strong><small>Vazias / curtas</small></div>',
    '  </div>',
    '  <input type="search" id="aud-busca" class="aud-search" placeholder="Filtrar nesta aba..." />',
    '  <div id="aud-list" class="aud-list"></div>',
    '  <div class="aud-foot">',
    '    <small id="aud-resumo" style="color:var(--muted);"></small>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="aud-reanalisar" class="btn-sec">🔄 Reanalisar</button>',
    '      <button type="button" id="aud-relatorio" class="btn-primary">📄 Relatório</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  async function abrirNotaDireto(id, editar) {
    if (typeof SEI.openNote !== 'function') return;
    modal.hidden = true;
    await SEI.openNote(id, { edit: Boolean(editar) });
  }

  function render() {
    modal.querySelector('#aud-tit').textContent = '🔗 Auditor v2.0 — ' + resultado.wsNome;
    modal.querySelector('#aud-k-q').textContent = String(resultado.quebrados.length);
    modal.querySelector('#aud-k-o').textContent = String(resultado.orfas.length);
    modal.querySelector('#aud-k-c').textContent = String(resultado.curtas.length);

    const conectadasPct = resultado.totalNotas
      ? Math.round(((resultado.totalNotas - resultado.orfas.length) / resultado.totalNotas) * 100)
      : 100;
    modal.querySelector('#aud-resumo').textContent =
      resultado.totalNotas + ' nota(s) · ' + conectadasPct + '% conectadas';

    modal.querySelectorAll('[data-atab]').forEach((el) => el.classList.toggle('ativo', el.dataset.atab === aba));

    const list = modal.querySelector('#aud-list');
    list.innerHTML = '';
    const qNorm = norm(filtro);

    if (aba === 'quebrados') {
      const itens = resultado.quebrados.filter((x) =>
        !qNorm || norm(x.titulo).includes(qNorm) || x.citacoes.some((c) => norm(c.title).includes(qNorm))
      );
      if (!itens.length) {
        list.innerHTML = '<small style="color:var(--ok); text-align:center; padding:20px 8px;">' +
          (qNorm ? 'Nenhum link quebrado combina com o filtro.' : '✅ Nenhum link quebrado! Todos os [[links]] apontam para notas existentes.') +
          '</small>';
        return;
      }
      for (const q of itens) {
        const row = document.createElement('div');
        row.className = 'aud-row';
        const info = document.createElement('div');
        info.className = 'aud-info';
        const t = document.createElement('strong');
        t.textContent = '👻 [[' + q.titulo + ']]';
        const d = document.createElement('small');
        d.textContent = 'Citado em ' + q.citacoes.length + ' nota(s) (toque para abrir):';
        const cits = document.createElement('div');
        cits.className = 'aud-cits';
        for (const cit of q.citacoes.slice(0, 6)) {
          const cb = document.createElement('button');
          cb.type = 'button';
          cb.className = 'aud-cit-btn';
          cb.title = 'Abrir nota: ' + cit.title;
          cb.textContent = '📝 ' + cit.title + ' ↗';
          cb.onclick = () => abrirNotaDireto(cit.id, false);
          cits.appendChild(cb);
        }
        info.append(t, d, cits);

        const acts = document.createElement('div');
        acts.className = 'aud-row-acts';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-primary';
        btn.style.cssText = 'padding:5px 9px; font-size:0.75rem;';
        btn.textContent = '＋ Criar';
        btn.onclick = async () => {
          if (typeof SEI.createNote === 'function') {
            await SEI.createNote({
              title: q.titulo,
              content: '# ' + q.titulo + '\n\nCriada a partir do Auditor do Grafo.\n',
              open: false,
            });
            if (typeof SEI.notify === 'function') SEI.notify('✓ Nota "' + q.titulo + '" criada!');
            auditarWorkspace();
            render();
          }
        };
        acts.appendChild(btn);
        row.append(info, acts);
        list.appendChild(row);
      }
    } else if (aba === 'orfas') {
      const itens = resultado.orfas.filter((n) => !qNorm || norm(n.title).includes(qNorm));
      if (!itens.length) {
        list.innerHTML = '<small style="color:var(--ok); text-align:center; padding:20px 8px;">' +
          (qNorm ? 'Nenhuma nota órfã combina com o filtro.' : '✅ Nenhuma nota órfã! Todas as notas estão conectadas no Grafo.') +
          '</small>';
        return;
      }
      for (const n of itens) {
        const row = document.createElement('div');
        row.className = 'aud-row';
        const info = document.createElement('div');
        info.className = 'aud-info';
        const t = document.createElement('strong');
        t.textContent = '📝 ' + (n.title || 'Sem título');
        const d = document.createElement('small');
        d.textContent = String(n.content || '').trim().length + ' caracteres · sem links de entrada ou saída';
        info.append(t, d);

        const acts = document.createElement('div');
        acts.className = 'aud-row-acts';
        if (typeof SEI.openNote === 'function') {
          const btnOpen = document.createElement('button');
          btnOpen.type = 'button';
          btnOpen.className = 'btn-primary';
          btnOpen.style.cssText = 'padding:5px 9px; font-size:0.74rem;';
          btnOpen.textContent = '📖 Abrir';
          btnOpen.onclick = () => abrirNotaDireto(n.id, false);
          acts.appendChild(btnOpen);
        }
        const btnLnk = document.createElement('button');
        btnLnk.type = 'button';
        btnLnk.className = 'btn-sec';
        btnLnk.style.cssText = 'padding:4px 8px; font-size:0.73rem;';
        btnLnk.textContent = '🔗 Linkar';
        btnLnk.onclick = () => {
          if (typeof SEI.insertInNote === 'function') {
            SEI.insertInNote('[[' + (n.title || 'Sem título') + ']]');
            if (typeof SEI.notify === 'function') SEI.notify('🔗 Link inserido na nota atual');
          }
        };
        acts.appendChild(btnLnk);
        row.append(info, acts);
        list.appendChild(row);
      }
    } else {
      const itens = resultado.curtas.filter((n) => !qNorm || norm(n.title).includes(qNorm));
      if (!itens.length) {
        list.innerHTML = '<small style="color:var(--ok); text-align:center; padding:20px 8px;">' +
          (qNorm ? 'Nenhuma nota curta combina com o filtro.' : '✅ Nenhuma nota vazia ou muito curta encontrada.') +
          '</small>';
        return;
      }
      for (const n of itens) {
        const row = document.createElement('div');
        row.className = 'aud-row';
        const info = document.createElement('div');
        info.className = 'aud-info';
        const t = document.createElement('strong');
        t.textContent = '📄 ' + (n.title || 'Sem título');
        const tam = String(n.content || '').trim().length;
        const d = document.createElement('small');
        d.textContent = tam === 0 ? 'Nota completamente vazia' : ('Apenas ' + tam + ' caractere(s)');
        info.append(t, d);

        if (typeof SEI.openNote === 'function') {
          const acts = document.createElement('div');
          acts.className = 'aud-row-acts';
          const btnEd = document.createElement('button');
          btnEd.type = 'button';
          btnEd.className = 'btn-primary';
          btnEd.style.cssText = 'padding:5px 9px; font-size:0.74rem;';
          btnEd.textContent = '✏️ Editar';
          btnEd.onclick = () => abrirNotaDireto(n.id, true);
          acts.appendChild(btnEd);
          row.append(info, acts);
        } else {
          row.appendChild(info);
        }
        list.appendChild(row);
      }
    }
  }

  modal.querySelector('#aud-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('[data-atab]').forEach((el) => {
    el.onclick = () => { aba = el.dataset.atab; render(); };
  });
  modal.querySelector('#aud-busca').addEventListener('input', (e) => { filtro = e.target.value; render(); });
  modal.querySelector('#aud-reanalisar').onclick = () => { auditarWorkspace(); render(); };

  modal.querySelector('#aud-relatorio').onclick = async () => {
    if (typeof SEI.createNote !== 'function') return;
    const linhas = [
      '# 🔗 Auditoria do Grafo — ' + resultado.wsNome,
      '',
      '- **Total de notas analisadas:** ' + resultado.totalNotas,
      '- **Links quebrados:** ' + resultado.quebrados.length,
      '- **Notas órfãs:** ' + resultado.orfas.length,
      '- **Notas vazias/curtas:** ' + resultado.curtas.length,
      '',
      '## 👻 Links quebrados',
      resultado.quebrados.length
        ? resultado.quebrados.map((q) => '- [[' + q.titulo + ']] *(citado em: ' + q.citacoes.map((c) => c.title).join(', ') + ')*').join('\n')
        : '- *(nenhum)*',
      '',
      '## 🏝️ Notas órfãs',
      resultado.orfas.length
        ? resultado.orfas.map((n) => '- [[' + (n.title || 'Sem título') + ']]').join('\n')
        : '- *(nenhuma)*',
    ];
    await SEI.createNote({
      title: 'Auditoria do Grafo ' + new Date().toISOString().slice(0, 10),
      content: linhas.join('\n'),
      tags: ['auditoria', 'grafo'],
      open: true,
    });
    modal.hidden = true;
    if (typeof SEI.notify === 'function') SEI.notify('🔗 Relatório de auditoria salvo em nova nota!');
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'auditor-grafo',
      icon: '🔗',
      label: 'Auditor do Grafo',
      onClick: () => { auditarWorkspace(); render(); modal.hidden = false; },
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      document.removeEventListener('keydown', onEsc);
      modal.remove();
      st.remove();
    });
  }
})();
