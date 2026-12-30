/**
 * What /safety/ says, topic by topic. Each sentence comes from a source listed with its topic: the sqlMate README,
 * docs/updates.md, the privacy policy, or the app's code where named (telemetry.rs, security/mod.rs).
 * topicPages.test.ts checks the README anchors. Text marks: `code`, **a UI label**, {{key:id}} for a shortcut.
 */

import type { TopicItem, TopicSource } from "./databaseDetails.ts";
import { enginesWith } from "./engines.ts";
import { GITHUB_URL } from "./landingContent.ts";
import type { ShotImage } from "./screenshots.ts";

export interface SafetyTopic {
  id: string;
  title: string;
  intro: string;
  /** A capture shown after the intro. */
  image?: ShotImage;
  items: TopicItem[];
  sources: TopicSource[];
}

const readme = (anchor: string, label: string): TopicSource => ({ label, href: `${GITHUB_URL}#${anchor}` });
const features = (bullet: string): TopicSource => readme("features", `${bullet}, in the README's Features`);
const privacy = (section: string): TopicSource => ({ label: `Privacy policy, ${section}`, href: "/privacy/" });

export const safetyTopics: SafetyTopic[] = [
  {
    id: "settings",
    title: "Safety settings",
    intro: "Every connection has one of three safety settings. New connections that can write start on **Confirm queries & writes**. Change it for each connection in its settings.",
    image: {
      shot: "06-confirm-prompt",
      alt: "sqlMate asking for confirmation before an UPDATE runs on the Larkspur Cycles production database, showing the connection and the statement.",
      caption: "An `UPDATE` on Larkspur production waits for review: the connection, its tag, the database, and the statement, with **Cancel** and **Run**.",
    },
    items: [
      { title: "Read-only", text: "Allows one read-only `SELECT` at a time and blocks row edits and other writes. For stronger protection, connect with a read-only database account." },
      { title: "Confirm queries & writes", text: "Shows you the target and the SQL before anything runs." },
      { title: "No confirmation", text: "Runs operations without asking." },
      { title: "Redis and MongoDB", text: "Reads run in every setting. Changes follow the setting." },
      { title: "DuckDB", text: "The setting also decides how a DuckDB file opens: read-only, or for reading and writing." },
    ],
    sources: [features("Connection-Aware Write Protection"), { label: "DuckDB on the Databases page", href: "/databases/#duckdb" }],
  },
  {
    id: "always-asks",
    title: "What always asks",
    intro: "Whatever the setting, these ask first.",
    items: [
      { title: "Table structure", text: "Dropping a column, index, foreign key, or primary key, because dropped data cannot be recovered." },
      { title: "Redis", text: "Deleting a key, and running `KEYS`, which can stall a large server." },
      { title: "MongoDB", text: "Deleting documents, truncating or dropping a collection, and dropping a database." },
      { title: "Saved connections", text: "Deleting one, which also shows any unsaved SQL. It removes the profile and its stored credentials, not the database or the database file." },
      { title: "Sensitive values", text: "Copying raw values, revealing a value for good, and exporting a table that may hold sensitive data." },
    ],
    sources: [
      readme("editing-table-structure", "Editing Table Structure in the README"),
      readme("redis", "Redis in the README"),
      readme("mongodb", "MongoDB in the README"),
      features("Connection Removal Review"),
    ],
  },
  {
    id: "nothing-runs-by-itself",
    title: "Nothing runs by itself",
    intro: "Changes wait until you apply them, and what you open goes into an editor first.",
    items: [
      { title: "Changes wait in a footer", text: "Structure changes and MongoDB document changes wait in a footer that shows the exact SQL or statement. Nothing changes until you apply them." },
      {
        title: "Checked before they apply",
        text: "Before applying structure changes, sqlMate reads the table again; if someone else changed it, nothing is applied. MongoDB updates and Redis key edits apply only if nobody changed what you loaded.",
      },
      { title: "Quick Open", text: "Opening a saved or recent query with {{key:quick-open}} puts it in an editor for review. It never runs automatically." },
      { title: "Bulk import", text: "You see the new profiles and skipped lines before saving. Passwords in the URLs are discarded, and nothing connects automatically." },
      { title: "Unsaved SQL", text: "A query tab with unsaved changes shows a dot and offers to save a copy before it closes. {{key:reopen-tab}} reopens a recently closed tab." },
    ],
    sources: [
      features("Table Structure Editor, Unified Quick Open, Bulk Connection Import, and Unsaved SQL Protection"),
      readme("editing-table-structure", "Editing Table Structure in the README"),
    ],
  },
  {
    id: "ssh",
    title: "SSH host keys",
    intro: "sqlMate checks the server's host key before it sends SSH credentials.",
    image: {
      shot: "16-ssh-host-key",
      alt: "sqlMate showing the SSH server's key for a new Larkspur Cycles connection and asking whether to trust it, before any credentials are sent.",
      caption: "A server that is not in `known_hosts`: its key, **Trust this key**, and a field for a fingerprint from your administrator.",
    },
    items: [
      { title: "Servers you know", text: "If `~/.ssh/known_hosts` already has the server's key, as it does after you have connected with `ssh`, sqlMate trusts it without asking." },
      { title: "New servers", text: "sqlMate shows the key. Choose **Trust this key** if you expected to reach this server, or paste a SHA256 fingerprint from your administrator and choose **Compare**." },
      { title: "Changed keys", text: "If the key differs from the one saved with the connection, or from `known_hosts`, the connection is blocked until you paste a fingerprint your administrator confirmed. If you cannot confirm it, do not connect." },
      { title: "Your files", text: "sqlMate saves the trusted key with the connection and never changes your `known_hosts` file." },
      { title: "Signing in", text: "Use a password, a private key file (with its passphrase, if it has one), or the keys in your running SSH agent." },
    ],
    sources: [readme("ssh-connections", "SSH Connections in the README")],
  },
  {
    id: "keychain",
    title: "Passwords and certificates",
    intro: "Secrets go to your system's credential store, and server certificates are checked.",
    items: [
      { title: "Saved passwords", text: "Database passwords you save are kept in your system's credential store, not in a plain file: the Keychain on macOS, Credential Manager on Windows." },
      { title: "AI keys", text: "Your AI provider's API key is kept there too." },
      { title: "Query history", text: "History is saved on this computer, encrypted with a key kept in the same store. You can pause it or clear it at any time." },
      {
        title: "Certificates",
        text: "For Redis, MongoDB, SQL Server, and ClickHouse over TLS, the server certificate is always checked, and no option skips the check. Imported connections check the server's identity by default.",
      },
    ],
    sources: [features("Persistence and Bulk Connection Import"), readme("ai-assistant", "AI Assistant in the README"), privacy("section 1")],
  },
  {
    id: "masking",
    title: "Sensitive data",
    intro: "Columns that look like secrets are masked in table and query results.",
    image: {
      shot: "07-sensitive-data",
      alt: "The suppliers table with its api_key column masked by default.",
      caption: "The `api_key` column of `suppliers`, masked by default. Hold the eye beside a value to see it.",
    },
    items: [
      { title: "Revealing", text: "Hold the eye control to reveal one value, or use a column's eye toggle to correct a guess or to mask an alias." },
      { title: "Exports", text: "Exported query results redact likely-sensitive and masked columns, even if you revealed them in the grid." },
      { title: "Charts and compare", text: "Charts leave out sensitive and masked columns, and Data Compare keeps sensitive values masked." },
      { title: "Inspecting a value", text: "Sensitive values stay hidden in the inspector. Revealing one for good and copying it raw each ask first." },
      { title: "Following a foreign key", text: "A masked value must be revealed before you can follow it." },
    ],
    sources: [features("Sensitive Data Guard, Export Query Results, and Cell Value Inspector")],
  },
  {
    id: "ai",
    title: "AI assistant",
    intro: "Optional. It works only after you choose Gemini, Groq, Claude, or OpenAI in **Preferences > AI** and add your own API key.",
    items: [
      { title: "You see the request", text: "Generate, Explain, and Fix always show the exact request body and where it goes before sending. **Prepare test** lets you check a small request first." },
      { title: "What it may send", text: "Selected schema metadata, SQL, errors, or text you entered. Never database rows or connection credentials." },
      { title: "Nothing runs", text: "Proposed SQL is never run automatically." },
      { title: "Production connections", text: "AI is off for connections tagged `production` until you turn it on for that connection." },
      { title: "Where it works", text: `${enginesWith("ai")}.` },
      { title: "Cost", text: "Your provider may charge for API use, separately from any consumer-app subscription." },
    ],
    sources: [readme("ai-assistant", "AI Assistant in the README")],
  },
  {
    id: "network",
    title: "What leaves your computer",
    intro: "sqlMate needs no account. Here is what it sends, and where.",
    items: [
      { title: "Database traffic", text: "Goes straight from your computer to your databases. It does not pass through any sqlMate server." },
      { title: "Update checks", text: "Five seconds after it starts, sqlMate asks GitHub Releases whether there is a newer version. Updates are signed; you can read the release notes and choose **Later**." },
      {
        title: "Usage pings",
        text: "When it starts, and every three minutes while it runs, the app sends a random installation ID, the app version, the operating system, and how it was installed to sqlMate's own telemetry service, which keeps no IP addresses. Never database contents, queries, or hostnames. From version 0.24.2, turn it off in **Preferences > Privacy**, or set `DO_NOT_TRACK=1`.",
      },
      { title: "AI requests", text: "Only when you use the assistant, only to the provider you chose, and only after you have seen the request." },
      {
        title: "This website",
        text: "Records which download button was clicked, for which installer and version. If you sign up for release notes, it keeps your email address and the usage you chose. Both go to the same telemetry service, which keeps no IP addresses.",
      },
    ],
    sources: [
      privacy("sections 2, 3 and 5"),
      { label: "In-app updates (docs/updates.md)", href: `${GITHUB_URL}/blob/main/docs/updates.md` },
      { label: "The app's telemetry code (telemetry.rs)", href: `${GITHUB_URL}/blob/main/src-tauri/src/core/telemetry.rs` },
      { label: "The telemetry service's code and what it stores (sqlMate-telemetry)", href: `${GITHUB_URL}-telemetry#what-is-stored` },
    ],
  },
];
