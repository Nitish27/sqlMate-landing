import assert from "node:assert/strict";
import test from "node:test";

import { downloadLabel, requirementLine } from "./downloadCopy.ts";
import { downloads, type Downloads } from "./downloads.ts";

test("the button names the visitor's platform; anything else is offered macOS", () => {
  assert.equal(downloadLabel("macos"), "Download for macOS");
  assert.equal(downloadLabel("windows"), "Download for Windows");
  assert.equal(downloadLabel("other"), "Download for macOS");
});

test("macOS line with the checked-in 0.24.2 release", () => {
  assert.equal(
    requirementLine("macos", downloads),
    "Version 0.24.2, released 31 December 2026. Universal app for Apple silicon and Intel, 78.1 MB. Requires macOS 10.13 or later.",
  );
});

test("Windows line says the installer is not code-signed", () => {
  assert.equal(
    requirementLine("windows", downloads),
    "Version 0.24.2, released 31 December 2026. Installer for 64-bit Windows, 22.8 MB. It is not code-signed yet, so Windows may warn about an unknown publisher.",
  );
});

test("size and date are left out when unknown, never shown as undefined", () => {
  const bare: Downloads = {
    macos: { href: null, version: "0.25.0", channel: "dmg" },
    windows: { href: null, version: "0.25.0", channel: "exe" },
    windowsMsi: { href: null, version: "0.25.0", channel: "msi" },
  };
  assert.equal(requirementLine("macos", bare), "Version 0.25.0. Universal app for Apple silicon and Intel. Requires macOS 10.13 or later.");
  assert.equal(
    requirementLine("windows", { ...bare, publishedAt: "not a date" }),
    "Version 0.25.0. Installer for 64-bit Windows. It is not code-signed yet, so Windows may warn about an unknown publisher.",
  );
});
