// @nome: Exportar PDF e Impressão
// @versao: 1.0
// @icone: 🖨️
// @categoria: Utilitários
// @descricao: Formata a nota atual em layout de documento limpo (fonte, margens, cabeçalho e tabelas bem ajustadas) para salvar como PDF, imprimir ou baixar em HTML.

(function () {
  'use strict';

  const MODAL_ID = 'sei-plg-pdf-modal';
  const STYLE_ID = 'sei-plg-pdf-style';

  const antigoModal = document.getElementById(MODAL_ID);
  if (antigoModal) antigoModal.remove();
  const antigoStyle = document.getElementById(STYLE_ID);
  if (antigoStyle) antigoStyle.remove();

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + MODAL_ID + ' .pdf-card { max-width: 520px; width: 96vw; max-height: 92dvh; padding: 14px; gap: 10px; }',
    '.pdf-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }',
    '.pdf-head h3 { margin: 0; font-size: 0.96rem; }',
    '.pdf-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }',
    '.pdf-prev { background: #ffffff; color: #1f2430; border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; max-height: 240px; overflow-y: auto; line-height: 1.55; }',
    '.pdf-prev h1, .pdf-prev h2, .pdf-prev h3 { margin: 0.6em 0 0.35em; color: #111827; }',
    '.pdf-prev table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 0.9em; }',
    '.pdf-prev th, .pdf-prev td { border: 1px solid #d1d5db; padding: 5px 8px; text-align: left; }',
    '.pdf-prev th { background: #f3f4f6; }',
    '.pdf-prev pre { background: #f3f4f6; padding: 8px; border-radius: 6px; overflow-x: auto; }',
    '.pdf-prev blockquote { border-left: 3px solid #f97316; margin: 8px 0; padding: 6px 10px; background: #f9fafb; }'
  ].join('\n');
  document.head.appendChild(st);

  function escapeH(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function mdInlineBasico(txt) {
    return escapeH(txt)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/~~([^~]+)~~/g, '<del>$1</del>')
      .replace(/\[\[([^\]]+)\]\]/g, '<strong>$1</strong>');
  }

  function markdownParaHtmlDocumento(md) {
    // Se o preview do SEI já estiver renderizado na tela, aproveita a árvore fiel (já sanitizada)
    const prevDom = document.querySelector('#editor-wrap .editor-preview-active');
    if (prevDom && prevDom.innerHTML && prevDom.innerHTML.trim()) {
      return prevDom.innerHTML;
    }
    const linhas = String(md || '').split(/\r?\n/);
    const out = [];
    let emCode = false;
    let emLista = false;

    for (const raw of linhas) {
      if (/^\s*```/.test(raw)) {
        if (emLista) { out.push('</ul>'); emLista = false; }
        out.push(emCode ? '</code></pre>' : '<pre><code>');
        emCode = !emCode;
        continue;
      }
      if (emCode) { out.push(escapeH(raw) + '\n'); continue; }

      const t = raw.trim();
      if (!t) {
        if (emLista) { out.push('</ul>'); emLista = false; }
        continue;
      }
      if (/^---+$/.test(t)) {
        if (emLista) { out.push('</ul>'); emLista = false; }
        out.push('<hr />');
        continue;
      }
      const mH = t.match(/^(#{1,4})\s+(.+)$/);
      if (mH) {
        if (emLista) { out.push('</ul>'); emLista = false; }
        const n = mH[1].length;
        out.push('<h' + n + '>' + mdInlineBasico(mH[2]) + '</h' + n + '>');
        continue;
      }
      const mTask = t.match(/^[-*+]\s*\[([ xX]?)\]\s*(.*)$/);
      if (mTask) {
        if (!emLista) { out.push('<ul style="list-style:none; padding-left:4px;">'); emLista = true; }
        const ok = mTask[1].toLowerCase() === 'x';
        out.push('<li>' + (ok ? '☑ ' : '☐ ') + mdInlineBasico(mTask[2]) + '</li>');
        continue;
      }
      const mLi = t.match(/^[-*+]\s+(.+)$/);
      if (mLi) {
        if (!emLista) { out.push('<ul>'); emLista = true; }
        out.push('<li>' + mdInlineBasico(mLi[1]) + '</li>');
        continue;
      }
      if (emLista) { out.push('</ul>'); emLista = false; }
      if (t.startsWith('>')) {
        out.push('<blockquote>' + mdInlineBasico(t.replace(/^>\s*/, '')) + '</blockquote>');
      } else {
        out.push('<p>' + mdInlineBasico(t) + '</p>');
      }
    }
    if (emLista) out.push('</ul>');
    if (emCode) out.push('</code></pre>');
    return out.join('\n');
  }

  const modal = document.createElement('div');
  modal.id = MODAL_ID;
  modal.className = 'modal-bg sei-plg-ui';
  modal.hidden = true;
  modal.innerHTML = [
    '<div class="modal-card pdf-card">',
    '  <div class="pdf-head">',
    '    <h3>🖨️ Exportar PDF / Impressão Limpa</h3>',
    '    <button type="button" class="btn-ui" id="pdf-fechar">✕</button>',
    '  </div>',
    '  <div class="pdf-grid2">',
    '    <div class="field">',
    '      <label for="pdf-fonte">Tipografia</label>',
    '      <select id="pdf-fonte">',
    '        <option value="sans">Moderna (Sem serifa)</option>',
    '        <option value="serif">Clássica (Com serifa)</option>',
    '        <option value="mono">Técnica (Monoespaçada)</option>',
    '      </select>',
    '    </div>',
    '    <div class="field">',
    '      <label for="pdf-tam">Tamanho do texto</label>',
    '      <select id="pdf-tam">',
    '        <option value="11pt">Compacto (11pt)</option>',
    '        <option value="12pt" selected>Padrão (12pt)</option>',
    '        <option value="14pt">Grande (14pt)</option>',
    '      </select>',
    '    </div>',
    '  </div>',
    '  <div class="pdf-grid2">',
    '    <div class="field">',
    '      <label for="pdf-margem">Margens</label>',
    '      <select id="pdf-margem">',
    '        <option value="12mm">Estreitas (12 mm)</option>',
    '        <option value="18mm" selected>Padrão (18 mm)</option>',
    '        <option value="25mm">Amplias (25 mm)</option>',
    '      </select>',
    '    </div>',
    '    <div class="field" style="justify-content:flex-end;">',
    '      <label class="check-row"><input id="pdf-cab" type="checkbox" checked /> Incluir título e data</label>',
    '    </div>',
    '  </div>',
    '  <div id="pdf-prev" class="pdf-prev"></div>',
    '  <div class="modal-foot">',
    '    <button type="button" id="pdf-html" class="btn-sec">⬇ Baixar HTML</button>',
    '    <button type="button" id="pdf-print" class="btn-primary">🖨️ Imprimir / Salvar PDF</button>',
    '  </div>',
    '</div>'
  ].join('');
  document.body.appendChild(modal);

  function obterFontFamily() {
    const v = modal.querySelector('#pdf-fonte').value;
    if (v === 'serif') return 'Georgia, "Times New Roman", serif';
    if (v === 'mono') return 'ui-monospace, Consolas, monospace';
    return 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  }

  function montarDocumentoHtml() {
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const titulo = (nota && nota.title) || 'Nota SEI';
    const corpoHtml = nota ? markdownParaHtmlDocumento(nota.content || '') : '<p>Nenhuma nota aberta.</p>';
    const fonte = obterFontFamily();
    const tam = modal.querySelector('#pdf-tam').value;
    const margem = modal.querySelector('#pdf-margem').value;
    const incluirCab = modal.querySelector('#pdf-cab').checked;
    const dataHoje = new Date().toLocaleDateString('pt-BR');
    const cab = incluirCab
      ? '<header style="border-bottom:2px solid #e5e7eb; padding-bottom:10px; margin-bottom:18px;">' +
          '<h1 style="margin:0; font-size:1.65em; color:#111827;">' + escapeH(titulo) + '</h1>' +
          '<div style="font-size:0.8em; color:#6b7280; margin-top:4px;">Exportado do SEI ' + escapeH(SEI.version || '') + ' em ' + dataHoje + '</div>' +
        '</header>'
      : '';

    return (
      '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8" />' +
      '<title>' + escapeH(titulo) + '</title>' +
      '<style>' +
      '@page { size: A4; margin: ' + margem + '; }' +
      'body { font-family: ' + fonte + '; font-size: ' + tam + '; line-height: 1.6; color: #1f2430; background: #fff; margin: 0; padding: 12px; }' +
      'h1, h2, h3, h4 { color: #111827; page-break-after: avoid; }' +
      'table { width: 100%; border-collapse: collapse; margin: 12px 0; page-break-inside: auto; }' +
      'tr { page-break-inside: avoid; }' +
      'th, td { border: 1px solid #d1d5db; padding: 6px 9px; text-align: left; }' +
      'th { background: #f3f4f6; }' +
      'pre { background: #f3f4f6; padding: 10px; border-radius: 6px; white-space: pre-wrap; word-break: break-word; }' +
      'code { background: #f3f4f6; padding: 1px 4px; border-radius: 4px; }' +
      'blockquote { border-left: 3px solid #f97316; margin: 10px 0; padding: 6px 12px; background: #f9fafb; }' +
      'img { max-width: 100%; height: auto; border-radius: 6px; }' +
      'a { color: #1d4ed8; text-decoration: none; }' +
      'li.sei-task-li { list-style: none; margin-left: -1.1em; }' +
      '</style></head><body>' +
      cab + '<article>' + corpoHtml + '</article>' +
      '</body></html>'
    );
  }

  function atualizarPrevia() {
    const prev = modal.querySelector('#pdf-prev');
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    prev.style.fontFamily = obterFontFamily();
    prev.style.fontSize = modal.querySelector('#pdf-tam').value;
    const titulo = (nota && nota.title) || 'Nota SEI';
    const incluirCab = modal.querySelector('#pdf-cab').checked;
    const corpo = nota ? markdownParaHtmlDocumento(nota.content || '') : '<p>Nenhuma nota aberta.</p>';
    prev.innerHTML = (incluirCab ? '<h2 style="margin-top:0; border-bottom:1px solid #e5e7eb; padding-bottom:6px;">' + escapeH(titulo) + '</h2>' : '') + corpo;
  }

  function imprimirOuSalvarPDF() {
    const html = montarDocumentoHtml();
    try {
      const iframe = document.createElement('iframe');
      iframe.style.cssText = 'position:fixed; right:0; bottom:0; width:0; height:0; border:0;';
      document.body.appendChild(iframe);
      const doc = iframe.contentWindow.document;
      doc.open();
      doc.write(html);
      doc.close();
      setTimeout(() => {
        try {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
        } catch (err) {
          const w = window.open('', '_blank');
          if (w) { w.document.write(html); w.document.close(); w.print(); }
        }
        setTimeout(() => iframe.remove(), 2500);
      }, 250);
    } catch (e) {
      SEI.notify('⚠️ Use "Baixar HTML" se o navegador bloquear a impressão.');
    }
  }

  modal.querySelector('#pdf-fechar').onclick = () => { modal.hidden = true; };
  modal.onclick = (e) => { if (e.target === modal) modal.hidden = true; };
  modal.querySelectorAll('select, input').forEach((el) => el.addEventListener('change', atualizarPrevia));
  modal.querySelector('#pdf-print').onclick = imprimirOuSalvarPDF;
  modal.querySelector('#pdf-html').onclick = () => {
    const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    const slug = String((nota && nota.title) || 'nota-sei').replace(/[^\wÀ-ÿ-]+/g, '-').slice(0, 48);
    const blob = new Blob([montarDocumentoHtml()], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = slug + '.html';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    SEI.notify('⬇ Documento HTML exportado!');
  };

  const onEsc = (e) => { if (e.key === 'Escape' && !modal.hidden) modal.hidden = true; };
  document.addEventListener('keydown', onEsc);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'exportar-pdf-limpo',
      icon: '🖨️',
      label: 'Exportar PDF / Imprimir',
      onClick: () => { atualizarPrevia(); modal.hidden = false; },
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
