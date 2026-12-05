// @nome: Simulado e Quiz
// @versao: 1.0
// @icone: 📝
// @categoria: Estudos
// @descricao: Cria simulados de múltipla escolha a partir da nota aberta (formato manual ou gerado via SEI.askAI), corrige na hora e registra desempenho.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-quiz-modal';
  const STYLE_ID = 'sei-plg-quiz-style';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .qz-card { max-width: 470px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; }',
    '.qz-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.qz-head h3 { margin: 0; font-size: 0.96rem; }',
    '.qz-bar { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }',
    '.qz-stage { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 12px; display: flex; flex-direction: column; gap: 9px; }',
    '.qz-enunc { font-size: 0.92rem; font-weight: 600; line-height: 1.45; color: var(--text); }',
    '.qz-opts { display: flex; flex-direction: column; gap: 6px; }',
    '.qz-opt { text-align: left; padding: 9px 11px; border-radius: 8px; border: 1px solid var(--border); background: var(--panel); color: var(--text); font-size: 0.84rem; cursor: pointer; line-height: 1.35; }',
    '.qz-opt:hover:not(:disabled) { border-color: var(--accent); background: var(--hover); }',
    '.qz-opt.certa { border-color: var(--ok); background: rgba(22, 163, 74, 0.16); font-weight: 600; }',
    '.qz-opt.errada { border-color: var(--danger); background: rgba(224, 69, 94, 0.16); }',
    '.qz-exp { font-size: 0.8rem; color: var(--muted); background: var(--bg-soft); border-left: 3px solid var(--accent); border-radius: 0 8px 8px 0; padding: 7px 10px; line-height: 1.4; }',
    '.qz-score { text-align: center; padding: 14px 8px; display: flex; flex-direction: column; gap: 8px; align-items: center; }',
    '.qz-score strong { font-size: 1.6rem; color: var(--accent); }'
  ].join('\n');
  document.head.appendChild(st);

  let questoes = [];
  let atual = 0;
  let acertos = 0;
  let respondida = false;
  let errosLista = [];

  function parsearQuestoesTexto(texto) {
    const blocos = String(texto || '').split(/\n\s*(?=Q\s*:)/i);
    const out = [];
    for (const blk of blocos) {
      const mQ = blk.match(/Q\s*:\s*([^\n]+)/i);
      if (!mQ) continue;
      const opcoes = [];
      const reOpt = /^\s*([A-D])\)\s*(.+)$/gim;
      let m;
      while ((m = reOpt.exec(blk)) !== null) {
        opcoes.push({ letra: m[1].toUpperCase(), texto: m[2].trim() });
      }
      const mGab = blk.match(/(?:Gabarito|Resp|Resposta)\s*:\s*([A-D])/i);
      const mExp = blk.match(/(?:Explicação|Explicacao)\s*:\s*([^\n]+)/i);
      if (opcoes.length >= 2 && mGab) {
        out.push({
          enunciado: mQ[1].trim(),
          opcoes,
          correta: mGab[1].toUpperCase(),
          explicacao: mExp ? mExp[1].trim() : '',
        });
      }
    }
    return out;
  }

  function formatarQuestoesMarkdown(lista) {
    return lista.map((q) => {
      const lines = ['Q: ' + q.enunciado];
      for (const o of q.opcoes) lines.push(o.letra + ') ' + o.texto);
      lines.push('Gabarito: ' + q.correta);
      if (q.explicacao) lines.push('Explicação: ' + q.explicacao);
      return lines.join('\n');
    }).join('\n\n');
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card qz-card">',
    '  <div class="qz-head">',
    '    <h3>📝 Simulado / Quiz Interativo</h3>',
    '    <button type="button" class="btn-ui" id="qz-fechar">✕</button>',
    '  </div>',
    '  <div class="qz-bar">',
    '    <button type="button" id="qz-ler" class="btn-sec">📖 Ler da nota</button>',
    '    <select id="qz-qtd" style="padding:6px 8px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--text); font-size:0.8rem;">',
    '      <option value="5">5 questões</option>',
    '      <option value="8">8 questões</option>',
    '      <option value="10">10 questões</option>',
    '    </select>',
    '    <button type="button" id="qz-gerar" class="btn-primary">✨ Gerar com IA</button>',
    '  </div>',
    '  <small id="qz-st" style="color:var(--muted);"></small>',
    '  <div id="qz-stage" class="qz-stage"></div>',
    '  <div class="qz-bar" style="justify-content:space-between;">',
    '    <span id="qz-prog" style="font-size:0.78rem; color:var(--muted);"></span>',
    '    <div style="display:flex; gap:6px;">',
    '      <button type="button" id="qz-salvar-nota" class="btn-sec" hidden>📄 Salvar quiz</button>',
    '      <button type="button" id="qz-prox" class="btn-primary" hidden>Próxima ▶</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const stEl = modal.querySelector('#qz-st');
  const stage = modal.querySelector('#qz-stage');
  const progEl = modal.querySelector('#qz-prog');
  const proxBtn = modal.querySelector('#qz-prox');
  const salvarBtn = modal.querySelector('#qz-salvar-nota');

  function render() {
    stage.innerHTML = '';
    if (!questoes.length) {
      progEl.textContent = '';
      proxBtn.hidden = true;
      salvarBtn.hidden = true;
      stage.innerHTML =
        '<small style="color:var(--muted); line-height:1.45;">Nenhuma questão carregada. Clique em <strong>✨ Gerar com IA</strong> usando o conteúdo da nota aberta, ou escreva questões no formato:<br><br><code>Q: Enunciado<br>A) Opção 1<br>B) Opção 2<br>Gabarito: A<br>Explicação: Motivo</code></small>';
      return;
    }

    salvarBtn.hidden = false;

    if (atual >= questoes.length) {
      proxBtn.hidden = true;
      const pct = Math.round((acertos / questoes.length) * 100);
      progEl.textContent = 'Simulado finalizado';

      const box = document.createElement('div');
      box.className = 'qz-score';
      const notaTxt = document.createElement('strong');
      notaTxt.textContent = acertos + ' / ' + questoes.length + ' (' + pct + '%)';
      const msg = document.createElement('small');
      msg.style.color = 'var(--muted)';
      msg.textContent = pct >= 80 ? '🏆 Excelente desempenho!' : pct >= 50 ? '👍 Bom resultado — revise os pontos abaixo.' : '📚 Vale revisar a nota e tentar novamente.';
      box.append(notaTxt, msg);

      const acts = document.createElement('div');
      acts.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap; justify-content:center;';
      const bRef = document.createElement('button');
      bRef.type = 'button'; bRef.className = 'btn-primary'; bRef.textContent = '↻ Refazer simulado';
      bRef.onclick = () => { atual = 0; acertos = 0; errosLista = []; respondida = false; render(); };

      const bIns = document.createElement('button');
      bIns.type = 'button'; bIns.className = 'btn-sec'; bIns.textContent = '＋ Registrar resultado na nota';
      bIns.onclick = () => {
        const resumo = [
          '### 📝 Resultado do Simulado (' + new Date().toLocaleDateString('pt-BR') + ')',
          '- **Acertos:** ' + acertos + '/' + questoes.length + ' (' + pct + '%)',
          errosLista.length ? '- **Revisar:**\n' + errosLista.map((e) => '  - ' + e).join('\n') : '- **Sem erros!**',
        ].join('\n');
        if (typeof SEI.insertInNote === 'function') {
          SEI.insertInNote('\n' + resumo + '\n');
          modal.hidden = true;
        }
      };
      acts.append(bRef, bIns);
      box.appendChild(acts);
      stage.appendChild(box);
      return;
    }

    const q = questoes[atual];
    progEl.textContent = 'Questão ' + (atual + 1) + ' de ' + questoes.length + ' · Acertos: ' + acertos;
    proxBtn.hidden = !respondida;
    proxBtn.textContent = atual + 1 >= questoes.length ? 'Ver resultado ✓' : 'Próxima ▶';

    const enunc = document.createElement('div');
    enunc.className = 'qz-enunc';
    enunc.textContent = (atual + 1) + '. ' + q.enunciado;
    stage.appendChild(enunc);

    const opts = document.createElement('div');
    opts.className = 'qz-opts';

    for (const o of q.opcoes) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qz-opt';
      btn.textContent = o.letra + ') ' + o.texto;
      btn.onclick = () => {
        if (respondida) return;
        respondida = true;
        const acertou = o.letra === q.correta;
        if (acertou) acertos += 1;
        else errosLista.push(q.enunciado + ' (Correta: ' + q.correta + ')');

        opts.querySelectorAll('.qz-opt').forEach((el, idx) => {
          el.disabled = true;
          const letra = q.opcoes[idx].letra;
          if (letra === q.correta) el.classList.add('certa');
          else if (letra === o.letra && !acertou) el.classList.add('errada');
        });

        const exp = document.createElement('div');
        exp.className = 'qz-exp';
        exp.textContent = (acertou ? '✅ Correto! ' : '❌ Resposta correta: ' + q.correta + '. ') + (q.explicacao || '');
        stage.appendChild(exp);
        progEl.textContent = 'Questão ' + (atual + 1) + ' de ' + questoes.length + ' · Acertos: ' + acertos;
        proxBtn.hidden = false;
      };
      opts.appendChild(btn);
    }
    stage.appendChild(opts);
  }

  function lerDaNota() {
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    questoes = nota ? parsearQuestoesTexto(nota.content || '') : [];
    atual = 0; acertos = 0; errosLista = []; respondida = false;
    stEl.textContent = questoes.length
      ? '✓ ' + questoes.length + ' questão(ões) carregada(s) da nota.'
      : 'Nenhuma questão no formato Q:/A)/Gabarito: encontrada na nota atual.';
    render();
  }

  async function gerarComIA() {
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    if (!nota || !String(nota.content || '').trim()) {
      stEl.textContent = '⚠️ Abra uma nota com conteúdo para gerar o simulado.';
      return;
    }
    const qtd = Number(modal.querySelector('#qz-qtd').value) || 5;
    const btn = modal.querySelector('#qz-gerar');
    btn.disabled = true;
    stEl.textContent = '⏳ Gerando ' + qtd + ' questões com a IA...';
    try {
      const prompt = [
        'Crie exatamente ' + qtd + ' questões de múltipla escolha (A, B, C, D) em português baseadas no texto abaixo.',
        'Use EXATAMENTE este formato para cada questão, sem numeração antes de Q: e sem texto extra:',
        '',
        'Q: Pergunta clara aqui?',
        'A) Alternativa A',
        'B) Alternativa B',
        'C) Alternativa C',
        'D) Alternativa D',
        'Gabarito: B',
        'Explicação: Explicação breve em 1 frase.',
        '',
        'TEXTO BASE:',
        String(nota.content).slice(0, 12000),
      ].join('\n');

      const resp = await SEI.askAI(prompt, { system: 'Você é um professor que cria questões objetivas claras e fiéis ao texto.' });
      const parsed = parsearQuestoesTexto(resp);
      if (!parsed.length) throw new Error('A IA não retornou no formato esperado. Tente novamente.');
      questoes = parsed;
      atual = 0; acertos = 0; errosLista = []; respondida = false;
      stEl.textContent = '✓ ' + questoes.length + ' questões geradas!';
      render();
    } catch (e) {
      stEl.textContent = '⚠️ ' + ((e && e.message) || 'Erro ao gerar simulado');
    } finally {
      btn.disabled = false;
    }
  }

  modal.querySelector('#qz-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelector('#qz-ler').onclick = lerDaNota;
  modal.querySelector('#qz-gerar').onclick = gerarComIA;
  proxBtn.onclick = () => { atual += 1; respondida = false; render(); };
  salvarBtn.onclick = async () => {
    if (!questoes.length || typeof SEI.createNote !== 'function') return;
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const tit = 'Simulado — ' + ((nota && nota.title) || new Date().toISOString().slice(0, 10));
    const corpo = '# ' + tit + '\n\n' + formatarQuestoesMarkdown(questoes) + (nota && nota.title ? '\n\n---\nFonte: [[' + nota.title + ']]' : '');
    await SEI.createNote({ title: tit.slice(0, 75), content: corpo, tags: ['simulado', 'estudos'], open: false });
    SEI.notify('📝 Simulado salvo em nova nota!');
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'simulado-quiz',
      icon: '📝',
      label: 'Simulado / Quiz',
      onClick: () => { lerDaNota(); modal.hidden = false; },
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
