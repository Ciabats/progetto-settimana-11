import { BsMoonFill, BsSunFill } from "react-icons/bs";
import { useTheme } from "../context/ThemeContext";

// Pulsante per cambiare tema
export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const label =
    theme === "dark" ? "Passa al tema chiaro" : "Passa al tema scuro";
  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {theme === "dark" ? <BsSunFill /> : <BsMoonFill />}
    </button>
  );
}
