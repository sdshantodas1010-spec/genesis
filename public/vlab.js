/* GENESIS 22: Virtual Lab Experiments (#vlabMount / #vlabEmpty) */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function renderLabs(D) {
    const empty = document.getElementById('vlabEmpty');
    const mount = document.getElementById('vlabMount');
    if (!mount) return;
    const labs = Array.isArray(D && D.virtualLabs) ? D.virtualLabs : [];
    if (!labs.length) {
      if (empty) empty.hidden = false;
      mount.innerHTML = '';
      return;
    }
    if (empty) empty.hidden = true;
    mount.innerHTML = `<div class="vl-grid">${labs.map(v => {
      const objs = Array.isArray(v.objectives) ? v.objectives : [];
      const mats = Array.isArray(v.materials) ? v.materials : [];
      return `<article class="vl-card panel">
        <div class="vl-hd">
          ${v.courseCode ? `<span class="vl-code">${esc(v.courseCode)}</span>` : ''}
          <h3>${esc(v.title)}</h3>
        </div>
        <p class="vl-sum">${esc(v.summary)}</p>
        ${objs.length ? `<div class="vl-blk"><b>উদ্দেশ্য (Objectives)</b><ul>${objs.map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>` : ''}
        ${mats.length ? `<div class="vl-blk"><b>উপকরণ (Materials &amp; Reagents)</b><ul>${mats.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>` : ''}
        ${v.protocol ? `<details class="vl-prot"><summary>ধাপে ধাপে প্রোটোকল দেখুন</summary><pre class="vl-pre">${esc(v.protocol)}</pre></details>` : ''}
        ${v.attachmentUrl ? `<div class="frow" style="margin-top:12px"><a class="btn pri sm" href="${esc(v.attachmentUrl)}" target="_blank" rel="noopener">ল্যাব ম্যানুয়াল / লিংক খুলুন →</a></div>` : ''}
      </article>`;
    }).join('')}</div>`;
  }

  window.GEBReady = window.GEBReady || [];
  window.GEBReady.push(renderLabs);
})();
