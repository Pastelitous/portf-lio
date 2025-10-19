/* Seletores */
const header = document.getElementById('site-header');
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
const temaBtn = document.getElementById('temaBtn');

const form = document.getElementById('formContato');
const nomeInput = document.getElementById('nome');
const emailInput = document.getElementById('email');
const mensagemInput = document.getElementById('mensagem');

const nomeMsg = document.getElementById('nomeMsg');
const emailMsg = document.getElementById('emailMsg');
const mensagemMsg = document.getElementById('mensagemMsg');
const mensagemRetorno = document.getElementById('mensagemRetorno');

const modal = document.getElementById('modalSucesso');
const fecharModal = document.getElementById('fecharModal');

/* Menu responsivo */
menuBtn.addEventListener('click', () => menu.classList.toggle('show'));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && !menuBtn.contains(e.target) && menu.classList.contains('show')) {
    menu.classList.remove('show');
  }
});

/* Tema: agora alternamos a classe no <html> para cobrir toda a página */
function aplicarIconeTema() {
  if (document.documentElement.classList.contains('dark')) temaBtn.textContent = '☀️';
  else temaBtn.textContent = '🌙';
}

/* aplica tema salvo */
const temaSalvo = localStorage.getItem('tema');
if (temaSalvo === 'dark') document.documentElement.classList.add('dark');
else document.documentElement.classList.remove('dark');
aplicarIconeTema();

temaBtn.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  const atual = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  localStorage.setItem('tema', atual);
  aplicarIconeTema();
});

/* Rolagem suave com offset (compensa header sticky) */
function scrollToSectionWithOffset(targetEl) {
  const headerHeight = header ? header.offsetHeight : 0;
  const offset = 12;
  const elementTop = targetEl.getBoundingClientRect().top + window.pageYOffset;
  const targetPosition = elementTop - headerHeight - offset;
  window.scrollTo({ top: targetPosition, behavior: 'smooth' });
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (!href) return;
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        scrollToSectionWithOffset(target);
        if (menu.classList.contains('show')) menu.classList.remove('show');
        history.replaceState(null, '', href);
      }
    }
  });
});

/* Validação do formulário */
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

emailInput.addEventListener('input', () => {
  const val = emailInput.value.trim();
  if (val === '') { emailMsg.textContent = ''; return; }
  if (emailRegex.test(val)) { emailMsg.textContent = 'E-mail válido'; emailMsg.style.color = 'green'; }
  else { emailMsg.textContent = 'E-mail inválido'; emailMsg.style.color = 'red'; }
});

[nomeInput, mensagemInput].forEach(el => {
  el.addEventListener('input', () => {
    if (el === nomeInput) nomeMsg.textContent = '';
    if (el === mensagemInput) mensagemMsg.textContent = '';
    mensagemRetorno.textContent = '';
  });
});

if (fecharModal) fecharModal.addEventListener('click', () => modal.setAttribute('aria-hidden','true'));

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = nomeInput.value.trim();
  const email = emailInput.value.trim();
  const mensagem = mensagemInput.value.trim();
  let erro = false;
  if (!nome) { nomeMsg.textContent = 'Campo obrigatório'; nomeMsg.style.color='red'; erro = true; }
  if (!email) { emailMsg.textContent = 'Campo obrigatório'; emailMsg.style.color='red'; erro = true; }
  if (!mensagem) { mensagemMsg.textContent = 'Campo obrigatório'; mensagemMsg.style.color='red'; erro = true; }
  if (erro) { mensagemRetorno.textContent = 'Por favor, preencha os campos obrigatórios.'; mensagemRetorno.style.color = 'red'; return; }
  if (!emailRegex.test(email)) { emailMsg.textContent='E-mail inválido'; emailMsg.style.color='red'; mensagemRetorno.textContent='E-mail inválido. Corrija e tente novamente.'; mensagemRetorno.style.color='red'; return; }

  form.reset();
  nomeMsg.textContent=''; emailMsg.textContent=''; mensagemMsg.textContent=''; mensagemRetorno.textContent='';
  if (modal) modal.setAttribute('aria-hidden','false'); else alert('Mensagem enviada com sucesso!');
});
