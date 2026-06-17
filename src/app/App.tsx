import { createContext, useContext, useState, useEffect } from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { MvpFlowProvider } from "./state/mvpFlow";

export type Theme = "dark" | "light";

export const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
}>({ theme: "dark", toggleTheme: () => {} });

export const useTheme = () => useContext(ThemeContext);

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem("audio-theme") as Theme) ?? "dark";
  });

  useEffect(() => {
    localStorage.setItem("audio-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <MvpFlowProvider>
        {/* MARKER-MAKE-KIT-INVOKED */}
        <div
          className={`${theme} min-h-screen bg-background text-foreground antialiased overflow-x-hidden`}
          style={{ fontFamily: "'Figtree', system-ui, sans-serif" }}
        >
          <RouterProvider router={router} />
        </div>
      </MvpFlowProvider>
    </ThemeContext.Provider>
  );
}
