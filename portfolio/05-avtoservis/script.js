// ===== 1. Мобільне меню =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', nav.classList.toggle('is-open'));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

// ===== 2. Статус «Відкрито / Зачинено» =====
// Графік: Пн–Сб з 8 до 20, неділя вихідний
const OPEN_HOUR = 8;
const CLOSE_HOUR = 20;

function updateStatus() {
  const now = new Date();
  const day = now.getDay();          // 0 = неділя, 6 = субота
  const hour = now.getHours();
  const isOpen = day !== 0 && hour >= OPEN_HOUR && hour < CLOSE_HOUR;
  const status = document.getElementById('status');
  status.className = 'status ' + (isOpen ? 'is-open' : 'is-closed');
  status.textContent = isOpen ? `Відкрито до ${CLOSE_HOUR}:00` : `Зачинено, відкриємось о ${OPEN_HOUR}:00`;
}
updateStatus();

// ===== 3. Вибір дня і часу =====
const daysBox = document.getElementById('days');
const slotsBox = document.getElementById('slots');
const DAY_NAMES = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const HOURS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

let selectedDay = null;   // об'єкт Date обраного дня
let selectedTime = null;  // рядок «10:00»

// Найближчі 5 робочих днів (пропускаємо неділю)
function nextWorkingDays(count) {
  const result = [];
  const d = new Date();
  while (result.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) result.push(new Date(d));
  }
  return result;
}

// Імітація зайнятих годин: в реальному проєкті вони приходять із CRM.
// Щоб «зайнятість» не мінялась при кожному кліку, рахуємо її з дати.
function isBusy(date, index) {
  return (date.getDate() * 7 + index * 3) % 5 === 0;
}

// Малюємо кнопки днів
nextWorkingDays(5).forEach((date, i) => {
  const btn = document.createElement('button');
  btn.type = 'button';               // щоб кнопка не відправляла форму
  btn.className = 'chip';
  btn.innerHTML = `${DAY_NAMES[date.getDay()]}<small>${date.getDate()}.${String(date.getMonth() + 1).padStart(2, '0')}</small>`;
  btn.addEventListener('click', () => {
    daysBox.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
    btn.classList.add('is-active');
    selectedDay = date;
    renderSlots();
  });
  daysBox.appendChild(btn);
  if (i === 0) btn.click();          // одразу обираємо перший день
});

// Малюємо кнопки годин для обраного дня
function renderSlots() {
  slotsBox.innerHTML = '';
  selectedTime = null;
  // Субота — короткий день, до 15:00
  const hours = selectedDay.getDay() === 6 ? HOURS.slice(0, 7) : HOURS;
  hours.forEach((time, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.textContent = time;
    btn.disabled = isBusy(selectedDay, index);
    btn.addEventListener('click', () => {
      slotsBox.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
      btn.classList.add('is-active');
      selectedTime = time;
    });
    slotsBox.appendChild(btn);
  });
}

// ===== 4. Відправка запису =====
const form = document.getElementById('bookingForm');
const msg = form.querySelector('.form__message');

form.addEventListener('submit', e => {
  e.preventDefault();
  const { car, name, phone, service } = form.elements;
  const fields = [
    [car, car.value.trim().length >= 2],
    [name, name.value.trim().length >= 2],
    [phone, phone.value.replace(/\D/g, '').length >= 10],
  ];
  let ok = true;
  fields.forEach(([f, valid]) => { f.classList.toggle('is-invalid', !valid); if (!valid) ok = false; });

  if (!ok) { msg.style.color = '#ff3b30'; msg.textContent = 'Заповніть дані про авто і контакти.'; return; }
  if (!selectedTime) { msg.style.color = '#ff3b30'; msg.textContent = 'Оберіть вільний час.'; return; }

  const dateText = selectedDay.toLocaleDateString('uk-UA', { weekday: 'long', day: 'numeric', month: 'long' });
  msg.style.color = '#31d158';
  msg.textContent = `Готово! ${service.value} для ${car.value.trim()}: ${dateText}, ${selectedTime}. Нагадаємо у Viber.`;
  form.reset();
  // Обраний час тепер зайнятий: вимикаємо кнопку
  const active = slotsBox.querySelector('.chip.is-active');
  if (active) { active.classList.remove('is-active'); active.disabled = true; }
  selectedTime = null;
});
