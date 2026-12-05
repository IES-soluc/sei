// @nome: Auditor do Grafo
// @versao: 1.0
// @icone: 🔗
// @categoria: Produtividade
// @descricao: Varre o workspace para encontrar links quebrados ([[fantasmas]]), notas órfãs sem conexões e notas vazias, permitindo criar notas faltantes ou gerar índice em 1 toque.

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
    '#' + MODAL_ID + ' .aud-card { max-width: 520px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; display: flex; flex-direction: column; overflow: hidden; }',
    '.aud-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }',
    '.aud-head h3 { margin: 0; font-size: 0.96rem; }',
    '.aud-kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; flex-shrink: 0; }',
    '.aud-kpi { background: var(--bg); border: 1px solid var(--border); border-radius: 9px; padding: 8px 6px; text-align: center; cursor: pointer; }',
    '.aud-kpi.ativo { border-color: var(--accent); background: var(--hover); }',
    '.aud-kpi strong { display: block; font-size: 1.15rem; color: var(--accent); }',
    '.aud-kpi small { font-size: 0.7rem; color: var(--muted); }',
    '.aud-list { flex: 1; min-height: 160px; overflow-y: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 6px; padding-right: 2px; }',
    '.aud-row { flex-shrink: 0; display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; padding: 9px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--bg); }',
    '.aud-info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }',
    '.aud-info strong { font-size: 0.84rem; word-break: break-word; }',
    '.aud-info small { font-size: 0.73rem; color: var(--muted); line-height: 1.35; }',
    '.aud-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; flex-shrink: 0; border-top: 1px solid var(--border); padding-top: 8px; }'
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
          quebradosMap.get(chave).citacoes.push(n.title || 'Sem título');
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
    '    <h3 id="aud-tit">🔗 Auditor do Grafo</h3>',
    '    <button type="button" class="btn-ui" id="aud-fechar">✕</button>',
    '  </div>',
    '  <div class="aud-kpis">',
    '    <div class="aud-kpi ativo" data-atab="quebrados"><strong id="aud-k-q">0</strong><small>Links quebrados</small></div>',
    '    <div class="aud-kpi" data-atab="orfas"><strong id="aud-k-o">0</strong><small>Notas órfãs</small></div>',
    '    <div class="aud-kpi" data-atab="curtas"><strong id="aud-k-c">0</strong><small>Vazias / curtas</small></div>',
    '  </div>',
    '  <div id="aud-list" class="aud-list"></div>',
    '  <div class="aud-foot">',
    '    <small id="aud-resumo" style="color:var(--muted);"></small>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="aud-reanalisar" class="btn-sec">🔄 Reanalisar</button>',
    '      <button type="button" id="aud-relatorio" class="btn-primary">📄 Gerar relatório</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function render() {
    modal.querySelector('#aud-tit').textContent = '🔗 Auditor do Grafo — ' + resultado.wsNome;
    modal.querySelector('#aud-k-q').textContent = String(resultado.quebrados.length);
    modal.querySelector('#aud-k-o').textContent = String(resultado.orfas.length);
    modal.querySelector('#aud-k-c').textContent = String(resultado.curtas.length);
    modal.querySelector('#aud-resumo').textContent = resultado.totalNotas + ' nota(s) analisada(s)';
    modal.querySelectorAll('[data-atab]').forEach((el) => el.classList.toggle('ativo', el.dataset.atab === aba));

    const list = modal.querySelector('#aud-list');
    list.innerHTML = '';

    if (aba === 'quebrados') {
      if (!resultado.quebrados.length) {
        list.innerHTML = '<small style="color:var(--ok); text-align:center; padding:20px 8px;">✅ Nenhum link quebrado! Todos os [[links]] apontam para notas existentes.</small>';
        return;
      }
      for (const q of resultado.quebrados) {
        const row = document.createElement('div');
        row.className = 'aud-row';
        const info = document.createElement('div');
        info.className = 'aud-info';
        const t = document.createElement('strong');
        t.textContent = '👻 [[' + q.titulo + ']]';
        const d = document.createElement('small');
        d.textContent = 'Citado em ' + q.citacoes.length + ' nota(s): ' + q.citacoes.slice(0, 4).join(', ');
        info.append(t, d);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-primary';
        btn.style.cssText = 'padding:5px 9px; font-size:0.76rem;';
        btn.textContent = '＋ Criar nota';
        btn.onclick = async () => {
          if (typeof SEI.createNote === 'function') {
            await SEI.createNote({
              title: q.titulo,
              content: '# ' + q.titulo + '\n\nCriada a partir do Auditor do Grafo.\n',
              open: false,
            });
            SEI.notify('✓ Nota "' + q.titulo + '" criada!');
            auditarWorkspace();
            render();
          }
        };
        row.append(info, btn);
        list.appendChild(row);
      }
    } else if (aba === 'orfas') {
      if (!resultado.orfas.length) {
        list.innerHTML = '<small style="color:var(--ok); text-align:center; padding:20px 8px;">✅ Nenhuma nota órfã! Todas as notas estão conectadas no Grafo.</small>';
        return;
      }
      for (const n of resultado.orfas) {
        const row = document.createElement('div');
        row.className = 'aud-row';
        const info = document.createElement('div');
        info.className = 'aud-info';
        const t = document.createElement('strong');
        t.textContent = '📝 ' + (n.title || 'Sem título');
        const d = document.createElement('small');
        d.textContent = String(n.content || '').trim().length + ' caracteres · sem links de entrada ou saída';
        info.append(t, d);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-sec';
        btn.style.cssText = 'padding:5px 9px; font-size:0.76rem;';
        btn.textContent = '🔗 Linkar aqui';
        btn.onclick = () => {
          if (typeof SEI.insertInNote === 'function') {
            SEI.insertInNote('[[' + (n.title || 'Sem título') + ']]');
            SEI.notify('🔗 Link inserido na nota atual');
          }
        };
        row.append(info, btn);
        list.appendChild(row);
      }
    } else {
      if (!resultado.curtas.length) {
        list.innerHTML = '<small style="color:var(--ok); text-align:center; padding:20px 8px;">✅ Nenhuma nota vazia ou muito curta encontrada.</small>';
        return;
      }
      for (const n of resultado.curtas) {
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
        row.appendChild(info);
        list.appendChild(row);
      }
    }
  }

  modal.querySelector('#aud-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('[data-atab]').forEach((el) => {
    el.onclick = () => { aba = el.dataset.atab; render(); };
  });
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
        ? resultado.quebrados.map((q) => '- [[' + q.titulo + ']] *(citado em: ' + q.citacoes.join(', ') + ')*').join('\n')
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
    SEI.notify('🔗 Relatório de auditoria salvo em nova nota!');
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
