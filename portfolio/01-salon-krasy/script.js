// ===== 1. Мобільне меню (бургер) =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

burger.addEventListener('click', () => {
  // toggle додає клас, якщо його нема, і прибирає, якщо є
  const isOpen = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', isOpen);
});

// Закриваємо меню після кліку на пункт
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('is-open'));
});

// ===== 2. Вкладки з цінами =====
const tabs = document.querySelectorAll('.tab');
const lists = document.querySelectorAll('.price-list');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Знімаємо активний стан з усіх кнопок і списків
    tabs.forEach(t => t.classList.remove('is-active'));
    lists.forEach(l => l.classList.remove('is-active'));
    // Вмикаємо натиснуту кнопку і список з id, що записаний у data-tab
    tab.classList.add('is-active');
    document.getElementById(tab.dataset.tab).classList.add('is-active');
  });
});

// ===== 3. Форма запису =====
const form = document.getElementById('bookingForm');
const message = form.querySelector('.form__message');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // не перезавантажуємо сторінку

  const name = form.elements.name;
  const phone = form.elements.phone;
  // Телефон: мінімум 10 цифр (прибираємо пробіли, дужки, плюс)
  const phoneOk = phone.value.replace(/\D/g, '').length >= 10;
  const nameOk = name.value.trim().length >= 2;

  name.classList.toggle('is-invalid', !nameOk);
  phone.classList.toggle('is-invalid', !phoneOk);

  if (!nameOk || !phoneOk) {
    message.style.color = '#d33';
    message.textContent = 'Перевірте ім\'я і номер телефону.';
    return;
  }

  // У справжньому проєкті тут заявка йде в Telegram-бот або CRM.
  message.style.color = '#4a8a5a';
  message.textContent = `Дякуємо, ${name.value.trim()}! Ми передзвонимо найближчим часом.`;
  form.reset();
});
