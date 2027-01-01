/** The files of each Windows release, none of them code-signed yet. */
export const windowsFiles = [
  { name: "sqlmate-db.exe", what: "the app itself, inside both installers" },
  { name: "SqlMate_<version>_x64-setup.exe", what: "the setup program, which most people want" },
  { name: "SqlMate_<version>_x64_en-US.msi", what: "the MSI, for managed installs" },
];
