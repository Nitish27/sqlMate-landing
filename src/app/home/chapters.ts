/**
 * The home page's chapters (blocks 4 to 8). Text marks: `code`, **a UI label as the app shows it**, and
 * {{key:id}} for a shortcut from shortcuts.ts, shown for the visitor's platform. Each fact is from the app's
 * README or code; each limit sits next to the feature it limits.
 */
import { enginesWith } from "../engines.ts";

/** A capture from screenshots.ts, with its alt text and caption. Its size comes from screenshotManifest.ts. */
export interface ChapterImage {
  shot: string;
  alt: string;
  caption: string;
}

export interface Chapter {
  id: string;
  title: string;
  paragraphs: string[];
  /** Limits and caveats, shown quieter than the paragraphs. */
  notes?: string[];
  /** split: text beside one image, or beside the heading when there is none. */
  layout: "split" | "pair" | "three-columns";
  /** Which side the image goes on, from the reader's left. */
  mediaFirst?: boolean;
  images?: ChapterImage[];
  columns?: { title: string; text: string; limit: string; image?: ChapterImage }[];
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
    images: [
      {
        shot: "16-bulk-import",
        alt: "The Bulk Import Connections dialog previewing four Larkspur Cycles connections, PostgreSQL, Redis and MongoDB, with one line skipped.",
        caption: "Five pasted lines: four profiles ready to import, and one skipped because it is not a database URL. Nothing is saved until you choose **Import Selected**.",
      },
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
        shot: "04-quick-open",
        alt: "Quick Open with “re” typed, listing tables, an open tab, a database, a saved query, a connection, and recent statements from the Larkspur Cycles databases.",
        caption: "Two letters find tables, a saved query, and statements from the history. Enter opens the item, and nothing runs.",
      },
    ],
  },
  {
    id: "structure",
    title: "Change a table, then read the ALTER TABLE before it runs.",
    layout: "split",
    paragraphs: [
      "In a table's **Structure** view, rename, add, drop, or change columns, set the primary key, and add or drop indexes and foreign keys. The footer shows the exact SQL. Nothing runs until you apply it.",
    ],
    notes: [
      "PostgreSQL, SQLite, and DuckDB apply the changes in one transaction. MySQL and MariaDB run one `ALTER TABLE`, which cannot be undone once it has run.",
      "On SQLite, changes that need the table rebuilt are not available yet, and the editor says why.",
    ],
    images: [
      {
        shot: "05-structure-editor",
        alt: "The structure of the bikes table with a new warranty_until column. The footer shows the ALTER TABLE statement waiting to be applied.",
        caption: "A `warranty_until` column added to `bikes`. The `ALTER TABLE` waits in the footer until you choose **Apply**.",
      },
    ],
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
        shot: "08-schema-compare",
        alt: "Schema Compare between the Larkspur Cycles staging and production databases: two tables changed, and the stock column of parts is integer in staging and smallint in production.",
        caption: "Staging against production: `parts.stock` is `integer` in staging and `smallint` in production. It compares column types, nullability, defaults, and primary keys, not indexes or column order.",
      },
      {
        shot: "09-data-compare",
        alt: "Data Compare on the orders table between staging and production: one order only in staging, one only in production, and order 4825 with a different total and note.",
        caption: "Orders 4817 to 4830: one only in staging, one only in production, and 4825 with a different total and note.",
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
        image: {
          shot: "12-redis-keys",
          alt: "The keys of the Larkspur Cycles Redis database: carts and sessions with expiry times, a stream, a set and a sorted set. The repair-queue stream is open, showing six entries.",
          caption: "Keys with their types and expiry times, and a stream open beside them.",
        },
      },
      {
        title: "MongoDB",
        text: "Read documents as a grid, JSON, or a tree. Each change runs as the exact `updateOne` shown in the footer, and only if the fields you changed still hold the values you loaded.",
        limit: "Managing indexes, explain plans, and an aggregation editor are not supported yet.",
        image: {
          shot: "13-mongodb-document",
          alt: "A Larkspur Cycles bike document in tree view, with its colour changed from Moss green to Harbour blue. The footer shows the exact updateOne that will run.",
          caption: "A colour change waiting as the `updateOne` that **Save** will run.",
        },
      },
      {
        title: "DuckDB",
        text: "Open a local `.duckdb` file to run any SQL, filter and edit rows, and import CSV and SQL files. Export tables as CSV, JSON, SQL, or Parquet. The structure editor works here too.",
        limit: "Schema Compare, Data Compare, and the Relationship Map do not support DuckDB yet.",
        image: {
          shot: "14-duckdb-query",
          alt: "A query over the Larkspur Cycles sales file in DuckDB, with bikes sold and revenue for each month from September to December 2026.",
          caption: "Monthly sales from a local `.duckdb` file.",
        },
      },
    ],
  },
];

/** Every capture a chapter shows, its own and its columns'. */
export const chapterImages = (chapter: Chapter): ChapterImage[] => [
  ...(chapter.images ?? []),
  ...(chapter.columns ?? []).flatMap(({ image }) => (image ? [image] : [])),
];

/** Every string a chapter shows, for tests. */
export const chapterText = (chapter: Chapter) =>
  [
    chapter.title,
    ...chapter.paragraphs,
    ...(chapter.notes ?? []),
    ...chapterImages(chapter).flatMap(({ alt, caption }) => [alt, caption]),
    ...(chapter.columns ?? []).flatMap(({ title, text, limit }) => [title, text, limit]),
  ].join("\n");
