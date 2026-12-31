/**
 * The databases sqlMate connects to, as the home page's engine table and the FAQ describe them.
 * Each row's compare, AI and support values are checked against the app's own flags
 * (sqlMate/src/shared/engines.json) by engines.test.ts; the wording comes from the app's README.
 */

export interface Engine {
  id: string;
  name: string;
  /** Another product the same row covers, shown as "Redis and Valkey". */
  alsoCovers?: string;
  /** What the table's Kind column says. */
  kind: string;
  family: "sql" | "key-value" | "document";
  support: "full" | "preview";
  /** Key-value and document stores have no table structure to edit. */
  structureEditor: "yes" | "no" | "not-needed";
  /** Schema and data compare, and the relationship map. */
  compare: boolean;
  ai: boolean;
  /** The engine's id in the app's engines.json. MariaDB uses the MySQL driver. */
  appId: string;
  limits: string[];
}

/** The sqlMate release these rows were last checked against. */
export const checkedAgainst = "0.24.2";

const previewLimit = "Read-only preview: browse tables and run bounded SELECT queries. No edits.";

export const engines: Engine[] = [
  { id: "postgresql", name: "PostgreSQL", kind: "Relational server", family: "sql", support: "full", structureEditor: "yes", compare: true, ai: true, appId: "Postgres", limits: [] },
  { id: "mysql", name: "MySQL", kind: "Relational server", family: "sql", support: "full", structureEditor: "yes", compare: true, ai: true, appId: "MySql", limits: [] },
  { id: "mariadb", name: "MariaDB", kind: "Relational server", family: "sql", support: "full", structureEditor: "yes", compare: true, ai: true, appId: "MySql", limits: [] },
  { id: "sqlite", name: "SQLite", kind: "Local file", family: "sql", support: "full", structureEditor: "yes", compare: true, ai: true, appId: "Sqlite", limits: [] },
  { id: "duckdb", name: "DuckDB", kind: "Local file", family: "sql", support: "full", structureEditor: "yes", compare: false, ai: true, appId: "DuckDb", limits: ["Compare and the relationship map are not available yet."] },
  { id: "redis", name: "Redis", alsoCovers: "Valkey", kind: "Key-value, 6.0 and later", family: "key-value", support: "full", structureEditor: "not-needed", compare: false, ai: false, appId: "Redis", limits: [] },
  { id: "mongodb", name: "MongoDB", kind: "Documents, 4.4 and later", family: "document", support: "full", structureEditor: "not-needed", compare: false, ai: false, appId: "MongoDb", limits: [] },
  { id: "sql-server", name: "SQL Server", kind: "Relational server", family: "sql", support: "preview", structureEditor: "no", compare: false, ai: false, appId: "SqlServer", limits: [previewLimit] },
  { id: "clickhouse", name: "ClickHouse", kind: "Analytics, over HTTPS", family: "sql", support: "preview", structureEditor: "no", compare: false, ai: false, appId: "ClickHouse", limits: [previewLimit] },
];

export const engineDisplayName = ({ name, alsoCovers }: Engine) => (alsoCovers ? `${name} and ${alsoCovers}` : name);

/** "A, B, and C", with the serial comma. */
export const joinNames = (names: string[]) =>
  names.length < 3 ? names.join(" and ") : `${names.slice(0, -1).join(", ")}, and ${names.at(-1)}`;

/** "PostgreSQL, MySQL, MariaDB, SQLite, and DuckDB": the SQL engines with full support. */
export const fullSqlEngineList = () =>
  joinNames(engines.filter(({ family, support }) => family === "sql" && support === "full").map(({ name }) => name));

/** The engines a tool works on, such as Compare or the AI assistant. */
export const enginesWith = (tool: "compare" | "ai") => joinNames(engines.filter((engine) => engine[tool]).map(({ name }) => name));

export function engineSummary(version: string): string {
  const full = engines.filter(({ support }) => support === "full").length;
  return `${engines.length} engines: ${full} with full support, ${engines.length - full} read-only previews. Checked against sqlMate ${version}.`;
}
