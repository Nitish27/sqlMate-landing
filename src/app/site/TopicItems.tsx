import type { TopicItem } from "../databaseDetails";
import { RichText } from "./RichText";

/** Item titles are written without a full stop; on the page they run into the text. */
export const runIn = (title: string) => (/[.?!]$/.test(title) ? title : `${title}.`);

export function TopicItems({ items }: { items: TopicItem[] }) {
  return (
    <ul className="topic-items">
      {items.map((item) => (
        <li key={item.title ?? item.text}>
          {item.title && <><strong>{runIn(item.title)}</strong>{" "}</>}
          <RichText text={item.text} />
        </li>
      ))}
    </ul>
  );
}
