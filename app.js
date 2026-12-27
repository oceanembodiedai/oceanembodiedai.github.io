const bib = document.querySelector('#bibtexText');
const copy = document.querySelector('#copyBib');
if (bib && copy) copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(bib.textContent);
    copy.textContent = 'Copied';
    copy.classList.add('copied');
    setTimeout(() => { copy.textContent = 'Copy'; copy.classList.remove('copied'); }, 1800);
  } catch {
    copy.textContent = 'Select text';
  }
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
