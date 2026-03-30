import { ThemeToggle } from "../../../features/theme-toggle/ui/theme-toggle";
import { Icon } from "../../../shared/ui/icon";

export function Topbar({
  activeView,
  selectedVehicle,
  theme,
  onBack,
  onToggleTheme,
  onOpenVehicleForm,
}) {
  return (
    <header className="topbar">
      <div className="topbar__breadcrumbs">
        {activeView === "detail" ? (
          <button className="icon-button" type="button" onClick={onBack} aria-label="Повернутись">
            <Icon name="back" className="icon" />
          </button>
        ) : null}

        <span>AGROTEP Fleet</span>
        <span className="crumb-separator">/</span>
        <span>Транспортні засоби</span>
        {activeView === "detail" && selectedVehicle ? (
          <>
            <span className="crumb-separator">/</span>
            <strong>{selectedVehicle.number}</strong>
          </>
        ) : null}
      </div>

      <div className="topbar__actions">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <button className="action-button action-button--primary" type="button" onClick={onOpenVehicleForm}>
          <Icon name={activeView === "detail" ? "edit" : "plus"} className="icon" />
          <span>{activeView === "detail" ? "Редагувати" : "Додати транспорт"}</span>
        </button>
      </div>
    </header>
  );
}
