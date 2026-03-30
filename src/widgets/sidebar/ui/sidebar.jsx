import { sidebarItems } from "../../../entities/vehicle/model/mock-data";
import { Icon } from "../../../shared/ui/icon";

export function Sidebar({ activeView, onNavigateFleet, onGhostClick }) {
  return (
    <aside className="app-sidebar">
      <button className="brand-orb" type="button" onClick={onNavigateFleet} aria-label="На головну">
        <span>AF</span>
      </button>

      <nav className="sidebar-nav" aria-label="Основна навігація">
        {sidebarItems.map((item) => {
          const isActive = item.id === "fleet" && activeView === "fleet";

          return (
            <button
              key={item.id}
              type="button"
              className={`sidebar-nav__item ${isActive ? "is-active" : ""}`}
              onClick={item.id === "fleet" ? onNavigateFleet : () => onGhostClick(item.label)}
            >
              <Icon name={item.icon} className="icon" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button type="button" className="sidebar-account" onClick={() => onGhostClick("Акаунт")}>
          <span className="sidebar-account__avatar">
            <Icon name="user" className="icon" />
          </span>
          <span className="sidebar-account__meta">
            <strong>Акаунт</strong>
            <small>Менеджер автопарку</small>
          </span>
        </button>

        <button type="button" className="sidebar-exit" onClick={() => onGhostClick("Вихід")}>
          <Icon name="logout" className="icon" />
          <span>Вийти</span>
        </button>
      </div>
    </aside>
  );
}
