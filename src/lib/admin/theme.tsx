import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Theme = "light" | "dark";
const KEY = "admin-theme";

const Ctx = createContext<{ theme: Theme; toggle: () => void }>({
  theme: "light",
  toggle: () => {},
});

export function AdminThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = (typeof window !== "undefined" && (localStorage.getItem(KEY) as Theme)) || "light";
    setTheme(stored);
  }, []);

  const toggle = () => {
    setTheme((t) => {
      const next: Theme = t === "light" ? "dark" : "light";
      if (typeof window !== "undefined") localStorage.setItem(KEY, next);
      return next;
    });
  };

  return (
    <Ctx.Provider value={{ theme, toggle }}>
      <div className={theme === "dark" ? "dark" : ""}>{children}</div>
    </Ctx.Provider>
  );
}

export const useAdminTheme = () => useContext(Ctx);