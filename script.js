const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Переключение стоимости тарифов по периоду оплаты.
const periodButtons = document.querySelectorAll('[data-period]');
const prices = document.querySelectorAll('.price[data-month]');
const periodLabels = { day: '/ день', week: '/ нед.', month: '/ мес.' };

periodButtons.forEach(button => {
  button.addEventListener('click', () => {
    const period = button.dataset.period;
    periodButtons.forEach(item => item.classList.toggle('active', item === button));
    prices.forEach(price => {
      price.innerHTML = `${price.dataset[period]} <small>${periodLabels[period]}</small>`;
    });
  });
});

// Ручной выбор представления Desktop / Mobile.
const viewButtons = document.querySelectorAll('[data-view]');
let manualViewSelected = false;

function setView(view) {
  document.body.classList.toggle('preview-mobile', view === 'mobile');
  document.body.classList.toggle('preview-desktop', view === 'desktop');
  viewButtons.forEach(item => {
    const active = item.dataset.view === view;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
}

// При загрузке показываем вариант, соответствующий ширине окна.
setView(window.innerWidth <= 767 ? 'mobile' : 'desktop');

viewButtons.forEach(button => {
  button.addEventListener('click', () => {
    manualViewSelected = true;
    setView(button.dataset.view);
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Если пользователь не выбирал режим вручную, переключаем его при изменении ширины.
window.addEventListener('resize', () => {
  if (!manualViewSelected) setView(window.innerWidth <= 767 ? 'mobile' : 'desktop');
});
