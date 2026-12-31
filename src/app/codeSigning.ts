/** The line SignPath Foundation asks to see on the code signing policy of every project it signs for, word for word. */
export const CREDIT = "Free code signing provided by SignPath.io, certificate by SignPath Foundation";

const creditLinks: Record<string, string> = {
  "SignPath.io": "https://signpath.io",
  "SignPath Foundation": "https://signpath.org",
};

/** CREDIT in pieces, the two names as links. */
export const creditParts: { text: string; href?: string }[] = CREDIT.split(/(SignPath\.io|SignPath Foundation)/)
  .filter((text) => text !== "")
  .map((text) => (creditLinks[text] ? { text, href: creditLinks[text] } : { text }));

/**
 * The first Windows release whose files SignPath signed. Set it in that release's site update; until then the page
 * says signing hasn't started.
 */
export const firstSignedVersion: string | null = null;

export function signingStatus(version: string | null): string {
  return version === null
    ? "Signing starts with the first Windows release after SignPath Foundation sets up the project. Until then the Windows files are unsigned, and Windows may warn about an unknown publisher."
    : `Windows releases from ${version} are signed.`;
}

/** The files the Windows release workflow sends to SignPath. */
export const windowsFiles = [
  { name: "sqlmate-db.exe", what: "the app itself, inside both installers" },
  { name: "SqlMate_<version>_x64-setup.exe", what: "the setup program, which most people want" },
  { name: "SqlMate_<version>_x64_en-US.msi", what: "the MSI, for managed installs" },
];

const maintainer = { name: "Nitish27", href: "https://github.com/Nitish27" };

/** The roles SignPath Foundation asks a project to name. */
export const teamRoles = [
  {
    role: "Committers and reviewers",
    does: "change the source code, and review changes from other people before they are merged",
    members: [maintainer],
  },
  {
    role: "Approvers",
    does: "approve each signing request on SignPath before anything is signed",
    members: [maintainer],
  },
];
