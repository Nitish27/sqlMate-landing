"use client";

import { useSyncExternalStore } from "react";

import { THEME_EVENT, THEME_KEY, readChoice, resolveTheme, type ThemeChoice } from "../theme";

const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)");

function apply(choice: ThemeChoice) {
  const root = document.documentElement;
  root.dataset.themeChoice = choice;
  root.dataset.theme = resolveTheme(choice, systemDark().matches);
}

const currentChoice = (): ThemeChoice => readChoice(document.documentElement.dataset.themeChoice ?? null);

function subscribe(callback: () => void) {
  // Another tab changed the theme.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_KEY) return;
    apply(readChoice(event.newValue));
    callback();
  };
  // The computer switched between light and dark while the page follows it.
  const onSystemChange = () => {
    if (currentChoice() !== "system") return;
    apply("system");
    callback();
  };
  const query = systemDark();
  window.addEventListener("storage", onStorage);
  window.addEventListener(THEME_EVENT, callback);
  query.addEventListener("change", onSystemChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(THEME_EVENT, callback);
    query.removeEventListener("change", onSystemChange);
  };
}

export function setThemeChoice(choice: ThemeChoice) {
  apply(choice);
  try {
    localStorage.setItem(THEME_KEY, choice);
  } catch {
    // Storage can be unavailable (private windows); the choice still applies for this visit.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

/** "system" while rendering on the server and hydrating, then the stored choice. */
export function useThemeChoice(): ThemeChoice {
  return useSyncExternalStore(subscribe, currentChoice, () => "system");
}
