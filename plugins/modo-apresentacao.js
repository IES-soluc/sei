// @nome: Modo Apresentação (Slides)
// @versao: 1.0
// @icone: 📽️
// @categoria: Visualização
// @descricao: Transforma qualquer nota Markdown (separada por --- ou títulos ##) em apresentação de slides em tela cheia 100% offline, com navegação por teclado/toque, cronômetro de fala, visão geral em grade e ajuste de fonte.
// @permissoes: notas=atual, acervo=bloqueado, workspace=bloqueado, ia=off, busca=bloqueada, armazenamento=off

(function () {
  'use strict';

  const OVERLAY_ID = 'sei-plg-slides-overlay';
  const STYLE_ID = 'sei-plg-slides-style';
  const TOOL_ID = 'modo-apresentacao';

  ['#' + OVERLAY_ID, '#' + STYLE_ID].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.remove();
  });

  const st = document.createElement('style');
  st.id = STYLE_ID;
  st.textContent = [
    '#' + OVERLAY_ID + ' { position: fixed; inset: 0; z-index: 82; background: var(--bg); color: var(--text); display: flex; flex-direction: column; overflow: hidden; }',
    '#' + OVERLAY_ID + '[hidden] { display: none !important; }',
    '#' + OVERLAY_ID + '.sl-dark { background: #0d0e15; color: #f1f5f9; }',
    '#' + OVERLAY_ID + '.sl-dark .sl-bar, #' + OVERLAY_ID + '.sl-dark .sl-foot { background: #151724; border-color: #26293d; }',
    '#' + OVERLAY_ID + '.sl-dark .sl-slide { background: #131522; border-color: #26293d; color: #f1f5f9; }',
    '#' + OVERLAY_ID + '.sl-light { background: #f8fafc; color: #0f172a; }',
    '#' + OVERLAY_ID + '.sl-light .sl-bar, #' + OVERLAY_ID + '.sl-light .sl-foot { background: #ffffff; border-color: #e2e8f0; }',
    '#' + OVERLAY_ID + '.sl-light .sl-slide { background: #ffffff; border-color: #e2e8f0; color: #0f172a; }',
    '.sl-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; background: var(--panel); border-bottom: 1px solid var(--border); flex-shrink: 0; flex-wrap: wrap; }',
    '.sl-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }',
    '.sl-title { font-weight: 700; font-size: 0.9rem; max-width: 240px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
    '.sl-timer { font-family: ui-monospace, Consolas, monospace; font-size: 0.82rem; font-weight: 700; padding: 4px 8px; border-radius: 7px; border: 1px solid var(--border); background: var(--bg); cursor: pointer; color: var(--accent); }',
    '.sl-sel { padding: 5px 7px; border-radius: 7px; border: 1px solid var(--border); background: var(--bg); color: inherit; font-size: 0.77rem; }',
    '.sl-stage { flex: 1 1 auto; min-height: 0; display: flex; align-items: center; justify-content: center; padding: 18px; overflow-y: auto; position: relative; }',
    '.sl-slide { width: 100%; max-width: 960px; min-height: min(520px, 70dvh); max-height: 100%; overflow-y: auto; background: var(--panel); border: 1px solid var(--border); border-radius: 16px; box-shadow: var(--shadow); padding: clamp(22px, 4vw, 48px); display: flex; flex-direction: column; justify-content: center; gap: 12px; line-height: 1.55; }',
    '.sl-slide h1 { margin: 0 0 8px; font-size: 2em; line-height: 1.2; color: var(--accent); }',
    '.sl-slide h2 { margin: 0 0 6px; font-size: 1.55em; line-height: 1.25; color: var(--accent); }',
    '.sl-slide h3 { margin: 0 0 4px; font-size: 1.25em; }',
    '.sl-slide p { margin: 0; }',
    '.sl-slide ul, .sl-slide ol { margin: 0; padding-left: 1.35em; display: flex; flex-direction: column; gap: 6px; }',
    '.sl-slide blockquote { margin: 4px 0; padding: 10px 14px; border-left: 4px solid var(--accent); background: var(--hover); border-radius: 0 10px 10px 0; font-style: italic; }',
    '.sl-slide pre { margin: 4px 0; padding: 12px; border-radius: 10px; background: rgba(128,128,128,0.14); overflow-x: auto; font-family: ui-monospace, Consolas, monospace; font-size: 0.8em; }',
    '.sl-slide code { padding: 1px 5px; border-radius: 5px; background: rgba(128,128,128,0.16); font-family: ui-monospace, Consolas, monospace; font-size: 0.88em; }',
    '.sl-slide pre code { padding: 0; background: none; }',
    '.sl-slide table { width: 100%; border-collapse: collapse; font-size: 0.85em; }',
    '.sl-slide th, .sl-slide td { border: 1px solid var(--border); padding: 7px 10px; text-align: left; }',
    '.sl-slide th { background: var(--hover); }',
    '.sl-grid { width: 100%; max-width: 1040px; align-self: flex-start; display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; }',
    '.sl-thumb { text-align: left; border: 1.5px solid var(--border); border-radius: 11px; background: var(--panel); color: inherit; padding: 12px; cursor: pointer; display: flex; flex-direction: column; gap: 6px; min-height: 120px; }',
    '.sl-thumb:hover, .sl-thumb.ativo { border-color: var(--accent); background: var(--hover); }',
    '.sl-thumb-num { font-size: 0.7rem; font-weight: 700; color: var(--accent); }',
    '.sl-thumb-tit { font-size: 0.86rem; font-weight: 700; line-height: 1.3; }',
    '.sl-thumb-pre { font-size: 0.73rem; color: var(--muted); line-height: 1.35; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; }',
    '.sl-prog-bg { height: 4px; background: var(--bg-soft); flex-shrink: 0; }',
    '.sl-prog-fill { height: 100%; background: var(--accent); width: 0%; transition: width 0.2s; }',
    '.sl-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 14px calc(8px + var(--safe-bottom)); background: var(--panel); border-top: 1px solid var(--border); flex-shrink: 0; }',
    '.sl-counter { font-family: ui-monospace, Consolas, monospace; font-size: 0.84rem; font-weight: 700; }',
    '@media (max-width: 600px) { .sl-stage { padding: 10px; } .sl-title { max-width: 140px; } }'
  ].join('\n');
  document.head.appendChild(st);

  // ---------- Helpers ----------
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderInline(txt) {
    let s = esc(txt);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>');
    s = s.replace(/~~([^~]+)~~/g, '<del>$1</del>');
    s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    s = s.replace(/\[\[([^\[\]]+?)\]\]/g, '<strong style="color:var(--accent);">$1</strong>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">$1</a>');
    return s;
  }

  function markdownSlideParaHtml(md) {
    const linhas = String(md || '').replace(/\r\n/g, '\n').split('\n');
    const html = [];
    let i = 0;

    while (i < linhas.length) {
      const l = linhas[i];
      const tr = l.trim();
      if (!tr) { i++; continue; }

      if (/^```/.test(tr)) {
        const codeLines = [];
        i++;
        while (i < linhas.length && !/^```/.test(linhas[i].trim())) {
          codeLines.push(linhas[i]);
          i++;
        }
        i++;
        html.push('<pre><code>' + esc(codeLines.join('\n')) + '</code></pre>');
        continue;
      }

      const mH = tr.match(/^(#{1,3})\s+(.+)$/);
      if (mH) {
        const lvl = mH[1].length;
        html.push('<h' + lvl + '>' + renderInline(mH[2]) + '</h' + lvl + '>');
        i++;
        continue;
      }

      if (tr.startsWith('>')) {
        const qLines = [];
        while (i < linhas.length && linhas[i].trim().startsWith('>')) {
          qLines.push(linhas[i].trim().replace(/^>\s?/, ''));
          i++;
        }
        html.push('<blockquote>' + qLines.map(renderInline).join('<br />') + '</blockquote>');
        continue;
      }

      if (tr.startsWith('|') && tr.endsWith('|') && tr.length > 2) {
        const tRows = [];
        while (i < linhas.length && linhas[i].trim().startsWith('|') && linhas[i].trim().endsWith('|')) {
          const cells = linhas[i].trim().slice(1, -1).split('|').map((c) => c.trim());
          if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) tRows.push(cells);
          i++;
        }
        if (tRows.length) {
          let tHtml = '<table><thead><tr>' + tRows[0].map((c) => '<th>' + renderInline(c) + '</th>').join('') + '</tr></thead><tbody>';
          for (let r = 1; r < tRows.length; r++) {
            tHtml += '<tr>' + tRows[r].map((c) => '<td>' + renderInline(c) + '</td>').join('') + '</tr>';
          }
          html.push(tHtml + '</tbody></table>');
        }
        continue;
      }

      if (/^[-*+]\s+/.test(tr)) {
        const items = [];
        while (i < linhas.length && /^\s*[-*+]\s+/.test(linhas[i])) {
          let txt = linhas[i].trim().replace(/^[-*+]\s+/, '');
          const mChk = txt.match(/^\[([ xX])\]\s*(.*)$/);
          if (mChk) {
            txt = (mChk[1].toLowerCase() === 'x' ? '✅ ' : '☐ ') + mChk[2];
          }
          items.push('<li>' + renderInline(txt) + '</li>');
          i++;
        }
        html.push('<ul>' + items.join('') + '</ul>');
        continue;
      }

      if (/^\d+\.\s+/.test(tr)) {
        const items = [];
        while (i < linhas.length && /^\s*\d+\.\s+/.test(linhas[i])) {
          items.push('<li>' + renderInline(linhas[i].trim().replace(/^\d+\.\s+/, '')) + '</li>');
          i++;
        }
        html.push('<ol>' + items.join('') + '</ol>');
        continue;
      }

      const pLines = [];
      while (i < linhas.length) {
        const cur = linhas[i].trim();
        if (!cur || /^(?:```|#{1,3}\s|>|\||[-*+]\s|\d+\.\s)/.test(cur)) break;
        pLines.push(cur);
        i++;
      }
      html.push('<p>' + pLines.map(renderInline).join('<br />') + '</p>');
    }
    return html.join('');
  }

  function fatiarSlides(tituloNota, conteudo, modoCorte) {
    const linhas = String(conteudo || '').replace(/\r\n/g, '\n').split('\n');
    const porHr = [];
    let buf = [];
    let emCodigo = false;

    for (const l of linhas) {
      if (/^\s*```/.test(l)) emCodigo = !emCodigo;
      if (!emCodigo && /^\s*---\s*$/.test(l)) {
        if (buf.join('\n').trim()) porHr.push(buf.join('\n').trim());
        buf = [];
      } else {
        buf.push(l);
      }
    }
    if (buf.join('\n').trim()) porHr.push(buf.join('\n').trim());

    const fatiarPorTitulos = () => {
      const res = [];
      let cur = [];
      let inCode = false;
      for (const l of linhas) {
        if (/^\s*```/.test(l)) inCode = !inCode;
        if (!inCode && /^\s*#{1,2}\s+/.test(l) && cur.join('\n').trim()) {
          res.push(cur.join('\n').trim());
          cur = [l];
        } else {
          cur.push(l);
        }
      }
      if (cur.join('\n').trim()) res.push(cur.join('\n').trim());
      return res;
    };

    let blocos = [];
    if (modoCorte === 'hr') blocos = porHr;
    else if (modoCorte === 'h2') blocos = fatiarPorTitulos();
    else blocos = porHr.length > 1 ? porHr : fatiarPorTitulos();

    if (!blocos.length) blocos = ['# ' + (tituloNota || 'Apresentação') + '\n\n*(Nota vazia)*'];
    return blocos.map((b, idx) => {
      const mTit = b.match(/^\s*#{1,3}\s+(.+)$/m);
      const resumo = b.replace(/^\s*#{1,3}\s+.+$/m, '').replace(/[#*_`>-]/g, '').trim();
      return {
        idx,
        titulo: mTit ? mTit[1].trim() : ('Slide ' + (idx + 1)),
        preview: resumo.slice(0, 120),
        md: b,
      };
    });
  }

  // ---------- Estado ----------
  let slides = [];
  let slideIdx = 0;
  let modoCorte = 'auto';
  let modoGrade = false;
  let temaSlide = 'auto';
  let escalaFonte = 115;
  let notaTituloAtual = '';
  let notaConteudoAtual = '';

  let segFala = 0;
  let timerFala = null;

  function fmtTempo(s) {
    const m = Math.floor(s / 60), r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function pararTimerFala() {
    if (timerFala) { clearInterval(timerFala); timerFala = null; }
  }

  // ---------- Overlay ----------
  const overlay = document.createElement('div');
  overlay.id = OVERLAY_ID;
  overlay.className = 'sei-plg-ui';
  overlay.hidden = true;
  overlay.innerHTML =
    '<div class="sl-bar">' +
      '<div class="sl-row">' +
        '<span class="sl-title" id="sl-nota-tit">📽️ Apresentação</span>' +
        '<select id="sl-split" class="sl-sel" title="Regra de divisão dos slides">' +
          '<option value="auto">Corte: Auto (--- ou ##)</option>' +
          '<option value="hr">Corte: Somente ---</option>' +
          '<option value="h2">Corte: Por títulos # / ##</option>' +
        '</select>' +
        '<select id="sl-tema" class="sl-sel" title="Tema dos slides">' +
          '<option value="auto">Tema: SEI</option>' +
          '<option value="dark">Tema: Escuro</option>' +
          '<option value="light">Tema: Claro</option>' +
        '</select>' +
      '</div>' +
      '<div class="sl-row">' +
        '<button type="button" id="sl-timer" class="sl-timer" title="Clique para iniciar/pausar cronômetro · Duplo clique zera">⏱ 00:00</button>' +
        '<button type="button" id="sl-fmenos" class="btn-sec" title="Diminuir fonte">A−</button>' +
        '<button type="button" id="sl-fmais" class="btn-sec" title="Aumentar fonte">A+</button>' +
        '<button type="button" id="sl-grade" class="btn-sec" title="Visão geral em grade (G)">▦ Grade</button>' +
        '<button type="button" id="sl-full" class="btn-sec" title="Tela cheia (F)">⛶</button>' +
        '<button type="button" id="sl-fechar" class="btn-ui" title="Sair (Esc)">✕</button>' +
      '</div>' +
    '</div>' +
    '<div class="sl-prog-bg"><div class="sl-prog-fill" id="sl-prog"></div></div>' +
    '<div class="sl-stage" id="sl-stage"></div>' +
    '<div class="sl-foot">' +
      '<button type="button" id="sl-prev" class="btn-sec">◀ Anterior</button>' +
      '<span class="sl-counter" id="sl-counter">1 / 1</span>' +
      '<button type="button" id="sl-next" class="btn-primary">Próximo ▶</button>' +
    '</div>';
  document.body.appendChild(overlay);

  const stageEl = overlay.querySelector('#sl-stage');
  const progEl = overlay.querySelector('#sl-prog');
  const counterEl = overlay.querySelector('#sl-counter');
  const timerBtn = overlay.querySelector('#sl-timer');

  function atualizarTimerUI() {
    timerBtn.textContent = (timerFala ? '⏸ ' : '⏱ ') + fmtTempo(segFala);
  }

  function renderSlide() {
    overlay.classList.toggle('sl-dark', temaSlide === 'dark');
    overlay.classList.toggle('sl-light', temaSlide === 'light');
    overlay.querySelector('#sl-grade').classList.toggle('ativo', modoGrade);

    if (!slides.length) return;
    if (slideIdx < 0) slideIdx = 0;
    if (slideIdx >= slides.length) slideIdx = slides.length - 1;

    const pct = Math.round(((slideIdx + 1) / slides.length) * 100);
    progEl.style.width = pct + '%';
    counterEl.textContent = (slideIdx + 1) + ' / ' + slides.length;
    overlay.querySelector('#sl-prev').disabled = slideIdx === 0;
    overlay.querySelector('#sl-next').disabled = slideIdx >= slides.length - 1;

    stageEl.innerHTML = '';
    if (modoGrade) {
      const grid = document.createElement('div');
      grid.className = 'sl-grid';
      slides.forEach((sl, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sl-thumb' + (i === slideIdx ? ' ativo' : '');
        b.innerHTML =
          '<span class="sl-thumb-num">SLIDE ' + (i + 1) + '</span>' +
          '<span class="sl-thumb-tit">' + esc(sl.titulo) + '</span>' +
          '<span class="sl-thumb-pre">' + esc(sl.preview || '—') + '</span>';
        b.onclick = () => { slideIdx = i; modoGrade = false; renderSlide(); };
        grid.appendChild(b);
      });
      stageEl.appendChild(grid);
    } else {
      const card = document.createElement('article');
      card.className = 'sl-slide';
      card.style.fontSize = escalaFonte + '%';
      card.innerHTML = markdownSlideParaHtml(slides[slideIdx].md);
      stageEl.appendChild(card);
    }
  }

  function fecharApresentacao() {
    pararTimerFala();
    if (document.fullscreenElement) {
      try { document.exitFullscreen().catch(() => {}); } catch (e) {}
    }
    overlay.hidden = true;
  }

  function alternarFullscreen() {
    try {
      if (!document.fullscreenElement && overlay.requestFullscreen) overlay.requestFullscreen().catch(() => {});
      else if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    } catch (e) {}
  }

  function abrirApresentacao() {
    const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
    if (perms && perms.notas === 'bloqueado') {
      SEI.notify('🔒 Libere Notas = "Só nota aberta" no botão 🔒 deste plugin.');
      return;
    }
    const n = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
    if (!n) { SEI.notify('⚠️ Abra uma nota primeiro.'); return; }
    notaTituloAtual = n.title || 'Apresentação';
    notaConteudoAtual = n.content || '';
    slides = fatiarSlides(notaTituloAtual, notaConteudoAtual, modoCorte);
    slideIdx = 0;
    modoGrade = false;
    segFala = 0;
    pararTimerFala();
    atualizarTimerUI();
    overlay.querySelector('#sl-nota-tit').textContent = '📽️ ' + notaTituloAtual;
    overlay.hidden = false;
    renderSlide();
  }

  // ---------- Eventos ----------
  overlay.querySelector('#sl-fechar').onclick = fecharApresentacao;
  overlay.querySelector('#sl-prev').onclick = () => { if (slideIdx > 0) { slideIdx--; modoGrade = false; renderSlide(); } };
  overlay.querySelector('#sl-next').onclick = () => { if (slideIdx < slides.length - 1) { slideIdx++; modoGrade = false; renderSlide(); } };
  overlay.querySelector('#sl-grade').onclick = () => { modoGrade = !modoGrade; renderSlide(); };
  overlay.querySelector('#sl-full').onclick = alternarFullscreen;
  overlay.querySelector('#sl-fmenos').onclick = () => { escalaFonte = Math.max(80, escalaFonte - 10); renderSlide(); };
  overlay.querySelector('#sl-fmais').onclick = () => { escalaFonte = Math.min(180, escalaFonte + 10); renderSlide(); };
  overlay.querySelector('#sl-tema').onchange = (e) => { temaSlide = e.target.value; renderSlide(); };
  overlay.querySelector('#sl-split').onchange = (e) => {
    modoCorte = e.target.value;
    slides = fatiarSlides(notaTituloAtual, notaConteudoAtual, modoCorte);
    slideIdx = Math.min(slideIdx, Math.max(0, slides.length - 1));
    renderSlide();
  };

  timerBtn.onclick = () => {
    if (timerFala) { pararTimerFala(); }
    else { timerFala = setInterval(() => { segFala++; atualizarTimerUI(); }, 1000); }
    atualizarTimerUI();
  };
  timerBtn.ondblclick = () => { pararTimerFala(); segFala = 0; atualizarTimerUI(); };

  let touchX = 0, touchY = 0;
  stageEl.addEventListener('touchstart', (e) => {
    if (!e.touches || !e.touches[0]) return;
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });
  stageEl.addEventListener('touchend', (e) => {
    if (modoGrade || !e.changedTouches || !e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && slideIdx < slides.length - 1) { slideIdx++; renderSlide(); }
      else if (dx > 0 && slideIdx > 0) { slideIdx--; renderSlide(); }
    }
  }, { passive: true });

  const onKeyDown = (e) => {
    if (overlay.hidden) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'Escape') { e.preventDefault(); fecharApresentacao(); }
    else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      if (slideIdx < slides.length - 1) { slideIdx++; modoGrade = false; renderSlide(); }
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      if (slideIdx > 0) { slideIdx--; modoGrade = false; renderSlide(); }
    } else if (e.key === 'Home') { slideIdx = 0; modoGrade = false; renderSlide(); }
    else if (e.key === 'End') { slideIdx = slides.length - 1; modoGrade = false; renderSlide(); }
    else if (e.key.toLowerCase() === 'g') { modoGrade = !modoGrade; renderSlide(); }
    else if (e.key.toLowerCase() === 'f') { alternarFullscreen(); }
  };
  document.addEventListener('keydown', onKeyDown);

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: TOOL_ID,
      icon: '📽️',
      label: 'Apresentar Slides',
      title: 'Abrir nota atual em Modo Apresentação (Slides offline)',
      onClick: abrirApresentacao,
    });
  }

  if (typeof SEI.onCleanup === 'function') {
    SEI.onCleanup(() => {
      pararTimerFala();
      document.removeEventListener('keydown', onKeyDown);
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (st.parentNode) st.parentNode.removeChild(st);
    });
  }
})();
