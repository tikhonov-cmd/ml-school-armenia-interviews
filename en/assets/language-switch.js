const languageSwitch = document.querySelector('[data-language-switch]');
const materialSections = [...document.querySelectorAll('[data-stimulus]')];
const requestedMaterial = Number(new URLSearchParams(location.search).get('material'));
if (Number.isInteger(requestedMaterial) && requestedMaterial > 0 && requestedMaterial < materialSections.length) {
  for (let i = 0; i < requestedMaterial; i++) document.querySelector('[data-next]').click();
}
if (languageSwitch) languageSwitch.addEventListener('click', () => {
  const target = new URL(languageSwitch.href, location.href);
  const current = materialSections.findIndex(section => !section.hidden);
  if (current >= 0) target.searchParams.set('material', String(current));
  const section = document.querySelector('.rail nav a[aria-current="location"]');
  target.hash = location.hash || (section ? new URL(section.href).hash : '');
  languageSwitch.href = target.href;
});
