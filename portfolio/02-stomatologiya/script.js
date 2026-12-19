// ===== 1. Мобільне меню =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', nav.classList.toggle('is-open'));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

// ===== 2. Анімовані лічильники =====
// Число плавно росте від 0 до значення з data-count
function animateCounter(el) {
  const target = Number(el.dataset.count);
  const duration = 1500;            // тривалість у мілісекундах
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1); // від 0 до 1
    el.textContent = Math.floor(target * progress).toLocaleString('uk-UA') + (progress === 1 ? '+' : '');
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// IntersectionObserver запускає анімацію, коли лічильник з'являється на екрані
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target); // запускаємо лише один раз
    }
  });
});
document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));

// ===== 3. FAQ: відкритим може бути тільки одне питання =====
const faqs = document.querySelectorAll('.faq');
faqs.forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) faqs.forEach(other => { if (other !== item) other.open = false; });
  });
});

// ===== 4. Форма запису =====
const form = document.getElementById('bookingForm');
const msg = form.querySelector('.form__message');

// Не даємо обрати дату в минулому: min = сьогодні у форматі РРРР-ММ-ДД
form.elements.date.min = new Date().toISOString().split('T')[0];

form.addEventListener('submit', e => {
  e.preventDefault();
  const { name, phone, date } = form.elements;   // беремо поля за атрибутом name
  const checks = [
    [name, name.value.trim().length >= 2],
    [phone, phone.value.replace(/\D/g, '').length >= 10],
    [date, date.value !== ''],
  ];
  let ok = true;
  checks.forEach(([field, valid]) => {
    field.classList.toggle('is-invalid', !valid);
    if (!valid) ok = false;
  });

  if (!ok) { msg.textContent = 'Будь ласка, заповніть усі поля правильно.'; return; }

  // Гарний формат дати: «22 грудня»
  const nice = new Date(date.value).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' });
  msg.textContent = `Дякуємо! Чекаємо вас ${nice}. Адміністратор підтвердить час дзвінком.`;
  form.reset();
});
