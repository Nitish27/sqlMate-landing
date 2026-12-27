const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-12-26" → "26 December 2026". */
export function formatReleaseDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  const month = match ? months[Number(match[2]) - 1] : undefined;
  const day = match ? Number(match[3]) : 0;
  if (!match || !month || day < 1 || day > 31) throw new Error(`Release date must be YYYY-MM-DD: ${isoDate}`);
  return `${day} ${month} ${match[1]}`;
}

/** Decimal megabytes, as macOS Finder shows them: 78,091,523 bytes → "78.1 MB". */
export const formatFileSize = (bytes: number) => `${(bytes / 1_000_000).toFixed(1)} MB`;
