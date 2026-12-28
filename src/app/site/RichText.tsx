import { Fragment } from "react";

import { Kbd } from "./Kbd";

/** Renders the site's text marks: `code`, **a UI label**, and {{key:id}} for a shortcut. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`|\*\*[^*]+\*\*|\{\{key:[a-z-]+\}\})/g).map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 1) return <code key={index}>{part.slice(1, -1)}</code>;
        if (part.startsWith("**") && part.endsWith("**") && part.length > 3) return <strong key={index}>{part.slice(2, -2)}</strong>;
        const key = /^\{\{key:([a-z-]+)\}\}$/.exec(part);
        if (key) return <Kbd key={index} id={key[1]} />;
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}
