// @nome: Flashcards Automáticos
// @versao: 1.0
// @icone: 🃏
// @categoria: Estudos
// @descricao: Extrai flashcards (P:/R: ou Pergunta :: Resposta) da nota aberta e gera novos cartões via SEI.askAI salvando em uma nova nota com SEI.createNote.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-fc-modal';
  const STYLE_ID = 'sei-plg-fc-style';

  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '#' + MODAL_ID + ' .fc-card { max-width: 410px; padding: 14px; gap: 10px; }',
      '.fc-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
      '.fc-head h3 { margin: 0; font-size: 0.96rem; }',
      '.fc-stage {',
      '  min-height: 145px; background: var(--bg); border: 1px solid var(--border);',
      '  border-radius: 12px; padding: 18px 14px; cursor: pointer;',
      '  display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; gap: 8px;',
      '}',
      '.fc-stage:hover { border-color: var(--accent); }',
      '.fc-badge { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: var(--accent); }',
      '.fc-text { font-size: 0.96rem; color: var(--text); line-height: 1.45; white-space: pre-wrap; word-break: break-word; }',
      '.fc-hint { font-size: 0.72rem; color: var(--muted); }',
      '.fc-nav { display: flex; gap: 6px; align-items: center; }',
      '.fc-nav button { flex: 1; }',
      '.fc-ai-box { display: flex; gap: 6px; flex-wrap: wrap; border-top: 1px solid var(--border); padding-top: 8px; }',
      '.fc-ai-box button { flex: 1; font-size: 0.76rem; }',
      '.fc-stats { font-size: 0.76rem; color: var(--muted); text-align: center; }',
    ].join('\n');
    document.head.appendChild(st);
  }

  function extrairCartoes(conteudo) {
    const linhas = String(conteudo || '').split(/\r?\n/);
    const cartoes = [];

    for (let i = 0; i < linhas.length; i++) {
      const l = linhas[i].trim();
      if (!l) continue;

      const sep = l.indexOf('::');
      if (sep > 0 && sep < l.length - 2) {
        const p = l.slice(0, sep).replace(/^[-*•\d.)\s]+/, '').trim();
        const r = l.slice(sep + 2).trim();
        if (p && r) { cartoes.push({ p, r }); continue; }
      }

      const mP = l.match(/^(?:[-*•]\s*)?(?:P|Pergunta|Q)\s*:\s*(.+)$/i);
      if (mP) {
        const pergunta = mP[1].trim();
        for (let j = i + 1; j < Math.min(linhas.length, i + 4); j++) {
          const lj = linhas[j].trim();
          const mR = lj.match(/^(?:[-*•]\s*)?(?:R|Resposta|A)\s*:\s*(.+)$/i);
          if (mR) {
            cartoes.push({ p: pergunta, r: mR[1].trim() });
            i = j;
            break;
          }
        }
      }
    }
    return cartoes;
  }

  let modal = document.getElementById(MODAL_ID);
  if (modal) modal.remove();

  modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML =
    '<div class="modal-card fc-card">' +
      '<div class="fc-head">' +
        '<h3>🃏 Flashcards da Nota</h3>' +
        '<div style="display:flex; gap:4px;">' +
          '<button type="button" id="fc-shuffle" class="btn-ui" title="Embaralhar">🔀</button>' +
          '<button type="button" id="fc-close" class="btn-ui">✕</button>' +
        '</div>' +
      '</div>' +
      '<div id="fc-stage" class="fc-stage" title="Toque para virar o cartão">' +
        '<div id="fc-badge" class="fc-badge">Pergunta</div>' +
        '<div id="fc-text" class="fc-text"></div>' +
        '<div id="fc-hint" class="fc-hint">Toque no cartão para ver a resposta</div>' +
      '</div>' +
      '<div id="fc-stats" class="fc-stats"></div>' +
      '<div class="fc-nav">' +
        '<button type="button" id="fc-prev" class="btn-sec">◀ Anterior</button>' +
        '<button type="button" id="fc-flip" class="btn-primary">🔄 Virar</button>' +
        '<button type="button" id="fc-next" class="btn-sec">Próximo ▶</button>' +
      '</div>' +
      '<div class="fc-ai-box">' +
        '<button type="button" id="fc-ai-nova-nota" class="btn-sec">✨ IA → Nova nota</button>' +
        '<button type="button" id="fc-ai-inserir" class="btn-sec">📎 IA → Nota atual</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  const stageEl = modal.querySelector('#fc-stage');
  const badgeEl = modal.querySelector('#fc-badge');
  const textEl = modal.querySelector('#fc-text');
  const hintEl = modal.querySelector('#fc-hint');
  const statsEl = modal.querySelector('#fc-stats');
  const btnAiNova = modal.querySelector('#fc-ai-nova-nota');
  const btnAiIns = modal.querySelector('#fc-ai-inserir');

  let deck = [];
  let idx = 0;
  let virado = false;

  function renderCartao() {
    if (!deck.length) {
      badgeEl.textContent = 'Nenhum flashcard encontrado';
      textEl.textContent =
        'Escreva pares na nota atual usando:\n\n' +
        'Pergunta :: Resposta\n\nou:\n\n' +
        'P: O que é Fotossíntese?\n' +
        'R: Conversão de luz solar em energia química.';
      hintEl.textContent = 'Ou use os botões de IA abaixo para gerar cartões automaticamente!';
      statsEl.textContent = '0 cartões';
      return;
    }
    const atual = deck[idx];
    badgeEl.textContent = virado ? '✅ Resposta' : '❓ Pergunta';
    textEl.textContent = virado ? atual.r : atual.p;
    hintEl.textContent = virado ? 'Toque para voltar à pergunta' : 'Toque para revelar a resposta';
    statsEl.textContent = 'Cartão ' + (idx + 1) + ' de ' + deck.length;
  }

  function carregarDaNotaAtual() {
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    deck = extrairCartoes(nota ? nota.content : '');
    idx = 0;
    virado = false;
    renderCartao();
  }

  function virarCartao() {
    if (!deck.length) return;
    virado = !virado;
    renderCartao();
  }

  async function gerarFlashcardsComIA(destinoNovaNota) {
    if (typeof SEI.askAI !== 'function') {
      SEI.notify('⚠️ API SEI.askAI indisponível nesta versão do SEI.');
      return;
    }
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const baseTexto = nota && String(nota.content || '').trim();
    if (!baseTexto) {
      SEI.notify('⚠️ Abra uma nota com conteúdo para gerar flashcards.');
      return;
    }

    btnAiNova.disabled = true;
    btnAiIns.disabled = true;
    SEI.notify('⏳ Gerando flashcards com IA...');

    try {
      const prompt =
        'Com base no conteúdo abaixo, crie de 6 a 10 flashcards objetivos para estudo ativo.\n' +
        'Responda APENAS linhas no formato exato:\n' +
        'Pergunta :: Resposta\n\n' +
        'Conteúdo:\n' + baseTexto.slice(0, 12000);

      const resposta = await SEI.askAI(prompt, {
        system: 'Você gera flashcards diretos no formato "Pergunta :: Resposta", uma linha por cartão, sem introduções longas.',
      });

      const linhasLimpa = String(resposta || '')
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.includes('::'));

      const blocoFinal = (linhasLimpa.length ? linhasLimpa.join('\n') : String(resposta || '').trim()) + '\n';

      if (destinoNovaNota && typeof SEI.createNote === 'function') {
        const tituloOrig = (nota && nota.title) || 'Nota';
        await SEI.createNote({
          title: 'Flashcards: ' + tituloOrig,
          content: '## 🃏 Flashcards — ' + tituloOrig + '\n\n' + blocoFinal + '\n---\nOrigem: [[' + tituloOrig + ']]',
          tags: ['flashcards', 'estudo'],
          open: true,
        });
        modal.hidden = true;
        SEI.notify('✓ Nova nota de flashcards criada!');
      } else if (typeof SEI.insertInNote === 'function') {
        SEI.insertInNote('\n' + blocoFinal);
        carregarDaNotaAtual();
        SEI.notify('✓ Flashcards inseridos na nota!');
      }
    } catch (e) {
      SEI.notify('⚠️ ' + ((e && e.message) || 'Erro ao gerar flashcards com IA'));
    } finally {
      btnAiNova.disabled = false;
      btnAiIns.disabled = false;
    }
  }

  stageEl.onclick = virarCartao;
  modal.querySelector('#fc-flip').onclick = virarCartao;
  modal.querySelector('#fc-prev').onclick = () => {
    if (!deck.length) return;
    idx = (idx - 1 + deck.length) % deck.length;
    virado = false;
    renderCartao();
  };
  modal.querySelector('#fc-next').onclick = () => {
    if (!deck.length) return;
    idx = (idx + 1) % deck.length;
    virado = false;
    renderCartao();
  };
  modal.querySelector('#fc-shuffle').onclick = () => {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = deck[i];
      deck[i] = deck[j];
      deck[j] = tmp;
    }
    idx = 0;
    virado = false;
    renderCartao();
    SEI.notify('🔀 Flashcards embaralhados');
  };

  btnAiNova.onclick = () => gerarFlashcardsComIA(true);
  btnAiIns.onclick = () => gerarFlashcardsComIA(false);

  modal.querySelector('#fc-close').onclick = () => { modal.hidden = true; };
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.hidden = true; });

  const onKey = (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') { e.stopPropagation(); modal.hidden = true; }
    else if (e.key === ' ') { e.preventDefault(); virarCartao(); }
    else if (e.key === 'ArrowRight') { modal.querySelector('#fc-next').click(); }
    else if (e.key === 'ArrowLeft') { modal.querySelector('#fc-prev').click(); }
  };
  document.addEventListener('keydown', onKey);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'flashcards-estudo',
      icon: '🃏',
      label: 'Flashcards',
      onClick: () => {
        if (modal.hidden) carregarDaNotaAtual();
        modal.hidden = !modal.hidden;
      },
    });
  }

  if (typeof SEI.registerQuickAction === 'function') {
    SEI.registerQuickAction(
      'Gerar Flashcards',
      'Crie de 6 a 10 flashcards de estudo baseados neste conteúdo no formato exato "Pergunta :: Resposta" (uma linha por cartão).'
    );
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      document.removeEventListener('keydown', onKey);
      if (modal.parentNode) modal.remove();
      const s = document.getElementById(STYLE_ID);
      if (s) s.remove();
    });
  }
})();
