(() => {
  const records = Array.isArray(window.PAPER_LIBRARY_DATA) ? window.PAPER_LIBRARY_DATA : [];
  const bibText = window.__REFERENCE_BIB_TEXT__ || '';
  const els = {
    entries: document.querySelector('#statEntries'), tracks: document.querySelector('#statTracks'), tracksSidebar: document.querySelector('#statTracksSidebar'), code: document.querySelector('#statCode'), latest: document.querySelector('#statLatest'),
    trackChips: document.querySelector('#trackChips'), search: document.querySelector('#searchInput'), year: document.querySelector('#yearFilter'), resource: document.querySelector('#resourceFilter'), track: document.querySelector('#trackFilter'), sort: document.querySelector('#sortFilter'), reset: document.querySelector('#resetButton'), clear: document.querySelector('#clearButton'), export: document.querySelector('#exportButton'), list: document.querySelector('#paperList'), empty: document.querySelector('#emptyState'), more: document.querySelector('#showMoreButton'), note: document.querySelector('#filterNote'), allCount: document.querySelector('#allCount'), newCount: document.querySelector('#newCount'), readingCount: document.querySelector('#readingCount'),
  };
  const tracks = [...new Set(records.flatMap(record => record.tracks || []))].sort();
  const years = [...new Set(records.map(record => record.year).filter(Boolean))].sort((a, b) => b - a);
  const newestYear = years[0] || new Date().getFullYear();
  let activeView = 'all';
  let activeTrackChip = 'all';
  const pageSize = 7;
  let visibleCount = pageSize;
  let reading = new Set(JSON.parse(localStorage.getItem('underwater-library-reading') || '[]'));

  const esc = value => String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  const parseBib = key => {
    const match = bibText.match(new RegExp(`@[\\w-]+\\s*\\{\\s*${key.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&')}\\s*,`));
    if (!match) return '';
    const start = match.index;
    let open = bibText.indexOf('{', start), depth = 0, end = open;
    for (; end < bibText.length; end += 1) {
      if (bibText[end] === '{') depth += 1;
      if (bibText[end] === '}' && --depth === 0) { end += 1; break; }
    }
    return bibText.slice(start, end).trim();
  };
  const copyText = async (button, text) => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
      else throw new Error('Clipboard unavailable');
      const old = button.textContent; button.textContent = 'Copied';
      setTimeout(() => { button.textContent = old; }, 1400);
    } catch {
      const area = document.createElement('textarea'); area.value = text; area.style.position = 'fixed'; area.style.opacity = '0';
      document.body.append(area); area.select();
      try { document.execCommand('copy'); button.textContent = 'Copied'; } catch { button.textContent = 'Select text'; }
      area.remove(); setTimeout(() => { button.textContent = 'BibTeX'; }, 1400);
    }
  };
  const saveReading = () => localStorage.setItem('underwater-library-reading', JSON.stringify([...reading]));
  const updateCounts = () => {
    els.allCount.textContent = records.length;
    els.newCount.textContent = records.filter(record => record.year === newestYear).length;
    els.readingCount.textContent = reading.size;
  };
  const makeTrackControls = () => {
    const countForTrack = track => track === 'all' ? records.length : records.filter(record => (record.tracks || []).includes(track)).length;
    const all = document.createElement('button'); all.className = 'track-chip active'; all.type = 'button'; all.dataset.track = 'all'; all.innerHTML = `<span>All research</span><strong>${countForTrack('all')}</strong>`; els.trackChips.append(all);
    tracks.forEach(track => { const button = document.createElement('button'); button.className = 'track-chip'; button.type = 'button'; button.dataset.track = track; button.innerHTML = `<span>${esc(track)}</span><strong>${countForTrack(track)}</strong>`; els.trackChips.append(button); });
    if (els.track) els.track.innerHTML = '<option value="all">Research track</option>' + tracks.map(track => `<option value="${esc(track)}">${esc(track)}</option>`).join('');
    els.trackChips.addEventListener('click', event => { const button = event.target.closest('[data-track]'); if (!button) return; activeTrackChip = button.dataset.track; if (els.track) els.track.value = activeTrackChip; els.trackChips.querySelectorAll('.track-chip').forEach(item => item.classList.toggle('active', item === button)); render(); });
  };
  const makeYears = () => { if (els.year) els.year.innerHTML = '<option value="all">Publication year</option>' + years.map(year => `<option value="${year}">${year}</option>`).join(''); };
  const filtered = () => {
    const query = els.search?.value.trim().toLowerCase() || '', year = els.year?.value || 'all', resource = els.resource?.value || 'all', track = els.track?.value || activeTrackChip;
    let result = records.filter(record => {
      if (activeView === 'new' && record.year !== newestYear) return false;
      if (activeView === 'reading' && !reading.has(record.key)) return false;
      if (year !== 'all' && String(record.year) !== year) return false;
      if (resource === 'code' && !record.code_url) return false;
      if (resource === 'paper' && !record.paper_url) return false;
      if (resource === 'bib' && !parseBib(record.key)) return false;
      if (track !== 'all' && !(record.tracks || []).includes(track)) return false;
      if (query && ![record.title, record.venue, ...(record.tracks || [])].join(' ').toLowerCase().includes(query)) return false;
      return true;
    });
    if (els.sort?.value === 'oldest') result.sort((a, b) => (a.year || 0) - (b.year || 0) || a.title.localeCompare(b.title));
    else if (els.sort?.value === 'title') result.sort((a, b) => a.title.localeCompare(b.title));
    else result.sort((a, b) => (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title));
    return result;
  };
  const render = () => {
    const result = filtered();
    const shown = result.slice(0, visibleCount);
    els.list.innerHTML = shown.map(record => {
      const trackBadges = (record.tracks || []).map(track => `<span class="track-badge">${esc(track)}</span>`).join('');
      const paper = record.paper_url ? `<a class="resource-link" href="${esc(record.paper_url)}" target="_blank" rel="noreferrer">Paper ↗</a>` : '';
      const code = record.code_url ? `<a class="resource-link code" href="${esc(record.code_url)}" target="_blank" rel="noreferrer">Code ↗</a>` : '';
      const saved = reading.has(record.key);
      return `<article class="paper-card"><div><h3>${esc(record.title)}</h3><p class="paper-meta"><strong>${record.year || 'Year unavailable'}</strong>${record.venue ? ` · ${esc(record.venue)}` : ''}</p><div class="track-badges">${trackBadges}</div></div><div class="paper-actions">${paper}${code}<button class="resource-link bib" type="button" data-bib="${esc(record.key)}">BibTeX</button><button class="reading-toggle${saved ? ' saved' : ''}" type="button" data-reading="${esc(record.key)}">${saved ? '✓ Saved to reading list' : '+ Add to reading list'}</button></div></article>`;
    }).join('');
    els.empty.hidden = result.length !== 0;
    els.more.hidden = result.length <= visibleCount;
    els.more.textContent = `Show more papers (${Math.max(0, result.length - visibleCount)} remaining)`;
    els.note.textContent = `${result.length} ${result.length === 1 ? 'entry' : 'entries'} shown`;
    els.list.querySelectorAll('[data-reading]').forEach(button => button.addEventListener('click', () => { const key = button.dataset.reading; if (reading.has(key)) reading.delete(key); else reading.add(key); saveReading(); updateCounts(); render(); }));
    els.list.querySelectorAll('[data-bib]').forEach(button => button.addEventListener('click', () => copyText(button, parseBib(button.dataset.bib))));
  };
  const reset = () => { if (els.search) els.search.value = ''; if (els.year) els.year.value = 'all'; if (els.resource) els.resource.value = 'all'; if (els.track) els.track.value = 'all'; if (els.sort) els.sort.value = 'newest'; activeView = 'all'; activeTrackChip = 'all'; visibleCount = pageSize; document.querySelectorAll('.tab-button').forEach(button => { const active = button.dataset.view === 'all'; button.classList.toggle('active', active); button.setAttribute('aria-selected', String(active)); }); els.trackChips.querySelectorAll('.track-chip').forEach(button => button.classList.toggle('active', button.dataset.track === 'all')); render(); };
  [els.search, els.year, els.resource, els.track, els.sort].filter(Boolean).forEach(control => control.addEventListener(control === els.search ? 'input' : 'change', () => { visibleCount = pageSize; if (control === els.track) { activeTrackChip = control.value; els.trackChips.querySelectorAll('.track-chip').forEach(button => button.classList.toggle('active', button.dataset.track === activeTrackChip)); } render(); }));
  document.querySelectorAll('.tab-button').forEach(button => button.addEventListener('click', () => { activeView = button.dataset.view; visibleCount = pageSize; document.querySelectorAll('.tab-button').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-selected', String(active)); }); render(); }));
  els.more.addEventListener('click', () => { visibleCount += pageSize; render(); }); if (els.reset) els.reset.addEventListener('click', reset); els.clear.addEventListener('click', reset);
  if (els.export) els.export.addEventListener('click', () => { const result = filtered(); const markdown = result.map(record => `- ${record.title} (${record.year || 'n.d.'})${record.venue ? ` — ${record.venue}` : ''}${record.paper_url ? ` [Paper](${record.paper_url})` : ''}${record.code_url ? ` [Code](${record.code_url})` : ''}`).join('\n'); const blob = new Blob([markdown + '\n'], { type: 'text/markdown' }); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = 'underwater-embodied-ai-reading-list.md'; link.click(); URL.revokeObjectURL(url); });
  document.addEventListener('keydown', event => { if (event.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') { event.preventDefault(); els.search.focus(); } });
  els.entries.textContent = records.length; els.tracks.textContent = tracks.length; if (els.tracksSidebar) els.tracksSidebar.textContent = tracks.length; els.code.textContent = records.filter(record => record.code_url).length; els.latest.textContent = newestYear; updateCounts(); makeTrackControls(); makeYears(); render();
})();
