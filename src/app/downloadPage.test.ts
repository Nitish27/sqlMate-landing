import assert from "node:assert/strict";
import test from "node:test";

import { checkCommands, fileRows } from "./downloadCopy.ts";
import { downloads, type Downloads } from "./downloads.ts";

test("one macOS row and two Windows rows, with names, sizes and checksums", () => {
  const rows = fileRows(downloads);
  assert.deepEqual(rows.macos.map(({ kind, fileName, size }) => [kind, fileName, size]), [["Disk image", "SqlMate_0.24.2_universal.dmg", "78.1 MB"]]);
  assert.deepEqual(rows.windows.map(({ kind, fileName, size }) => [kind, fileName, size]), [
    ["Setup program", "SqlMate_0.24.2_x64-setup.exe", "22.8 MB"],
    ["MSI package", "SqlMate_0.24.2_x64_en-US.msi", "32.8 MB"],
  ]);
  assert.equal(rows.macos[0].sha256, "d781cd6beee7c26994818e4edee24cc08275d10f3c60321e115e5a32b208e393");
});

test("a file without known details shows none, and a missing link has no file name", () => {
  const bare: Downloads = {
    macos: { href: "https://example.com/builds/SqlMate_0.25.0_universal.dmg", version: "0.25.0", channel: "dmg" },
    windows: { href: null, version: "0.25.0", channel: "exe" },
    windowsMsi: { href: null, version: "0.25.0", channel: "msi" },
  };
  const rows = fileRows(bare);
  assert.deepEqual([rows.macos[0].fileName, rows.macos[0].size, rows.macos[0].sha256], ["SqlMate_0.25.0_universal.dmg", null, null]);
  assert.equal(rows.windows[0].fileName, null);
  assert.deepEqual(checkCommands(bare), { macos: "shasum -a 256 ~/Downloads/SqlMate_0.25.0_universal.dmg", windows: null });
});

test("the check commands name the files on offer", () => {
  assert.deepEqual(checkCommands(downloads), {
    macos: "shasum -a 256 ~/Downloads/SqlMate_0.24.2_universal.dmg",
    windows: "Get-FileHash $HOME\\Downloads\\SqlMate_0.24.2_x64-setup.exe",
  });
});
