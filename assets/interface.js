const routeSelect = document.querySelector('[data-route-select]');
if (routeSelect) {
  routeSelect.addEventListener('change', () => location.assign(routeSelect.value));
}

const printButton = document.querySelector('[data-print]');
if (printButton) printButton.addEventListener('click', () => window.print());

const copy = document.querySelector('[data-copy]');
if (copy && ['http:', 'https:'].includes(location.protocol)) {
  const status = document.querySelector('[data-copy-status]');
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const url = new URL(copy.dataset.copy, location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = 'Ссылка скопирована.';
    } catch {
      status.textContent = url;
    }
  });
}

const sections = [...document.querySelectorAll('[data-stimulus]')];
const previous = document.querySelector('[data-previous]');
const next = document.querySelector('[data-next]');
if (sections.length > 1 && previous && next) {
  const progress = document.querySelector('[data-progress]');
  let current = 0;
  function show(index) {
    if (index < 0 || index >= sections.length) return;
    for (const media of sections[current].querySelectorAll('audio, video')) {
      media.pause();
    }
    sections[current].hidden = true;
    current = index;
    sections[current].hidden = false;
    progress.textContent = `Материал ${current + 1} из ${sections.length}`;
    previous.disabled = current === 0;
    next.disabled = current === sections.length - 1;
    window.scrollTo(0, 0);
    if (document.activeElement?.disabled) progress.focus();
  }
  progress.tabIndex = -1;
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
}

const indexLinks = [...document.querySelectorAll('.rail nav a')];
if (indexLinks.length && 'IntersectionObserver' in window) {
  const byTarget = new Map(indexLinks.map(link => [document.getElementById(link.hash.slice(1)), link]));
  const observer = new IntersectionObserver(entries => {
    const current = entries.find(entry => entry.isIntersecting);
    if (!current) return;
    for (const link of indexLinks) link.removeAttribute('aria-current');
    byTarget.get(current.target)?.setAttribute('aria-current', 'location');
  }, {rootMargin: '0px 0px -65% 0px'});
  for (const target of byTarget.keys()) {
    if (target) observer.observe(target);
  }
}
