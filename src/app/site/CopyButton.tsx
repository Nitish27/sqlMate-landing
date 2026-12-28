"use client";

import { useEffect, useRef, useState } from "react";

import { usePlatform } from "./useDownloads";

interface CopyButtonProps {
  text: string;
  /** What is copied, for screen readers: "SHA-256 of the disk image". */
  label: string;
  /** The element showing the text, selected when the browser refuses the clipboard. Without one, the text
      appears in a box beside the button, selected, until the box loses focus. */
  targetId?: string;
  /** The button's visible text before copying. */
  idleText?: string;
  /** Read after idleText by screen readers only. Defaults to the label. */
  hiddenText?: string;
}

/** Copies text. "Copied" for 2 s; if the clipboard is refused, it selects the text and says which keys copy it. */
export function CopyButton({ text, label, targetId, idleText = "Copy", hiddenText = label }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const platform = usePlatform();
  const timer = useRef<number | undefined>(undefined);
  const box = useRef<HTMLInputElement>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    // Focused, so the keys copy from it; focusing selects the text.
    if (state === "manual" && !targetId) box.current?.focus();
  }, [state, targetId]);

  const copy = async () => {
    let next: "copied" | "manual" = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "manual";
      const target = targetId ? document.getElementById(targetId) : null;
      if (target) window.getSelection()?.selectAllChildren(target);
    }
    setState(next);
    window.clearTimeout(timer.current);
    // The box stays while it has focus: taking it away under the cursor would lose the selection.
    if (next === "copied" || targetId) {
      timer.current = window.setTimeout(() => setState("idle"), next === "copied" ? 2000 : 8000);
    }
  };

  const keys = platform === "windows" ? "Ctrl+C" : "⌘C";
  const visible = state === "copied" ? "Copied" : state === "manual" ? `Press ${keys} to copy` : idleText;
  return (
    <>
      <button type="button" className="button-secondary button-small" onClick={copy}>
        {visible}
        {state === "idle" && <span className="visually-hidden"> {hiddenText}</span>}
      </button>
      {state === "manual" && !targetId && (
        <input
          ref={box}
          className="copy-field"
          readOnly
          value={text}
          size={text.length + 1}
          aria-label={label}
          onFocus={(event) => event.currentTarget.select()}
          onBlur={() => setState("idle")}
        />
      )}
      <span className="visually-hidden" aria-live="polite">
        {state === "copied" ? `Copied ${label}` : state === "manual" ? `${label} selected. Press ${keys} to copy it.` : ""}
      </span>
    </>
  );
}
