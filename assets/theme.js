(() => {
  const key = 'interview-kit-theme';
  const root = document.documentElement;
  try {
    root.dataset.theme = localStorage.getItem(key) || 'light';
  } catch {
    root.dataset.theme = 'light';
  }
  document.addEventListener('DOMContentLoaded', () => {
    const control = document.querySelector('[data-theme-control]');
    if (!control) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.textContent = 'Тёмная тема';
    function update() {
      button.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
    }
    update();
    button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, root.dataset.theme); } catch {}
      update();
    });
    control.append(button);
  });
})();
