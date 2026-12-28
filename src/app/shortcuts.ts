/**
 * Keyboard shortcuts, as the app handles them (sqlMate/src/App.tsx: ⌘ or Ctrl with P, K, E, O, R, W and
 * Shift+T; Space in a results grid; ⌘↩ or Ctrl+Enter in the Redis and MongoDB consoles, per the README).
 */

export interface Shortcut {
  id: string;
  mac: string[];
  windows: string[];
  label: string;
  where?: string;
}

export const shortcuts: Shortcut[] = [
  { id: "quick-open", mac: ["⌘", "P"], windows: ["Ctrl", "P"], label: "Quick Open: tables, saved queries and history" },
  { id: "new-query", mac: ["⌘", "E"], windows: ["Ctrl", "E"], label: "New query tab" },
  { id: "switch-database", mac: ["⌘", "K"], windows: ["Ctrl", "K"], label: "Switch database" },
  { id: "open-connection", mac: ["⌘", "O"], windows: ["Ctrl", "O"], label: "Open a connection" },
  { id: "refresh", mac: ["⌘", "R"], windows: ["Ctrl", "R"], label: "Refresh" },
  { id: "close-tab", mac: ["⌘", "W"], windows: ["Ctrl", "W"], label: "Close tab" },
  { id: "reopen-tab", mac: ["⇧", "⌘", "T"], windows: ["Ctrl", "Shift", "T"], label: "Reopen the last closed tab" },
  { id: "inspect", mac: ["Space"], windows: ["Space"], label: "Inspect value", where: "in a results grid" },
  { id: "run-statement", mac: ["⌘", "↩"], windows: ["Ctrl", "Enter"], label: "Run the statement at the cursor", where: "in the Redis and MongoDB consoles" },
];

export function shortcutById(id: string): Shortcut {
  const shortcut = shortcuts.find((item) => item.id === id);
  if (!shortcut) throw new Error(`No shortcut "${id}"`);
  return shortcut;
}

const spoken: Record<string, string> = { "⌘": "Command", "⇧": "Shift", "↩": "Return", Ctrl: "Control" };

export const spokenKeys = (keys: string[]) => keys.map((key) => spoken[key] ?? key).join(" ");
