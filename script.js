const D=[
["Лендінги","Запускай швидко.","Односторінкові сайти для послуг, подій і рекламних кампаній.",["Структура й тексти під конверсію","Адаптивна верстка на WordPress/WebFlow","Форми, аналітика, швидке завантаження"]],
["Магазини","Продавай щодня.","Інтернет-магазини з каталогом, оплатою та доставкою.",["Каталог і картка товару на WooCommerce","Оплата карткою, «Нова пошта»","Інтеграції з обліком і CRM"]],
["Дизайн","Покажи до розробки.","Макети у Figma погоджуються ще до першого рядка коду.",["Версії для комп’ютера й телефона","Єдина візуальна система","Правки за узгодженим планом"]],
["Підтримка","Тримай у формі.","Після запуску сайт і маркетинг не залишається сам.",["Оновлення, резервні копії, безпека","Доробки й нові сторінки","Прискорення та основи SEO"]]
];
const n=i=>String(i+1).padStart(2,"0");
document.getElementById("list").innerHTML=D.map((d,i)=>`<a class="row" href="#work"><span class="mono">${n(i)} /</span><div><h3>${d[0]}</h3><p>${d[2]}</p></div></a>`).join("");
document.getElementById("blocks").innerHTML=D.map((d,i)=>`<div class="blk"><div><div class="mono">${n(i)} / ${d[0]}</div><h2>${d[1]}</h2></div><div><p style="color:var(--mut)">${d[2]}</p><ul>${d[3].map(x=>`<li>${x}</li>`).join("")}</ul></div></div>`).join("");
/* ===== ПОРТФОЛІО =====
   Кожен концепт: папка, колір назви на обкладинці (ink), назва, ніша, опис, теги, колір «обкладинки».
   Обкладинка видна, поки вантажиться живе прев'ю (iframe), і замість нього на телефоні. */
const P=[
{dir:"01-salon-krasy",ink:"#2b2320",name:"Лумі",niche:"Салон краси · Львів",desc:"Елегантний лендинг з прайсом у вкладках, майстрами і записом онлайн.",tags:["Вкладки цін","Форма запису","Адаптив"],cover:"linear-gradient(160deg,#f3e9e1,#b76e6e)"},
{dir:"02-stomatologiya",ink:"#13252b",name:"Біла Лінія",niche:"Стоматологія · Київ",desc:"Медичний сайт, що викликає довіру: лічильники, лікарі, FAQ, запис на дату.",tags:["Анімовані цифри","FAQ","Вибір дати"],cover:"linear-gradient(180deg,#eef8f7,#0e9f9a)"},
{dir:"03-remont",ink:"#ffc400",name:"Майстер Плюс",niche:"Ремонт квартир · Дніпро",desc:"Калькулятор вартості ремонту і слайдер «до / після». Генерує теплі заявки.",tags:["Калькулятор","До / після","Етапи робіт"],cover:"repeating-linear-gradient(45deg,#1b1c1e 0 24px,#26282b 24px 48px)"},
{dir:"04-klining",ink:"#3d7cff",name:"Чисто",niche:"Клінінг · Одеса",desc:"Дружній сервіс: ціна прибирання за 30 секунд і вікно замовлення.",tags:["Калькулятор","Лічильники","Модальне вікно"],cover:"radial-gradient(circle at 30% 40%,#c8f5e6,#eef4ff 60%)"},
{dir:"05-avtoservis",ink:"#e9ebee",name:"Гараж 24",niche:"СТО · Харків",desc:"Темний технічний стиль, статус «відкрито» в реальному часі і запис на вільну годину.",tags:["Вибір часу","Статус роботи","CSS-анімація"],cover:"radial-gradient(circle at 70% 40%,rgba(255,59,48,.45),#0f1114 60%)"}
];
// Шлях до концепту відносний, тому працює і через Live Server, і на хостингу
const url=p=>`portfolio/${p.dir}/index.html`;
// Одна картка. withFrame=true — показати живе прев'ю сайту, зменшене в 4 рази
const card=(p,i,withFrame)=>`<a class="card" href="${url(p)}" target="_blank" rel="noopener">
<div class="shot" style="background:${p.cover}">${withFrame?`<iframe src="${url(p)}" loading="lazy" tabindex="-1" aria-hidden="true" title=""></iframe>`:""}<b class="cover-name" style="color:${p.ink}">${p.name}</b><span class="badge mono">Концепт</span></div>
<div class="card-body"><div class="mono">${n(i)} / ${p.niche}</div><h3>${p.name}</h3><p>${p.desc}</p>
<div class="tags">${p.tags.map(t=>`<span class="mono">${t}</span>`).join("")}</div>
<span class="mono open">Відкрити сайт ↗</span></div></a>`;
document.getElementById("workAll").innerHTML=P.map((p,i)=>card(p,i,true)).join("");
document.getElementById("workPreview").innerHTML=P.slice(0,3).map((p,i)=>card(p,i,true)).join("");

/* ===== РОЗБОРИ РЕКЛАМИ (дослідження RK) =====
   Тексти переказані своїми словами. src — посилання на оригінал кейсу. */
const C=[
{title:"Стоматологія з нуля в Google Ads",city:"Дніпро",ch:"Google Ads",budget:"18 721 грн / міс.",big:"333 грн",bigNote:"середня ціна заявки, 56 заявок за місяць",
task:"Клініка ніколи не рекламувалась у Google. Потрібні перші дзвінки й записи.",
did:"4 кампанії, розбиті за послугами, плюс Performance Max. Гео: місто + 7 км, лише люди, які там фізично. Мінус-слова на кшталт «безкоштовно» і «вакансія». Дзвінки рахували через колтрекінг.",
take:"Одна кампанія на одну послугу: загальна стоматологія вийшла по 144 грн за заявку, імплантація по 1 170 грн. Видно, куди перекинути гроші.",
by:"Spilno Agency",src:"https://spilnoagency.com.ua/cases/reklama-stomatologiyi-google-ads"},
{title:"Стоматологія: рілс і ретаргетинг",city:"Київ",ch:"Meta + Google",budget:"не вказано",big:"60–106",bigNote:"нових пацієнтів на місяць по 16–25 $",
task:"Клініка крутила пости «на трафік» без результату. Потрібні нові пацієнти.",
did:"Старт з двох вхідних послуг: видалення зуба і дитяча стоматологія. Зняті рілс з лікарями для довіри, воронка ретаргетингу.",
take:"Рахувати ціну пацієнта, а не заявки. Конверсія із заявки в пацієнта зросла з 46,5% до 70%. Відео з лікарями працює краще за банери.",
by:"Freelancehunt",src:"https://freelancehunt.com/en/showcase/work/eased-the-life-dental/1922002.html"},
{title:"Клінінг: квіз і 660 заявок",city:"Київ, Львів, Одеса",ch:"Facebook + квіз",budget:"2 000 $ / 30 днів",big:"3 $",bigNote:"за заявку при цілі 4 $, 112 платних клієнтів",
task:"Потрібен потік заявок на прибирання у трьох містах.",
did:"Квіз-сайт: людина відповідає на кілька питань і отримує розрахунок вартості. 10 статичних креативів плюс відео, таргетинг і ретаргетинг.",
take:"Квіз замість звичайної форми знімає питання «скільки коштує» і дає менеджеру дані для дзвінка. Тестувати 10 креативів одразу, а не 2–3.",
by:"Андрій Домарацький, Freelancehunt",src:"https://freelancehunt.com/en/showcase/work/generation-applications-for-services/1472321.html"},
{title:"Салон краси: знижка на перший візит",city:"Одеса",ch:"Instagram / Facebook",budget:"не вказано",big:"46%",bigNote:"заявок стали клієнтами: 172 з 377",
task:"Залучити нових клієнток на вії, брови і нігті з обмеженим бюджетом.",
did:"Помітна знижка на перший візит, тексти про переваги салону, а не про ціни. Жінки 18–45 поруч, потім схожі аудиторії й холодний трафік.",
take:"Знижка — це вхід, заробіток на повторних візитах. Тепла аудиторія в районі вигорає приблизно за 2 місяці, тож перехід на холодну треба планувати.",
by:"Станіслав Жураковський, Teletype",src:"https://teletype.in/@zhurakovskyi_s/beauty_odesa"},
{title:"СТО: Google + Meta",city:"Україна",ch:"Google 80% + Meta 20%",budget:"не вказано",big:"168",bigNote:"лідів за 31 день при плані 150",
task:"Автосервіс отримував нецільові дзвінки через неправильний геотаргетинг.",
did:"Спершу аудит: колтрекінг, GA4, гео. Потім пошук за послугами, кампанії на конкурентів, Performance Max, картка в Google Maps. У Meta лід-форми й ретаргетинг.",
take:"Аудит перед запуском. Оформлена картка в Google Maps, бо «СТО поруч» шукають саме там. Ліди на шиномонтаж коштували менше 2 $.",
by:"Spilno Agency",src:"https://spilnoagency.com.ua/cases/promotion-of-a-car-service-in-google-ads-and-meta-ads"},
{title:"Ремонт техніки: перебудова пошуку",city:"Київ",ch:"Google Ads (пошук)",budget:"не вказано",big:"+222%",bigNote:"конверсій за 4 місяці, ціна конверсії −65,6%",
task:"Більше заявок на ремонт пральних машин без збільшення бюджету.",
did:"Запити згруповані за типами: поломки, ситуації, загальні, бренди. На кожен тип окрема група оголошень з текстом про проблему людини.",
take:"Люди шукають симптом, а не послугу. Оголошення має звучати як відповідь: «Барабан не крутиться? Приїдемо сьогодні».",
by:"Lanet Click",src:"https://lanet.click/en/case/google-ads-sait-servisnogo-tsentru/"}
];
// Наш підхід: висновки з усіх кейсів
const A=[
["Рахуємо клієнта","Не ціну кліку чи заявки, а скільки коштує людина, яка реально прийшла."],
["Облік дзвінків","У стоматологію й СТО дзвонять. Без колтрекінгу половина результату невидима."],
["Кампанія на послугу","Окремо по кожній послузі, щоб бачити ціну заявки і переносити бюджет."],
["Проста вхідна оферта","Знижка на перший візит, термінова послуга або розрахунок ціни в квізі."],
["Перевірка обробки заявок","Заявка нічого не варта, якщо адміністратор не передзвонив за 5 хвилин."]
];
// Таблиця «коротко»
document.getElementById("casesTable").innerHTML=`<thead><tr><th>#</th><th>Ніша, місто</th><th>Канал</th><th>Бюджет</th><th>Результат</th></tr></thead><tbody>`+
C.map((c,i)=>`<tr><td class="mono">${n(i)}</td><td>${c.title.split(":")[0]}, ${c.city}</td><td>${c.ch}</td><td>${c.budget}</td><td><b>${c.big}</b> ${c.bigNote}</td></tr>`).join("")+`</tbody>`;
// Детальні картки кейсів
document.getElementById("casesList").innerHTML=C.map((c,i)=>`<article class="case">
<div><div class="mono">Кейс ${n(i)} / ${c.city} / ${c.ch}</div><h2>${c.title}</h2>
<div class="num">${c.big}</div><div class="mono">${c.bigNote}</div></div>
<div><dl class="kv kv--case"><dt class="mono">Задача</dt><dd>${c.task}</dd><dt class="mono">Що зробили</dt><dd>${c.did}</dd><dt class="mono">Беремо собі</dt><dd>${c.take}</dd></dl>
<a class="mono src" href="${c.src}" target="_blank" rel="noopener">Розбір публічного кейсу: ${c.by} ↗</a></div></article>`).join("");
document.getElementById("approach").innerHTML=A.map((a,i)=>`<div><div class="mono">${n(i)}</div><h3>${a[0]}</h3><p>${a[1]}</p></div>`).join("");
// Цифри-анонс на головній
document.getElementById("statsPreview").innerHTML=[C[2],C[3],C[4],C[5]].map(c=>`<a class="stat" href="#cases"><div class="num">${c.big}</div><p>${c.bigNote}</p><div class="mono">${c.title.split(":")[0]}</div></a>`).join("");

// Список розділів сайту (те, що після # в адресі)
const V=["home","work","portfolio","cases","about","contact"];
function route(){let h=location.hash.slice(1);if(!V.includes(h))h="home";
document.querySelectorAll(".view").forEach(s=>s.classList.toggle("on",s.dataset.v===h));
document.querySelectorAll("[data-nav]").forEach(a=>a.setAttribute("aria-current",a.dataset.nav===h?"page":"false"));
window.scrollTo(0,0)}
addEventListener("hashchange",route);route();
const b=document.getElementById("copy");
b.onclick=async()=>{try{await navigator.clipboard.writeText(document.getElementById("mail").textContent);b.textContent="Скопійовано ✓"}catch(e){b.textContent="Виділіть і скопіюйте"}setTimeout(()=>{b.textContent="Скопіювати адресу ↗"},2000)};
