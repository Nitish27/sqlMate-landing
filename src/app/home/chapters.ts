/**
 * The home page's chapters (blocks 4 to 8). Text marks: `code`, **a UI label as the app shows it**, and
 * {{key:id}} for a shortcut from shortcuts.ts, shown for the visitor's platform. Each fact is from the app's
 * README or code; each limit sits next to the feature it limits.
 */
import { enginesWith } from "../engines.ts";

export interface ChapterImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export interface Chapter {
  id: string;
  title: string;
  paragraphs: string[];
  /** Limits and caveats, shown quieter than the paragraphs. */
  notes?: string[];
  /** split: text beside one image, or beside the heading when there is none; code: text beside a code block. */
  layout: "split" | "code" | "pair" | "three-columns";
  /** Which side the image or code goes on, from the reader's left. */
  mediaFirst?: boolean;
  images?: ChapterImage[];
  code?: { title: string; detail: string; text: string; caption: string };
  columns?: { title: string; text: string; limit: string }[];
}

export const chapters: Chapter[] = [
  {
    id: "connect",
    title: "Paste a connection URL, or a hundred.",
    layout: "split",
    paragraphs: [
      "Bulk import reads up to 100 PostgreSQL, MySQL, MariaDB, Redis, and MongoDB URLs. You see every new profile before it is saved. Passwords in the URLs are left out, and nothing connects on its own.",
      "Passwords you type are kept in the operating system's keychain. Over SSH, sqlMate trusts servers already in `~/.ssh/known_hosts` and shows you the key of a new one before it connects. A changed key blocks the connection.",
    ],
  },
  {
    id: "edit-and-query",
    title: "Edits wait until you have read them.",
    layout: "split",
    mediaFirst: true,
    paragraphs: [
      "Change cells in a table and they wait in the footer, written out as SQL. Commit them together or discard them.",
      "{{key:quick-open}} finds any table, tab, saved query, or recent statement. Opening a query puts it in the editor. It never runs by itself.",
      "Press {{key:inspect}} on a cell to read the whole value, with searchable JSON. Each query tab keeps its own session, so `BEGIN` and `ROLLBACK` work as they do in `psql`.",
    ],
    notes: ["Sessions per tab work on PostgreSQL, MySQL, MariaDB, SQLite, and DuckDB."],
    images: [
      {
        src: "/features/quick-open.webp",
        alt: "sqlMate Quick Open with an empty search field and a unified list of demo tables, an open tab, databases, and connections",
        width: 1340,
        height: 1174,
        caption: "Quick Open on a demo shop database. Enter opens the item, and nothing runs.",
      },
    ],
  },
  {
    id: "structure",
    title: "Change a table, then read the ALTER TABLE before it runs.",
    layout: "code",
    paragraphs: [
      "In a table's **Structure** view, rename, add, drop, or change columns, set the primary key, and add or drop indexes and foreign keys. The footer shows the exact SQL. Nothing runs until you apply it.",
    ],
    notes: [
      "PostgreSQL, SQLite, and DuckDB apply the changes in one transaction. MySQL and MariaDB run one `ALTER TABLE`, which cannot be undone once it has run.",
      "On SQLite, changes that need the table rebuilt are not available yet, and the editor says why.",
    ],
    code: {
      title: "2 pending structure changes on repairs",
      detail: "PostgreSQL",
      text: 'ALTER TABLE "public"."repairs" ADD COLUMN "promised_by" date;\nCREATE INDEX "repairs_promised_by_idx" ON "public"."repairs" ("promised_by");',
      caption: "What the footer shows after adding a column and an index to repairs.",
    },
  },
  {
    id: "compare",
    title: "Compare two databases without writing to either.",
    layout: "pair",
    paragraphs: [
      "Schema Compare lines up tables and columns from two open connections. Data Compare checks up to 200 rows per side by primary key. Both are read-only, and both need the same engine on each side.",
    ],
    notes: [`They work on ${enginesWith("compare")}.`],
    images: [
      {
        src: "/features/schema-compare.webp",
        alt: "sqlMate Schema Compare showing Demo Shop Before and After, with a source-only discounts table, a target-only reviews table, and changed products and users tables",
        width: 1598,
        height: 984,
        caption: "Schema Compare: one table only in the source, one only in the target, two changed. It compares column types, nullability, defaults, and primary keys, not indexes or column order.",
      },
      {
        src: "/features/data-compare.webp",
        alt: "sqlMate Data Compare showing a read-only orders comparison: order 1002 changed from packed to shipped, order 1003 exists only in the source, and order 1004 only in the target",
        width: 1592,
        height: 988,
        caption: "Data Compare on `public.orders`: order 1002 went from packed to shipped.",
      },
    ],
  },
  {
    id: "other-engines",
    title: "Redis, MongoDB, and DuckDB, each in its own terms.",
    layout: "three-columns",
    paragraphs: [],
    columns: [
      {
        title: "Redis and Valkey",
        text: "Keys load a page at a time with `SCAN`, never `KEYS`. Filter by pattern and type, and edit strings, hashes, lists, sets, and sorted sets. Streams are view-only.",
        limit: "Redis Cluster and Sentinel are not supported.",
      },
      {
        title: "MongoDB",
        text: "Read documents as a grid, JSON, or a tree. Each change runs as the exact `updateOne` shown in the footer, and only if the fields you changed still hold the values you loaded.",
        limit: "Managing indexes, explain plans, and an aggregation editor are not supported yet.",
      },
      {
        title: "DuckDB",
        text: "Open a local `.duckdb` file to run any SQL, filter and edit rows, and import CSV and SQL files. Export tables as CSV, JSON, SQL, or Parquet. The structure editor works here too.",
        limit: "Schema Compare, Data Compare, and the Relationship Map do not support DuckDB yet.",
      },
    ],
  },
];

/** Every string a chapter shows, for tests. */
export const chapterText = (chapter: Chapter) =>
  [
    chapter.title,
    ...chapter.paragraphs,
    ...(chapter.notes ?? []),
    ...(chapter.images ?? []).flatMap(({ alt, caption }) => [alt, caption]),
    ...(chapter.code ? [chapter.code.title, chapter.code.caption] : []),
    ...(chapter.columns ?? []).flatMap(({ title, text, limit }) => [title, text, limit]),
  ].join("\n");
