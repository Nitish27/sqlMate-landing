/**
 * The data behind the home page's interactive model of sqlMate's pending-changes footer.
 * Larkspur Cycles is a fictional bike shop; nothing here talks to a database.
 */

export interface OrderRow {
  id: number;
  customer: string;
  service: string;
  status: string;
  total: string;
  /** The total after the visitor's pending edit; the row is unchanged without one. */
  edited?: string;
  notes: string | null;
}

export const heroDatabase = "larkspur_staging";

export const heroRows: OrderRow[] = [
  { id: 4817, customer: "Mara Okafor", service: "Gold tune-up", status: "open", total: "85.00", edited: "95.00", notes: "Added bar tape" },
  { id: 4818, customer: "Dev Patel", service: "Tubeless conversion", status: "open", total: "60.00", edited: "55.00", notes: null },
  { id: 4819, customer: "Ines Laurent", service: "Hydraulic brake bleed", status: "waiting_parts", total: "45.00", edited: "98.40", notes: "Needed a second bleed" },
  { id: 4820, customer: "Tom Becker", service: "Rear wheel true", status: "done", total: "25.00", notes: "One spoke replaced" },
  { id: 4821, customer: "Ana Ruiz", service: "Chain and cassette", status: "open", total: "112.40", notes: "Brought her own cassette" },
  { id: 4822, customer: "Sam Whitfield", service: "Squeak diagnosis", status: "open", total: "0.00", notes: "Squeaks only when it rains." },
  { id: 4823, customer: "Lena Novak", service: "Fit and saddle swap", status: "done", total: "70.00", notes: null },
];

export type HeroStep = "pending" | "confirm" | "done" | "discarded";

/** As sqlMate's footer writes them (screenshot 01): the new value quoted, and the row matched on its key and on the
    value that was loaded. */
export const pendingStatements = (rows: OrderRow[]) =>
  rows
    .filter((row) => row.edited !== undefined)
    .map((row) => `UPDATE "public"."orders" SET "total" = '${row.edited}' WHERE "id" = ${row.id} AND "total" = '${row.total}';`);

const plural = (count: number, noun: string) => `${count} ${noun}${count === 1 ? "" : "s"}`;

export function heroMessage(step: HeroStep, count: number, database: string): string {
  if (step === "done") return `Committed ${plural(count, "change")} to ${database}.`;
  if (step === "discarded") return `Discarded ${plural(count, "change")}. Nothing was written.`;
  if (step === "confirm") return `Run ${plural(count, "statement")} on ${database}?`;
  return `${count} pending ${count === 1 ? "change" : "changes"}`;
}
