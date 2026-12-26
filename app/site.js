/* Прототип конструктора рационов — клиентская логика макета.
   Данные демонстрационные; расчёт повторяет серверную формулу ТЗ п.9. */

const CATS = [
  { key: "basic", name: "Базовый", note: "Простые блюда, 4 приёма пищи" },
  { key: "optimal", name: "Оптимальный", note: "Больше белка и овощей" },
  { key: "premium", name: "Премиальный", note: "Рыба, стейки, фермерские продукты" },
];

const CAT_GEN = { basic: "Базового", optimal: "Оптимального", premium: "Премиального" };

const MEALS = [
  { key: "breakfast", name: "Завтрак" },
  { key: "lunch", name: "Обед" },
  { key: "snack", name: "Полдник" },
  { key: "dinner", name: "Ужин" },
];

const THUMB = {
  breakfast: "img/dish-breakfast.webp",
  lunch: "img/dish-lunch.webp",
  snack: "img/dish-snack.webp",
  dinner: "img/dish-dinner.webp",
};
const BOWL = { basic: "img/bowl-basic.webp", optimal: "img/bowl-optimal.webp", premium: "img/bowl-premium.webp" };

const DISHES = {
  basic: {
    breakfast: [
      { code: "BR-01", name: "Овсяная каша с яблоком", kcal: 320, price: 150 },
      { code: "BR-02", name: "Гречневая каша с маслом", kcal: 300, price: 150 },
      { code: "BR-03", name: "Рисовая каша с тыквой", kcal: 310, price: 150 },
    ],
    lunch: [
      { code: "LN-01", name: "Куриная грудка с рисом", kcal: 520, price: 350 },
      { code: "LN-02", name: "Тефтели с гречкой", kcal: 540, price: 350 },
      { code: "LN-03", name: "Рыбные котлеты с пюре", kcal: 500, price: 350 },
    ],
    snack: [
      { code: "SN-01", name: "Йогурт натуральный", kcal: 180, price: 150 },
      { code: "SN-02", name: "Яблоко с корицей", kcal: 120, price: 150 },
      { code: "SN-03", name: "Творог с зеленью", kcal: 200, price: 150 },
    ],
    dinner: [
      { code: "DN-01", name: "Тушёные овощи с курицей", kcal: 480, price: 350 },
      { code: "DN-02", name: "Куриная котлета с гречкой", kcal: 500, price: 350 },
      { code: "DN-03", name: "Овощное рагу с фасолью", kcal: 430, price: 350 },
    ],
  },
  optimal: {
    breakfast: [
      { code: "BR-11", name: "Блинчики с творогом", kcal: 420, price: 200 },
      { code: "BR-12", name: "Омлет с сыром и зеленью", kcal: 400, price: 200 },
      { code: "BR-13", name: "Сырники с изюмом", kcal: 440, price: 200 },
    ],
    lunch: [
      { code: "LN-11", name: "Индейка с гречкой и овощами", kcal: 610, price: 450 },
      { code: "LN-12", name: "Куриное филе с булгуром", kcal: 590, price: 450 },
      { code: "LN-13", name: "Говядина тушёная с рисом", kcal: 620, price: 450 },
    ],
    snack: [
      { code: "SN-11", name: "Творожная запеканка", kcal: 260, price: 200 },
      { code: "SN-12", name: "Смузи ягодный", kcal: 210, price: 200 },
      { code: "SN-13", name: "Хумус с овощными палочками", kcal: 240, price: 200 },
    ],
    dinner: [
      { code: "DN-11", name: "Котлеты из индейки с пюре", kcal: 590, price: 450 },
      { code: "DN-12", name: "Куриное бедро с овощами", kcal: 570, price: 450 },
      { code: "DN-13", name: "Зразы с грибами и рисом", kcal: 600, price: 450 },
    ],
  },
  premium: {
    breakfast: [
      { code: "BR-21", name: "Сырники с ягодным соусом", kcal: 480, price: 250 },
      { code: "BR-22", name: "Яйца Бенедикт с лососем", kcal: 520, price: 250 },
      { code: "BR-23", name: "Овсянка с киноа и манго", kcal: 450, price: 250 },
    ],
    lunch: [
      { code: "LN-21", name: "Лосось с овощами гриль", kcal: 640, price: 550 },
      { code: "LN-22", name: "Стейк из мраморной говядины", kcal: 700, price: 550 },
      { code: "LN-23", name: "Утиная грудка с киноа", kcal: 660, price: 550 },
    ],
    snack: [
      { code: "SN-21", name: "Чиа-пудинг с манго", kcal: 310, price: 250 },
      { code: "SN-22", name: "Протеиновый десерт с ягодами", kcal: 300, price: 250 },
      { code: "SN-23", name: "Сырная тарелка", kcal: 330, price: 250 },
    ],
    dinner: [
      { code: "DN-21", name: "Стейк из говядины с овощами", kcal: 720, price: 550 },
      { code: "DN-22", name: "Лосось на гриле с брокколи", kcal: 680, price: 550 },
      { code: "DN-23", name: "Креветки с овощами и рисом", kcal: 650, price: 550 },
    ],
  },
};

/* Варианты: калорийность ИТОГОВАЯ (блюдо + добавка). "none" = без добавки. */
const VARIANTS = {
  "BR-01": [
    { code: "none", name: "Без добавки", kcal: 320 },
    { code: "butter", name: "С сливочным маслом", kcal: 360 },
    { code: "honey", name: "С мёдом", kcal: 380 },
  ],
  "BR-11": [
    { code: "none", name: "Без соуса", kcal: 420 },
    { code: "strawberry", name: "С клубничным соусом", kcal: 470 },
    { code: "sourcream", name: "Со сметаной", kcal: 460 },
    { code: "chocolate", name: "С шоколадным соусом", kcal: 520 },
  ],
  "BR-12": [
    { code: "none", name: "Без добавки", kcal: 400 },
    { code: "cheese", name: "С двойным сыром", kcal: 470 },
  ],
  "BR-21": [
    { code: "none", name: "Без соуса", kcal: 480 },
    { code: "berry", name: "С ягодным соусом", kcal: 520 },
    { code: "condensed", name: "Со сгущённым молоком", kcal: 560 },
  ],
  "SN-11": [
    { code: "none", name: "Без топпинга", kcal: 260 },
    { code: "jam", name: "С джемом", kcal: 300 },
    { code: "condensed", name: "Со сгущённым молоком", kcal: 330 },
  ],
};

const DAYS = 10;
const MIN_DAYS = 3;
const MAX_DAYS = 10;
const TZ = "Asia/Yekaterinburg"; // Челябинск

/* Ближайшая доставка зависит от времени приёма заказов (SITE.cutoff, правится в админке).
   До отсечения заказ оформляется на завтра, после — только на послезавтра. */
let DATES = [];
let SCHED = null;

function cutoffMinutes() {
  const [h, m] = String(SITE.cutoff || "17:00").split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

function nowInTz() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  return { y: get("year"), m: get("month"), d: get("day"), hh: get("hour") % 24, mm: get("minute") };
}

function buildDates() {
  const n = nowInTz();
  const nowMin = n.hh * 60 + n.mm;
  const open = nowMin < cutoffMinutes();
  const start = new Date(n.y, n.m - 1, n.d);
  start.setDate(start.getDate() + (open ? 1 : 2));
  DATES = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
  SCHED = { open, now: new Date(n.y, n.m - 1, n.d), hh: n.hh, mm: n.mm, start: new Date(start) };
  return SCHED;
}

const isoOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const iso = (i) => isoOf(DATES[i]);

/* Встраивание в сайт через iframe (?embed=1): собственных заказ/корзина не показываем —
   состав заказа уходит родительской странице через postMessage, она сохраняет заказ рационов
   в сессии раздела (PHP-сессия master-food.pro). В общую корзину сайта рационы не попадают. */
const EMBED = new URLSearchParams(location.search).get("embed") === "1";

if (EMBED) {
  /* возврат на страницу рационов: сайт присылает сохранённый состав — восстанавливаем даты и рационы */
  window.addEventListener("message", (e) => {
    const d = e.data;
    if (!d || d.type !== "mf-ration-init" || !Array.isArray(d.days) || !DATES.length) return;
    const sel = new Set();
    const cats = new Map();
    const ovs = new Map(), vars = new Map();
    d.days.forEach((row) => {
      const i = DATES.findIndex((x) => isoOf(x) === row.date);
      if (i < 0) return;
      sel.add(i);
      if (row.cat && row.cat !== state.base) cats.set(i, row.cat);
      /* замены блюд: "З+|COD" -> объект блюда (как при ручной замене) */
      if (row.ov && typeof row.ov === "object") {
        Object.keys(row.ov).forEach((meal) => {
          const parts = String(row.ov[meal]).split("|");
          const cat = parts[0], code = parts[1];
          const dish = DISHES[cat] && DISHES[cat][meal] ? DISHES[cat][meal].find((x) => x.code === code) : null;
          if (dish) ovs.set(`${i}|${meal}`, { ...dish, cat: cat });
        });
      }
      if (row.vr && typeof row.vr === "object") {
        Object.keys(row.vr).forEach((meal) => vars.set(`${i}|${meal}`, row.vr[meal]));
      }
    });
    if (!sel.size) return;
    /* сохранённый состав не должен уменьшать выбор ниже минимума: добираем ближайшие даты,
       иначе после загрузки страницы вместо 3 дней остаётся 1 */
    for (let k = 0; k < DATES.length && sel.size < MIN_DAYS; k++) sel.add(k);
    state.selected = sel;
    state.dayCat = cats;
    state.openDay = [...sel].sort((a, b) => a - b)[0];
    ovs.forEach((v, k) => state.overrides.set(k, v));
    vars.forEach((v, k) => state.variants.set(k, v));
    renderAll();
  });
  /* шапка и подвал принадлежат сайту-хозяину, внутри iframe их не дублируем */
  const st = document.createElement("style");
  st.textContent = ".head,footer.footer{display:none!important}main#top{padding-top:0!important}";
  document.head.appendChild(st);
  document.documentElement.classList.add("mf-embed");

  /* своя нижняя панель в embed-режиме не нужна: её рисует страница-хозяин, чтобы
     панель была закреплена внизу окна браузера, а не внизу кадра */
  const stBar = document.createElement("style");
  stBar.textContent = "#orderbar{display:none!important}" +
    /* body padding-bottom (118px/132px) exists only to clear the constructor own orderbar;
       with the bar hidden it is dead space between the last block and the host page bar */
    "html body{padding-bottom:0!important}";
  document.head.appendChild(stBar);

  /* Раньше кадр был фиксированной высоты (calc(100vh - 210px)) и внутри него
     появлялся собственный скролл — раздел выглядел «сайтом в сайте».
     Теперь кадр растягивается по высоте содержимого, страницу скроллит сайт-хозяин,
     а fixed-элементы (модалки, тост) привязываем к видимой области окна браузера. */
  const stFlow = document.createElement("style");
  stFlow.textContent =
    ".mf-fit{overflow:hidden}" +
    ".overlay{position:absolute!important;top:var(--mf-vp-top,0px)!important;left:0!important;right:0!important;bottom:auto!important;height:var(--mf-vp-h,100vh)!important}" +
    ".modal{max-height:calc(var(--mf-vp-h,100vh) - 40px)!important}" +
    ".toast{position:absolute!important;top:calc(var(--mf-vp-top,0px) + var(--mf-vp-h,100vh) - 150px)!important;bottom:auto!important}";
  document.head.appendChild(stFlow);

  const rootEl = document.documentElement;
  /* Видимая область окна за вычетом закреплённой шапки и нижней панели сайта-хозяина:
     у шапки z-index выше кадра, поэтому окно проверки заказа уезжало под неё. */
  let bands = null, bandsTs = 0;
  function hostBands() {
    let vh = window.innerHeight;
    try { vh = window.parent.innerHeight || vh; } catch (e) {}
    let top = 0, bottom = vh;
    try {
      const pd = window.parent.document;
      const pcs = window.parent.getComputedStyle;
      pd.querySelectorAll("body *").forEach((el) => {
        const cs = pcs(el);
        if (cs.position !== "fixed" && cs.position !== "sticky") return;
        if (cs.display === "none" || cs.visibility === "hidden") return;
        const r = el.getBoundingClientRect();
        if (r.height < 24 || r.width < 240) return;
        if (r.bottom <= 0 || r.top >= vh) return;
        if (r.top <= 8) top = Math.max(top, r.bottom);
        else if (r.bottom >= vh - 8) bottom = Math.min(bottom, r.top);
      });
    } catch (e) {}
    if (bottom - top < 220) return { top: 0, bottom: vh };
    return { top: Math.round(top), bottom: Math.round(bottom) };
  }
  function getBands() {
    const now = Date.now();
    if (!bands || now - bandsTs > 800) { bands = hostBands(); bandsTs = now; }
    return bands;
  }
  function syncViewport() {
    let top = 0;
    let h = window.innerHeight;
    try {
      h = window.parent.innerHeight || h;
      const fe = window.frameElement;
      if (fe) {
        const fr = fe.getBoundingClientRect();
        const b = getBands();
        const vh = Math.max(0, h);
        /* видимая часть кадра в координатах самого кадра: за его нижней границей
           нарисовать окно нельзя — иначе окно обрезается и кнопка заказа теряется */
        const visTop = Math.max(0, -fr.top);
        const visBottom = Math.min(fr.height, vh - fr.top);
        let t = Math.max(visTop, b.top - fr.top);
        let bt = Math.min(visBottom, b.bottom - fr.top);
        if (bt - t < 200) { t = visTop; bt = visBottom; }
        top = Math.max(0, t);
        h = Math.max(200, bt - t);
      }
    } catch (e) {}
    rootEl.style.setProperty("--mf-vp-top", Math.round(top) + "px");
    rootEl.style.setProperty("--mf-vp-h", Math.round(h) + "px");
  }
  /* .mf-fit{overflow:hidden} на <html> делает rootEl.scrollHeight равным высоте кадра,
     поэтому кадр умел только расти: после закрытия пикера/выхода из «Подробно»
     оставался пустой хвост до нижней плашки. Считаем высоту по содержимому
     (потоковые блоки body), без absolute/fixed оверлеев — модалки и тост. */
  function contentHeight() {
    const body = document.body;
    let h = 0;
    for (let i = 0; i < body.children.length; i++) {
      const el = body.children[i];
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.position === "fixed" || cs.position === "absolute") continue;
      const r = el.getBoundingClientRect();
      if (r.height <= 0) continue;
      h = Math.max(h, r.bottom + window.scrollY);
    }
    if (!h) return body.scrollHeight;
    const csb = getComputedStyle(body);
    h += (parseFloat(csb.paddingBottom) || 0) + (parseFloat(csb.marginBottom) || 0);
    return Math.ceil(h);
  }
  function syncHeight() {
    let fe = null;
    try { fe = window.frameElement; } catch (e) { return; }
    if (!fe) return;
    const h = contentHeight();
    if (!h) return;
    if (Math.abs(h - fe.getBoundingClientRect().height) > 2) fe.style.height = h + "px";
    rootEl.classList.add("mf-fit");
  }
  function syncAll() { syncViewport(); syncHeight(); }
  syncAll();
  try {
    window.parent.addEventListener("scroll", syncViewport, { passive: true });
    window.parent.addEventListener("resize", syncAll);
  } catch (e) {}
  window.addEventListener("scroll", syncViewport, { passive: true });
  /* модалка открывается по клику — к этому моменту координаты кадра должны быть свежими */
  document.addEventListener("pointerdown", () => { bands = null; syncViewport(); }, true);
  window.addEventListener("resize", syncAll);
  window.addEventListener("load", syncAll);
  if (window.ResizeObserver) new ResizeObserver(syncHeight).observe(document.body);
  if (window.MutationObserver) new MutationObserver(syncAll).observe(document.body, { childList: true, subtree: true });
  setTimeout(syncAll, 300);

  /* кнопка «Оформить заказ» на панели страницы рационов открывает окно проверки заказа здесь */
  window.addEventListener("message", (e) => {
    const d = e.data;
    if (!d || !d.type) return;
    if (d.type === "mf-ration-submit") { openOrder(); return; }
    /* хозяин просит прислать сводку заново (после перезагрузки страницы) */
    if (d.type === "mf-ration-sync") { renderSummary(); }
  });

  /* пока открыто окно проверки заказа, страницу-хозяина не прокручиваем:
     иначе рядом с прокруткой окна крутится ещё и страница */
  let modalSent = null, barSent = null;
  function reportModal() {
    const open = !!document.querySelector('.overlay[data-open="true"]');
    const orderOpen = !!document.querySelector('#order-modal[data-open="true"]');
    if (barSent !== !orderOpen) {
      barSent = !orderOpen;
      postToHost({ type: "mf-ration-bar", visible: barSent });
    }
    if (open === modalSent) return;
    modalSent = open;
    try { window.parent.postMessage({ type: "mf-ration-modal", open: open }, "*"); } catch (e) {}
  }
  if (window.MutationObserver) {
    new MutationObserver(reportModal).observe(document.body, { attributes: true, attributeFilter: ["data-open"], subtree: true });
  }
  setTimeout(reportModal, 200);
}

/* сводка для нижней панели страницы-хозяина (калории, итог, дни) */
function postToHost(msg) {
  try { parent.postMessage(msg, "*"); } catch (e) {}
}


/* Внутри кадра нет собственного скролла (он растянут по содержимому), поэтому переходы
   к разделам прокручивают страницу сайта, а не кадр. */
function scrollToEl(el) {
  if (!el) return;
  if (!EMBED) { el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  try {
    const fe = window.frameElement;
    const host = window.parent;
    const top = fe.getBoundingClientRect().top + (host.pageYOffset || 0) + el.getBoundingClientRect().top - 10;
    host.scrollTo({ top, behavior: "smooth" });
  } catch (e) { el.scrollIntoView({ behavior: "smooth", block: "start" }); }
}

function embedOrderPayload() {
  const days = [...state.selected].sort((a, b) => a - b).map((i) => {
    const t = dayTotals(i);
    const ch = dayChanges(i);
    /* состав дня уходит в заказ: блюда с учётом замен и добавок */
    const dishes = MEALS.map((m) => {
      const d = effectiveDish(i, m.key);
      const v = state.variants.get(`${i}|${m.key}`);
      const vl = v ? (VARIANTS[d.code] || []).find((x) => x.code === v) : null;
      const extra = vl && vl.code !== "none" ? " (" + vl.name.toLowerCase() + ")" : "";
      return m.name + ": " + d.name + extra;
    });
    const cat = catOf(i);
    /* замены и варианты — чтобы при возврате из корзины восстановить день как был */
    const ov = {}, vr = {};
    MEALS.forEach((m) => {
      const o = state.overrides.get(`${i}|${m.key}`);
      const v = state.variants.get(`${i}|${m.key}`);
      if (o) ov[m.key] = o.cat + "|" + o.code;
      if (v) vr[m.key] = v;
    });
    return { date: iso(i), cat: cat, catName: catName(cat), price: t.price, kcal: t.kcal, own: ch.own, replaced: ch.replaced, variant: ch.variant, dishes: dishes, ov: ov, vr: vr };
  });
  return { type: "mf-ration-order", days, total: orderTotals().price };
}


/* Если вкладка открыта долго, дата может «перейти» через время отсечения или полночь:
   пересобираем календарь и переносим правки по фактическим датам, а не по индексам. */
function shiftIdxMap(map, oldIso, newIso) {
  const out = new Map();
  for (const [k, v] of map) {
    const parts = String(k).split("|");
    const at = newIso.indexOf(oldIso[Number(parts[0])]);
    if (at >= 0) out.set([at, ...parts.slice(1)].join("|"), v);
  }
  return out;
}

function refreshSchedule() {
  const oldIso = DATES.map(isoOf);
  const oldSel = [...state.selected].map((i) => oldIso[i]);
  const oldOpen = oldIso[state.openDay];
  buildDates();
  const newIso = DATES.map(isoOf);
  if (oldIso[0] === newIso[0]) return false;
  state.dayCat = shiftIdxMap(state.dayCat, oldIso, newIso);
  state.overrides = shiftIdxMap(state.overrides, oldIso, newIso);
  state.variants = shiftIdxMap(state.variants, oldIso, newIso);
  state.saved = shiftIdxMap(state.saved, oldIso, newIso);
  state.selected = new Set(oldSel.map((d) => newIso.indexOf(d)).filter((i) => i >= 0));
  if (!state.selected.size) state.selected = new Set([0, 1, 2]);
  const at = newIso.indexOf(oldOpen);
  state.openDay = at >= 0 ? at : [...state.selected].sort((a, b) => a - b)[0];
  state.swap = "";
  renderAll();
  return true;
}

const state = {
  base: "basic",
  dayCat: new Map(),    // dateIdx -> basic|optimal|premium (рацион конкретного дня)
  selected: new Set([0, 1, 2]),
  overrides: new Map(), // "dateIdx|meal" -> {code,name,kcal,price,cat}
  variants: new Map(),  // "dateIdx|meal" -> variant code
  saved: new Map(),     // "dateIdx|cat" -> {ov, vars} — правки дня, сохранённые для каждого рациона
  openDay: 0,
  mode: "overview",     // overview = краткий список, edit = замена блюд
  compare: new Set(),   // дни, где раскрыто сравнение трёх категорий
  swap: "",             // "dateIdx|meal" — в какой строке открыт выбор замены
  info: new Set(),      // "dateIdx|meal" — где раскрыт состав и КБЖУ
};

/* Рацион дня: если для даты выбрана своя категория — она, иначе базовый рацион заказа. */
const catOf = (i) => state.dayCat.get(i) || state.base;
const catName = (key) => (CATS.find((c) => c.key === key) || CATS[0]).name;

/* Настройки витрины: правятся в админке (admin.html → «Рационы и контакты»),
   хранятся в localStorage, чтобы макет и админка читали одно и то же. */
const SETTINGS_KEY = "mf_site_settings";
/* Меню из админки: файл menu-data.js пересобирается при сохранении в разделе «Рационы» админки */
function mfApplyAdminMenu() {
  const src = window.MF_RATION_MENU;
  if (!src || !src.dishes) return;
  Object.keys(DISHES).forEach((c) => {
    const dishSet = src.dishes[c];
    if (!dishSet) return;
    Object.keys(DISHES[c]).forEach((m) => {
      const list = dishSet[m];
      if (Array.isArray(list) && list.length) {
        DISHES[c][m] = list.map((d) => ({
          code: String(d.code || ""),
          name: String(d.name || ""),
          kcal: Number(d.kcal) || 0,
          price: Number(d.price) || 0
        }));
      }
    });
  });
}
mfApplyAdminMenu();

const DEFAULT_SETTINGS = {
  cal: { basic: [1500, 1700], optimal: [1700, 2000], premium: [1800, 2100] },
  phone: "+7 (351) 2-400-400",
  phoneNote: "Челябинск, ежедневно 9:00–20:00",
  cutoff: "17:00",   // до этого времени (по Челябинску) заказ можно оформить на завтра
};
let SITE = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));

/* Калорийность рационов из админки — приоритетнее локальных настроек страницы */
function mfApplyAdminCal() {
  const src = window.MF_RATION_MENU;
  if (!src || !src.cal) return;
  Object.keys(src.cal).forEach((c) => {
    const r = src.cal[c];
    if (Array.isArray(r) && r.length === 2 && DEFAULT_SETTINGS.cal[c]) {
      DEFAULT_SETTINGS.cal[c] = [Number(r[0]) || 0, Number(r[1]) || 0];
      SITE.cal[c] = DEFAULT_SETTINGS.cal[c].slice();
    }
  });
}

function loadSiteSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
    if (!raw) return;
    if (raw.phone) SITE.phone = String(raw.phone);
    if (raw.phoneNote) SITE.phoneNote = String(raw.phoneNote);
    if (/^([01]\d|2[0-3]):[0-5]\d$/.test(String(raw.cutoff || ""))) SITE.cutoff = String(raw.cutoff);
    if (raw.cal) {
      Object.keys(DEFAULT_SETTINGS.cal).forEach((k) => {
        const v = raw.cal[k];
        if (Array.isArray(v) && v.length === 2 && v.every((x) => Number.isFinite(+x)) && +v[0] > 0 && +v[1] >= +v[0]) {
          SITE.cal[k] = [Math.round(+v[0]), Math.round(+v[1])];
        }
      });
    }
  } catch (e) { /* битые настройки игнорируем — остаются стандартные */ }
}

const num = (n) => Math.round(n).toLocaleString("ru-RU");
const calOf = (cat) => SITE.cal[cat] || DEFAULT_SETTINGS.cal[cat];
const calText = (cat) => `${num(calOf(cat)[0])}–${num(calOf(cat)[1])} ккал`;

function applySiteSettings() {
  const a = document.getElementById("head-phone");
  if (a) {
    a.href = "tel:" + String(SITE.phone).replace(/[^\d+]/g, "");
    const t = document.getElementById("head-phone-num");
    const n = document.getElementById("head-phone-note");
    if (t) t.textContent = SITE.phone;
    if (n) n.textContent = SITE.phoneNote;
  }
}

const rub = (n) => n.toLocaleString("ru-RU") + " ₽";
const DOW = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
const MON = ["января", "февраля", "марта", "апреля", "мая", "июня",
             "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const WD = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
const DELIVERY_TIME = "18:00";

function dishFor(dateIdx, cat, meal) {
  const ov = state.overrides.get(`${dateIdx}|${meal}`);
  if (ov && ov.cat === cat) return ov;
  const list = DISHES[cat][meal];
  return list[dateIdx % list.length];
}

function baseDish(dateIdx, meal) {
  const list = DISHES[catOf(dateIdx)][meal];
  return list[dateIdx % list.length];
}

function effectiveDish(dateIdx, meal) {
  const ov = state.overrides.get(`${dateIdx}|${meal}`);
  if (ov) return ov;
  return baseDish(dateIdx, meal);
}

function dishKcal(dateIdx, meal, dish) {
  const v = state.variants.get(`${dateIdx}|${meal}`);
  if (v) {
    const list = VARIANTS[dish.code] || [];
    const found = list.find((x) => x.code === v);
    if (found) return found.kcal;
  }
  return dish.kcal;
}

function dayTotals(dateIdx) {
  let price = 0, kcal = 0;
  for (const m of MEALS) {
    const d = effectiveDish(dateIdx, m.key);
    price += d.price;
    kcal += dishKcal(dateIdx, m.key, d);
  }
  return { price, kcal };
}

function orderTotals() {
  let price = 0, kcal = 0;
  for (const i of state.selected) {
    const t = dayTotals(i);
    price += t.price;
    kcal += t.kcal;
  }
  const n = state.selected.size || 1;
  return { price, kcal, days: state.selected.size, avgKcal: Math.round(kcal / n) };
}

function renderTariffs() {
  const host = document.getElementById("tariffs-list");
  host.innerHTML = CATS.map((c) => {
    const price = MEALS.reduce((s, m) => s + DISHES[c.key][m.key][0].price, 0);
    return `<button class="tariff ${state.base === c.key ? "on" : ""}" data-cat="${c.key}" aria-pressed="${state.base === c.key}">
      <span class="tariff-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span>
      <span class="tariff-photo"><img decoding="async" src="${BOWL[c.key]}" alt="${c.name}"></span>
      <span class="tariff-body">
        <b class="tariff-name">${c.name}</b>
        <span class="tariff-note">${c.note}</span>
        <span class="tariff-kcal" title="Ориентир по калорийности дня, настраивается в админке"><svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="M12 3c4 4 6 7 6 10a6 6 0 0 1-12 0c0-3 2-6 6-10Z"/></svg>${calText(c.key)}</span>
        <span class="tariff-price">${rub(price)}<i> / день</i></span>
      </span>
    </button>`;
  }).join("");
  host.querySelectorAll(".tariff").forEach((b) => {
    b.addEventListener("click", () => {
      if (b.dataset.cat === state.base) return;
      DATES.forEach((_, i) => stashDay(i));      // запоминаем правки под текущий рацион
      state.base = b.dataset.cat;
      state.dayCat.clear();
      DATES.forEach((_, i) => { dropActive(i); restoreDay(i); });
      renderAll();
      toast("Рацион заказа: " + catName(state.base) + " — применён ко всем датам. Ваши настройки дней сохранены");
    });
  });
}

function datesNote() {
  if (!SCHED) return "";
  const hhmm = String(SITE.cutoff || "17:00");
  const f = (d) => `${d.getDate()} ${MON[d.getMonth()]}`;
  const tomorrow = new Date(SCHED.now); tomorrow.setDate(tomorrow.getDate() + 1);
  if (SCHED.open) {
    return `Сейчас ${String(SCHED.hh).padStart(2, "0")}:${String(SCHED.mm).padStart(2, "0")} — до ${hhmm} заказ ещё можно оформить на <b>${f(DATES[0])}</b> (завтра). Позже ближайшая дата будет ${f(DATES[1])}.`;
  }
  return `Приём на ${f(tomorrow)} сегодня закрыт (был до ${hhmm}). Ближайшая дата доставки — <b>${f(DATES[0])}</b>.`;
}

function renderDates() {
  const note = document.getElementById("dates-note");
  if (note) note.innerHTML = datesNote();
  const lead = document.getElementById("dates-lead");
  if (lead) lead.innerHTML = `Доставка ежедневно вечером. Заказ на завтра принимается до ${String(SITE.cutoff || "17:00")} по Челябинску.`;
  const host = document.getElementById("dates");
  host.innerHTML = DATES.map((d, i) => `
    <button class="date-chip" data-i="${i}" aria-pressed="${state.selected.has(i)}">
      <span class="dow">${DOW[d.getDay()]}</span>
      <span class="day">${d.getDate()}</span>
      <span class="mon">${MON[d.getMonth()].slice(0, 3)}</span>
      <span class="dc-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12.5 9.5 18 20 6.5"/></svg></span>
    </button>`).join("");
  host.querySelectorAll(".date-chip").forEach((b) => {
    b.addEventListener("click", () => {
      const i = Number(b.dataset.i);
      if (state.selected.has(i)) {
        if (state.selected.size <= MIN_DAYS) {
          toast(`Минимум ${MIN_DAYS} дня — снимите другую дату`);
          return;
        }
        state.selected.delete(i);
      } else {
        if (state.selected.size >= MAX_DAYS) {
          toast(`Максимум ${MAX_DAYS} дней`);
          return;
        }
        state.selected.add(i);
        state.openDay = i;
      }
      renderAll();
    });
  });
}

/* ---------- рацион конкретного дня ---------- */
/* Правки дня хранятся отдельно для каждого рациона: переключили рацион и вернулись —
   замены на месте. Сброс к стандартному набору — кнопка «Стандартный набор» у дня. */
function stashDay(i) {
  const cat = catOf(i);
  const ov = new Map(), vars = new Map();
  MEALS.forEach((m) => {
    const k = `${i}|${m.key}`;
    if (state.overrides.has(k)) ov.set(m.key, state.overrides.get(k));
    const v = state.variants.get(k);
    if (v && v !== "none") vars.set(m.key, v);
  });
  const key = `${i}|${cat}`;
  if (ov.size || vars.size) state.saved.set(key, { ov, vars });
  else state.saved.delete(key);
}

function dropActive(i) {
  [...state.overrides.keys()].forEach((k) => { if (k.startsWith(i + "|")) state.overrides.delete(k); });
  [...state.variants.keys()].forEach((k) => { if (k.startsWith(i + "|")) state.variants.delete(k); });
  state.swap = "";
}

function restoreDay(i) {
  const rec = state.saved.get(`${i}|${catOf(i)}`);
  if (!rec) return;
  rec.ov.forEach((d, meal) => state.overrides.set(`${i}|${meal}`, d));
  rec.vars.forEach((v, meal) => state.variants.set(`${i}|${meal}`, v));
}

function resetDay(i) {
  CATS.forEach((c) => state.saved.delete(`${i}|${c.key}`));
  dropActive(i);
  state.dayCat.delete(i);
  renderAll();
  toast(`${DATES[i].getDate()} ${MON[DATES[i].getMonth()]}: стандартный набор рациона ${catName(state.base)}`);
}

function resetAllDays() {
  state.saved.clear();
  state.dayCat.clear();
  DATES.forEach((_, i) => dropActive(i));
  renderAll();
  toast("Все замены сброшены — меню по базовому рациону");
}

function setDayCat(i, cat) {
  if (!DATES[i] || cat === catOf(i)) return false;
  stashDay(i);                                  // правки текущего рациона остаются в памяти
  if (cat === state.base) state.dayCat.delete(i);
  else state.dayCat.set(i, cat);
  dropActive(i);
  restoreDay(i);                                // возвращаем то, что уже настраивали под этот рацион
  renderAll();
  toast(`${DATES[i].getDate()} ${MON[DATES[i].getMonth()]}: рацион ${catName(cat)}`);
  return true;
}

function baseDayPrice(i) {
  return MEALS.reduce((s, m) => {
    const list = DISHES[state.base][m.key];
    return s + list[i % list.length].price;
  }, 0);
}

/* Калорийность заказа: пока день не правили — диапазон рациона из настроек,
   после замен — факт по выбранным блюдам. Общая и в среднем на день. */
function kcalSummary() {
  let min = 0, max = 0, edits = 0;
  const days = [...state.selected];
  days.forEach((i) => {
    const ch = dayChanges(i);
    if (ch.replaced || ch.variant) {
      edits++;
      const k = dayTotals(i).kcal;
      min += k; max += k;
    } else {
      const r = calOf(catOf(i));
      min += r[0]; max += r[1];
    }
  });
  const n = days.length;
  return {
    min, max, n, edits,
    exact: min === max,
    avgMin: n ? Math.round(min / n) : 0,
    avgMax: n ? Math.round(max / n) : 0,
  };
}

function kcalParts() {
  const s = kcalSummary();
  if (!s.n) return { main: "—", sub: "" };
  return {
    main: s.exact ? `${num(s.min)} ккал` : `${num(s.min)}–${num(s.max)} ккал`,
    sub: s.exact ? `${num(s.avgMin)} ккал/день` : `${num(s.avgMin)}–${num(s.avgMax)} ккал/день`,
  };
}

function catSwitchHtml(i) {
  const cur = catOf(i);
  const delta = dayTotals(i).price - baseDayPrice(i);
  let note = "";
  if (cur !== state.base && delta !== 0) {
    const sign = delta > 0 ? "+" : "−";
    note = `<span class="cat-delta ${delta > 0 ? "plus" : "minus"}" title="Разница с рационом ${catName(state.base).toLowerCase()}">${sign}${Math.abs(delta).toLocaleString("ru-RU")} ₽ к цене дня</span>`;
  }
  const reset = dayChanges(i).changed
    ? `<button class="day-reset" data-resetday="${i}" title="Вернуть стандартные блюда рациона ${catName(cur)}">↺ Стандартный набор</button>`
    : "";
  return `<div class="cat-row"><div class="daycat" role="group" aria-label="Рацион дня">${CATS.map((c) =>
    `<button class="cat-btn ${c.key === cur ? "on" : ""}" data-setcat="${i}|${c.key}" aria-pressed="${c.key === cur}">${c.name}</button>`).join("")}</div>${note}${reset}</div>`;
}

const dayTitle = (i) => {
  const t = DATES[i].toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" });
  return t.charAt(0).toUpperCase() + t.slice(1);
};

/* Строка меню дня: краткий вид или подробный (замены), с раскрытием */
function thumbsHtml(i) {
  return `<span class="thumbs">${MEALS.map((m) => {
    const d = effectiveDish(i, m.key);
    return `<img decoding="async" src="${THUMB[m.key]}" alt="${m.name}: ${d.name}" title="${m.name}: ${d.name}">`;
  }).join("")}</span>`;
}

function menuRowHtml(i, edit) {
  const t = dayTotals(i);
  const own = state.dayCat.has(i) && state.dayCat.get(i) !== state.base;
  const open = state.openDay === i;
  const cmp = state.compare.has(i);
  let body = "";
  if (open) {
    if (edit) {
      body = `${catSwitchHtml(i)}
        <div class="day-tools"><button class="mini" data-compare="${i}">${cmp ? "Скрыть сравнение" : "Сравнить три категории"}</button></div>
        ${cmp
          ? `<div class="cols">${CATS.map((c) => colHtml(i, c)).join("")}</div>
             <div class="cmp-hint">Нажмите на блок с блюдами — этот рацион встанет на весь день</div>`
          : `<div class="meal-list">${MEALS.map((m) => mealRowHtml(i, m)).join("")}</div>`}`;
    } else {
      body = `${catSwitchHtml(i)}
        <ul class="brief-meals">${MEALS.map((m) => {
          const d = effectiveDish(i, m.key);
          const rep = state.overrides.has(`${i}|${m.key}`);
          return `<li><span class="bm">${m.name}</span><span class="bn">${d.name}${rep ? ' <span class="badge">замена</span>' : ""}</span><span class="bk">${dishKcal(i, m.key, d)} ккал</span><span class="bp">${d.price} ₽</span></li>`;
        }).join("")}</ul>
        <div class="brief-foot"><button class="mini" data-edit-day="${i}">Заменить блюда</button>
        <span class="dmeta">Любое блюдо можно заменить на блюдо другой категории — цена дня пересчитается</span></div>`;
    }
  }
  return `<section class="mrow${open ? " open" : ""}${edit ? " edit" : ""}" id="day-${i}" data-i="${i}">
    <div class="mrow-head" data-toggle="${i}">
      <div class="mrow-when">
        <b>${dayTitle(i)}</b>
        <span>${catName(catOf(i))}${own ? " · рацион дня" : ""} · доставка вечером</span>
      </div>
      ${thumbsHtml(i)}
      <div class="mrow-nums"><b>${rub(t.price)}</b><span>${t.kcal} ккал</span></div>
      <span class="chev" aria-hidden="true"></span>
    </div>
    ${open ? `<div class="mrow-body">${body}</div>` : ""}
    ${window.mfMenuExtrasRow ? window.mfMenuExtrasRow(i, edit) : ""}
  </section>`;
}

function vLabel(m) {
  return m.key === "breakfast" ? "Соус" : m.key === "snack" ? "Топпинг" : "Вариант";
}

/* ── Краткий список: карточки дней по 3 в строку, замена и состав на месте ── */

const ICO = {
  cal: '<path d="M7 3v3M17 3v3M4 8h16M6 5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
  breakfast: '<path d="M4 8h10v5a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8zM14 9h3a2.5 2.5 0 0 1 0 5h-3M4 21h10"/>',
  lunch: '<path d="M3 11h18a9 9 0 0 1-18 0zM12 3v6M9 6l3 3 3-3"/>',
  snack: '<path d="M12 7c-3.2-3-7-1-7 3 0 4 3.2 8.6 4.6 8.6.9 0 1.5-.6 2.4-.6s1.5.6 2.4.6C15.8 18.6 19 14 19 10c0-4-3.8-6-7-3z"/>',
  dinner: '<path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 3v2.5"/>',
  swap: '<path d="M3 8h13M13 4.5L16.5 8 13 11.5M21 16H8M11 12.5L7.5 16 11 19.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
};
const mic = (k) => `<svg viewBox="0 0 24 24" class="ico" aria-hidden="true">${ICO[k] || ""}</svg>`;

function dishInfo(code) {
  return (typeof DISH_INFO !== "undefined" && DISH_INFO[code]) || { comp: "", p: 0, f: 0, c: 0, w: 0 };
}

function infoHtml(i, m, d) {
  const x = dishInfo(d.code);
  const kcal = dishKcal(i, m.key, d);
  return `<div class="dc-comp"><b>Состав:</b> ${x.comp || "уточняется"}</div>
    <div class="dc-kbju"><span><b>${kcal}</b> ккал</span><span>Б <b>${x.p}</b> г</span><span>Ж <b>${x.f}</b> г</span><span>У <b>${x.c}</b> г</span>${x.w ? `<span>порция ${x.w} г</span>` : ""}</div>`;
}

function pickHtml(i, m, cur) {
  // замены — блюда того же дня и того же приёма пищи, но из других рационов
  const alts = CATS.map((c) => ({ ...dishFor(i, c.key, m.key), cat: c.key }));
  alts.sort((a, b) => (a.code === cur.code ? -1 : b.code === cur.code ? 1 : a.price - b.price));
  const vlist = VARIANTS[cur.code];
  const vcur = state.variants.get(`${i}|${m.key}`) || "none";
  return `<div class="pick-head"><span>Чем заменить ${m.name.toLowerCase()}</span><button class="pick-x" data-swap-x aria-label="Закрыть">×</button></div>
    <div class="pick-grid">${alts.map((d) => {
      const isCur = d.code === cur.code;
      const diff = d.price - cur.price;
      const dtxt = isCur ? "сейчас" : diff === 0 ? "0 ₽" : (diff > 0 ? "+" : "−") + Math.abs(diff) + " ₽";
      return `<button class="pick" data-pick="${i}|${m.key}|${d.cat}|${d.code}"${isCur ? " data-cur" : ""}>
        <span class="pick-ico"><svg viewBox="0 0 24 24" class="ico" aria-hidden="true">${isCur ? ICO.check : ICO.plus}</svg></span>
        <span>${d.name}<span class="pick-meta">${catName(d.cat)} · ${d.price} ₽ · ${d.kcal} ккал</span></span>
        <span class="pick-diff${diff > 0 ? " plus" : ""}">${dtxt}</span>
      </button>`;
    }).join("")}</div>
    ${vlist ? `<div class="pick-var"><span class="pv-lbl">${vLabel(m)}</span>${vlist.map((v) => `<button class="chip${v.code === vcur ? " on" : ""}" data-variant="${i}|${m.key}|${v.code}">${v.name}${v.code === "none" ? "" : ` · ${v.kcal} ккал`}</button>`).join("")}</div>` : ""}`;
}

function briefRowHtml(i, m) {
  const key = `${i}|${m.key}`;
  const d = effectiveDish(i, m.key);
  const kcal = dishKcal(i, m.key, d);
  const isOv = state.overrides.has(key);
  const openInfo = state.info.has(key);
  const openSwap = state.swap === key;
  return `<li class="dc-row${openSwap ? " on" : ""}">
      <span class="dc-mico">${mic(m.key)}</span>
      <span class="dc-label">${m.name}</span>
      <span class="dc-body">
        <button class="dc-name" data-info="${key}" aria-expanded="${openInfo}" title="Состав и КБЖУ">${d.name}${isOv ? '<span class="badge">замена</span>' : ""}</button>
        <span class="dc-kcal">${kcal} ккал</span>
      </span>
      <button class="ico-btn${openSwap ? " on" : ""}" data-swap="${key}" aria-label="Заменить блюдо" title="Заменить блюдо"><svg viewBox="0 0 24 24" class="ico" aria-hidden="true">${ICO.swap}</svg></button>
    </li>
    ${openInfo ? `<li class="dc-info">${infoHtml(i, m, d)}</li>` : ""}
    ${openSwap ? `<li class="dc-pick">${pickHtml(i, m, d)}</li>` : ""}`;
}

function briefCardHtml(i) {
  const t = dayTotals(i);
  const own = state.dayCat.has(i) && state.dayCat.get(i) !== state.base;
  const photo = THUMB[MEALS[i % MEALS.length].key];
  return `<section class="day-card" id="day-${i}" data-i="${i}">
    <div class="dc-head">
      <div class="dc-when">
        <span class="dc-date">${dayTitle(i)}</span>
        <span class="dc-sub">${catName(catOf(i))}${own ? " · рацион дня" : ""} · доставка вечером</span>
      </div>
      <img class="dc-photo" src="${photo}" alt="" decoding="async">
    </div>
    <div class="dc-nums"><b>${rub(t.price)}</b><span>${t.kcal} ккал</span></div>
    <ul class="dc-meals">${MEALS.map((m) => briefRowHtml(i, m)).join("")}</ul>
    <div class="dc-foot"><span>${state.selected.size} из ${MAX_DAYS} дней</span><button class="mini" data-edit-day="${i}">Подробно →</button></div>
    ${window.mfMenuExtrasBrief ? window.mfMenuExtrasBrief(i) : ""}
  </section>`;
}

function replaceInBrief(i, meal, cat, code) {
  const key = `${i}|${meal}`;
  const dish = DISHES[cat][meal].find((d) => d.code === code);
  if (!dish) return;
  const base = baseDish(i, meal);
  if (cat === catOf(i) && dish.code === base.code) state.overrides.delete(key);
  else state.overrides.set(key, { ...dish, cat });
  state.variants.delete(key);
  state.swap = "";
  renderAll();
  toast("Блюдо заменено · цена дня пересчитана");
}

/* Один приём пищи в режиме замен */
function mealRowHtml(i, m) {
  const key = `${i}|${m.key}`;
  const dish = effectiveDish(i, m.key);
  const isOv = state.overrides.has(key);
  const vlist = VARIANTS[dish.code];
  const vcur = state.variants.get(key) || "none";
  const kcal = dishKcal(i, m.key, dish);
  return `<div class="meal ${isOv ? "replaced" : ""}">
    <div class="meal-label">${m.name}</div>
    <div class="dish">
      <div class="dish-main">
        <div class="dish-name">${dish.name}${isOv ? ' <span class="badge">замена</span>' : ""}</div>
        <div class="dish-meta">${kcal} ккал</div>
      </div>
      <div class="dish-price">${dish.price} ₽</div>
    </div>
    <label class="vfield${vlist ? "" : " ghost"}"><span>${vlist ? vLabel(m) : "—"}</span>${vlist ? `<select class="variant-sel" data-i="${i}" data-meal="${m.key}">
        ${vlist.map((v) => `<option value="${v.code}" ${v.code === vcur ? "selected" : ""}>${v.name} · ${v.kcal} ккал</option>`).join("")}
      </select>` : `<span class="vnone">—</span>`}</label>
    <div class="dish-actions">
      <button class="mini" data-replace="${key}">Заменить</button>
      ${isOv ? `<button class="mini" data-reset="${key}">Вернуть</button>` : ""}
    </div>
  </div>`;
}

/* Колонка категории в режиме сравнения: клик по блоку = выбрать рацион дня */
function colHtml(i, c) {
  const taken = c.key === catOf(i);
  const meals = MEALS.map((m) => {
    // в выбранной колонке показываем фактическое блюдо дня (с заменой), в остальных — базовое меню категории
    const dish = taken ? effectiveDish(i, m.key) : dishFor(i, c.key, m.key);
    const isOv = taken && state.overrides.has(`${i}|${m.key}`);
    const vlist = VARIANTS[dish.code];
    const vcur = state.variants.get(`${i}|${m.key}`) || "none";
    const kcal = dishKcal(i, m.key, dish);
    return `<div class="meal ${isOv ? "replaced" : ""}">
      <div class="meal-label">${m.name}</div>
      <div class="dish">
        <div class="dish-main">
          <div class="dish-name">${dish.name}${isOv ? ' <span class="badge">замена</span>' : ""}</div>
          <div class="dish-meta">${kcal} ккал</div>
        </div>
        <div class="dish-price">${dish.price} ₽</div>
      </div>
      <label class="vfield${taken ? "" : " ghost"}"><span>${vLabel(m)}</span>${vlist ? `<select class="variant-sel" data-i="${i}" data-meal="${m.key}">
          ${vlist.map((v) => `<option value="${v.code}" ${v.code === vcur ? "selected" : ""}>${v.name} · ${v.kcal} ккал</option>`).join("")}
        </select>` : `<span class="vnone">—</span>`}</label>
      <div class="dish-actions${taken ? "" : " ghost"}">
        <button class="mini" data-replace="${i}|${m.key}">Заменить</button>
        ${isOv ? `<button class="mini" data-reset="${i}|${m.key}">Вернуть</button>` : ""}
      </div>
    </div>`;
  }).join("");
  const sum = taken ? dayTotals(i).price : MEALS.reduce((s, m) => s + dishFor(i, c.key, m.key).price, 0);
  return `<div class="col ${taken ? "taken" : ""}" data-colcat="${c.key}" data-i="${i}">
    <div class="col-head"><b>${c.name}</b><span>${sum} ₽</span></div>
    ${meals}
    ${taken ? '<div class="col-flag">выбран на этот день</div>' : '<div class="col-flag">нажмите, чтобы выбрать</div>'}
  </div>`;
}

function dayEditHtml(i) {
  const t = dayTotals(i);
  const own = state.dayCat.has(i) && state.dayCat.get(i) !== state.base;
  const open = state.openDay === i;
  const cmp = state.compare.has(i);
  const body = cmp
    ? `<div class="cols">${CATS.map((c) => colHtml(i, c)).join("")}</div>
       <div class="cmp-hint">Нажмите на блок с блюдами — этот рацион встанет на весь день</div>`
    : `<div class="meal-list">${MEALS.map((m) => mealRowHtml(i, m)).join("")}</div>`;
  return `<section class="menu-day ${cmp ? "cmp" : ""}" data-open="${open}" data-i="${i}" id="day-${i}">
    <div class="menu-day-head" data-toggle="${i}">
      <div>
        <div class="dtitle">${dayTitle(i)}${own ? ' <span class="daycat-tag">рацион дня</span>' : ""}</div>
        <div class="dmeta">${catName(catOf(i))} · доставка вечером</div>
      </div>
      ${catSwitchHtml(i)}
      <div class="dright">
        <div class="dsum">${rub(t.price)}</div>
        <div class="dmeta">${t.kcal} ккал</div>
        <span class="chev">▾</span>
      </div>
    </div>
    <div class="menu-day-body">
      ${body}
      ${window.mfMenuExtrasEdit ? window.mfMenuExtrasEdit(i) : ""}
      <div class="day-tools">
        <button class="mini" data-compare="${i}">${cmp ? "Скрыть сравнение" : "Сравнить три категории"}</button>
      </div>
    </div>
  </section>`;
}

function renderMenu() {
  const host = document.getElementById("menu-list");
  const days = [...state.selected].sort((a, b) => a - b);
  const ovBtn = document.getElementById("mode-overview");
  const edBtn = document.getElementById("mode-edit");
  if (ovBtn && edBtn) {
    ovBtn.classList.toggle("on", state.mode !== "edit");
    edBtn.classList.toggle("on", state.mode === "edit");
    ovBtn.setAttribute("aria-pressed", String(state.mode !== "edit"));
    edBtn.setAttribute("aria-pressed", String(state.mode === "edit"));
  }
  if (!days.length) {
    host.innerHTML = `<p class="empty">Сначала отметьте даты доставки — здесь появится меню на выбранные дни.</p>`;
    return;
  }
  host.innerHTML = state.mode === "edit"
    ? days.map((i) => menuRowHtml(i, true)).join("")
    : `<div class="day-grid">${days.map((i) => briefCardHtml(i)).join("")}</div>`;
  bindMenu(host);
}

function bindMenu(host) {
  host.querySelectorAll("[data-info]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const k = el.dataset.info;
      if (state.info.has(k)) state.info.delete(k); else state.info.add(k);
      state.swap = "";
      renderAll();
    });
  });
  host.querySelectorAll("[data-swap]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const k = el.dataset.swap;
      state.swap = state.swap === k ? "" : k;
      renderAll();
    });
  });
  host.querySelectorAll("[data-swap-x]").forEach((el) => {
    el.addEventListener("click", (e) => { e.stopPropagation(); state.swap = ""; renderAll(); });
  });
  host.querySelectorAll("[data-pick]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const [i, meal, cat, code] = el.dataset.pick.split("|");
      replaceInBrief(Number(i), meal, cat, code);
    });
  });
  host.querySelectorAll("[data-variant]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const [i, meal, v] = el.dataset.variant.split("|");
      state.variants.set(`${i}|${meal}`, v);
      renderAll();
    });
  });
  host.querySelectorAll("[data-resetday]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      resetDay(Number(el.dataset.resetday));
    });
  });
  host.querySelectorAll("[data-setcat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const [iStr, cat] = el.dataset.setcat.split("|");
      setDayCat(Number(iStr), cat);
    });
  });
  host.querySelectorAll("[data-edit-day]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      state.mode = "edit";
      state.openDay = Number(el.dataset.editDay);
      renderAll();
      scrollToEl(document.getElementById("menu"));
    });
  });
  host.querySelectorAll("[data-brief]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      state.mode = "overview";
      renderAll();
    });
  });
  host.querySelectorAll("[data-toggle]").forEach((el) => {
    el.addEventListener("click", () => {
      const i = Number(el.dataset.toggle);
      state.openDay = state.openDay === i ? -1 : i;
      renderAll();
    });
  });
  host.querySelectorAll("[data-compare]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const i = Number(el.dataset.compare);
      if (state.compare.has(i)) state.compare.delete(i);
      else state.compare.add(i);
      renderAll();
    });
  });
  // клик по блоку с блюдами = поставить этот рацион на день
  host.querySelectorAll(".col[data-colcat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("button, select, option")) return;
      setDayCat(Number(el.dataset.i), el.dataset.colcat);
    });
  });
  host.querySelectorAll("[data-replace]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      openReplace(el.dataset.replace);
    });
  });
  host.querySelectorAll("[data-reset]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const key = el.dataset.reset;
      state.overrides.delete(key);
      state.variants.delete(key);
      renderAll();
    });
  });
  host.querySelectorAll(".variant-sel").forEach((el) => {
    el.addEventListener("change", (e) => {
      e.stopPropagation();
      state.variants.set(`${el.dataset.i}|${el.dataset.meal}`, el.value);
      renderMenu();
      renderSummary();
    });
  });
}

function openReplace(key) {
  const [iStr, meal] = key.split("|");
  const i = Number(iStr);
  const cur = effectiveDish(i, meal);
  const m = MEALS.find((x) => x.key === meal);
  document.getElementById("replace-title").textContent = `${m.name}, ${DATES[i].getDate()} ${MON[DATES[i].getMonth()]}`;
  document.getElementById("replace-sub").textContent =
    `Текущее блюдо: ${cur.name} · ${cur.price} ₽ · ${dishKcal(i, meal, cur)} ккал`;

  document.getElementById("replace-list").innerHTML = CATS.map((c) => {
    const dish = dishFor(i, c.key, meal);
    const diff = dish.price - cur.price;
    const isCur = dish.code === cur.code;
    const diffTxt = diff === 0 ? "0 ₽" : (diff > 0 ? "+" : "−") + Math.abs(diff) + " ₽";
    return `<button class="alt ${isCur ? "current" : ""}" data-pick="${c.key}|${dish.code}">
      <div>
        <div class="who">${c.name}</div>
        <div class="an">${dish.name}</div>
        <div class="am">${dish.kcal} ккал · ${dish.price} ₽</div>
      </div>
      <div class="diff ${diff > 0 ? "plus" : diff < 0 ? "minus" : ""}">${isCur ? "выбрано" : diffTxt}</div>
    </button>`;
  }).join("");

  document.getElementById("replace-list").querySelectorAll("[data-pick]").forEach((b) => {
    b.addEventListener("click", () => {
      const [cat, code] = b.dataset.pick.split("|");
      const dish = DISHES[cat][meal].find((x) => x.code === code) || cur;
      if (cat === catOf(i) && code === baseDish(i, meal).code) {
        state.overrides.delete(key);
      } else {
        state.overrides.set(key, { ...dish, cat });
      }
      state.variants.delete(key);
      closeModal("replace-modal");
      renderAll();
      toast("Блюдо заменено · сумма пересчитана на сервере");
    });
  });
  openModal("replace-modal");
}

function renderSummary() {
  const t = orderTotals();
  document.getElementById("sum-days").textContent = `${t.days} / ${MAX_DAYS}`;
  const kp = kcalParts();
  const kEl = document.getElementById("sum-kcal");
  kEl.innerHTML = kp.sub ? `${kp.main}<small>${kp.sub}</small>` : kp.main;
  kEl.title = "Пока меню не меняли — диапазон выбранного рациона. После замен считается по фактическим блюдам.";
  document.getElementById("sum-total").textContent = rub(t.price);
  document.getElementById("btn-order").disabled = t.days < MIN_DAYS;

  // «Заказать быстро, без изменений» доступна только когда в заказе нет правок
  const cleanBtn = document.getElementById("btn-order-clean");
  if (cleanBtn) {
    const changed = [...state.selected].some((i) => dayChanges(i).changed);
    cleanBtn.disabled = changed;
    cleanBtn.setAttribute("aria-disabled", changed ? "true" : "false");
    cleanBtn.title = changed ? "В заказе есть изменения: эта кнопка оформила бы меню без них — используйте «Оформить заказ»" : "";
    const hint = document.getElementById("clean-hint");
    if (hint) {
      if (!hint.dataset.orig) hint.dataset.orig = hint.textContent;
      hint.dataset.changed = changed ? "1" : "";
      hint.textContent = changed
        ? "В заказе уже есть изменения — оформите через «Оформить заказ», иначе они не сохранятся."
        : hint.dataset.orig;
    }
  }

  const resetAllBtn = document.getElementById("btn-reset-all");
  if (resetAllBtn) resetAllBtn.hidden = ![...state.selected].some((i) => dayChanges(i).changed);

  const own = [...state.selected].filter((i) => state.dayCat.has(i) && state.dayCat.get(i) !== state.base).length;
  const cats = document.getElementById("sum-cats");
  const catsText = own
    ? `${catName(state.base)} + ${own} ${pluralRu(own, "замена", "замены", "замен")}`
    : catName(state.base);
  if (cats) cats.textContent = catsText;
  if (EMBED) {
    postToHost({
      type: "mf-ration-summary",
      days: t.days,
      maxDays: MAX_DAYS,
      kcal: kp.main,
      cats: catsText,
      total: rub(t.price),
      canOrder: t.days >= MIN_DAYS,
    });
  }

  const c = document.getElementById("counter");
  const n = state.selected.size;
  const word = n % 10 === 1 && n % 100 !== 11 ? "день" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "дня" : "дней";
  if (n < MIN_DAYS) c.innerHTML = `Выбрано: <b>${n}</b> ${word} — нужно от ${MIN_DAYS} до ${MAX_DAYS}`;
  else c.innerHTML = `Выбрано: <b>${n}</b> ${word}`;
  c.classList.toggle("err", n < MIN_DAYS || n > MAX_DAYS);

  const step = document.getElementById("step-3");
  if (step) step.classList.toggle("active", n >= MIN_DAYS);
}

function renderAll() {
  renderTariffs();
  renderDates();
  renderMenu();
  renderSummary();
}

function openModal(id) {
  document.getElementById(id).dataset.open = "true";
  if (EMBED && id === "order-modal") {
    postToHost({ type: "mf-ration-bar", visible: false });
    /* кадр длиннее окна браузера: если видимой части кадра меньше, чем нужно окну,
       подтягиваем страницу-хозяина, иначе окно обрезается по нижней границе кадра */
    try {
      const fe = window.frameElement, pw = window.parent;
      if (fe) {
        const fr = fe.getBoundingClientRect();
        const vis = Math.min(fr.bottom, pw.innerHeight) - Math.max(fr.top, 0);
        if (vis < 520) {
          const y = Math.max(0, pw.scrollY + fr.bottom - pw.innerHeight + 24);
          pw.scrollTo({ top: y, behavior: "auto" });
        }
      }
    } catch (e) {}
    if (typeof syncViewport === "function") syncViewport();
  }
}
function closeModal(id) {
  document.getElementById(id).dataset.open = "false";
  if (EMBED && id === "order-modal") postToHost({ type: "mf-ration-bar", visible: true });
}

let toastTimer;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function dayChanges(i) {
  // что именно изменено в дне: рацион дня, замены блюд, другие варианты
  let replaced = 0, variant = 0;
  MEALS.forEach((m) => {
    const k = `${i}|${m.key}`;
    if (state.overrides.has(k)) replaced++;
    const v = state.variants.get(k);
    if (v && v !== "none") variant++;
  });
  const own = state.dayCat.has(i) && state.dayCat.get(i) !== state.base;
  return { own, replaced, variant, changed: own || replaced > 0 || variant > 0 };
}

function pluralRu(n, one, few, many) {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b === 1) return one;
  if (b >= 2 && b <= 4) return few;
  return many;
}

function changesText(c) {
  const parts = [];
  if (c.replaced) parts.push(`${c.replaced} ${pluralRu(c.replaced, "замена", "замены", "замен")}`);
  if (c.variant) parts.push(`${c.variant} ${pluralRu(c.variant, "вариант", "варианта", "вариантов")}`);
  if (c.own) parts.push("свой рацион");
  return parts.join(", ");
}

function renderOrderPreview() {
  const t = orderTotals();
  let changedDays = 0;
  const rows = [...state.selected].sort((a, b) => a - b).map((i) => {
    const d = DATES[i];
    const own = state.dayCat.has(i) && state.dayCat.get(i) !== state.base;
    const label = own ? `${catName(catOf(i))} вместо ${CAT_GEN[state.base]}` : catName(catOf(i));
    const ch = dayChanges(i);
    if (ch.changed) changedDays++;
    return `<div class="order-line"><span class="ol-name">${d.getDate()} ${MON[d.getMonth()]}, ${label}</span><b>${rub(dayTotals(i).price)}</b></div>`;
  }).join("");
  document.getElementById("order-preview").innerHTML = rows;
  const total = document.getElementById("mo-total");
  if (total) total.textContent = rub(t.price);
  const meta = document.getElementById("mo-meta");
  if (meta) meta.textContent = `${t.days} ${pluralRu(t.days, "день", "дня", "дней")} · ${kcalParts().main} · ${changedDays ? `с изменениями ${changedDays} из ${t.days}` : "все дни без изменений"}`;
  const dost = document.getElementById("mo-dost");
  if (dost) {
    const idx = [...state.selected].sort((a, b) => a - b)[0];
    const d = DATES[idx];
    dost.textContent = d ? `${d.getDate()} ${MON[d.getMonth()]}, ${WD[d.getDay()]}, ${DELIVERY_TIME}` : "—";
  }
}

// Баннер в подвале: заменяется в админке (mockups/admin.html → «Баннер в подвале»).
// Хранится в localStorage как { src, href, hidden }, изображение сжимается до 1600 px.
function applyFooterBanner() {
  const wrap = document.getElementById("foot-banner-wrap");
  const img = document.getElementById("foot-banner-img");
  const a = document.getElementById("foot-banner-link");
  if (!wrap || !img || !a) return;
  let cfg = null;
  try { cfg = JSON.parse(localStorage.getItem("mf_footer_banner") || "null"); } catch (e) { cfg = null; }
  if (!cfg) return;
  if (cfg.hidden) { wrap.style.display = "none"; return; }
  if (cfg.src) img.src = cfg.src;
  if (cfg.href) a.href = cfg.href;
  if (cfg.blank && /^https?:/i.test(a.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  else { a.removeAttribute("target"); a.removeAttribute("rel"); }
}

function openOrder() {
  if (state.selected.size < MIN_DAYS) { toast(`Выберите минимум ${MIN_DAYS} даты`); return; }
  renderOrderPreview();
  openModal("order-modal");
  if (window.mfLoadExtras) window.mfLoadExtras();   /* перенесённые блюда подтягиваем с сервера */
}

function bindShell() {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }
  applyFooterBanner();
}

document.addEventListener("DOMContentLoaded", () => {
  loadSiteSettings();
  mfApplyAdminCal();
  applySiteSettings();
  buildDates();
  // страницы без конструктора (политика и т. п.) — только общая обвязка
  if (!document.getElementById("order-form") || !document.getElementById("orderbar")) {
    bindShell();
    return;
  }
  // ?mode=edit открывает режим замен (удобно для демонстрации и скриншотов)
  const q = new URLSearchParams(location.search);
  if (q.get("mode") === "edit") state.mode = "edit";
  (q.get("cmp") || "").split(",").filter((x) => x !== "").forEach((x) => state.compare.add(Number(x)));
  // ?swap=0|breakfast — раскрыть замену, ?info=0|breakfast — состав (для скриншотов и демо)
  if (q.get("swap")) state.swap = q.get("swap");
  if (q.get("info")) q.get("info").split(",").forEach((k) => state.info.add(k));
  // ?daycat=1|premium — свой рацион у дня, ?cart=1 — открыть корзину (демо и скриншоты)
  (q.get("daycat") || "").split(",").filter((x) => x.includes("|")).forEach((x) => {
    const [i, cat] = x.split("|");
    if (cat && cat !== state.base) state.dayCat.set(Number(i), cat);
  });
  if (q.get("openday") !== null) state.openDay = Number(q.get("openday"));
  if (q.get("cart")) setTimeout(() => openOrder(), 60);
  renderAll();

  document.getElementById("btn-order").addEventListener("click", openOrder);
  const resetAll = document.getElementById("btn-reset-all");
  if (resetAll) resetAll.addEventListener("click", resetAllDays);
  const clean = document.getElementById("btn-order-clean");
  if (clean) clean.addEventListener("click", () => { if (!clean.disabled) openOrder(); });
  const setMode = (mode) => {
    state.mode = mode;
    /* при смене вида закрываем раскрытый список блюд из корзины */
    state.menuPickKey = "";
    state.menuPick = new Set();
    state.menuQ = new Map();
    if (mode === "edit" && state.openDay < 0) state.openDay = [...state.selected].sort((a, b) => a - b)[0];
    renderAll();
    document.getElementById("menu").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const ovBtn = document.getElementById("mode-overview");
  const edBtn = document.getElementById("mode-edit");
  if (ovBtn) ovBtn.addEventListener("click", () => setMode("overview"));
  if (edBtn) edBtn.addEventListener("click", () => setMode("edit"));
  // шаги: переход по клику + подсветка текущего раздела
  document.querySelectorAll(".step[data-goto]").forEach((b) => {
    b.addEventListener("click", () => {
      const el = document.getElementById(b.dataset.goto);
      scrollToEl(el);
      setStep(b.id.replace("step-", ""));
    });
  });
  const stepOrder = document.getElementById("step-4");
  if (stepOrder) stepOrder.addEventListener("click", () => {
    if (state.selected.size < MIN_DAYS) {
      scrollToEl(document.getElementById("dates-sec"));
      setStep("1");
      toast(`Сначала выберите минимум ${MIN_DAYS} даты`);
      return;
    }
    openOrder();
  });
  const stepSections = [["1", "dates-sec"], ["2", "tariffs"], ["3", "menu"]];
  function setStep(n) {
    document.querySelectorAll(".step").forEach((s) => s.classList.toggle("active", s.id === `step-${n}`));
  }
  function syncSteps() {
    let cur = "1";
    let base = 0;
    if (EMBED) { try { base = window.frameElement.getBoundingClientRect().top; } catch (e) {} }
    stepSections.forEach(([n, id]) => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top + base <= 140) cur = n;
    });
    setStep(cur);
  }
  window.addEventListener("scroll", syncSteps, { passive: true });
  if (EMBED) { try { window.parent.addEventListener("scroll", syncSteps, { passive: true }); } catch (e) {} }
  syncSteps();

  const heroCta = document.getElementById("hero-cta");
  if (heroCta) heroCta.addEventListener("click", () => scrollToEl(document.getElementById("dates-sec")));

  document.querySelectorAll("[data-close]").forEach((b) => {
    b.addEventListener("click", () => closeModal(b.dataset.close));
  });
  document.querySelectorAll(".overlay").forEach((ov) => {
    ov.addEventListener("click", (e) => { if (e.target === ov) closeModal(ov.id); });
  });

  document.getElementById("order-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (EMBED) {
      const payload = embedOrderPayload();
      window.parent.postMessage(payload, "*");
      closeModal("order-modal");
      const n = payload.days.length;
      toast(`${n} ${pluralRu(n, "день", "дня", "дней")} на ${payload.total.toLocaleString("ru-RU")} ₽ — заказ оформлен`);
      return;
    }
    closeModal("order-modal");
    toast("Макет: заказ сохранён в БД, создан платёж Т-Банка, ссылка действует 30 минут");
  });

  document.getElementById("btn-demo-dates").addEventListener("click", () => {
    state.selected = new Set([0, 1, 3, 5, 7]);
    state.openDay = 0;
    renderAll();
  });

  setInterval(refreshSchedule, 30000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshSchedule();
  });
  bindShell();
});

/* =====================================================================================
   Перенос блюд из основной корзины сайта в конкретный день рациона.
   Модуль добавляет только: кнопку «Добавить из корзины» в строке дня, раскрывающийся
   под строкой список блюд основной корзины, блок «Дополнительные блюда» внутри дня и
   пересчёт стоимости дня и итога. Прочие механизмы конструктора не изменяются:
   функции ниже дополняют результат исходных renderOrderPreview()/orderTotals()
   суммой перенесённых блюд. Данные (что куда перенесено) живут в сессии сайта, стоимость
   перенесённых блюд входит в стоимость дня и в итог заказа на странице рационов.
   ===================================================================================== */
(function () {
  if (typeof window === "undefined") return;
  if (typeof state === "undefined" || typeof renderOrderPreview === "undefined") return;

  /* ---- состояние переноса (дополняет существующий state) ---- */
  if (!state.extras) state.extras = new Map();   /* "cat|date" -> [{id,q,price,name,pic}] */
  state.openBasket = state.openBasket || "";     /* "cat|date" раскрытого списка */
  state.pick = state.pick instanceof Set ? state.pick : new Set();  /* id отмеченных блюд */
  state.pickItems = state.pickItems || [];       /* доступные блюда основной корзины */
  state.extraQ = new Map();                      /* "id" -> сколько штук берём в этот день */
  state.pickMsg = state.pickMsg || "";
  state.pickBusy = !!state.pickBusy;
  state.mfBusy = !!state.mfBusy;

  const MF_API = "/ration/";

  function mfEsc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  /* ---- перенесённые блюда: ответ mf_extras_list -> state.extras / state.pickItems ---- */
  function mfApplyExtras(res) {
    if (!res || res.Status !== "Success") return false;
    state.pickItems = res.Items || [];
    const q = new Map();
    (state.pickItems || []).forEach((x) => { q.set(String(x.id), Math.max(1, Number(x.q) || 1)); });
    state.extraQ = q;
    if (res.Extra && typeof res.Extra === "object") {
      const map = new Map();
      Object.keys(res.Extra).forEach((k) => {
        map.set(k, (res.Extra[k] || []).map((x) => ({
          id: Number(x.id),
          q: Number(x.q) || 1,
          price: Number(x.price) || 0,
          name: x.name,
          pic: x.pic,
        })));
      });
      state.extras = map;
    }
    state.extrasLoaded = true;
    return true;
  }

  function mfLoadExtras() {
    if (state.extrasBusy) return;
    state.extrasBusy = true;
    mfApi("mf_extras_list", {}).then((res) => {
      state.extrasBusy = false;
      if (mfApplyExtras(res)) renderOrderPreview();
    });
  }

  /* перенесённые блюда подтягиваем сразу и при каждом открытии окна заказа */
  window.mfLoadExtras = mfLoadExtras;
  mfLoadExtras();
  const mfOrderBtn = document.getElementById("btn-order");
  if (mfOrderBtn) mfOrderBtn.addEventListener("click", () => mfLoadExtras());

  function mfKey(i) { return catOf(i) + "|" + iso(i); }
  function mfExtrasOf(key) { return state.extras.get(key) || []; }
  function mfExtrasSumOfKey(key) {
    return mfExtrasOf(key).reduce((s, e) => s + e.price * e.q, 0);
  }
  function mfExtrasSum(i) { return mfExtrasSumOfKey(mfKey(i)); }
  function mfExtrasTotal() {
    let s = 0;
    state.selected.forEach((i) => { s += mfExtrasSum(i); });
    return s;
  }
  function mfPlural(n, one, two, five) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return two;
    return five;
  }

  /* ---- иконки строки дня и первая дата доставки (оформление окна по макету) ---- */
  const MF_CAL = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M8 3v4M16 3v4M3 10h18"></path></svg>';
  const MF_PLUS = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>';

  function mfDostText() {
    const idx = [...state.selected].sort((a, b) => a - b)[0];
    const d = DATES[idx];
    if (!d) return "\u2014";
    return `${d.getDate()} ${MON[d.getMonth()]}, ${WD[d.getDay()]}, ${DELIVERY_TIME}`;
  }
  function mfApi(act, data) {
    const body = new URLSearchParams(Object.assign({ action: act }, data || {}));
    return fetch(MF_API, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: body.toString(),
    }).then((r) => r.json()).catch(() => null);
  }

  /* ---- своя строка дня в окне оформления: тот же порядок, плюс кнопка и блоки ---- */
  function mfPickHtml(key) {
    const items = state.pickItems || [];
    const badge = items.length
      ? `<span class="ol-pick-badge">${items.length} ${mfPlural(items.length, "блюдо", "блюда", "блюд")} в корзине</span>`
      : "";
    const head = `<div class="ol-pick-h"><span class="ol-pick-t">Блюда из основной корзины</span>${badge}</div>`;
    if (state.pickBusy) return `<div class="ol-pick">${head}<div class="ol-pick-note">Загружаем блюда из корзины\u2026</div></div>`;
    if (state.pickMsg) return `<div class="ol-pick">${head}<div class="ol-pick-note">${mfEsc(state.pickMsg)}</div></div>`;
    if (!items.length) return `<div class="ol-pick">${head}<div class="ol-pick-note">Основная корзина пуста — добавьте блюда в корзину, чтобы перенести их в дни.</div></div>`;

    const added = mfExtrasOf(key);
    const addedId = new Set(added.map((e) => e.id));
    /* любое блюдо основной корзины можно добавить в любой день, даже если оно уже стоит в другом дне */
    const free = items;
    const per = (x) => {
      const e = added.find((z) => z.id === x.id);
      return e ? Math.max(1, Number(e.q) || 1) : 1;
    };
    const sel = added;
    const sum = sel.reduce((s, x) => s + ((x.price || 0) * Math.max(1, Number(x.q) || 1)), 0);
    if (!free.length) return `<div class="ol-pick">${head}<div class="ol-pick-note">Все блюда из основной корзины уже добавлены в другие дни рациона.</div></div>`;
    const rows = free.map((x) => {
      const on = addedId.has(x.id);
      const pic = x.pic
        ? `<img src="${mfEsc(x.pic)}" alt="" loading="lazy" decoding="async">`
        : `<span class="ol-item-np" aria-hidden="true"></span>`;
      return `<label class="ol-item${on ? " on" : ""}">`
        + `<input type="checkbox" data-mf-pick="${x.id}"${on ? " checked" : ""}${state.mfBusy ? " disabled" : ""}>`
        + pic
        + `<span class="ol-item-nw"><span class="ol-item-n">${mfEsc(x.name)}</span>`
        + (x.q > 1 ? `<span class="ol-item-q">в корзине ${x.q} шт.</span>` : "")
        + `</span>`
        + `<b>${rub(x.price * per(x))}</b>`
        + (on ? `<span class="ol-item-step"><button type="button" data-mf-minus="${x.id}" aria-label="меньше">\u2212</button><i>${per(x)} шт.</i><button type="button" data-mf-plus="${x.id}" aria-label="больше">+</button></span>`
             : `<span class="ol-item-step"></span>`)
        + `</label>`;
    }).join("");

    const qty = sel.reduce((s, x) => s + per(x), 0);
    const hint = sel.length
      ? `Выбрано: ${qty} ${mfPlural(qty, "шт.", "шт.", "шт.")} на ${rub(sum)}`
      : "Отметьте блюдо — оно сразу добавится в этот день";

    const foot = `<div class="ol-pick-foot"><span class="ol-pick-sum">${mfEsc(hint)}</span></div>`;

    return `<div class="ol-pick">${head}${rows}${foot}</div>`;
  }

  function mfDayHtml(i) {
    const d = DATES[i];
    const own = state.dayCat.has(i) && state.dayCat.get(i) !== state.base;
    const label = own ? catName(catOf(i)) + " вместо " + CAT_GEN[state.base] : catName(catOf(i));
    const ch = dayChanges(i);
    const tag = "";
    const key = mfKey(i);
    const ex = mfExtrasOf(key);
    const open = state.openBasket === key;

    let extras = "";
    if (ex.length) {
      extras = `<div class="ol-extras"><div class="ol-extras-h">Дополнительные блюда</div>`
        + ex.map((e) => `<div class="ol-extra" data-mf-ex="${e.id}">`
            + `<span class="ol-extra-n">${mfEsc(e.name)}</span>`
            + `<span class="ol-extra-ctl">`
            + `<button type="button" data-mf-ec-minus="${e.id}" aria-label="меньше">\u2212</button>`
            + `<i>${e.q} \u0448\u0442.</i>`
            + `<button type="button" data-mf-ec-plus="${e.id}" aria-label="больше">+</button>`
            + `<button type="button" class="ol-extra-x" data-mf-ex-x="${e.id}" aria-label="убрать из дня" title="Вернуть в корзину">\u00d7</button>`
            + `</span>`
            + `<b>${rub(e.price * e.q)}</b></div>`).join("")
        + `</div>`;
    }

    return `<div class="ol-day${open ? " open" : ""}" data-mf-day="${key}">`
      + `<div class="ol-row">`
      + `<span class="ol-dwrap">`
      + `<span class="ol-date">${d.getDate()} ${MON[d.getMonth()]}, ${WD[d.getDay()]}</span>`
      + `<span class="ol-sub">${label}${tag}</span>`
      + `</span>`
      + `<span class="ol-right">`
      + `<button type="button" class="ol-add" data-mf-add="${key}" aria-expanded="${open ? "true" : "false"}"${state.mfBusy ? " disabled" : ""}>${MF_PLUS}Добавить из корзины</button>`
      + `<b class="ol-price">${rub(dayTotals(i).price + mfExtrasSum(i))}</b>`
      + `</span>`
      + `</div>`
      + mfDayReplHtml(i, ch)
      + extras
      + (open ? mfPickHtml(key) : "")
      + `</div>`;
  }

  /* что именно заменено в дне — для корзины рационов (вместо тега «изменено») */
  function mfDayReplHtml(i, ch) {
    if (!ch || !ch.changed) return "";
    const parts = [];
    MEALS.forEach((m) => {
      const ov = state.overrides.get(`${i}|${m.key}`);
      if (ov) { parts.push(`<span class="ol-repl-i"><span class="ol-repl-m">${m.name}</span> <span class="ol-repl-k">замена:</span> ${mfEsc(ov.name)}</span>`); return; }
      const v = state.variants.get(`${i}|${m.key}`);
      if (v && v !== "none") {
        const d = effectiveDish(i, m.key);
        const vl = (VARIANTS[d.code] || []).find((x) => x.code === v);
        if (vl) parts.push(`<span class="ol-repl-i"><span class="ol-repl-m">${m.name}</span> <span class="ol-repl-k">вариант:</span> ${mfEsc(vl.name.charAt(0).toLowerCase() + vl.name.slice(1))}</span>`);
      }
    });
    if (ch.own) parts.push(`<span class="ol-repl-i"><span class="ol-repl-m">Рацион дня:</span> ${mfEsc(catName(catOf(i)))}</span>`);
    if (!parts.length) return "";
    return `<div class="ol-repls">${parts.join("")}</div>`;
  }

  /* итог заказа = исходный итог конструктора + перенесённые блюда (только по выбранным дням) */
  orderTotals = function () {
    let price = 0, kcal = 0;
    state.selected.forEach((i) => {
      const t = dayTotals(i);
      price += t.price + mfExtrasSum(i);
      kcal += t.kcal;
    });
    const n = state.selected.size || 1;
    return { price, kcal, days: state.selected.size, avgKcal: Math.round(kcal / n) };
  };

  renderOrderPreview = function () {
    const host = document.getElementById("order-preview");
    if (!host) return;
    const t = orderTotals();
    const rows = [...state.selected].sort((a, b) => a - b).map((i) => mfDayHtml(i)).join("");
    host.innerHTML = rows;

    const total = document.getElementById("mo-total");
    if (total) total.textContent = rub(t.price);

    const changedDays = [...state.selected].filter((i) => dayChanges(i).changed).length;
    const extraNote = mfExtrasTotal() > 0
      ? `<div class="mo-add-note">В том числе дополнительные блюда из основной корзины: ${rub(mfExtrasTotal())}</div>`
      : "";
    const meta = document.getElementById("mo-meta");
    if (meta) meta.innerHTML = `${t.days} ${pluralRu(t.days, "день", "дня", "дней")} · ${kcalParts().main} · ${changedDays ? `с изменениями ${changedDays} из ${t.days}` : "все дни без изменений"}` + extraNote;

    /* «В основной корзине: N товаров на X ₽» — как в прототипе корзины рационов */
    const cartEl = document.getElementById("mo-cart");
    if (cartEl) {
      const cart = state.pickItems || [];
      const cnt = cart.reduce((s, x) => s + Math.max(1, Number(x.q) || 1), 0);
      const sum = cart.reduce((s, x) => s + ((Number(x.price) || 0) * Math.max(1, Number(x.q) || 1)), 0);
      cartEl.textContent = cart.length
        ? `В основной корзине: ${cnt} ${pluralRu(cnt, "товар", "товара", "товаров")} на ${rub(sum)}`
        : "Основная корзина пуста";
    }

    const dost = document.getElementById("mo-dost");
    if (dost) dost.textContent = mfDostText();

    const bar = document.getElementById("orderbar");
    if (bar) bar.classList.toggle("on", !!state.selected.size);
  };

  /* ---- действия в окне оформления ---- */
  function mfClosePicker() {
    state.openBasket = "";
    state.pick = new Set();
    state.pickItems = [];
    state.extraQ = new Map();
    state.pickMsg = "";
    state.pickBusy = false;
  }

  /* закрыть список, сохранив уже загруженную основную корзину и перенесённые блюда */
  function mfShutPicker() {
    state.openBasket = "";
    state.pick = new Set();
    state.pickMsg = "";
    state.pickBusy = false;
  }

  function mfTogglePicker(key) {
    if (state.mfBusy) return;
    if (state.openBasket === key) {          /* повторное нажатие — список закрывается */
      mfClosePicker();
      renderOrderPreview();
      return;
    }
    /* одновременно раскрыт только один список; состав корзины не сбрасываем */
    mfShutPicker();
    state.openBasket = key;
    state.pickBusy = true;
    renderOrderPreview();

    mfApi("mf_extras_list", {}).then((res) => {
      state.pickBusy = false;
      if (!mfApplyExtras(res)) {
        state.pickMsg = "Не удалось получить основную корзину. Попробуйте ещё раз.";
      } else if (!state.pickItems.length) {
        state.pickMsg = "";
      }
      if (typeof renderAll === "function") renderAll();
      renderOrderPreview();
    });
  }

  function mfTakePick(key) {
    if (state.mfBusy) return;
    const sel = (state.pickItems || []).filter((x) => state.pick.has(x.id));
    if (!sel.length) return;

    state.mfBusy = true;
    renderOrderPreview();

    const per = (x) => Math.max(1, Number(state.extraQ.get(String(x.id))) || 1);
    mfApi("mf_extras_take", {
      key: key,
      ids: sel.map((x) => x.id).join(","),
      qty: sel.map((x) => x.id + ":" + per(x)).join(","),
    }).then((res) => {
      state.mfBusy = false;
      if (!res || res.Status !== "Success") {
        state.pickMsg = "Не удалось перенести блюда. Попробуйте ещё раз.";
        renderOrderPreview();
        return;
      }
      const list = (state.extras.get(key) || []).slice();
      (res.Items || []).forEach((it) => {
        const found = list.find((x) => x.id === it.id);
        if (found) { found.q += it.q; found.price = it.price; found.name = it.name; found.pic = it.pic; }
        else list.push({ id: it.id, q: it.q, price: it.price, name: it.name, pic: it.pic });
      });
      state.extras.set(key, list);
      mfShutPicker();
      if (typeof renderAll === "function") renderAll();
      renderOrderPreview();
      if (typeof toast === "function") toast("Блюда добавлены к дню доставки");
    });
  }

  /* чекбокс в окне оформления: отметка сразу переносит блюдо в день, снятие — убирает */
  function mfPreviewTakeOne(key, id, qty) {
    if (state.mfBusy) return;
    state.mfBusy = true;
    renderOrderPreview();
    mfApi("mf_extras_take", { key: key, ids: String(id), qty: id + ":" + Math.max(1, qty || 1) }).then((res) => {
      state.mfBusy = false;
      if (!res || res.Status !== "Success") {
        state.pickMsg = "Не удалось перенести блюдо. Попробуйте ещё раз.";
        renderOrderPreview();
        return;
      }
      state.pickMsg = "";
      if (res.Extra || res.Basket) mfApplyExtras({ Status: "Success", Items: res.Basket || [], Extra: res.Extra || {} });
      if (typeof renderAll === "function") renderAll();
      renderOrderPreview();
    });
  }

  function mfPreviewReturn(id, key) {
    const found = mfLocate(id, key);
    if (!found || state.mfBusy) return;
    state.mfBusy = true;
    renderOrderPreview();
    mfApi("mf_extras_return", { key: found.key, id: id, qty: 1 }).then((res) => {
      state.mfBusy = false;
      if (!res || res.Status !== "Success") { renderOrderPreview(); return; }
      if (res.Extra || res.Basket) mfApplyExtras({ Status: "Success", Items: res.Basket || [], Extra: res.Extra || {} });
      if (typeof renderAll === "function") renderAll();
      renderOrderPreview();
    });
  }

  /* ---- правки количеств: в раскрытом списке дня, в блоке дня и возврат в корзину ---- */
  function mfPickStep(id, delta, key) {
    const found = mfLocate(id, key);
    if (!found || state.mfBusy) return;
    const cur = Math.max(1, Number((found.item || found.it || {}).q) || 1);
    if (delta > 0) { mfPreviewTakeOne(found.key, id, cur + 1); return; }
    if (cur <= 1) { mfPreviewReturn(id); return; }
    state.mfBusy = true;
    renderOrderPreview();
    mfApi("mf_extras_take", { key: found.key, ids: String(id), qty: id + ":" + (cur - 1) }).then((res) => {
      state.mfBusy = false;
      if (!res || res.Status !== "Success") { renderOrderPreview(); return; }
      if (res.Extra || res.Basket) mfApplyExtras({ Status: "Success", Items: res.Basket || [], Extra: res.Extra || {} });
      if (typeof renderAll === "function") renderAll();
      renderOrderPreview();
    });
  }

  /* ключ дня для блюда по его id (для возврата: key = cat|iso) */
  function mfLocate(id, key) {
    let out = null;
    if (key) {
      const one = (state.extras.get(key) || []).find((x) => x.id === id);
      if (one) return { key: key, item: one, it: one };
    }
    state.extras.forEach((list, k) => {
      if (out) return;
      const one = (list || []).find((x) => x.id === id);
      if (one) out = { key: k, item: one, it: one };
    });
    return out;
  }

  function mfReturnOne(id, key) {
    const found = mfLocate(id, key);
    if (!found) return;
    mfExtraReturn(found.key, id, 1);
  }

  /* возврат блюд в основную корзину: локально (день обновляется сразу) + на сервере */
  function mfExtraReturn(key, id, qty) {
    if (state.mfBusy) return;
    const list = (state.extras.get(key) || []).slice();
    const it = list.find((x) => x.id === id);
    if (!it) return;
    const q = Math.max(1, Math.min(Number(qty) || 1, it.q));
    const nq = it.q - q;
    const cur = state.extras.get(key) || [];
    function apply() {
      if (nq > 0) it.q = nq; else list.splice(list.indexOf(it), 1);
      state.extras.set(key, list);
      state.extraQ.set(String(id), 1);
      if (typeof renderAll === "function") renderAll();
      renderOrderPreview();
    }
    state.mfBusy = true;
    renderOrderPreview();
    mfApi("mf_extras_return", { key: key, id: id, qty: q }).then((res) => {
      state.mfBusy = false;
      if (!res || res.Status !== "Success") {
        /* откат локальной правки: показываем как было */
        state.extras.set(key, cur);
        state.pickMsg = "Не удалось вернуть блюдо в корзину. Попробуйте ещё раз.";
        renderOrderPreview();
        return;
      }
      if (typeof res.Items === "object" && res.Items) {
        state.extras.set(key, (res.Items || []).map((x) => ({ id: Number(x.id), q: Number(x.q) || 1, price: Number(x.price) || 0, name: x.name, pic: x.pic })));
      }
      if (typeof res.Basket === "object" && res.Basket) state.pickItems = res.Basket;
      if (typeof renderAll === "function") renderAll();
      renderOrderPreview();
      if (typeof toast === "function") toast("Блюдо вернулось в основную корзину");
    });
  }

  /* «+» в блоке дополнительных блюд: привязать к этому же дню ещё одну штуку из корзины */
  function mfExtraPlus(id, key) {
    const found = mfLocate(id, key);
    if (!found) return;
    if (state.mfBusy) return;
    const cur = Math.max(1, Number((found.item || found.it || {}).q) || 1);
    state.mfBusy = true;
    renderOrderPreview();
    mfApi("mf_extras_take", { key: found.key, ids: String(id), qty: id + ":" + (cur + 1) }).then((res) => {
      state.mfBusy = false;
      if (!res || res.Status !== "Success") {
        state.pickMsg = "Не удалось добавить блюдо к дню. Попробуйте ещё раз.";
        renderOrderPreview();
        return;
      }
      if (typeof res.Extra === "object" && res.Extra) mfApplyExtras(res);
      if (typeof renderAll === "function") renderAll();
      renderOrderPreview();
    });
  }

  function mfBindPreview() {
    const host = document.getElementById("order-preview");
    if (!host || host.getAttribute("data-mf-bound")) return;
    host.setAttribute("data-mf-bound", "1");

    host.addEventListener("click", (ev) => {
      /* ключ дня: одно и то же блюдо может стоять в нескольких днях — правим именно тот, что нажат */
      const dkEl = ev.target.closest(".ol-day[data-mf-day]");
      const dk = dkEl ? (dkEl.getAttribute("data-mf-day") || "") : "";
      const add = ev.target.closest("[data-mf-add]");
      if (add) { ev.preventDefault(); mfTogglePicker(add.getAttribute("data-mf-add")); return; }
      const go = ev.target.closest("[data-mf-go]");
      if (go) { ev.preventDefault(); mfTakePick(go.getAttribute("data-mf-go")); return; }
      const mi = ev.target.closest("[data-mf-minus]");
      if (mi) { ev.preventDefault(); mfPickStep(parseInt(mi.getAttribute("data-mf-minus"), 10), -1, dk); return; }
      const pl = ev.target.closest("[data-mf-plus]");
      if (pl) { ev.preventDefault(); mfPickStep(parseInt(pl.getAttribute("data-mf-plus"), 10), 1, dk); return; }
      const xx = ev.target.closest("[data-mf-ex-x]");
      if (xx) { ev.preventDefault(); mfReturnOne(parseInt(xx.getAttribute("data-mf-ex-x"), 10), dk); return; }
      const cm = ev.target.closest("[data-mf-ec-minus]");
      if (cm) { ev.preventDefault(); mfReturnOne(parseInt(cm.getAttribute("data-mf-ec-minus"), 10), dk); return; }
      const cp = ev.target.closest("[data-mf-ec-plus]");
      if (cp) { ev.preventDefault(); mfExtraPlus(parseInt(cp.getAttribute("data-mf-ec-plus"), 10), dk); return; }
    });

    host.addEventListener("change", (ev) => {
      const cb = ev.target.closest("[data-mf-pick]");
      if (!cb) return;
      const id = parseInt(cb.getAttribute("data-mf-pick"), 10);
      if (!id) return;
      const day = cb.closest(".ol-day");
      const key = day ? (day.getAttribute("data-mf-day") || "") : (state.openBasket || "");
      if (!key || state.mfBusy) return;
      if (state.openBasket !== key) state.openBasket = key;
      if (cb.checked) mfPreviewTakeOne(key, id, 1);
      else mfPreviewReturn(id, key);
    });
  }

  /* =================================================================================
     Тот же перенос блюд из основной корзины, но в разделе «Меню» — к каждому выбранному
     дню (и в кратком списке, и в подробном). Данные общие: состояние state.extras,
     state.pickItems, state.pick, state.extraQ; серверные действия те же
     (mf_extras_list / mf_extras_take / mf_extras_return).
     ================================================================================= */
  state.menuPickKey = state.menuPickKey || "";   /* "cat|date" раскрытого списка в меню */
  state.menuPick = state.menuPick instanceof Set ? state.menuPick : new Set();
  state.menuQ = state.menuQ instanceof Map ? state.menuQ : new Map();
  state.menuBusy = !!state.menuBusy;

  function mfMenuKey(i) { return mfKey(i); }

  function mfMenuPickHtml(key, compact) {
    const items = state.pickItems || [];
    const badge = items.length
      ? `<span class="ol-pick-badge">${items.length} ${mfPlural(items.length, "блюдо", "блюда", "блюд")} в корзине</span>`
      : "";
    const head = `<div class="ol-pick-h"><span class="ol-pick-t">Добавить из основной корзины</span>${badge}</div>`;
    if (state.pickBusy) return `<div class="ol-pick">${head}<div class="ol-pick-note">Загружаем блюда из корзины\u2026</div></div>`;
    if (state.pickMsg) return `<div class="ol-pick">${head}<div class="ol-pick-note">${mfEsc(state.pickMsg)}</div></div>`;
    if (!items.length) return `<div class="ol-pick">${head}<div class="ol-pick-note">Основная корзина пуста — добавьте блюда в корзину, чтобы перенести их в дни.</div></div>`;

    const added = mfExtrasOf(key);
    const addedId = new Set(added.map((e) => e.id));
    /* любое блюдо основной корзины можно добавить в любой день, даже если оно уже стоит в другом дне */
    const free = items;
    const per = (x) => {
      const e = added.find((z) => z.id === x.id);
      return e ? Math.max(1, Number(e.q) || 1) : 1;
    };
    const sel = added;
    const sum = sel.reduce((s, x) => s + ((x.price || 0) * Math.max(1, Number(x.q) || 1)), 0);
    if (!free.length) return `<div class="ol-pick">${head}<div class="ol-pick-note">Все блюда из основной корзины уже добавлены в другие дни рациона.</div></div>`;
    const rows = free.map((x) => {
      const on = addedId.has(x.id);
      const pic = x.pic
        ? `<img src="${mfEsc(x.pic)}" alt="" loading="lazy" decoding="async">`
        : `<span class="ol-item-np" aria-hidden="true"></span>`;
      return `<label class="ol-item${on ? " on" : ""}">`
        + `<input type="checkbox" data-mf-mpick="${x.id}"${on ? " checked" : ""}${state.menuBusy ? " disabled" : ""}>`
        + pic
        + `<span class="ol-item-n">${mfEsc(x.name)}</span>`
        + (x.q > 1 ? `<span class="ol-item-q">в корзине ${x.q} шт.</span>` : "")
        + (on
            ? `<span class="ol-item-step"><button type="button" data-mf-mminus="${x.id}" aria-label="меньше">\u2212</button><i>${per(x)} шт.</i><button type="button" data-mf-mplus="${x.id}" aria-label="больше">+</button></span>`
            : "")
        + `<b>${rub(x.price * per(x))}</b></label>`;
    }).join("");

    const qty = sel.reduce((s, x) => s + per(x), 0);
    const hint = sel.length
      ? `Выбрано: ${qty} шт. на ${rub(sum)}`
      : "Отметьте блюдо — оно сразу добавится в этот день";
    const foot = `<div class="ol-pick-foot"><span class="ol-pick-sum">${hint}</span></div>`;
    return `<div class="ol-pick">${head}${rows}${foot}</div>`;
  }

  /* строка «Добавить из корзины» внутри дня меню (общая для всех видов) */
  function mfMenuExtrasBlock(i) {
    const key = mfMenuKey(i);
    const ex = mfExtrasOf(key);
    const open = state.menuPickKey === key;   /* список открыт только у активного дня */
    let extras = "";
    if (ex.length) {
      extras = `<div class="ol-extras"><div class="ol-extras-h">Дополнительные блюда</div>`
        + ex.map((e) => `<div class="ol-extra" data-mf-mex="${e.id}">`
            + `<span class="ol-extra-n">${mfEsc(e.name)}</span>`
            + `<span class="ol-extra-ctl">`
            + `<button type="button" data-mf-mec-minus="${e.id}" data-mf-mminus="${e.id}" aria-label="меньше">\u2212</button>`
            + `<i>${e.q} шт.</i>`
            + `<button type="button" data-mf-mec-plus="${e.id}" data-mf-mplus="${e.id}" aria-label="больше">+</button>`
            + `<button type="button" class="ol-extra-x" data-mf-mex-x="${e.id}" aria-label="убрать из дня" title="Вернуть в корзину">\u00d7</button>`
            + `</span>`
            + `<b>${rub(e.price * e.q)}</b></div>`).join("")
        + `</div>`;
    }
    return `<div class="ol-day${open ? " open" : ""}" data-mf-day="${key}">`
      + `<div class="ol-row">`
      + `<button type="button" class="ol-add" data-mf-madd="${key}" aria-expanded="${open ? "true" : "false"}"${state.menuBusy ? " disabled" : ""}>${MF_PLUS}Добавить из корзины</button>`
      + `</div>`
      + extras
      + (open ? mfMenuPickHtml(key) : "")
      + `</div>`;
  }

  /* хук для краткой карточки (краткий список) */
  window.mfMenuExtrasBrief = function (i) {
    return `<div class="dc-extras-wrap">${mfMenuExtrasBlock(i)}</div>`;
  };
  /* хук для подробного вида (menuRowHtml) */
  window.mfMenuExtrasRow = function (i) {
    return mfMenuExtrasBlock(i);
  };
  /* хук для раскрытого дня в режиме «Подробно» */
  window.mfMenuExtrasEdit = function (i) {
    return mfMenuExtrasBlock(i);
  };

  function mfMenuToggle(key) {
    if (state.menuBusy) return;
    if (state.menuPickKey === key) {
      state.menuPickKey = "";
      state.menuPick = new Set();
      state.menuQ = new Map();
      renderAll();
      return;
    }
    state.menuPickKey = key;
    state.menuPick = new Set();
    state.menuQ = new Map();
    state.pickBusy = true;
    renderAll();
    mfApi("mf_extras_list", {}).then((res) => {
      state.pickBusy = false;
      if (!mfApplyExtras(res)) state.pickMsg = "Не удалось получить основную корзину. Попробуйте ещё раз.";
      renderAll();
    });
  }

  function mfMenuTakeOne(key, id, qty) {
    if (state.menuBusy) return;
    state.menuBusy = true;
    mfApi("mf_extras_take", { key: key, ids: String(id), qty: id + ":" + Math.max(1, qty || 1) }).then((res) => {
      state.menuBusy = false;
      if (!res || res.Status !== "Success") {
        state.pickMsg = "Не удалось перенести блюдо. Попробуйте ещё раз.";
        renderAll();
        return;
      }
      state.pickMsg = "";
      if (res.Extra || res.Basket) mfApplyExtras({ Status: "Success", Items: res.Basket || [], Extra: res.Extra || {} });
      renderAll();
    });
  }

  function mfMenuTake(key) {
    if (state.menuBusy) return;
    const sel = (state.pickItems || []).filter((x) => state.menuPick.has(x.id));
    if (!sel.length) return;
    const per = (x) => Math.max(1, Number(state.menuQ.get(String(x.id))) || 1);
    state.menuBusy = true;
    renderAll();
    mfApi("mf_extras_take", {
      key: key,
      ids: sel.map((x) => x.id).join(","),
      qty: sel.map((x) => x.id + ":" + per(x)).join(","),
    }).then((res) => {
      if (!res || res.Status !== "Success") {
        state.menuBusy = false;
        state.pickMsg = "Не удалось перенести блюда. Попробуйте ещё раз.";
        renderAll();
        return;
      }
      state.menuPickKey = "";
      state.menuPick = new Set();
      state.menuQ = new Map();
      state.menuBusy = false;
      if (res.Extra || res.Basket) mfApplyExtras({ Status: "Success", Items: res.Basket || [], Extra: res.Extra || {} });
      renderAll();
      if (typeof toast === "function") toast("Блюда добавлены к дню доставки");
    });
  }

  function mfMenuStep(id, delta, key) {
    if (state.menuBusy) return;
    const found = mfLocate(id, key);
    if (!found) return;
    const cur = Math.max(1, Number((found.item || found.it || {}).q) || 1);
    if (delta > 0) { mfMenuExtraPlus(id, key); return; }
    if (cur <= 1) { mfMenuReturn(id, key); return; }
    state.menuBusy = true;
    mfApi("mf_extras_return", { key: found.key, id: id, qty: cur - 1 }).then((res) => {
      state.menuBusy = false;
      if (!res || res.Status !== "Success") { renderAll(); return; }
      if (res.Extra || res.Basket) mfApplyExtras({ Status: "Success", Items: res.Basket || [], Extra: res.Extra || {} });
      renderAll();
    });
  }

  /* перечитать состав корзины и перенесённых блюд с сервера */
  function mfMenuSync(res, then) {
    if (res && (res.Extra || res.Basket)) {
      state.menuBusy = false;
      mfApplyExtras({ Status: "Success", Items: res.Basket || [], Extra: res.Extra || {} });
      if (typeof then === "function") then();
      renderAll();
      return;
    }
    mfApi("mf_extras_list", {}).then((r) => {
      state.menuBusy = false;
      mfApplyExtras(r);
      if (typeof then === "function") then();
      renderAll();
    });
  }

  function mfMenuReturn(id, key) {
    const found = mfLocate(id, key);
    if (!found || state.menuBusy) return;
    state.menuBusy = true;
    renderAll();
    mfApi("mf_extras_return", { key: found.key, id: id, qty: 1 }).then((res) => {
      if (!res || res.Status !== "Success") { state.menuBusy = false; renderAll(); return; }
      mfMenuSync(res);
      if (typeof toast === "function") toast("Блюдо вернулось в основную корзину");
    });
  }

  function mfMenuExtraPlus(id, key) {
    if (state.menuBusy) return;
    const found = mfLocate(id, key);
    if (!found) return;
    const cur = Math.max(1, Number((found.item || found.it || {}).q) || 1);
    state.menuBusy = true;
    renderAll();
    mfApi("mf_extras_take", { key: found.key, ids: String(id), qty: id + ":" + (cur + 1) }).then((res) => {
      if (!res || res.Status !== "Success") { state.menuBusy = false; renderAll(); return; }
      state.menuBusy = false;
      if (res.Extra || res.Basket) mfApplyExtras({ Status: "Success", Items: res.Basket || [], Extra: res.Extra || {} });
      renderAll();
    });
  }

  /* перерисовать только раскрытый список блюд (без пересборки всего меню) */
  function mfMenuRenderPicker() {
    const key = state.menuPickKey;
    if (!key) return;
    const host = document.getElementById("menu-list");
    if (!host) return;
    host.querySelectorAll(".ol-day").forEach((day) => {
      if (day.getAttribute("data-mf-day") !== key) return;
      const old = day.querySelector(".ol-pick");
      if (!old) return;
      const wrap = document.createElement("div");
      wrap.innerHTML = mfMenuPickHtml(key);
      const fresh = wrap.firstElementChild;
      if (fresh) day.replaceChild(fresh, old);
    });
  }

  function mfMenuBind(host) {
    if (!host || host.getAttribute("data-mf-mbound")) return;
    host.setAttribute("data-mf-mbound", "1");
    host.addEventListener("click", (ev) => {
      const dkEl = ev.target.closest(".ol-day[data-mf-day]");
      const dk = dkEl ? (dkEl.getAttribute("data-mf-day") || "") : "";
      const add = ev.target.closest("[data-mf-madd]");
      if (add) { ev.preventDefault(); mfMenuToggle(add.getAttribute("data-mf-madd")); return; }
      const go = ev.target.closest("[data-mf-mgo]");
      if (go) { ev.preventDefault(); mfMenuTake(go.getAttribute("data-mf-mgo")); return; }
      const mi = ev.target.closest("[data-mf-mminus]");
      if (mi) { ev.preventDefault(); mfMenuStep(parseInt(mi.getAttribute("data-mf-mminus"), 10), -1, dk); return; }
      const pl = ev.target.closest("[data-mf-mplus]");
      if (pl) { ev.preventDefault(); mfMenuStep(parseInt(pl.getAttribute("data-mf-mplus"), 10), 1, dk); return; }
      const xx = ev.target.closest("[data-mf-mex-x]");
      if (xx) { ev.preventDefault(); mfMenuReturn(parseInt(xx.getAttribute("data-mf-mex-x"), 10), dk); return; }
      const cm = ev.target.closest("[data-mf-mec-minus]");
      if (cm) { ev.preventDefault(); mfMenuStep(parseInt(cm.getAttribute("data-mf-mec-minus"), 10), -1, dk); return; }
      const cp = ev.target.closest("[data-mf-mec-plus]");
      if (cp) { ev.preventDefault(); mfMenuExtraPlus(parseInt(cp.getAttribute("data-mf-mec-plus"), 10), dk); return; }
    });
    host.addEventListener("change", (ev) => {
      const cb = ev.target.closest("[data-mf-mpick]");
      if (!cb) return;
      const id = parseInt(cb.getAttribute("data-mf-mpick"), 10);
      if (!id) return;
      const day = cb.closest(".ol-day");
      const key = day ? (day.getAttribute("data-mf-day") || "") : (state.menuPickKey || "");
      if (!key || state.menuBusy) return;
      if (state.menuPickKey !== key) { state.menuPickKey = key; state.pickMsg = ""; }
      if (cb.checked) mfMenuTakeOne(key, id, 1);
      else mfMenuReturn(id, key);
    });
  }

  /* при отрисовке списка меню подгружаем основную корзину, чтобы чекбоксы были доступны сразу */
  /* вешаем привязку на список меню после каждой перерисовки */
  const mfMenuHost = document.getElementById("menu-list");
  if (mfMenuHost) {
    mfMenuBind(mfMenuHost);
    new MutationObserver(() => mfMenuBind(mfMenuHost)).observe(mfMenuHost, { childList: true });
  }

  /* старт из окна корзины: страница-хозяин присылает состав заказа и перенесённые блюда */
  window.addEventListener("message", (ev) => {
    const d = ev.data || {};
    if (d.type !== "mf-ration-init") return;
    state.extras = new Map();
    const src = d.extras && typeof d.extras === "object" ? d.extras : {};
    Object.keys(src).forEach((key) => {
      const list = (Array.isArray(src[key]) ? src[key] : []).map((e) => ({
        id: parseInt(e.id, 10) || 0,
        q: parseInt(e.q, 10) || 0,
        price: parseInt(e.price, 10) || 0,
        name: String(e.name || ""),
        pic: String(e.pic || ""),
      })).filter((e) => e.id > 0 && e.q > 0);
      if (list.length) state.extras.set(String(key), list);
    });
    mfClosePicker();
    if (typeof renderAll === "function") renderAll();
  });

  /* клики внутри строки дня не должны уходить в исходный обработчик #order-preview */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mfBindPreview);
  else mfBindPreview();
})();
