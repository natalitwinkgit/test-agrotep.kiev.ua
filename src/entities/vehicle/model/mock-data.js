export const sidebarItems = [
  { id: "fleet", label: "Транспорт", icon: "truck" },
  { id: "analytics", label: "Аналітика", icon: "chart" },
  { id: "team", label: "Команда", icon: "users" },
  { id: "alerts", label: "Контроль", icon: "shield" },
];

export const detailTabs = [
  { id: "overview", label: "Огляд", icon: "overview" },
  { id: "documents", label: "Документи", icon: "document" },
  { id: "gallery", label: "Галерея", icon: "gallery" },
  { id: "history", label: "Події", icon: "timeline" },
  { id: "equipment", label: "Комплектація", icon: "kit" },
  { id: "fuel", label: "Паливо", icon: "fuel" },
];

export const sortFields = [
  { id: "number", label: "Номер" },
  { id: "brand", label: "Марка" },
  { id: "model", label: "Модель" },
  { id: "year", label: "Рік випуску" },
  { id: "color", label: "Колір" },
];

export const documentSortFields = [
  { id: "expiresAt", label: "Дійсний до" },
  { id: "issuedAt", label: "Видано" },
  { id: "title", label: "Назва" },
  { id: "owner", label: "Власник" },
  { id: "status", label: "Статус" },
];

const baseEquipment = [
  { id: "extinguisher", name: "Вогнегасник", minimum: "1 шт", quantity: "2 шт", status: "ok" },
  { id: "medkit", name: "Аптечка", minimum: "1 шт", quantity: "1 шт", status: "ok" },
  { id: "triangle", name: "Знак аварійної зупинки", minimum: "1 шт", quantity: "1 шт", status: "warning" },
  { id: "rope", name: "Трос буксирувальний", minimum: "0 шт", quantity: "1 шт", status: "ok" },
  { id: "jack", name: "Домкрат", minimum: "0 шт", quantity: "1 шт", status: "ok" },
  { id: "wrench", name: "Балонний ключ", minimum: "0 шт", quantity: "1 шт", status: "ok" },
  { id: "oil", name: "Масло", minimum: "3 л", quantity: "5 л", status: "ok" },
];

const buildDocuments = (prefix, withExpired = false) => [
  {
    id: `${prefix}-insurance`,
    title: "Polisa Ubezpieczeniowa",
    code: `№${prefix.toUpperCase()}-0932`,
    issuedAt: "20.02.2026",
    expiresAt: "13.04.2026",
    status: withExpired ? "expired" : "warning",
    note: withExpired
      ? "Документ вже завершив дію та очікує перевипуск."
      : "Документ скоро завершиться, рекомендовано оновити пакет.",
    owner: "Іванов І.",
  },
  {
    id: `${prefix}-paket`,
    title: "L-Paket",
    code: `№${prefix.toUpperCase()}-1044`,
    issuedAt: "06.02.2026",
    expiresAt: "20.04.2026",
    status: "active",
    note: "Пакет страхування та логістичної відповідальності для міжнародних маршрутів.",
    owner: "Мельник А.",
  },
  {
    id: `${prefix}-adr`,
    title: "ADR Certificate",
    code: `№${prefix.toUpperCase()}-2048`,
    issuedAt: "11.01.2026",
    expiresAt: "11.01.2027",
    status: "active",
    note: "Підтвердження допуску до перевезення небезпечних вантажів.",
    owner: "Ковальчук Т.",
  },
];

const buildGallery = (prefix, palette) => [
  {
    id: `${prefix}-front`,
    label: "Фронтальний вигляд",
    caption: "Виїзд із бази",
    palette,
  },
  {
    id: `${prefix}-cab`,
    label: "Кабіна водія",
    caption: "Оновлений салон",
    palette: [palette[1], palette[0], "#07131f"],
  },
  {
    id: `${prefix}-dock`,
    label: "Завантаження",
    caption: "Рампа №4",
    palette: [palette[0], "#2c556f", "#d6f4ff"],
  },
];

const buildHistory = (number, secondary) => [
  {
    id: `${number}-add`,
    date: "19.01.2026",
    title: "Тягач додано",
    text: `Транспорт ${number} додано до активного флоту з прив'язкою до маршруту ${secondary}.`,
    actor: "І. Іванов",
    type: "success",
  },
  {
    id: `${number}-service`,
    date: "14.02.2026",
    title: "Планове ТО завершено",
    text: "Проведено діагностику ходової, перевірку гальмівної системи та температурних датчиків.",
    actor: "СТО AGRO Fleet",
    type: "info",
  },
  {
    id: `${number}-doc`,
    date: "28.02.2026",
    title: "Оновлено страховий пакет",
    text: "До картки транспортного засобу додано новий страховий документ та пакет покриття.",
    actor: "О. Марченко",
    type: "warning",
  },
];

const buildFuelCards = (provider, manager, numberBase) => [
  {
    id: `${numberBase}-fuel-main`,
    title: "Паливна карта",
    number: `${numberBase}52`,
    provider,
    manager,
    limit: "€ 2 500",
    spent: "€ 1 720",
    status: "active",
  },
  {
    id: `${numberBase}-fuel-backup`,
    title: "Резервна карта",
    number: `${numberBase}08`,
    provider: "KV Route",
    manager,
    limit: "€ 1 300",
    spent: "€ 460",
    status: "monitoring",
  },
];

const buildOverview = (utilization, route, nextCheck, payload, docsCount) => [
  { id: "utilization", label: "Завантаження автівки", value: utilization, tone: "teal" },
  { id: "route", label: "Поточний маршрут", value: route, tone: "violet" },
  { id: "inspection", label: "Наступний огляд", value: nextCheck, tone: "amber" },
  { id: "payload", label: "Середній payload", value: payload, tone: "blue" },
  { id: "documents", label: "Активні документи", value: docsCount, tone: "mint" },
];

export const vehicles = [
  {
    id: "fh16-black",
    number: "AA 34 BB",
    brand: "Volvo",
    model: "FH 16",
    year: 2020,
    color: "Графітовий",
    className: "Євро 6",
    vin: "YV2A2245XCB",
    commissionedAt: "10.02.2026",
    odometer: "412 880 км",
    status: "Активний",
    health: "Стабільний",
    driver: "Іванов І.",
    route: "Київ → Варшава → Берлін",
    trailer: "KRONE Cool Liner",
    palette: ["#08111c", "#264c74", "#49d4ff"],
    highlights: buildOverview("92%", "EU North Loop", "19.05.2026", "21 т", "3 активні"),
    documents: buildDocuments("fh16", true),
    gallery: buildGallery("fh16", ["#0c1f30", "#2d5f8b", "#4de1ff"]),
    history: buildHistory("AA 34 BB", "BB 37 AA"),
    equipment: baseEquipment,
    fuelCards: buildFuelCards("Eurowag", "Іванов І.", "700"),
    notes: [
      "Температурний модуль стабільний, відхилення за останні 30 днів відсутні.",
      "Потрібно перевірити страхове покриття до кінця кварталу.",
    ],
  },
  {
    id: "daf-crystal",
    number: "AX 18 KT",
    brand: "DAF",
    model: "XF 480",
    year: 2022,
    color: "Крижано-білий",
    className: "Євро 6",
    vin: "XLRTEF4300G558921",
    commissionedAt: "04.06.2025",
    odometer: "286 410 км",
    status: "У рейсі",
    health: "Увага до документів",
    driver: "Мельник А.",
    route: "Львів → Прага → Мілан",
    trailer: "Schmitz S.KO",
    palette: ["#dce8f5", "#6ab6e7", "#1b2d4a"],
    highlights: buildOverview("88%", "South Corridor", "27.05.2026", "19 т", "3 активні"),
    documents: buildDocuments("daf48"),
    gallery: buildGallery("daf48", ["#dce8f5", "#6ab6e7", "#1b2d4a"]),
    history: buildHistory("AX 18 KT", "KT 18 AX"),
    equipment: baseEquipment.map((item, index) =>
      index === 2 ? { ...item, quantity: "0 шт", status: "missing" } : item,
    ),
    fuelCards: buildFuelCards("Shell Fleet", "Мельник А.", "481"),
    notes: [
      "Звіт по паливу показує перевищення на гірських ділянках маршруту.",
      "Рекомендується доукомплектувати знак аварійної зупинки.",
    ],
  },
  {
    id: "mercedes-lime",
    number: "BC 77 MP",
    brand: "Mercedes-Benz",
    model: "Actros 1845",
    year: 2021,
    color: "Лаймово-сірий",
    className: "Євро 6",
    vin: "WDB96340310477812",
    commissionedAt: "11.09.2025",
    odometer: "338 902 км",
    status: "Активний",
    health: "Готовий до рейсу",
    driver: "Ковальчук Т.",
    route: "Київ → Бухарест → Софія",
    trailer: "Carrier Vector 1950",
    palette: ["#101522", "#335c63", "#d6ff63"],
    highlights: buildOverview("81%", "Balkan Fresh", "08.06.2026", "18.5 т", "3 активні"),
    documents: buildDocuments("act45"),
    gallery: buildGallery("act45", ["#142433", "#335c63", "#d6ff63"]),
    history: buildHistory("BC 77 MP", "MP 11 BC"),
    equipment: baseEquipment,
    fuelCards: buildFuelCards("DKV", "Ковальчук Т.", "445"),
    notes: [
      "Усі документи актуальні, сервісні інтервали в межах плану.",
      "Оптимальний кандидат для довгих холодових маршрутів.",
    ],
  },
  {
    id: "man-azure",
    number: "CE 11 NV",
    brand: "MAN",
    model: "TGX 18.510",
    year: 2019,
    color: "Лазурний",
    className: "Євро 6",
    vin: "WMA06XZZ5KP142781",
    commissionedAt: "02.03.2024",
    odometer: "509 770 км",
    status: "На сервісі",
    health: "Потребує контролю",
    driver: "Савчук Д.",
    route: "Київ → Одеса → Констанца",
    trailer: "KRONE Dry Liner",
    palette: ["#081b2c", "#1f6f9f", "#8bf4ff"],
    highlights: buildOverview("64%", "Black Sea Route", "04.04.2026", "17 т", "2 активні"),
    documents: buildDocuments("man51", true),
    gallery: buildGallery("man51", ["#081b2c", "#1f6f9f", "#8bf4ff"]),
    history: buildHistory("CE 11 NV", "NV 19 CE"),
    equipment: baseEquipment.map((item, index) =>
      index === 6 ? { ...item, quantity: "2 л", status: "warning" } : item,
    ),
    fuelCards: buildFuelCards("UTA Edenred", "Савчук Д.", "510"),
    notes: [
      "Поточний статус сервісу: перевірка системи охолодження та датчиків.",
      "Після ТО рекомендовано повторно пройти контроль витрати пального.",
    ],
  },
  {
    id: "reno-sand",
    number: "KA 41 XR",
    brand: "Renault",
    model: "T High 480",
    year: 2023,
    color: "Пісочний металік",
    className: "Євро 6",
    vin: "VF611A166PD001482",
    commissionedAt: "17.11.2025",
    odometer: "154 420 км",
    status: "Активний",
    health: "Норма",
    driver: "Гриценко М.",
    route: "Київ → Кошице → Відень",
    trailer: "Schmitz Double Deck",
    palette: ["#241f1c", "#806b54", "#f7b87b"],
    highlights: buildOverview("95%", "Express West", "16.06.2026", "20 т", "3 активні"),
    documents: buildDocuments("ren48"),
    gallery: buildGallery("ren48", ["#241f1c", "#806b54", "#f7b87b"]),
    history: buildHistory("KA 41 XR", "XR 41 KA"),
    equipment: baseEquipment,
    fuelCards: buildFuelCards("WOG Fleet", "Гриценко М.", "480"),
    notes: [
      "Найвища швидкість обробки документів серед поточного парку.",
      "Оптимізовано під експрес-рейси та подвійне завантаження.",
    ],
  },
  {
    id: "iveco-red",
    number: "AE 52 LM",
    brand: "IVECO",
    model: "S-Way 460",
    year: 2021,
    color: "Карміновий",
    className: "Євро 6",
    vin: "ZCFA61VM902631115",
    commissionedAt: "29.07.2025",
    odometer: "267 950 км",
    status: "Резерв",
    health: "Очікує призначення",
    driver: "Не призначено",
    route: "Вільний",
    trailer: "Carrier Supra 850",
    palette: ["#220d14", "#76273f", "#ff6c8f"],
    highlights: buildOverview("38%", "Stand-by Pool", "02.07.2026", "16 т", "3 активні"),
    documents: buildDocuments("ive46"),
    gallery: buildGallery("ive46", ["#220d14", "#76273f", "#ff6c8f"]),
    history: buildHistory("AE 52 LM", "LM 52 AE"),
    equipment: baseEquipment,
    fuelCards: buildFuelCards("OKKO Fleet", "Не призначено", "460"),
    notes: [
      "Транспорт у резерві для пікових навантажень та аварійних підмін.",
      "Підготовлений до швидкої активації протягом 24 годин.",
    ],
  },
];

export const statusOptions = ["Усі", "Активний", "У рейсі", "На сервісі", "Резерв"];

export const colorOptions = [
  "Графітовий",
  "Крижано-білий",
  "Лаймово-сірий",
  "Лазурний",
  "Пісочний металік",
  "Карміновий",
];

export const brandOptions = ["Volvo", "DAF", "Mercedes-Benz", "MAN", "Renault", "IVECO"];

export const mockActivity = [
  {
    id: "activity-1",
    label: "Найближчий дедлайн",
    value: "2 документи",
    note: "До завершення дії протягом 14 днів",
  },
  {
    id: "activity-2",
    label: "Транспорт у рейсі",
    value: "18 одиниць",
    note: "Поточний міжнародний вихід",
  },
  {
    id: "activity-3",
    label: "Потрібне доукомплектування",
    value: "3 позиції",
    note: "Safety kit та знаки",
  },
];
