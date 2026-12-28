export type ThemeChoice = "light" | "dark" | "system";
export type Theme = "light" | "dark";

export const THEME_KEY = "sqlmate-theme";
export const THEME_EVENT = "sqlmate-theme-change";

export const readChoice = (stored: string | null): ThemeChoice =>
  stored === "light" || stored === "dark" || stored === "system" ? stored : "system";

export const resolveTheme = (choice: ThemeChoice, systemDark: boolean): Theme =>
  choice === "system" ? (systemDark ? "dark" : "light") : choice;

/** The header button's order. */
export const nextChoice = (choice: ThemeChoice): ThemeChoice =>
  choice === "light" ? "dark" : choice === "dark" ? "system" : "light";

export const choiceLabel = (choice: ThemeChoice): string =>
  choice === "light"
    ? "Theme: light. Switch to dark"
    : choice === "dark"
      ? "Theme: dark. Switch to match your system"
      : "Theme: matches your system. Switch to light";

/**
 * Runs in <head> before the page paints, so a saved theme never flashes the other one first.
 * It cannot import this module, so it repeats readChoice and resolveTheme; a test keeps them in step.
 */
export const themeScript =
  "try{var c=localStorage.getItem('sqlmate-theme');if(c!=='light'&&c!=='dark')c='system';" +
  "var d=document.documentElement;d.dataset.themeChoice=c;" +
  "d.dataset.theme=c==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):c" +
  "}catch(e){document.documentElement.dataset.theme='light'}";
