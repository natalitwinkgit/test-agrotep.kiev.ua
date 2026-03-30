import { Icon } from "../../../shared/ui/icon";

export function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  const title = nextTheme === "light" ? "Світла тема" : "Темна тема";
  const ariaLabel = nextTheme === "light" ? "Увімкнути світлу тему" : "Увімкнути темну тему";

  return (
    <button
      className="icon-button theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={ariaLabel}
      title={title}
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} className="icon" />
      <span>{nextTheme === "light" ? "Світла" : "Темна"}</span>
    </button>
  );
}
