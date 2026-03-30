import { Icon } from "./icon";

export function ToolbarButton({ icon, label, onClick, variant = "ghost", type = "button" }) {
  return (
    <button className={`action-button action-button--${variant}`} type={type} onClick={onClick}>
      {icon ? <Icon name={icon} className="icon" /> : null}
      <span>{label}</span>
    </button>
  );
}
