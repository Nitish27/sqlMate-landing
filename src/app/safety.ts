/**
 * The three safety settings a connection can have, in the app's words (sqlMate/src/utils/connectionClarity.ts)
 * and as the app applies them (sqlMate/src/utils/executionPolicy.ts). safety.test.ts checks the labels.
 */

export interface SafetySetting {
  /** The app's internal name for the setting. */
  mode: "Safe" | "Alert" | "Silent";
  label: string;
  isDefault: boolean;
  queries: string;
  changes: string;
  goodFor: string;
}

export const safetySettings: SafetySetting[] = [
  {
    mode: "Safe",
    label: "Read-only",
    isDefault: false,
    queries: "Only reads run, one SELECT at a time for SQL.",
    changes: "Blocked.",
    goodFor: "Production you only look at",
  },
  {
    mode: "Alert",
    label: "Confirm queries & writes",
    isDefault: true,
    queries: "SQL is shown to you before it runs. Redis and MongoDB reads run straight away.",
    changes: "Shown to you first, then written when you confirm.",
    goodFor: "Most connections",
  },
  {
    mode: "Silent",
    label: "No confirmation",
    isDefault: false,
    queries: "Run straight away.",
    changes: "Written straight away.",
    goodFor: "Local and throwaway databases",
  },
];

export const defaultSetting = safetySettings.find(({ isDefault }) => isDefault)!;

/** What asks first in every setting. Each is a review in the app that no setting turns off. */
export const alwaysAsks =
  "Some actions always ask first, whatever the setting: dropping a column, index, foreign key, or primary key; " +
  "deleting Redis keys, or running KEYS on a server; and in MongoDB, deleting documents, truncating or dropping a collection, and dropping a database.";
