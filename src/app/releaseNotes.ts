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
