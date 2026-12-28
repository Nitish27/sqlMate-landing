export type Platform = "macos" | "windows" | "other";

/**
 * Which installer to offer first. uaPlatform is navigator.userAgentData.platform where the browser has it
 * ("macOS", "Windows", ...). Phones, tablets, Linux and ChromeOS are "other": they see the macOS button and
 * the link to every download.
 */
export function detectPlatform(userAgent: string, uaPlatform?: string): Platform {
  const value = `${uaPlatform ?? ""} ${userAgent}`;
  if (/iPhone|iPad|iPod|Android|CrOS|Chrome OS/.test(value)) return "other";
  if (/Macintosh|MacIntel|Mac OS X|macOS/.test(value)) return "macos";
  // Case-sensitive words, so "Darwin" in a user agent is not read as Windows.
  if (/\bWindows\b|\bWin(32|64)\b/.test(value)) return "windows";
  return "other";
}
