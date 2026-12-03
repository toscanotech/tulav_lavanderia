const menu = document.querySelector('#menu');
const shortcuts = document.querySelector('#atalhos');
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
const dialog = document.querySelector('#dialog');
const form = document.querySelector('#contact');
const ready = document.querySelector('#ready');
const service = document.querySelector('#servico');
const message = document.querySelector('#message');
document.querySelectorAll('[data-service]').forEach(button => {
  button.addEventListener('click', () => {
    form.hidden = false;
    ready.hidden = true;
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
form.addEventListener('submit', async event => {
  event.preventDefault();
  const name = document.querySelector('#nome').value.trim();
  if (!name) { document.querySelector('#nome').focus(); return; }
  const notes = document.querySelector('#obs').value.trim();
  message.value = 'Olá, tulav! Meu nome é ' + name + '. Tenho interesse em ' + service.value + '.' + (notes ? '\nObservações: ' + notes : '');
  form.hidden = true;
  ready.hidden = false;
  const status = document.querySelector('#status');
  status.textContent = 'Copie a mensagem e abra a conversa pelo botão abaixo.';
  try {
    const copying = navigator.clipboard.writeText(message.value);
    window.open('https://ig.me/m/tulav.oficial', '_blank', 'noopener');
    await copying;
    status.textContent = 'Mensagem copiada! Cole no Direct e toque em Enviar.';
  } catch {
    message.focus();
    message.select();
  }
});
