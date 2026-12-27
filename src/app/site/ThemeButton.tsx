"use client";

import { choiceLabel, nextChoice } from "../theme";
import { MonitorIcon, MoonIcon, SunIcon } from "./icons";
import { setThemeChoice, useThemeChoice } from "./themeStore";

const icons = { light: SunIcon, dark: MoonIcon, system: MonitorIcon };

/** Header control: shows the current theme and cycles Light → Dark → System. */
export function ThemeButton() {
  const choice = useThemeChoice();
  const Icon = icons[choice];
  const label = choiceLabel(choice);
  return (
    <button type="button" className="icon-button" onClick={() => setThemeChoice(nextChoice(choice))} aria-label={label} title={label}>
      <Icon />
    </button>
  );
}
