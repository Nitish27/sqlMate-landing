/**
 * What /databases/ says about each engine. Every sentence comes from the sqlMate README sections listed in
 * `sources`; release-check versions come from smoke/README.md.
 * topicPages.test.ts checks the anchors and versions against those files when the sqlMate repo is next door.
 * Text marks: `code`, **a UI label**, {{key:id}} for a shortcut.
 */

import { GITHUB_URL } from "./landingContent.ts";
import type { ShotImage } from "./screenshots.ts";

export interface TopicItem {
  /** Runs into the text, with a full stop added. */
  title?: string;
  text: string;
}

export interface TopicSource {
  label: string;
  href: string;
}

export interface DatabaseSection {
  id: string;
  title: string;
  /** Rows of engines.ts this section describes. */
  engineIds: string[];
  status: "Full support" | "Read-only preview";
  intro: string;
  /** A capture shown after the intro. */
  image?: ShotImage;
  /** Servers the release checks start, as smoke/README.md names them. */
  releaseChecks?: string[];
  works: TopicItem[];
  notYet: TopicItem[];
  /** The README sections the text comes from. */
  sources: TopicSource[];
}

const readme = (anchor: string, label: string): TopicSource => ({ label, href: `${GITHUB_URL}#${anchor}` });

const sessions: TopicItem = {
  title: "A session per tab",
  text: "Each query tab keeps its own database session. `BEGIN`, `COMMIT`, `ROLLBACK`, temporary tables, and session settings work as they do in the database's own client. An open transaction is marked on the tab, with **Commit** and **Roll back** in the editor.",
};

const plans: TopicItem = {
  title: "Query plans",
  text: "Explain the selected `SELECT`, or the one at the cursor, without running it. `EXPLAIN ANALYZE` is not offered.",
};

const compareAndMap: TopicItem = {
  title: "Compare and map",
  text: "Schema Compare and Data Compare work between open connections to the same engine, and the Relationship Map follows declared foreign keys. All three are read-only.",
};

const structure = (applying: string): TopicItem => ({
  title: "Structure editor",
  text: `Create tables, and rename, add, drop, or change columns, set the primary key, and add or drop indexes and foreign keys. Changes wait in a footer that shows the SQL. ${applying}`,
});

const fiveSeconds = "If another session is holding the table, sqlMate stops after five seconds instead of waiting for it.";

export const databaseSections: DatabaseSection[] = [
  {
    id: "postgresql",
    title: "PostgreSQL",
    engineIds: ["postgresql"],
    status: "Full support",
    intro: "Browse, edit rows, run any SQL, change table structure, compare connections, and use the AI assistant.",
    releaseChecks: ["PostgreSQL 16"],
    works: [
      sessions,
      {
        title: "One schema at a time",
        text: "The sidebar shows one schema, picked at its bottom (`public` first, or **All schemas**), and remembers the choice for each connection. Search still finds `schema.table` in every schema, and same-named tables stay distinct in tabs, edits, and exports.",
      },
      structure(`All changes apply in one transaction: if one fails, none are kept. ${fiveSeconds}`),
      plans,
      compareAndMap,
      {
        title: "Migration preview",
        text: "After Schema Compare, preview the SQL that adds supported plain nullable columns to existing standalone tables on the target, then copy it or save it as a `.sql` file. sqlMate does not run it.",
      },
    ],
    notYet: [],
    sources: [readme("features", "Features in the README"), readme("editing-table-structure", "Editing Table Structure in the README")],
  },
  {
    id: "mysql",
    title: "MySQL and MariaDB",
    engineIds: ["mysql", "mariadb"],
    status: "Full support",
    intro: "Browse, edit rows, run any SQL, change table structure, compare connections, and use the AI assistant.",
    releaseChecks: ["MySQL 8.0", "MariaDB 10.11"],
    works: [
      sessions,
      structure(`Changes apply as a single \`ALTER TABLE\` statement, which cannot be undone once it has run. ${fiveSeconds}`),
      plans,
      compareAndMap,
      { title: "Bulk import", text: "Paste up to 100 MySQL or MariaDB URLs on the welcome screen. Passwords in them are discarded, and nothing connects by itself." },
    ],
    notYet: [],
    sources: [readme("features", "Features in the README"), readme("editing-table-structure", "Editing Table Structure in the README")],
  },
  {
    id: "sqlite",
    title: "SQLite",
    engineIds: ["sqlite"],
    status: "Full support",
    intro: "Open a database file to browse, edit rows, run any SQL, compare it with another SQLite file, and use the AI assistant.",
    works: [
      sessions,
      { title: "Structure editor", text: "Create tables, add, rename, and drop columns, and add and drop indexes. All changes apply in one transaction." },
      plans,
      compareAndMap,
    ],
    notYet: [
      { title: "Table rebuilds", text: "Other structure changes need SQLite to rebuild the table, which sqlMate does not do yet. Those fields are shown as unavailable, with the reason." },
    ],
    sources: [readme("features", "Features in the README"), readme("editing-table-structure", "Editing Table Structure in the README")],
  },
  {
    id: "duckdb",
    title: "DuckDB",
    engineIds: ["duckdb"],
    status: "Full support",
    intro: "Open an existing `.duckdb` file to run any SQL, filter and edit rows, inspect query plans, import CSV and SQL files, and export tables as CSV, JSON, SQL, or Parquet.",
    image: {
      shot: "14-duckdb-parquet",
      alt: "Exporting the sales table of a DuckDB file, with Parquet chosen as the format.",
      caption: "Exporting `main.sales` from a local DuckDB file, with **Parquet** chosen.",
    },
    works: [
      {
        title: "The safety setting opens the file",
        text: "**Read-only** opens the file read-only, and SQL cannot read or write any other file on your computer. The other two settings open it for reading and writing, and SQL such as `read_csv(...)` and `COPY` can also use other files.",
      },
      {
        title: "One writer at a time",
        text: "DuckDB lets only one program write to a file at a time. While sqlMate has a file open for writing, other programs cannot open it; disconnect to release it.",
      },
      sessions,
      { title: "One schema at a time", text: "The sidebar shows one schema at a time and remembers the choice for each connection, as on PostgreSQL." },
      structure("All changes apply in one transaction: if one fails, none are kept."),
    ],
    notYet: [
      { title: "Compare and map", text: "Schema Compare, Data Compare, and the Relationship Map do not support DuckDB yet." },
      { title: "Extensions", text: "Extensions are not downloaded or loaded automatically." },
      { title: "Results", text: "A result in the editor shows up to 10,000 rows. Table exports are complete." },
      {
        title: "Structure editor",
        text: "It cannot add or drop foreign keys on an existing table or drop a primary key, and cannot rename, drop, or change the type of a column while the table has an index: drop the indexes in the same change, and add them again afterwards. New tables cannot have automatically numbered columns yet.",
      },
    ],
    sources: [readme("duckdb-files", "DuckDB Files in the README"), readme("features", "Features in the README"), readme("editing-table-structure", "Editing Table Structure in the README")],
  },
  {
    id: "redis",
    title: "Redis and Valkey",
    engineIds: ["redis"],
    status: "Full support",
    intro: "Redis 6.0 and later, and Valkey, on a single server. Choose Redis in the connection picker, or paste a `redis://` or `rediss://` URL (`rediss://` turns on TLS).",
    releaseChecks: ["Redis 6.2", "Redis 7.2", "Valkey 8"],
    works: [
      {
        title: "Signing in",
        text: "Enter the password, and a username if the server uses ACL users; without one, sqlMate signs in as `default`. With TLS, the server certificate is always checked, against your own CA file or the certificates your system trusts.",
      },
      {
        title: "Keys",
        text: "The sidebar lists each database and how many keys it holds. A keys tab finds keys with `SCAN` a page at a time, never with `KEYS`, filtered by a pattern such as `user:*` and by type.",
      },
      {
        title: "Values",
        text: "Strings show as text, JSON, or hex; hashes, lists, sets, and sorted sets as tables; streams as entries. Long collections load more on request.",
      },
      {
        title: "Editing",
        text: "Edit strings, hash fields, list items, set members, and sorted-set scores, then select **Save**. The edits to a key are saved together, and only if nobody changed the key since you loaded it. Create keys, rename them (never over an existing key), set a time to live, or delete them; deleting always asks first.",
      },
      {
        title: "Console",
        text: "A query tab is a console: one command per line, and {{key:run-statement}} runs the current line or the selection; add Shift to run every line. Replies print the way `redis-cli` prints them.",
      },
      {
        title: "Safety",
        text: "Commands that only read run in every setting. Commands that change data follow the connection's safety setting. sqlMate asks the server which commands only read; one the server does not describe counts as a change.",
      },
    ],
    notYet: [
      { title: "Cluster and Sentinel", text: "Redis Cluster and Sentinel are not supported." },
      { title: "TLS over SSH", text: "SSH tunnels work, but not together with TLS yet: the tunnel ends on your computer, so the server certificate cannot be checked." },
      { title: "Value panel", text: "Streams, binary strings, and strings over 512 KB cannot be edited there; use the console. Types added by Redis modules cannot be viewed yet. A keys tab holds up to 50,000 keys." },
      { title: "Console", text: "`SELECT`, transactions (`MULTI`, `EXEC`, `WATCH`), `SUBSCRIBE` and other streaming commands, `MONITOR`, and `AUTH`, `HELLO`, `RESET`, and `QUIT` are not available. `KEYS` asks before it runs." },
      { title: "Other tools", text: "The AI assistant, Schema Compare, Data Compare, and the Relationship Map do not support Redis." },
    ],
    sources: [readme("redis", "Redis in the README")],
  },
  {
    id: "mongodb",
    title: "MongoDB",
    engineIds: ["mongodb"],
    status: "Full support",
    intro: "MongoDB 4.4 and later: a single server, a replica set, or a sharded cluster, including MongoDB Atlas. Paste a `mongodb://` or `mongodb+srv://` URL, or enter the hosts.",
    releaseChecks: ["MongoDB 4.4, 7.0, 8.0 and 9.0"],
    works: [
      {
        title: "Signing in",
        text: "Use a username and password (SCRAM), an X.509 client certificate, or LDAP, which requires TLS. With TLS, the server certificate is always checked; options that skip the check are refused.",
      },
      {
        title: "SSH",
        text: "The default **Replica set** route passes every connection through the SSH server, so sqlMate finds all members and follows a failover. SRV records are looked up on your computer, so Atlas works through a bastion.",
      },
      {
        title: "Documents",
        text: "Opening a collection opens a **Documents** tab with **Filter**, **Sort**, and **Projection** boxes in MongoDB shell syntax, and a filter builder. Switch between **Grid**, **JSON**, and **Tree** views. Values keep their BSON types: a 64-bit integer is never rounded.",
      },
      {
        title: "Editing",
        text: "Change values, types, and fields, and insert, clone, or delete documents. The footer shows the exact `updateOne`, `insertMany`, or `deleteMany` that will run. An update applies only if the fields you changed still hold the values you loaded; if not, sqlMate shows both versions.",
      },
      {
        title: "Console",
        text: "A query tab is a console for shell statements such as `db.orders.find({...}).sort({...})`, `aggregate`, and `db.runCommand`. {{key:run-statement}} runs the current statement or the selection. **Stop** ends a running statement on the server.",
      },
      {
        title: "Export",
        text: "Write every document a filter returns to a JSON array or JSON Lines, both in canonical Extended JSON, or to CSV with the columns you choose. Large collections are written as they arrive.",
      },
    ],
    notYet: [
      { title: "Read-only", text: "Views, GridFS buckets, system collections, encrypted fields, and pages loaded with a projection." },
      {
        title: "Not supported yet",
        text: "Managing indexes and explain plans, an aggregation pipeline editor, importing documents, a GridFS file browser, change streams, transactions in the console, and AWS IAM, OIDC, and Kerberos sign-in.",
      },
      { title: "Console", text: "It runs statements, not JavaScript programs: variables, functions, and loops are refused with the line and the reason." },
      { title: "Compatible services", text: "Amazon DocumentDB, Azure Cosmos DB for MongoDB, and FerretDB are not blocked, but what they lack fails with their own error." },
      { title: "Other tools", text: "The AI assistant, Schema Compare, Data Compare, and the Relationship Map do not support MongoDB." },
    ],
    sources: [readme("mongodb", "MongoDB in the README")],
  },
  {
    id: "sql-server",
    title: "SQL Server",
    engineIds: ["sql-server"],
    status: "Read-only preview",
    intro: "Browse schema-qualified tables and views, inspect columns, page through rows, and run one bounded T-SQL `SELECT` at a time.",
    works: [
      {
        title: "Connecting",
        text: "Enter the hostname from the server certificate, the port (default `1433`), one database, and a SQL login with only the read permissions you need. For a private CA, choose a single CA certificate. There is no way to skip certificate checks.",
      },
      { title: "Results", text: "Up to 10,000 rows and 16 MiB per query result." },
    ],
    notYet: [
      { title: "Permissions", text: "The preview's SELECT restrictions are not a substitute for database permissions." },
      { title: "Not supported", text: "Writes, SSH, integrated authentication, Entra ID, named instance discovery, and Azure SQL routing." },
    ],
    sources: [readme("sql-server-preview", "SQL Server Preview in the README"), readme("features", "Features in the README")],
  },
  {
    id: "clickhouse",
    title: "ClickHouse",
    engineIds: ["clickhouse"],
    status: "Read-only preview",
    intro: "Browse tables and views, inspect columns, page through rows, and run bounded SELECT queries over verified HTTPS. **Export Results** and **Chart** work on loaded results.",
    works: [
      {
        title: "Connecting",
        text: "Enter the hostname (not a URL), the HTTPS port (default `8443`), one database, and the account. ClickHouse Cloud and self-hosted servers both use the HTTPS interface. TLS verification cannot be turned off.",
      },
      {
        title: "Read-only account",
        text: "Use an account with `readonly = 1` and SELECT grants on the tables you need. The preview checks the read-only setting when connecting and asks for it on later queries.",
      },
    ],
    notYet: [
      { title: "Limits", text: "Results stop at 10,000 rows, and responses over 16 MiB are refused. These are limits in sqlMate, not on the server: set execution limits on the server for busy instances." },
      { title: "Not available", text: "Writes, server administration, SQL parameters, query plans, and the compare tools." },
      { title: "Row order", text: "Paging through a table without a sort has no guaranteed order. Use `ORDER BY` in the editor for repeatable results." },
    ],
    sources: [readme("clickhouse-preview", "ClickHouse Preview in the README"), readme("features", "Features in the README")],
  },
];

/** The section on /databases/ that describes an engine row: MariaDB shares MySQL's. */
export const sectionForEngine = (engineId: string) => databaseSections.find(({ engineIds }) => engineIds.includes(engineId))?.id;
