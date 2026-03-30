import { detailTabs } from "../../../entities/vehicle/model/mock-data";
import { getDocumentTone } from "../../../entities/vehicle/lib/helpers";
import { VehiclePoster } from "../../../entities/vehicle/ui/vehicle-poster";
import { StatusPill } from "../../../entities/vehicle/ui/status-pill";
import { Icon } from "../../../shared/ui/icon";
import { ToolbarButton } from "../../../shared/ui/toolbar-button";

function OverviewTab({ vehicle }) {
  return (
    <div className="detail-grid">
      <section className="panel panel--metric-grid">
        <div className="panel__header">
          <span className="panel__eyebrow">Поточний стан</span>
          <h2>Ключові індикатори</h2>
        </div>
        <div className="metric-grid">
          {vehicle.highlights.map((item) => (
            <article key={item.id} className={`stat-tile stat-tile--${item.tone ?? "teal"}`}>
              <span className="stat-tile__label">{item.label}</span>
              <strong className="stat-tile__value">{item.value}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel__header">
          <span className="panel__eyebrow">Основні параметри</span>
          <h2>Поточна конфігурація</h2>
        </div>
        <div className="detail-specs">
          <div><span>Водій</span><strong>{vehicle.driver}</strong></div>
          <div><span>Маршрут</span><strong>{vehicle.route}</strong></div>
          <div><span>Причіп</span><strong>{vehicle.trailer}</strong></div>
          <div><span>Пробіг</span><strong>{vehicle.odometer}</strong></div>
        </div>
      </section>

      <section className="panel">
        <div className="panel__header">
          <span className="panel__eyebrow">Нотатки команди</span>
          <h2>Останні коментарі</h2>
        </div>
        <div className="note-stack">
          {vehicle.notes.map((note) => (
            <article key={note} className="note-card">
              <p>{note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel__header">
          <span className="panel__eyebrow">Документи</span>
          <h2>Критичні документи</h2>
        </div>
        <div className="mini-document-grid">
          {vehicle.documents.slice(0, 2).map((document) => (
            <article key={document.id} className={`mini-document mini-document--${getDocumentTone(document.status)}`}>
              <span>{document.title}</span>
              <strong>{document.expiresAt}</strong>
              <p>{document.note}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function DocumentCard({ item, onPreview }) {
  return (
    <article className={`document-card document-card--${getDocumentTone(item.status)}`}>
      <div className="document-card__top">
        <div>
          <span className="document-card__code">{item.code}</span>
          <h3>{item.title}</h3>
        </div>
        <button className="icon-button" type="button" onClick={() => onPreview(item)} aria-label="Відкрити документ">
          <Icon name="eye" className="icon" />
        </button>
      </div>

      <p className="document-card__note">{item.note}</p>
      <div className="document-card__meta">
        <span>Від {item.issuedAt}</span>
        <span>До {item.expiresAt}</span>
        <span>Власник: {item.owner}</span>
      </div>
    </article>
  );
}

function DocumentsTab({ vehicle, onPreview, onOpenSort }) {
  return (
    <section className="panel">
      <div className="panel__header panel__header--inline">
        <div>
          <span className="panel__eyebrow">Документообіг</span>
          <h2>Документи та страхування</h2>
        </div>
        <ToolbarButton icon="sort" label="Сортувати" onClick={onOpenSort} />
      </div>

      <div className="document-grid">
        {vehicle.documents.map((item) => (
          <DocumentCard key={item.id} item={item} onPreview={onPreview} />
        ))}
      </div>
    </section>
  );
}

function GalleryCard({
  item,
  selected,
  onToggle,
  onOpen,
  onDragStart,
  onDrop,
}) {
  const style = {
    "--gallery-start": item.palette[0],
    "--gallery-end": item.palette[1],
    "--gallery-accent": item.palette[2],
  };

  return (
    <article
      className={`gallery-card ${selected ? "is-selected" : ""}`}
      style={style}
      draggable
      onDragStart={() => onDragStart(item.id)}
      onDragOver={(event) => event.preventDefault()}
      onDrop={() => onDrop(item.id)}
    >
      <button className="gallery-card__select" type="button" onClick={() => onToggle(item.id)} aria-pressed={selected}>
        {selected ? "✓" : ""}
      </button>
      <button className="gallery-card__open" type="button" onClick={() => onOpen(item)} aria-label="Переглянути зображення">
        <Icon name="eye" className="icon" />
      </button>
      <div className="gallery-card__visual">
        <VehiclePoster
          vehicle={{
            ...item,
            brand: item.label,
            model: item.caption,
            number: "",
            status: "Активний",
            palette: item.palette,
          }}
          compact
        />
      </div>
      <div className="gallery-card__footer">
        <strong>{item.label}</strong>
        <span>{item.caption}</span>
      </div>
    </article>
  );
}

function GalleryTab({
  vehicle,
  selectedIds,
  onToggleSelect,
  onSelectAll,
  onClearSelection,
  onDeleteSelection,
  onOpenUpload,
  onPreview,
  onDragStart,
  onDrop,
}) {
  const allSelected = vehicle.gallery.length > 0 && selectedIds.length === vehicle.gallery.length;

  return (
    <section className="panel">
      <div className="panel__header panel__header--inline">
        <div>
          <span className="panel__eyebrow">Медіа</span>
          <h2>Галерея</h2>
        </div>

        <div className="panel__actions">
          <ToolbarButton
            label={allSelected ? "Усе вибрано" : "Виділити все"}
            onClick={allSelected ? onClearSelection : onSelectAll}
          />
          <ToolbarButton label="Скасувати" onClick={onClearSelection} />
          <ToolbarButton label="Видалити" onClick={onDeleteSelection} variant="danger" />
        </div>
      </div>

      <div className="gallery-grid">
        {vehicle.gallery.map((item) => (
          <GalleryCard
            key={item.id}
            item={item}
            selected={selectedIds.includes(item.id)}
            onToggle={onToggleSelect}
            onOpen={onPreview}
            onDragStart={onDragStart}
            onDrop={onDrop}
          />
        ))}

        <button className="gallery-upload" type="button" onClick={onOpenUpload}>
          <Icon name="plus" className="icon" />
          <span>Додати зображення</span>
          <small>Клік відкриває модальне вікно, drag & drop працює між існуючими елементами.</small>
        </button>
      </div>
    </section>
  );
}

function HistoryTab({ vehicle }) {
  return (
    <section className="panel">
      <div className="panel__header">
        <span className="panel__eyebrow">Історія</span>
        <h2>Історія дій та змін</h2>
      </div>

      <div className="history-timeline">
        {vehicle.history.map((item) => (
          <article key={item.id} className={`history-card history-card--${item.type}`}>
            <div className="history-card__rail" />
            <div className="history-card__content">
              <span className="history-card__date">{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <strong>{item.actor}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function EquipmentTab({ vehicle }) {
  return (
    <section className="panel">
      <div className="panel__header">
        <span className="panel__eyebrow">Оснащення</span>
        <h2>Комплектація та оснащення</h2>
      </div>

      <div className="equipment-grid">
        {vehicle.equipment.map((item) => (
          <article key={item.id} className={`equipment-card equipment-card--${item.status}`}>
            <div className="equipment-card__top">
              <h3>{item.name}</h3>
              <span>{item.quantity}</span>
            </div>
            <p>Мін. кількість: {item.minimum}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function FuelTab({ vehicle }) {
  return (
    <section className="panel">
      <div className="panel__header">
        <span className="panel__eyebrow">Паливо</span>
        <h2>Паливні карти</h2>
      </div>

      <div className="fuel-grid">
        {vehicle.fuelCards.map((item) => (
          <article key={item.id} className={`fuel-card fuel-card--${item.status}`}>
            <div className="fuel-card__top">
              <div>
                <span>{item.title}</span>
                <strong>{item.number}</strong>
              </div>
              <StatusPill tone={item.status === "active" ? "success" : "warning"}>{item.status}</StatusPill>
            </div>
            <div className="fuel-card__meta">
              <span>Провайдер: {item.provider}</span>
              <span>Відповідальний: {item.manager}</span>
            </div>
            <div className="fuel-card__progress">
              <div className="fuel-card__progress-bar">
                <div
                  className="fuel-card__progress-fill"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round(
                        (Number(item.spent.replace(/[^\d]/g, "")) /
                          Number(item.limit.replace(/[^\d]/g, ""))) *
                          100,
                      ),
                    )}%`,
                  }}
                />
              </div>
              <div className="fuel-card__meta">
                <span>{item.spent} використано</span>
                <span>{item.limit} ліміт</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function VehicleDetailPage({
  vehicle,
  activeTab,
  selectedGalleryIds,
  onChangeTab,
  onPreviewDocument,
  onPreviewGallery,
  onOpenGalleryUpload,
  onSelectGallery,
  onSelectAllGallery,
  onClearGallerySelection,
  onDeleteGallerySelection,
  onGalleryDragStart,
  onGalleryDrop,
  onOpenSort,
}) {
  return (
    <section className="screen">
      <div className="vehicle-hero">
        <section className="panel vehicle-hero__main">
          <div className="vehicle-hero__poster">
            <VehiclePoster vehicle={vehicle} />
          </div>

          <div className="vehicle-hero__content">
            <div className="vehicle-hero__heading">
              <span className="panel__eyebrow">Основні дані авто</span>
              <h1>{vehicle.brand} {vehicle.model}</h1>
            </div>

            <div className="vehicle-meta-grid">
              <div><span>Державний номер</span><strong>{vehicle.number}</strong></div>
              <div><span>Марка</span><strong>{vehicle.brand}</strong></div>
              <div><span>Модель</span><strong>{vehicle.model}</strong></div>
              <div><span>Клас</span><strong>{vehicle.className}</strong></div>
              <div><span>VIN</span><strong>{vehicle.vin}</strong></div>
              <div><span>Введено в експлуатацію</span><strong>{vehicle.commissionedAt}</strong></div>
              <div><span>Рік випуску</span><strong>{vehicle.year}</strong></div>
              <div><span>Колір</span><strong>{vehicle.color}</strong></div>
            </div>

            <div className="vehicle-doc-strip">
              {vehicle.documents.slice(0, 2).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`vehicle-doc-chip vehicle-doc-chip--${getDocumentTone(item.status)}`}
                  onClick={() => onPreviewDocument(item)}
                >
                  <span>{item.title}</span>
                  <strong>до {item.expiresAt}</strong>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="detail-tabs" role="tablist" aria-label="Розділи картки авто">
        {detailTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`detail-tab ${activeTab === tab.id ? "is-active" : ""}`}
            onClick={() => onChangeTab(tab.id)}
          >
            <Icon name={tab.icon} className="icon" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === "overview" ? <OverviewTab vehicle={vehicle} /> : null}
      {activeTab === "documents" ? (
        <DocumentsTab vehicle={vehicle} onPreview={onPreviewDocument} onOpenSort={onOpenSort} />
      ) : null}
      {activeTab === "gallery" ? (
        <GalleryTab
          vehicle={vehicle}
          selectedIds={selectedGalleryIds}
          onToggleSelect={onSelectGallery}
          onSelectAll={onSelectAllGallery}
          onClearSelection={onClearGallerySelection}
          onDeleteSelection={onDeleteGallerySelection}
          onOpenUpload={onOpenGalleryUpload}
          onPreview={onPreviewGallery}
          onDragStart={onGalleryDragStart}
          onDrop={onGalleryDrop}
        />
      ) : null}
      {activeTab === "history" ? <HistoryTab vehicle={vehicle} /> : null}
      {activeTab === "equipment" ? <EquipmentTab vehicle={vehicle} /> : null}
      {activeTab === "fuel" ? <FuelTab vehicle={vehicle} /> : null}
    </section>
  );
}
