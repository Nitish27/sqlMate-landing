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
    version: "0.24.2",
    date: "2026-12-30",
    summary: "Usage data now has an off switch, in Preferences > Privacy.",
    sections: [
      {
        title: "New",
        items: [
          { title: "Turn usage data off", text: "Preferences > Privacy has a new Send usage data switch. Turning it off stops usage data at once, and sqlMate keeps the choice, so it sends nothing when it next starts either. Usage data stays on until you turn it off." },
          { title: "DO_NOT_TRACK is respected", text: "If `DO_NOT_TRACK` is set to `1` in the environment sqlMate starts with, or in its per-user `.env` file, sqlMate sends no usage data. The switch then shows as off and says why." },
          { title: "See what is sent", text: "The Privacy panel lists what usage data holds: a random installation ID, the sqlMate version, your operating system, and how sqlMate was installed. It never holds database contents or query results, your queries, or hostnames, usernames or passwords." },
        ],
      },
    ],
  },
  {
    version: "0.24.1",
    date: "2026-12-30",
    summary: "A fix release. The light theme now reaches every dialog and the title bar, file databases show their file name instead of their full path, and Quick Open lists each query once.",
    sections: [
      {
        title: "Fixed",
        items: [
          { title: "The light theme reaches every dialog", text: "Dialogs, pickers and panels that stayed dark in the light theme, or showed text too pale to read on white, now take their colours from the theme. That includes the connection editor and its SSH host key check, the Choose a database and Open Connection pickers, the Export Table dialog and the pending-edits banner. Selected Redis keys are tinted, their focus outline is no longer a black box, and six accent buttons now change colour on hover." },
          { title: "The title bar matches Light and Dark", text: "Choosing Light or Dark now sets the window’s title bar to match. Before, the title bar followed macOS, so Light had a dark title bar while the Mac was in Dark mode. System still follows your computer’s setting." },
          { title: "File databases show their file name", text: "The toolbar, Quick Open, and the Import and Export dialogs now show a DuckDB or SQLite database by its file name, such as `sales_2026.duckdb`, instead of its full path with your home folder in it. The toolbar shows the full path when you hold the pointer over the name, and a search in Quick Open still matches it." },
          { title: "Quick Open lists each query once", text: "Quick Open now lists a query once for each connection and database, at its latest run. Before, a query run four times took four rows. The History sidebar still keeps every run." },
          { title: "The toolbar keeps the database name readable", text: "In a narrow window, the names in the toolbar now end in an ellipsis instead of shrinking to nothing, and the connection name gives way before the database name. When the toolbar is narrower still, it hides the table name, which the active tab shows, and then the connection name, which its colour dot and tag still identify." },
          { title: "Each engine has its own badge in Open Connection", text: "The Open Connection picker now shows each engine’s own badge, as the welcome screen does. Before, Redis and MongoDB had SQLite’s badge, and MySQL and SQL Server both showed “MS”." },
          { title: "Relationship Map cards line up", text: "Every table card in the Relationship Map now starts at the top, so titles line up however many columns a table has. The “+N more columns” line no longer runs into the bottom of its card." },
          { title: "JSON search shows what is inside a match", text: "In the cell inspector, a match in the JSON tree now lists everything inside it. Before, a matched object showed as open with nothing under it. The tree’s top line is named after the column, as in “checklist: Object (6 keys)”." },
          { title: "No blue ring around a whole dialog", text: "On macOS, a dialog no longer draws a blue focus ring around its whole box, as Schema Compare did after a second Compare. Buttons and fields inside keep their focus rings." },
          { title: "Redis stream IDs stay on one line", text: "In a Redis stream, each entry ID now stays on one line instead of wrapping at its hyphen." },
          { title: "Counts and labels", text: "Counts of one use the singular: “1 column difference” in Schema Compare and its migration preview, “1 changed field” in Data Compare, and “1 matching key or value” in the cell inspector. A table with no differences says “No column differences”, and Data Compare’s range fields read “Lower bound” and “Upper bound”." },
        ],
      },
    ],
  },
  {
    version: "0.24.0",
    date: "2026-12-26",
    summary: "sqlMate now connects to MongoDB: browse collections, edit documents with a check that nobody changed them first, run shell statements in a console, and export to JSON or CSV.",
    sections: [
      {
        title: "New: MongoDB",
        items: [
          { title: "Connect", text: "Choose MongoDB in the connection picker, or paste a `mongodb://` or `mongodb+srv://` URL. sqlMate works with MongoDB 4.4 and later: a single server, a replica set, or a sharded cluster, including MongoDB Atlas. Enter one host, a list such as `h1:27017,h2:27017`, or an SRV name. Sign in with a username and password (SCRAM), an X.509 client certificate, or LDAP, which requires TLS. With TLS, the server certificate is always checked, against the certificates your system trusts or your own CA file. Bulk import accepts MongoDB URLs too." },
          { title: "SSH", text: "The default Replica set route passes every connection through the SSH server, so sqlMate finds all members, follows a failover, and can check TLS certificates against each member’s real name. Single host forwards one port to the first host, with no failover and no TLS. SRV records are looked up on your computer, so Atlas works through a bastion." },
          { title: "Browse", text: "The sidebar lists databases and collections, with badges for views, time series, capped collections and GridFS buckets. Opening a collection opens a Documents tab with Filter, Sort and Projection boxes in MongoDB shell syntax, plus a filter builder if you prefer fields and operators. Switch between Grid, JSON and Tree views. Values keep their BSON types: a 64-bit integer is never rounded, and `2.0` stays a double." },
          { title: "Edit", text: "Change values, types and fields in any view, and insert, clone or delete documents. Changes wait in the footer, which shows the exact `updateOne`, `insertMany` or `deleteMany` that will run. Each update applies only if the fields you changed still hold the values you loaded. If someone else changed them, sqlMate shows both versions and lets you reload, or overwrite just your fields." },
          { title: "Console", text: "A query tab on a MongoDB connection is a console for MongoDB shell statements: `show dbs`, `use`, `db.orders.find({ status: \"open\" }).sort({ total: -1 })`, `aggregate`, the insert, update, delete and index methods, `db.runCommand`, and more. Press `Cmd+Enter` (`Ctrl+Enter` on Windows) to run the statement at the cursor. Finds and aggregates show 50 documents at a time with More, and a find can open in the Documents tab. Stop ends a running statement on the server." },
          { title: "Export", text: "Export in the Documents tab or on a console find writes every document the filter returns, with its sort and projection, to a file. Choose a JSON array or JSON Lines (the `mongoexport` format), both in canonical Extended JSON so types survive, or CSV with the columns you choose. Large collections are written as they arrive, and a stopped export leaves no file." },
          { title: "Your safety setting applies", text: "Reads run in every mode. Changes follow the connection’s setting: “Read-only” blocks them, “Confirm queries & writes” shows them first, and “No confirmation” runs them. Deleting documents, emptying or dropping a collection, and dropping a database always ask first." },
        ],
      },
      {
        title: "Improved",
        items: [
          { title: "Editing a saved connection says what an empty Password box does", text: "If the password is in your keychain, leaving the box empty keeps it. If it isn’t saved, the box says so, so a connection test doesn’t fail with a confusing sign-in error." },
          { title: "Bulk import names each engine", text: "Redis URLs were listed as “MySQL / MariaDB” in the review step. Each row now shows the right engine." },
        ],
      },
      {
        title: "Limits",
        items: [
          { title: "Not supported yet", text: "Managing indexes and explain plans, an aggregation pipeline editor, importing documents, a GridFS file browser, change streams, transactions in the console, AWS IAM, OIDC and Kerberos sign-in, encrypted client keys, and decrypting encrypted fields." },
          { title: "Read-only", text: "Views, GridFS buckets, system collections, encrypted fields, and pages loaded with a projection. On time-series collections, Attempt edit allows inserts and deletes only, because MongoDB refuses updates to a time-series document found by `_id`." },
          { title: "Field names that are whole numbers", text: "Names such as `\"2024\"` must come before other fields in what you type, so they cannot follow another field in a sort yet. Objects that mix them with other fields are edited one field at a time." },
          { title: "Console", text: "The console runs statements, not JavaScript programs: variables, functions and loops are refused, with the line and the reason." },
          { title: "Compatible services", text: "Amazon DocumentDB, Azure Cosmos DB for MongoDB, FerretDB and similar services are not blocked, but what they lack fails with their own error." },
          { title: "Other tools", text: "The AI Assistant, Schema Compare, Data Compare and the Relationship Map do not support MongoDB." },
        ],
      },
    ],
  },
  {
    version: "0.23.0",
    date: "2026-12-21",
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
    date: "2026-12-17",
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
    date: "2026-12-14",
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
          { title: "Transactions in each query tab", text: "`BEGIN`, `COMMIT`, `ROLLBACK`, temporary tables and session settings now work as they do in your database's own client. This covers PostgreSQL, MySQL, MariaDB, SQLite and DuckDB. A tab with an open transaction is marked, and sqlMate asks what to do with it before you close the tab, disconnect or quit." },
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
