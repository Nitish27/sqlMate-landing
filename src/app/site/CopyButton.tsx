"use client";

import { useEffect, useRef, useState } from "react";

import { usePlatform } from "./useDownloads";

interface CopyButtonProps {
  text: string;
  /** What is copied, for screen readers: "SHA-256 of the disk image". */
  label: string;
  /** The element showing the text, selected when the browser refuses the clipboard. */
  targetId: string;
}

/** Copies text. "Copied" for 2 s; if the clipboard is refused, it selects the text and says which keys copy it. */
export function CopyButton({ text, label, targetId }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle");
  const platform = usePlatform();
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let next: "copied" | "manual" = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "manual";
      const target = document.getElementById(targetId);
      if (target) window.getSelection()?.selectAllChildren(target);
    }
    setState(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), next === "copied" ? 2000 : 8000);
  };

  const keys = platform === "windows" ? "Ctrl+C" : "⌘C";
  const visible = state === "copied" ? "Copied" : state === "manual" ? `Press ${keys} to copy` : "Copy";
  return (
    <>
      <button type="button" className="button-secondary button-small" onClick={copy}>
        {visible}
        {state === "idle" && <span className="visually-hidden"> {label}</span>}
      </button>
      <span className="visually-hidden" aria-live="polite">
        {state === "copied" ? `Copied ${label}` : state === "manual" ? `${label} selected. Press ${keys} to copy it.` : ""}
      </span>
    </>
  );
}
