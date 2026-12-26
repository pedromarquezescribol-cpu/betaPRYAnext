"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

function subscribe(callback: () => void) {
  window.addEventListener("prestamosya-theme-change", callback);
  return () => window.removeEventListener("prestamosya-theme-change", callback);
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle() {
  const dark = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  React.useEffect(() => {
    const saved = window.localStorage.getItem("prestamosya-theme");
    const isDark =
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", isDark);
    window.dispatchEvent(new Event("prestamosya-theme-change"));
  }, []);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("prestamosya-theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("prestamosya-theme-change"));
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggle}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={dark ? "Modo claro" : "Modo oscuro"}
      className="h-9 w-9 shrink-0"
    >
      {dark ? (
        <Sun className="h-4 w-4 text-brand-lime" />
      ) : (
        <Moon className="h-4 w-4 text-brand-blue" />
      )}
    </Button>
  );
}
