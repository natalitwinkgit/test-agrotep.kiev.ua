import { sortFields } from "../../../entities/vehicle/model/mock-data";
import { getVehicleTone } from "../../../entities/vehicle/lib/helpers";
import { StatusPill } from "../../../entities/vehicle/ui/status-pill";
import { Icon } from "../../../shared/ui/icon";
import { ToolbarButton } from "../../../shared/ui/toolbar-button";

function StatTile({ item }) {
  return (
    <article className={`stat-tile stat-tile--${item.tone ?? "teal"}`}>
      <span className="stat-tile__label">{item.label}</span>
      <strong className="stat-tile__value">{item.value}</strong>
    </article>
  );
}

function FleetTable({ vehicles, sortConfig, onSort, onOpenVehicle, onQuickEdit }) {
  return (
    <div className="fleet-table">
      <div className="fleet-table__head">
        {sortFields.map((field) => {
          const isActive = sortConfig.field === field.id;
          const direction = isActive ? sortConfig.direction : null;

          return (
            <button
              key={field.id}
              type="button"
              className={`fleet-table__sort ${isActive ? "is-active" : ""}`}
              onClick={() => onSort(field.id)}
            >
              <span>{field.label}</span>
              <span className="fleet-table__sort-indicator">
                {direction === "asc" ? "↑" : direction === "desc" ? "↓" : "↕"}
              </span>
            </button>
          );
        })}
        <span className="fleet-table__head-actions">Дії</span>
      </div>

      <div className="fleet-table__body">
        {vehicles.map((vehicle) => (
          <article
            key={vehicle.id}
            className="fleet-row"
            role="button"
            tabIndex={0}
            onClick={() => onOpenVehicle(vehicle.id)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onOpenVehicle(vehicle.id);
              }
            }}
          >
            <div className="fleet-row__cell fleet-row__number">
              <div className="fleet-row__plate">{vehicle.number}</div>
              <StatusPill tone={getVehicleTone(vehicle.status)}>{vehicle.status}</StatusPill>
            </div>
            <div className="fleet-row__cell">{vehicle.brand}</div>
            <div className="fleet-row__cell">{vehicle.model}</div>
            <div className="fleet-row__cell">{vehicle.year}</div>
            <div className="fleet-row__cell">{vehicle.color}</div>
            <div className="fleet-row__cell fleet-row__actions">
              <button
                className="icon-button"
                type="button"
                aria-label={`Переглянути ${vehicle.number}`}
                onClick={(event) => {
                  event.stopPropagation();
                  onOpenVehicle(vehicle.id);
                }}
              >
                <Icon name="eye" className="icon" />
              </button>
              <button
                className="icon-button"
                type="button"
                aria-label={`Редагувати ${vehicle.number}`}
                onClick={(event) => {
                  event.stopPropagation();
                  onQuickEdit(vehicle);
                }}
              >
                <Icon name="edit" className="icon" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function EmptyState({ onResetFilters }) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">
        <Icon name="truck" className="icon" />
      </div>
      <h3>Нічого не знайдено</h3>
      <p>Спробуйте змінити фільтри або пошуковий запит, щоб повернути транспорт у видачу.</p>
      <ToolbarButton label="Скинути фільтри" onClick={onResetFilters} variant="primary" />
    </div>
  );
}

export function FleetPage({
  vehicles,
  allVehicles,
  searchTerm,
  filters,
  sortConfig,
  onSearchChange,
  onOpenFilters,
  onOpenSort,
  onSort,
  onOpenVehicle,
  onOpenVehicleForm,
  onResetFilters,
}) {
  const sourceVehicles = allVehicles ?? vehicles;
  const activityItems = [
    {
      id: "documents",
      label: "Документи під контролем",
      value: `${sourceVehicles.flatMap((vehicle) => vehicle.documents).filter((item) => item.status !== "active").length}`,
      note: "Записи, які потребують перевірки або оновлення.",
    },
    {
      id: "in-transit",
      label: "Транспорт у рейсі",
      value: `${sourceVehicles.filter((vehicle) => vehicle.status === "У рейсі").length}`,
      note: "Активні виїзди в поточному списку.",
    },
    {
      id: "service",
      label: "Сервіс і резерв",
      value: `${sourceVehicles.filter((vehicle) => vehicle.status === "На сервісі" || vehicle.status === "Резерв").length}`,
      note: "Одиниці, що не беруть участі в активному маршруті.",
    },
  ];

  return (
    <section className="screen">
      <div className="screen-hero">
        <div className="screen-hero__copy">
          <span className="screen-hero__eyebrow">Огляд автопарку</span>
          <h1>Робоча панель для щоденного керування транспортом.</h1>
          <p>
            Швидкий доступ до статусів, документів, галереї, історії подій і паливних карт
            без зайвого декоративного шуму.
          </p>
        </div>

        <div className="screen-hero__activity">
          {activityItems.map((item) => (
            <article key={item.id} className="activity-card">
              <span className="activity-card__label">{item.label}</span>
              <strong className="activity-card__value">{item.value}</strong>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="fleet-toolbar">
        <label className="search-input">
          <Icon name="search" className="icon" />
          <input
            type="search"
            placeholder="Пошук по номеру, марці або моделі"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </label>

        <div className="fleet-toolbar__actions">
          <ToolbarButton
            icon="filter"
            label={`Фільтри${filters.status !== "Усі" || filters.brands.length || filters.colors.length ? " •" : ""}`}
            onClick={onOpenFilters}
          />
          <ToolbarButton icon="sort" label="Сортування" onClick={onOpenSort} />
          <ToolbarButton icon="plus" label="Додати транспорт" onClick={onOpenVehicleForm} variant="primary" />
        </div>

        <p className="fleet-toolbar__meta">
          Показано {vehicles.length} із {sourceVehicles.length} записів
        </p>
      </div>

      <div className="fleet-summary-grid">
        <article className="summary-card">
          <span className="summary-card__label">Усього в системі</span>
          <strong>{sourceVehicles.length}</strong>
          <p>Транспортні одиниці з повним набором даних для перегляду та редагування.</p>
        </article>
        <article className="summary-card">
          <span className="summary-card__label">Активні статуси</span>
          <strong>{new Set(sourceVehicles.map((vehicle) => vehicle.status)).size}</strong>
          <p>Швидкий зріз по станах транспорту для диспетчера або менеджера автопарку.</p>
        </article>
        <article className="summary-card">
          <span className="summary-card__label">Сортування таблиці</span>
          <strong>{sortFields.find((field) => field.id === sortConfig.field)?.label}</strong>
          <p>Ключові поля таблиці доступні для швидкого сортування в один клік.</p>
        </article>
      </div>

      {vehicles.length ? (
        <FleetTable
          vehicles={vehicles}
          sortConfig={sortConfig}
          onSort={onSort}
          onOpenVehicle={onOpenVehicle}
          onQuickEdit={onOpenVehicleForm}
        />
      ) : (
        <EmptyState onResetFilters={onResetFilters} />
      )}
    </section>
  );
}
