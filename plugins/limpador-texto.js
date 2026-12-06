// @nome: Limpador de Texto
// @versao: 1.0
// @icone: 🧹
// @categoria: Utilitários
// @descricao: Corrige quebras de linha de PDFs, remove espaços/linhas duplicadas, converte maiúsculas/minúsculas, extrai links/e-mails/telefones e aplica direto na nota aberta.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-limp-modal';
  const STYLE_ID = 'sei-plg-limp-style';

  ['#' + MODAL_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .lmp-card { max-width: 580px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 9px; display: flex; flex-direction: column; overflow: hidden; }',
    '#' + MODAL_ID + ' .lmp-card > * { flex-shrink: 0; }',
    '.lmp-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.lmp-head h3 { margin: 0; font-size: 0.96rem; }',
    '.lmp-acts { display: flex; gap: 5px; flex-wrap: wrap; }',
    '.lmp-ta { flex: 1 1 auto; width: 100%; min-height: 170px; padding: 9px 10px; border-radius: 9px; border: 1px solid var(--border); background: var(--bg); color: var(--text); font-family: ui-monospace, Consolas, monospace; font-size: 0.82rem; line-height: 1.48; resize: vertical; }',
    '.lmp-stats { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; font-size: 0.74rem; color: var(--muted); }',
    '.lmp-foot { display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: center; border-top: 1px solid var(--border); padding-top: 8px; }'
  ].join('\n');
  document.head.appendChild(st);

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card lmp-card">',
    '  <div class="lmp-head">',
    '    <h3>🧹 Limpador e Formatador de Texto</h3>',
    '    <button type="button" class="btn-ui" id="lmp-fechar">✕</button>',
    '  </div>',
    '  <div class="lmp-acts">',
    '    <button type="button" class="chip" id="lmp-carregar">📥 Puxar da nota atual</button>',
    '    <button type="button" class="chip" id="lmp-desfazer" disabled>↩ Desfazer</button>',
    '    <button type="button" class="chip" id="lmp-limpar">🗑 Limpar</button>',
    '  </div>',
    '  <textarea id="lmp-txt" class="lmp-ta" placeholder="Cole aqui um texto de PDF, e-mail ou puxe o texto da nota aberta..."></textarea>',
    '  <div class="lmp-stats"><span id="lmp-cont">0 caracteres · 0 palavras · 0 linhas</span><span id="lmp-msg"></span></div>',
    '  <div class="lmp-acts">',
    '    <button type="button" class="btn-sec" data-op="pdf">📄 Corrigir PDF</button>',
    '    <button type="button" class="btn-sec" data-op="espacos">✨ Espaços extras</button>',
    '    <button type="button" class="btn-sec" data-op="vazias">↕ Linhas vazias</button>',
    '    <button type="button" class="btn-sec" data-op="dedup">🔁 Sem duplicadas</button>',
    '    <button type="button" class="btn-sec" data-op="ordenar">🔤 Ordenar A–Z</button>',
    '    <button type="button" class="btn-sec" data-op="frase">Aa Frase</button>',
    '    <button type="button" class="btn-sec" data-op="maiusc">AA MAIÚSC.</button>',
    '    <button type="button" class="btn-sec" data-op="minusc">aa minúsc.</button>',
    '    <button type="button" class="btn-sec" data-op="acentos">á→a Sem acentos</button>',
    '    <button type="button" class="btn-sec" data-op="links">🔗 Extrair links/contatos</button>',
    '  </div>',
    '  <div class="lmp-foot">',
    '    <button type="button" id="lmp-copiar" class="btn-sec">📋 Copiar</button>',
    '    <div style="display:flex; gap:6px; flex-wrap:wrap;">',
    '      <button type="button" id="lmp-inserir" class="btn-sec">＋ Inserir na nota</button>',
    '      <button type="button" id="lmp-substituir" class="btn-primary">💾 Substituir nota atual</button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  const ta = modal.querySelector('#lmp-txt');
  const contEl = modal.querySelector('#lmp-cont');
  const msgEl = modal.querySelector('#lmp-msg');
  const btnDesf = modal.querySelector('#lmp-desfazer');
  let historico = [];

  function atualizarContadores(aviso) {
    const v = ta.value;
    const palavras = v.trim() ? v.trim().split(/\s+/).length : 0;
    const linhas = v ? v.split(/\r?\n/).length : 0;
    contEl.textContent = v.length + ' caracteres · ' + palavras + ' palavras · ' + linhas + ' linhas';
    btnDesf.disabled = !historico.length;
    if (typeof aviso === 'string') msgEl.textContent = aviso;
  }

  function aplicarTransformacao(op) {
    const orig = ta.value;
    if (!orig) return;
    historico.push(orig);
    if (historico.length > 20) historico.shift();

    let out = orig;
    let info = 'Transformação aplicada';
    if (op === 'pdf') {
      out = orig
        .replace(/\r\n?/g, '\n')
        .replace(/([a-zA-ZÀ-ÿ])-\n([a-zA-ZÀ-ÿ])/g, '$1$2')
        .replace(/\n{2,}/g, '\u0000')
        .replace(/[ \t]*\n[ \t]*/g, ' ')
        .replace(/\u0000/g, '\n\n')
        .replace(/[ \t]{2,}/g, ' ')
        .trim();
      info = 'Quebras de PDF corrigidas';
    } else if (op === 'espacos') {
      out = orig.split(/\r?\n/).map((l) => l.replace(/[ \t]+/g, ' ').trim()).join('\n');
      info = 'Espaços extras removidos';
    } else if (op === 'vazias') {
      out = orig.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+|\n+$/g, '');
      info = 'Linhas vazias excessivas removidas';
    } else if (op === 'dedup') {
      const vistos = new Set();
      out = orig.split(/\r?\n/).filter((l) => {
        const k = l.trim();
        if (!k) return true;
        if (vistos.has(k)) return false;
        vistos.add(k);
        return true;
      }).join('\n');
      info = 'Linhas duplicadas removidas';
    } else if (op === 'ordenar') {
      out = orig.split(/\r?\n/).filter((l) => l.trim()).sort((a, b) => a.localeCompare(b, 'pt-BR')).join('\n');
      info = 'Linhas ordenadas A–Z';
    } else if (op === 'frase') {
      out = orig.toLowerCase().replace(/(^\s*|[.!?]\s+|\n\s*)([a-zà-ÿ])/g, (m, p1, p2) => p1 + p2.toUpperCase());
      info = 'Convertido para estilo frase';
    } else if (op === 'maiusc') {
      out = orig.toUpperCase();
      info = 'Convertido para MAIÚSCULAS';
    } else if (op === 'minusc') {
      out = orig.toLowerCase();
      info = 'Convertido para minúsculas';
    } else if (op === 'acentos') {
      out = orig.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      info = 'Acentos removidos';
    } else if (op === 'links') {
      const urls = Array.from(new Set(orig.match(/https?:\/\/[^\s)>"']+/gi) || []));
      const emails = Array.from(new Set(orig.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || []));
      const tels = Array.from(new Set(orig.match(/(?:\+?\d{1,3}\s?)?(?:\(?\d{2}\)?\s?)?\d{4,5}-?\d{4}/g) || []));
      const blocos = [];
      if (urls.length) blocos.push('### 🔗 Links (' + urls.length + ')\n' + urls.map((u) => '- ' + u).join('\n'));
      if (emails.length) blocos.push('### ✉️ E-mails (' + emails.length + ')\n' + emails.map((e) => '- ' + e).join('\n'));
      if (tels.length) blocos.push('### 📞 Telefones (' + tels.length + ')\n' + tels.map((t) => '- ' + t).join('\n'));
      if (!blocos.length) {
        historico.pop();
        atualizarContadores('Nenhum link, e-mail ou telefone encontrado.');
        return;
      }
      out = blocos.join('\n\n');
      info = 'Extraídos ' + (urls.length + emails.length + tels.length) + ' item(ns)';
    }
    ta.value = out;
    atualizarContadores('✓ ' + info);
  }

  ta.addEventListener('input', () => atualizarContadores(''));
  modal.querySelector('#lmp-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelector('#lmp-carregar').onclick = () => {
    const n = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    if (!n) { atualizarContadores('Nenhuma nota aberta.'); return; }
    historico.push(ta.value);
    ta.value = n.content || '';
    atualizarContadores('📥 Carregado de "' + (n.title || 'Nota') + '"');
  };
  btnDesf.onclick = () => {
    if (!historico.length) return;
    ta.value = historico.pop();
    atualizarContadores('↩ Desfeito');
  };
  modal.querySelector('#lmp-limpar').onclick = () => {
    if (ta.value) historico.push(ta.value);
    ta.value = '';
    atualizarContadores('Campo limpo');
  };
  modal.querySelectorAll('[data-op]').forEach((b) => {
    b.onclick = () => aplicarTransformacao(b.dataset.op);
  });
  modal.querySelector('#lmp-copiar').onclick = async () => {
    if (!ta.value) return;
    try {
      await navigator.clipboard.writeText(ta.value);
      atualizarContadores('📋 Copiado!');
    } catch (e) {
      ta.select();
      atualizarContadores('Selecione e copie manualmente.');
    }
  };
  modal.querySelector('#lmp-inserir').onclick = () => {
    if (!ta.value.trim()) return;
    if (typeof SEI.insertInNote === 'function') {
      SEI.insertInNote(ta.value);
      modal.hidden = true;
    }
  };
  modal.querySelector('#lmp-substituir').onclick = async () => {
    const n = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    if (!n || typeof SEI.updateNote !== 'function') {
      atualizarContadores('Abra uma nota primeiro.');
      return;
    }
    await SEI.updateNote(n.id, { content: ta.value });
    modal.hidden = true;
    if (typeof SEI.notify === 'function') SEI.notify('🧹 Nota "' + (n.title || 'Nota') + '" atualizada (versão anterior salva no histórico)');
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'limpador-texto',
      icon: '🧹',
      label: 'Limpador de Texto',
      onClick: () => {
        if (!ta.value) {
          const n = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
          if (n && n.content) ta.value = n.content;
        }
        atualizarContadores('');
        modal.hidden = false;
      },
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
