export interface CopyProblem {
  rule: string;
  match: string;
}

const rules: { rule: string; pattern: RegExp }[] = [
  // \b before "_" fails, so installer names such as SqlMate_0.24.0_universal.dmg pass.
  { rule: "Write the name as sqlMate", pattern: /\bSqlMate\b/g },
  { rule: "Name every engine, not three", pattern: /PostgreSQL, MySQL,?\s+(and|or)\s+SQLite/g },
  { rule: "Do not call the app native", pattern: /\bnative\s+(sql|database|app|client|editor)/gi },
  {
    rule: "Banned marketing word",
    pattern: /\b(supercharge[sd]?|seamless(ly)?|effortless(ly)?|blazing(ly)?|unlock(s|ed)?|everything you need)\b/gi,
  },
  { rule: "No numbered kickers", pattern: /\b\d{2} \/ [A-Z]/g },
  { rule: "Not powerful and intuitive", pattern: /\bpowerful\b[^.]{0,40}\bintuitive\b|\bintuitive\b[^.]{0,40}\bpowerful\b/gi },
  { rule: "Fill in the placeholder", pattern: /\[(city|year|your name)\]/gi },
];

export function findCopyProblems(text: string): CopyProblem[] {
  return rules.flatMap(({ rule, pattern }) =>
    [...text.matchAll(pattern)].map((found) => ({ rule, match: found[0] })));
}
