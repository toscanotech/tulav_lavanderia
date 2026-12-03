const menu = document.querySelector('#menu');
const shortcuts = document.querySelector('#atalhos');
if (menu && shortcuts) {
  function showMenu(open) {
    shortcuts.hidden = !open;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  menu.addEventListener('click', () => showMenu(shortcuts.hidden));
  document.addEventListener('click', event => {
    if (event.target !== menu) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !shortcuts.hidden) {
      showMenu(false);
      menu.focus();
    }
  });
  function updateHeader() {
    document.body.classList.toggle('scrolled', window.scrollY > 70);
  }
  window.addEventListener('scroll', updateHeader, {passive: true});
  updateHeader();
}
const dialog = document.querySelector('#dialog');
const form = document.querySelector('#contact');
const service = document.querySelector('#servico');
document.querySelectorAll('[data-service]').forEach(button => {
  button.addEventListener('click', () => {
    service.value = button.dataset.service;
    dialog.showModal();
    document.querySelector('#nome').focus();
  });
});
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#nome').value.trim();
  if (!name) { document.querySelector('#nome').focus(); return; }
  const notes = document.querySelector('#obs').value.trim();
  const message = 'Olá, tulav! Meu nome é ' + name + '. Tenho interesse em ' + service.value + '.' + (notes ? '\nObservações: ' + notes : '');
  window.location.assign('https://wa.me/5519989854848?text=' + encodeURIComponent(message));
});
