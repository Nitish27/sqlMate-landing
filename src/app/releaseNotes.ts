export const RELEASES_URL = "https://github.com/Nitish27/sqlMate/releases";

interface ReleaseItem {
  title?: string;
  /** Text between backticks is shown as code. */
  text: string;
}

interface ReleaseSection {
  title: string;
  intro?: string;
  items: ReleaseItem[];
  outro?: string;
}

interface Release {
  version: string;
  date: string;
  summary: string;
  sections: ReleaseSection[];
}

/** Newest first. */
export const releases: Release[] = [
  {
    version: "0.23.0",
    date: "December 2026",
    summary: "sqlMate now connects to Redis and Valkey. It also connects over SSH to servers your computer already trusts without asking again, and shows one schema at a time in the sidebar.",
    sections: [
      {
        title: "New: Redis and Valkey",
        items: [
          { title: "Connect", text: "Choose Redis in the connection picker, or paste a `redis://` or `rediss://` URL. sqlMate works with Redis 6.0 and later and with Valkey, on a single server. Sign in with a password, and a username if the server uses ACL users. With TLS, the server certificate is always checked, against your own CA file or the certificates your system trusts. SSH tunnels work too, but not together with TLS yet." },
          { title: "Browse keys", text: "The sidebar lists the databases and how many keys each holds. Select one to open its keys tab. Keys load a page at a time with `SCAN`, never with `KEYS`. Filter by a pattern such as `user:*` and by type. Select a key to see its value: strings as text, JSON or hex; hashes, lists, sets and sorted sets as tables; streams as entries." },
          { title: "Edit keys", text: "Edit strings, hash fields, list items, set members and sorted-set scores, then select Save. The edits to a key are saved together, and only if nobody changed the key since you loaded it. Otherwise your edits are kept and sqlMate asks you to reload. Create keys with New key; rename, delete, or set a time to live from the value panel. Renaming never overwrites an existing key, and deleting always asks first." },
          { title: "Console", text: "A query tab on a Redis connection is a console. Type one command per line and press `Cmd+Enter` (`Ctrl+Enter` on Windows) to run it. Replies print the way `redis-cli` prints them, and commands are saved in query history. A command that waits, such as `BLPOP`, can be stopped." },
          { title: "Your safety setting applies", text: "Commands that only read run in every mode. Commands that change data follow the connection’s setting: “Read-only” blocks them, “Confirm queries & writes” shows the command first, and “No confirmation” runs it. `KEYS` always asks first, because it can stall a large server." },
        ],
      },
      {
        title: "Improved",
        items: [
          { title: "SSH servers you already trust connect without a fingerprint step", text: "If `~/.ssh/known_hosts` has the server’s key, as it does after you have connected with `ssh`, sqlMate trusts it without asking. For a new server, sqlMate shows its key and you choose Trust this key. A fingerprint from your administrator can now be for any of the server’s keys (Ed25519, ECDSA or RSA). Before, only one key type could match. A server whose key changed is still blocked. Saved connections keep their key and need no new review." },
          { title: "One schema at a time in the sidebar", text: "On PostgreSQL, SQL Server and DuckDB, the sidebar shows one schema, chosen at its bottom, with plain table names. It starts on `public` (`dbo` on SQL Server, `main` on DuckDB) and remembers your choice for each connection. Choose All schemas for the full list. Search still finds tables in every schema. Databases with many internal tables, such as TimescaleDB’s, no longer bury your own tables." },
        ],
      },
      {
        title: "Limits",
        items: [
          { title: "Redis Cluster and Sentinel", text: "These are not supported." },
          { title: "TLS and SSH together", text: "Not supported yet for Redis: the tunnel ends on your computer, so the server certificate cannot be checked." },
          { title: "Value panel", text: "Streams, binary strings and strings over 512 KB cannot be edited there; use the console. Types added by Redis modules cannot be viewed yet." },
          { title: "Console", text: "`SELECT`, transactions (`MULTI`, `EXEC`, `WATCH`), `SUBSCRIBE` and other streaming commands, `MONITOR`, and commands that change the console’s connection (`AUTH`, `HELLO`, `RESET`, `QUIT`) are not available. Each console keeps the database it was opened on." },
          { title: "Other tools", text: "The AI Assistant, Schema Compare, Data Compare and the Relationship Map do not support Redis." },
        ],
      },
    ],
  },
  {
    version: "0.22.0",
    date: "December 2026",
    summary: "You can now create tables and change their structure in sqlMate, on PostgreSQL, MySQL, MariaDB, SQLite and DuckDB.",
    sections: [
      {
        title: "New",
        items: [
          { title: "Edit table structure", text: "In a table's Structure view, rename, add, drop or change columns, set the primary key, and add or drop indexes and foreign keys. Changes wait in a footer that shows the exact SQL, and nothing runs until you apply it." },
          { title: "Create tables", text: "Select + next to the object search in the sidebar. Name the table, add its columns, primary key, indexes and foreign keys, check the `CREATE TABLE` statement, then create it." },
        ],
      },
      {
        title: "How changes are applied",
        items: [
          { title: "Your safety setting applies", text: "With “Confirm queries & writes” you review the SQL first. Dropping a column, index, key or primary key always asks again. Read-only connections show the structure without editing." },
          { title: "Nothing is applied over someone else’s change", text: "sqlMate reads the table again before applying. If it changed since you started editing, nothing is applied." },
          { title: "All or nothing", text: "PostgreSQL, SQLite and DuckDB apply all changes in one transaction. MySQL and MariaDB apply them as one `ALTER TABLE` statement, which cannot be undone once it has run." },
          { title: "No long waits", text: "On PostgreSQL, MySQL and MariaDB, if another session is holding the table, sqlMate stops after five seconds instead of waiting." },
        ],
      },
      {
        title: "Limits",
        items: [
          { title: "SQLite", text: "You can create tables, add, rename and drop columns, and add and drop indexes. Other changes need SQLite to rebuild the table, which sqlMate does not do yet. They are shown as unavailable, with the reason." },
          { title: "DuckDB", text: "DuckDB cannot add or drop foreign keys on an existing table, or drop a primary key. It cannot rename, drop or change the type of a column while the table has an index: drop the indexes in the same change and add them again afterwards." },
        ],
      },
    ],
  },
  {
    version: "0.21.0",
    date: "December 2026",
    summary: "This release fixes several problems that could save or export wrong data, gives every query tab its own transactions, and makes DuckDB files fully editable. It includes everything since 0.18.0. Versions 0.19.0 and 0.19.1 were not released separately.",
    sections: [
      {
        title: "Please check your data",
        intro: "Earlier versions had these problems, all fixed in this release:",
        items: [
          { title: "Editing rows with very large IDs", text: "Whole numbers above 9,007,199,254,740,992 were rounded, so an edit could change a different row." },
          { title: "Table exports", text: "Some PostgreSQL columns (integer, real, JSONB and arrays) could be exported as `NULL`. Some MySQL unsigned numbers were exported as `true`, and some SQL exports could not be loaded again." },
          { title: "SQL imports", text: "Text inside a dump file could be mistaken for SQL and run." },
        ],
        outro: "If you rely on files exported from an earlier version, export them again. If you edited rows with IDs that large, check those rows.",
      },
      {
        title: "New",
        items: [
          { title: "Transactions in each query tab", text: "`BEGIN`, `COMMIT`, `ROLLBACK`, temporary tables and session settings now work as they do in your database's own client. This covers PostgreSQL, MySQL, MariaDB, SQLite and DuckDB. A tab with an open transaction is marked, and SqlMate asks what to do with it before you close the tab, disconnect or quit." },
          { title: "Full DuckDB support", text: "Run any SQL, filter and edit rows, and view query plans. Import CSV and SQL files, and export tables as CSV, JSON, SQL or Parquet. Schema Compare, Data Compare and the Relationship Map do not support DuckDB yet." },
          { title: "ClickHouse (read-only preview)", text: "Browse tables and views, run `SELECT` queries, and chart or export the results. Connections use verified HTTPS and need an account with `readonly = 1`." },
          { title: "More ways to sign in over SSH", text: "Use a private key that has a passphrase, or the keys in your SSH agent. A tunnel reconnects after its SSH session ends. Server fingerprints you already trusted stay valid." },
          { title: "Encrypted query history", text: "Query history is now encrypted, with the key kept in your system keychain. Your existing history is moved over automatically, and you can pause or clear it at any time." },
        ],
      },
      {
        title: "Improved",
        items: [
          { title: "Imports", text: "Plain-text dumps from `pg_dump`, `mysqldump`, `mariadb-dump` and `sqlite3` can be imported without changes." },
          { title: "Exports", text: "If a value cannot be read, the export stops and tells you. It no longer writes `NULL` in its place." },
          { title: "Table browsing", text: "MySQL `FLOAT` columns no longer crash a query. JSON, `BIT` and large `DECIMAL` values are shown, and times keep their fractions of a second." },
          { title: "Running queries", text: "A slow query no longer holds up your other connections. Disconnecting stops the queries running on that connection." },
          { title: "SQL editor", text: "The editor is now part of the app instead of being downloaded from the internet, so it is safer and works offline." },
          { title: "Usage statistics", text: "Windows installations are no longer counted as macOS." },
        ],
      },
      {
        title: "What works differently",
        items: [
          { title: "SQL imports stop at the first error", text: "For PostgreSQL, SQLite and DuckDB, a failed import saves nothing unless you turn off “Import everything or nothing”. MySQL and MariaDB save each statement as it runs, so a failed import can be partly applied." },
          { title: "PostgreSQL exports no longer offer table definitions", text: "The old option only wrote a comment. Use `pg_dump --schema-only` instead." },
          { title: "Existing DuckDB connections stay read-only", text: "Change the connection's safety setting to edit the file. While a DuckDB file is open for writing, other programs cannot open it." },
        ],
      },
      {
        title: "Installing on Windows",
        items: [
          { text: "The Windows installers are not code-signed yet, so Windows may show an “unknown publisher” warning. If you downloaded the installer from sqlmate.io or our GitHub releases page, choose “More info”, then “Run anyway”." },
        ],
      },
    ],
  },
];
