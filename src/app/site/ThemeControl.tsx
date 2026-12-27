"use client";

import type { ThemeChoice } from "../theme";
import { setThemeChoice, useThemeChoice } from "./themeStore";

const options: { choice: ThemeChoice; name: string }[] = [
  { choice: "light", name: "Light" },
  { choice: "dark", name: "Dark" },
  { choice: "system", name: "System" },
];

/** Footer control: all three choices side by side, the current one pressed. */
export function ThemeControl() {
  const current = useThemeChoice();
  return (
    <div className="theme-control" role="group" aria-label="Theme">
      {options.map(({ choice, name }) => (
        <button key={choice} type="button" aria-pressed={current === choice} onClick={() => setThemeChoice(choice)}>
          {name}
        </button>
      ))}
    </div>
  );
}
