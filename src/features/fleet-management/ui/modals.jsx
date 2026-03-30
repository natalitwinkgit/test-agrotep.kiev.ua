import { useState } from "react";
import {
  brandOptions,
  colorOptions,
  documentSortFields,
  sortFields,
  statusOptions,
} from "../../../entities/vehicle/model/mock-data";
import { EMPTY_FILTERS } from "../../../entities/vehicle/model/constants";
import { VehiclePoster } from "../../../entities/vehicle/ui/vehicle-poster";
import { ModalShell } from "../../../shared/ui/modal-shell";
import { ToolbarButton } from "../../../shared/ui/toolbar-button";

export function FiltersModal({ initialFilters, onClose, onApply }) {
  const [draft, setDraft] = useState(initialFilters);

  function toggleValue(key, value) {
    setDraft((current) => {
      const exists = current[key].includes(value);
      return {
        ...current,
        [key]: exists ? current[key].filter((item) => item !== value) : [...current[key], value],
      };
    });
  }

  return (
    <ModalShell title="Фільтри автопарку" subtitle="Оберіть параметри для відбору записів у таблиці." onClose={onClose}>
      <div className="modal-stack">
        <div className="filter-group">
          <span className="filter-group__title">Статус</span>
          <div className="choice-row">
            {statusOptions.map((status) => (
              <button
                key={status}
                type="button"
                className={`choice-chip ${draft.status === status ? "is-active" : ""}`}
                onClick={() => setDraft((current) => ({ ...current, status }))}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-group__title">Марки</span>
          <div className="choice-row">
            {brandOptions.map((brand) => (
              <button
                key={brand}
                type="button"
                className={`choice-chip ${draft.brands.includes(brand) ? "is-active" : ""}`}
                onClick={() => toggleValue("brands", brand)}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-group__title">Кольори</span>
          <div className="choice-row">
            {colorOptions.map((color) => (
              <button
                key={color}
                type="button"
                className={`choice-chip ${draft.colors.includes(color) ? "is-active" : ""}`}
                onClick={() => toggleValue("colors", color)}
              >
                {color}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <ToolbarButton label="Скинути" onClick={() => setDraft(EMPTY_FILTERS)} />
          <ToolbarButton label="Застосувати" onClick={() => onApply(draft)} variant="primary" />
        </div>
      </div>
    </ModalShell>
  );
}

export function SortModal({ initialSort, onClose, onApply }) {
  const [field, setField] = useState(initialSort.field);
  const [direction, setDirection] = useState(initialSort.direction);

  return (
    <ModalShell title="Сортування" subtitle="Виберіть поле та напрямок для впорядкування списку." onClose={onClose}>
      <div className="modal-stack">
        <div className="filter-group">
          <span className="filter-group__title">Поле</span>
          <div className="choice-row">
            {sortFields.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`choice-chip ${field === item.id ? "is-active" : ""}`}
                onClick={() => setField(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-group__title">Напрямок</span>
          <div className="choice-row">
            {[
              { id: "asc", label: "За зростанням" },
              { id: "desc", label: "За спаданням" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`choice-chip ${direction === item.id ? "is-active" : ""}`}
                onClick={() => setDirection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <ToolbarButton label="Застосувати" onClick={() => onApply({ field, direction })} variant="primary" />
        </div>
      </div>
    </ModalShell>
  );
}

export function DocumentSortModal({ initialSort, onClose, onApply }) {
  const [field, setField] = useState(initialSort.field);
  const [direction, setDirection] = useState(initialSort.direction);

  return (
    <ModalShell
      title="Сортування документів"
      subtitle="Оберіть поле та порядок відображення документів у картці транспорту."
      onClose={onClose}
    >
      <div className="modal-stack">
        <div className="filter-group">
          <span className="filter-group__title">Поле</span>
          <div className="choice-row">
            {documentSortFields.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`choice-chip ${field === item.id ? "is-active" : ""}`}
                onClick={() => setField(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-group__title">Напрямок</span>
          <div className="choice-row">
            {[
              { id: "asc", label: "За зростанням" },
              { id: "desc", label: "За спаданням" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`choice-chip ${direction === item.id ? "is-active" : ""}`}
                onClick={() => setDirection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <ToolbarButton label="Застосувати" onClick={() => onApply({ field, direction })} variant="primary" />
        </div>
      </div>
    </ModalShell>
  );
}

export function VehicleFormModal({ vehicle, onClose, onSubmit }) {
  const [draft, setDraft] = useState({
    number: vehicle?.number ?? "",
    brand: vehicle?.brand ?? brandOptions[0],
    model: vehicle?.model ?? "",
    year: vehicle?.year ?? 2026,
    color: vehicle?.color ?? colorOptions[0],
    status: vehicle?.status ?? "Активний",
  });

  function updateField(key, value) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  return (
    <ModalShell
      title={vehicle ? "Редагувати транспорт" : "Нова одиниця транспорту"}
      subtitle="Заповніть основні дані транспортного засобу."
      onClose={onClose}
    >
      <form
        className="vehicle-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit(draft);
        }}
      >
        <label className="field">
          <span>Номер</span>
          <input value={draft.number} onChange={(event) => updateField("number", event.target.value)} required />
        </label>

        <label className="field">
          <span>Марка</span>
          <select value={draft.brand} onChange={(event) => updateField("brand", event.target.value)}>
            {brandOptions.map((brand) => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Модель</span>
          <input value={draft.model} onChange={(event) => updateField("model", event.target.value)} required />
        </label>

        <label className="field">
          <span>Рік випуску</span>
          <input
            type="number"
            min="2000"
            max="2030"
            value={draft.year}
            onChange={(event) => updateField("year", event.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Колір</span>
          <select value={draft.color} onChange={(event) => updateField("color", event.target.value)}>
            {colorOptions.map((color) => (
              <option key={color} value={color}>{color}</option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Статус</span>
          <select value={draft.status} onChange={(event) => updateField("status", event.target.value)}>
            {statusOptions.filter((status) => status !== "Усі").map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </label>

        <div className="modal-actions">
          <ToolbarButton label="Зберегти" variant="primary" type="submit" />
        </div>
      </form>
    </ModalShell>
  );
}

export function DocumentPreviewModal({ document, onClose }) {
  return (
    <ModalShell title={document.title} subtitle="Перегляд основних реквізитів документа." onClose={onClose}>
      <div className="preview-sheet">
        <div className="preview-sheet__row"><span>Номер</span><strong>{document.code}</strong></div>
        <div className="preview-sheet__row"><span>Видано</span><strong>{document.issuedAt}</strong></div>
        <div className="preview-sheet__row"><span>Дійсний до</span><strong>{document.expiresAt}</strong></div>
        <div className="preview-sheet__row"><span>Власник</span><strong>{document.owner}</strong></div>
        <p>{document.note}</p>
      </div>
    </ModalShell>
  );
}

export function GalleryPreviewModal({ item, onClose }) {
  return (
    <ModalShell title={item.label} subtitle={item.caption} onClose={onClose}>
      <div className="gallery-preview">
        <VehiclePoster
          vehicle={{
            ...item,
            brand: item.label,
            model: item.caption,
            number: "",
            status: "Активний",
            palette: item.palette,
          }}
        />
      </div>
    </ModalShell>
  );
}

export function AccountModal({ theme, vehiclesCount, onClose }) {
  return (
    <ModalShell
      title="Акаунт користувача"
      subtitle="Коротка інформація про поточний робочий профіль."
      onClose={onClose}
    >
      <div className="preview-sheet">
        <div className="preview-sheet__row"><span>Роль</span><strong>Менеджер автопарку</strong></div>
        <div className="preview-sheet__row"><span>Активна тема</span><strong>{theme === "dark" ? "Темна" : "Світла"}</strong></div>
        <div className="preview-sheet__row"><span>Транспорт у системі</span><strong>{vehiclesCount}</strong></div>
        <div className="preview-sheet__row"><span>Доступ</span><strong>Операційна панель і картки транспорту</strong></div>
      </div>
    </ModalShell>
  );
}

export function GalleryUploadModal({ vehicle, onClose, onSubmit }) {
  const [label, setLabel] = useState("Новий ракурс");
  const [caption, setCaption] = useState("Додано з форми галереї");

  return (
    <ModalShell title="Додати зображення" subtitle="Додайте назву та короткий опис нового елемента галереї." onClose={onClose}>
      <form
        className="vehicle-form"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit({
            id: `${vehicle.id}-${Date.now()}`,
            label,
            caption,
            palette: [...vehicle.palette],
          });
        }}
      >
        <label className="field">
          <span>Назва зображення</span>
          <input value={label} onChange={(event) => setLabel(event.target.value)} required />
        </label>
        <label className="field">
          <span>Підпис</span>
          <input value={caption} onChange={(event) => setCaption(event.target.value)} required />
        </label>
        <div className="modal-actions">
          <ToolbarButton label="Додати в галерею" variant="primary" type="submit" />
        </div>
      </form>
    </ModalShell>
  );
}

export function ConfirmModal({ title, message, confirmLabel, onClose, onConfirm }) {
  return (
    <ModalShell title={title} subtitle={message} onClose={onClose}>
      <div className="modal-actions">
        <ToolbarButton label="Скасувати" onClick={onClose} />
        <ToolbarButton label={confirmLabel} onClick={onConfirm} variant="danger" />
      </div>
    </ModalShell>
  );
}
