import React from "react";
import { Sun, Moon } from "lucide-react";

export const ThemeToggle: React.FC = () => {
  React.useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full border border-cafe-detail bg-accent text-accent-foreground hover:bg-cafe-detail transition-colors flex items-center justify-center"
      aria-label="Alternar modo claro/oscuro"
      type="button"
    >
      <Sun className="h-5 w-5 hidden dark:inline transition-transform duration-300 hover:rotate-45" />
      <Moon className="h-5 w-5 inline dark:hidden transition-transform duration-300 hover:-rotate-12" />
    </button>
  );
};
