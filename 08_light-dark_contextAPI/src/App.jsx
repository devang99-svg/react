import ThemeToggle from "./components/ThemeToggle";
import { useTheme } from "./context/ThemeContext";

export default function App() {
  const { theme } = useTheme();

  return (
    <div className={theme === "light" ? "bg-light text-dark min-vh-100" : "bg-dark text-light min-vh-100"}>
      <div className="container py-5">
        <h1 className="mb-4">React Context API - Theme Toggle</h1>
        <ThemeToggle />
        <p className="mt-4">
          This is an example paragraph. The background and text colors change
          when you toggle the theme.
        </p>
      </div>
    </div>
  );
}
