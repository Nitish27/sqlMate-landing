"use client";

import { shortcutById, spokenKeys } from "../shortcuts";
import { usePlatform } from "./useDownloads";

/** A shortcut's keys for the visitor's platform: ⌘ P on a Mac, Ctrl P on Windows. Read out as "Command P". */
export function Kbd({ id }: { id: string }) {
  const platform = usePlatform();
  const shortcut = shortcutById(id);
  const keys = platform === "windows" ? shortcut.windows : shortcut.mac;
  return (
    <span className="keys">
      <span aria-hidden="true">
        {keys.map((key) => (
          <kbd key={key}>{key}</kbd>
        ))}
      </span>
      <span className="visually-hidden">{spokenKeys(keys)}</span>
    </span>
  );
}
