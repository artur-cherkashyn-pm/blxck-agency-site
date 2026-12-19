// ===== 1. Мобільне меню =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', nav.classList.toggle('is-open'));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

// ===== 2. Стан калькулятора =====
// Усі вибори користувача зберігаємо в одному об'єкті
const state = {
  base: 700,      // базова ціна обраного типу
  perRoom: 300,   // доплата за кожну кімнату і санвузол
  rooms: 1,
  baths: 1,
  discount: 0,    // знижка у відсотках
  typeName: 'Підтримуюче',
};

const priceEl = document.getElementById('price');
const timeEl = document.getElementById('time');

function render() {
  // Базова ціна (виїзд, хімія) + доплата за кожну кімнату і санвузол
  const full = state.base + state.perRoom * (state.rooms + state.baths);
  const price = Math.round(full * (1 - state.discount / 100));
  // Умовний час: 1.5 год на кімнату, 1 год на санвузол, генеральне вдвічі довше
  const factor = state.base / 700;
  const hours = Math.round((state.rooms * 1.5 + state.baths) * Math.sqrt(factor));

  priceEl.textContent = price.toLocaleString('uk-UA') + ' ₴';
  timeEl.textContent = `≈ ${hours} год роботи`;
  state.price = price;
}

// Перемикач типу прибирання
document.querySelectorAll('.seg').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.seg').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.base = Number(btn.dataset.base);
    state.perRoom = Number(btn.dataset.room);
    state.typeName = btn.textContent;
    render();
  });
});

// Лічильники − / +
document.querySelectorAll('.counter').forEach(counter => {
  const key = counter.dataset.name;          // 'rooms' або 'baths'
  const min = Number(counter.dataset.min);
  const output = counter.querySelector('output');

  counter.querySelector('.minus').addEventListener('click', () => {
    state[key] = Math.max(min, state[key] - 1);   // не менше мінімуму
    output.textContent = state[key];
    render();
  });
  counter.querySelector('.plus').addEventListener('click', () => {
    state[key] = Math.min(10, state[key] + 1);    // не більше 10
    output.textContent = state[key];
    render();
  });
});

// Частота прибирання
document.querySelectorAll('input[name="freq"]').forEach(radio => {
  radio.addEventListener('change', () => {
    state.discount = Number(radio.value);
    render();
  });
});

render();

// ===== 3. Діалог замовлення =====
const dialog = document.getElementById('orderDialog');
const form = document.getElementById('orderForm');
const msg = form.querySelector('.form__message');

document.getElementById('orderBtn').addEventListener('click', () => {
  document.getElementById('summary').textContent =
    `${state.typeName}: ${state.rooms} кімн., ${state.baths} санвуз. · ${priceEl.textContent}`;
  msg.textContent = '';
  dialog.showModal();   // вбудований метод відкриває вікно поверх сторінки
});
document.getElementById('closeDialog').addEventListener('click', () => dialog.close());

form.addEventListener('submit', e => {
  e.preventDefault();
  const { name, phone } = form.elements;
  const nameOk = name.value.trim().length >= 2;
  const phoneOk = phone.value.replace(/\D/g, '').length >= 10;
  name.classList.toggle('is-invalid', !nameOk);
  phone.classList.toggle('is-invalid', !phoneOk);
  if (!nameOk || !phoneOk) return;

  msg.textContent = 'Замовлення прийнято! Напишемо вам у месенджер.';
  form.reset();
  setTimeout(() => dialog.close(), 2500);   // закриваємо через 2,5 секунди
});
