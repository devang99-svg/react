import { useTheme } from "../context/ThemeContext";

export default function ThemeBtn() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="form-check form-switch">
      <input
        className="form-check-input"
        type="checkbox"
        id="themeSwitch"
        checked={theme === "dark"}   // ✅ controlled by context
        onChange={toggleTheme}       // ✅ toggle global state
      />
      <label className="form-check-label" htmlFor="themeSwitch">
        {theme === "light" ? "🌞" : "🌙"}
      </label>
    </div>
  );
}
