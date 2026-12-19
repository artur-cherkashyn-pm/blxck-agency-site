// ===== 1. Мобільне меню =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', nav.classList.toggle('is-open'));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

// ===== 2. Калькулятор ремонту =====
const area = document.getElementById('area');
const areaValue = document.getElementById('areaValue');
const totalEl = document.getElementById('total');
const daysEl = document.getElementById('days');

// Форматуємо число з пробілами: 210000 -> «210 000 ₴»
const formatMoney = n => n.toLocaleString('uk-UA') + ' ₴';

function calculate() {
  const m2 = Number(area.value);
  // Ціна за м² береться з обраної radio-кнопки
  const pricePerM2 = Number(document.querySelector('input[name="type"]:checked').value);
  // Сума всіх відмічених додаткових послуг
  let extras = 0;
  document.querySelectorAll('.extra:checked').forEach(box => extras += Number(box.value));

  const total = m2 * pricePerM2 + extras;
  // Термін: умовна формула, чим складніший ремонт, тим довше
  const days = Math.round(m2 * (pricePerM2 / 4600));

  areaValue.textContent = m2;
  totalEl.textContent = formatMoney(total);
  daysEl.textContent = '~' + days;
}

// Перераховуємо при будь-якій зміні в калькуляторі
document.querySelector('.calc__form').addEventListener('input', calculate);
calculate(); // перший розрахунок при завантаженні

// ===== 3. Слайдер «до / після» =====
const compareRange = document.getElementById('compareRange');
const after = document.getElementById('after');
compareRange.addEventListener('input', () => {
  after.style.width = compareRange.value + '%';
});

// ===== 4. Заявка на замір =====
const form = document.getElementById('leadForm');
const msg = form.querySelector('.form__message');
form.addEventListener('submit', e => {
  e.preventDefault();
  const phone = form.elements.phone;
  const ok = phone.value.replace(/\D/g, '').length >= 10;
  phone.classList.toggle('is-invalid', !ok);
  if (!ok) { msg.textContent = 'Введіть номер телефону повністю.'; return; }
  // Разом із телефоном у реальному проєкті відправляємо і розрахунок
  msg.textContent = `Прийнято! Прораб передзвонить сьогодні. Ваш розрахунок: ${totalEl.textContent}.`;
  form.reset();
});
