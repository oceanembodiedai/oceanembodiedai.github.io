const bib = document.querySelector('#bibtexText');
const referenceFile = 'assets/reference.bib';
const parseBibEntries = text => {
  const entries = new Map();
  let cursor = 0;
  while (cursor < text.length) {
    const at = text.indexOf('@', cursor);
    if (at < 0) break;
    const head = text.slice(at).match(/^@(\w+)\s*\{\s*([^,\s]+)\s*,/);
    if (!head) { cursor = at + 1; continue; }
    const open = text.indexOf('{', at);
    let depth = 0;
    let end = open;
    for (; end < text.length; end += 1) {
      if (text[end] === '{') depth += 1;
      if (text[end] === '}') {
        depth -= 1;
        if (depth === 0) { end += 1; break; }
      }
    }
    entries.set(head[2], text.slice(at, end).trim());
    cursor = end;
  }
  return entries;
};
const referencePromise = fetch(referenceFile).then(response => {
  if (!response.ok) throw new Error(`Unable to load ${referenceFile}`);
  return response.text();
}).then(text => ({ text, entries: parseBibEntries(text) }));
const copyBibText = async (button, text) => {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Copied';
    button.classList.add('copied');
    setTimeout(() => { button.textContent = button.dataset.defaultLabel || 'Copy'; button.classList.remove('copied'); }, 1800);
  } catch {
    button.textContent = 'Select text';
  }
};
const copy = document.querySelector('#copyBib');
if (bib && copy) {
  copy.dataset.defaultLabel = copy.textContent;
  copy.addEventListener('click', async () => {
    try {
      const { text } = await referencePromise;
      await copyBibText(copy, text);
    } catch {
      copy.textContent = 'Unavailable';
    }
  });
}
document.querySelectorAll('.bib-copy').forEach(button => {
  button.dataset.defaultLabel = button.textContent;
  button.addEventListener('click', async () => {
    try {
      const { entries } = await referencePromise;
      const entry = entries.get(button.dataset.bibKey);
      if (!entry) throw new Error(`BibTeX key not found: ${button.dataset.bibKey}`);
      await copyBibText(button, entry);
    } catch {
      button.textContent = 'Unavailable';
    }
  });
});
document.querySelectorAll('.paper-table').forEach((table, index) => {
  const body = table.tBodies[0];
  if (!body) return;
  const rows = [...body.rows];
  if (rows.length <= 5) return;
  const tableWrap = table.closest('.paper-table-wrap');
  if (!tableWrap) return;
  const tableId = `paper-table-${index + 1}`;
  table.id = tableId;
  rows.slice(5).forEach(row => row.classList.add('paper-row-extra'));
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'button table-toggle';
  toggle.textContent = `Show all ${rows.length}`;
  toggle.setAttribute('aria-controls', tableId);
  toggle.setAttribute('aria-expanded', 'false');
  toggle.addEventListener('click', () => {
    const expanded = tableWrap.classList.toggle('is-expanded');
    toggle.textContent = expanded ? 'Show fewer' : `Show all ${rows.length}`;
    toggle.setAttribute('aria-expanded', String(expanded));
  });
  tableWrap.append(toggle);
});
document.querySelectorAll('.overview-video').forEach(container => {
  const video = container.querySelector('video');
  const playButton = container.querySelector('.video-play-button');
  if (!video || !playButton) return;
  const syncPlayButton = () => {
    container.classList.toggle('is-playing', !video.paused && !video.ended);
  };
  playButton.addEventListener('click', () => {
    if (video.paused || video.ended) video.play();
    else video.pause();
  });
  ['play', 'pause', 'ended'].forEach(eventName => video.addEventListener(eventName, syncPlayButton));
  syncPlayButton();
});
const links = [...document.querySelectorAll('.section-nav a')];
const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-25% 0px -65% 0px' });
sections.forEach(section => observer.observe(section));
