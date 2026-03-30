import { BRAND_PALETTES } from "../model/constants";

export function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function compareValues(a, b, field) {
  if (field === "year") {
    return a[field] - b[field];
  }

  return String(a[field]).localeCompare(String(b[field]), "uk", {
    numeric: true,
    sensitivity: "base",
  });
}

function parseUkDate(value) {
  const [day, month, year] = String(value).split(".");
  return new Date(Number(year), Number(month) - 1, Number(day)).getTime();
}

const documentStatusOrder = {
  expired: 0,
  warning: 1,
  active: 2,
};

export function compareDocumentValues(a, b, field) {
  if (field === "issuedAt" || field === "expiresAt") {
    return parseUkDate(a[field]) - parseUkDate(b[field]);
  }

  if (field === "status") {
    return (documentStatusOrder[a.status] ?? 99) - (documentStatusOrder[b.status] ?? 99);
  }

  return String(a[field]).localeCompare(String(b[field]), "uk", {
    numeric: true,
    sensitivity: "base",
  });
}

export function reorderItems(items, fromId, toId) {
  const fromIndex = items.findIndex((item) => item.id === fromId);
  const toIndex = items.findIndex((item) => item.id === toId);

  if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) {
    return items;
  }

  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function createVehicleFromDraft(draft, existingVehicle) {
  const palette = existingVehicle?.palette ?? BRAND_PALETTES[draft.brand] ?? BRAND_PALETTES.Volvo;
  const baseDocuments = existingVehicle?.documents ?? [
    {
      id: `${slugify(draft.number)}-insurance`,
      title: "Fleet Insurance",
      code: `№${draft.number.replace(/\s+/g, "")}-01`,
      issuedAt: "30.03.2026",
      expiresAt: "30.09.2026",
      status: "active",
      note: "Новий страховий пакет для щойно доданого транспортного засобу.",
      owner: "Логістичний відділ",
    },
  ];

  const baseGallery = existingVehicle?.gallery ?? [
    {
      id: `${slugify(draft.number)}-poster`,
      label: "Стартовий ракурс",
      caption: "Початковий візуальний слот",
      palette,
    },
  ];

  const baseHistory = existingVehicle?.history ?? [
    {
      id: `${slugify(draft.number)}-created`,
      date: "30.03.2026",
      title: existingVehicle ? "Картку оновлено" : "Транспорт додано",
      text: existingVehicle
        ? "Основні поля транспортного засобу були оновлені через швидке редагування."
        : "Нову одиницю транспорту додано до системи керування автопарком.",
      actor: "Менеджер автопарку",
      type: "info",
    },
  ];

  const baseEquipment = existingVehicle?.equipment ?? [
    { id: "extinguisher", name: "Вогнегасник", minimum: "1 шт", quantity: "1 шт", status: "ok" },
    { id: "medkit", name: "Аптечка", minimum: "1 шт", quantity: "1 шт", status: "ok" },
    { id: "triangle", name: "Знак аварійної зупинки", minimum: "1 шт", quantity: "1 шт", status: "ok" },
  ];

  const baseFuel = existingVehicle?.fuelCards ?? [
    {
      id: `${slugify(draft.number)}-fuel`,
      title: "Паливна карта",
      number: "79001",
      provider: "Внутрішній ліміт",
      manager: "Не призначено",
      limit: "€ 1 000",
      spent: "€ 0",
      status: "monitoring",
    },
  ];

  return {
    id: existingVehicle?.id ?? `${slugify(draft.number)}-${Date.now()}`,
    number: draft.number,
    brand: draft.brand,
    model: draft.model,
    year: Number(draft.year),
    color: draft.color,
    className: existingVehicle?.className ?? "Євро 6",
    vin: existingVehicle?.vin ?? `VIN-${Date.now()}`.slice(0, 17),
    commissionedAt: existingVehicle?.commissionedAt ?? "30.03.2026",
    odometer: existingVehicle?.odometer ?? "0 км",
    status: draft.status,
    health: existingVehicle?.health ?? "Новий запис",
    driver: existingVehicle?.driver ?? "Не призначено",
    route: existingVehicle?.route ?? "Маршрут ще не визначено",
    trailer: existingVehicle?.trailer ?? "Не прив'язано",
    palette,
    highlights:
      existingVehicle?.highlights ?? [
        { id: "utilization", label: "Завантаження автівки", value: "0%", tone: "teal" },
        { id: "route", label: "Поточний маршрут", value: "Не визначено", tone: "violet" },
        { id: "inspection", label: "Наступний огляд", value: "Планується", tone: "amber" },
        { id: "payload", label: "Середній payload", value: "0 т", tone: "blue" },
        { id: "documents", label: "Активні документи", value: `${baseDocuments.length}`, tone: "mint" },
      ],
    documents: baseDocuments,
    gallery: baseGallery,
    history: baseHistory,
    equipment: baseEquipment,
    fuelCards: baseFuel,
    notes:
      existingVehicle?.notes ?? [
        "Це новий транспортний засіб. Додайте документи, маршрут і матеріали галереї.",
      ],
  };
}

export function getDocumentTone(status) {
  if (status === "expired") return "danger";
  if (status === "warning") return "warning";
  return "success";
}

export function getVehicleTone(status) {
  if (status === "На сервісі") return "warning";
  if (status === "Резерв") return "neutral";
  if (status === "У рейсі") return "violet";
  return "success";
}
