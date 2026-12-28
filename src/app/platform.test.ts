import assert from "node:assert/strict";
import test from "node:test";

import { detectPlatform } from "./platform.ts";

const agents = {
  safariMac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Safari/605.1.15",
  chromeMac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  chromeWindows: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  edgeWindows: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0",
  iPad: "Mozilla/5.0 (iPad; CPU OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1",
  iPhone: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Mobile/15E148 Safari/604.1",
  ubuntuFirefox: "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0",
  androidChrome: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
  chromeOS: "Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
};

test("Macs get the macOS download", () => {
  assert.equal(detectPlatform(agents.safariMac), "macos");
  assert.equal(detectPlatform(agents.chromeMac, "macOS"), "macos");
});

test("Windows PCs get the Windows download", () => {
  assert.equal(detectPlatform(agents.chromeWindows, "Windows"), "windows");
  assert.equal(detectPlatform(agents.edgeWindows), "windows");
  assert.equal(detectPlatform("", "Windows"), "windows");
});

test("phones, tablets, Linux and ChromeOS are neither", () => {
  assert.equal(detectPlatform(agents.iPad), "other");
  assert.equal(detectPlatform(agents.iPhone), "other");
  assert.equal(detectPlatform(agents.ubuntuFirefox, "Linux"), "other");
  assert.equal(detectPlatform(agents.androidChrome, "Android"), "other");
  assert.equal(detectPlatform(agents.chromeOS, "Chrome OS"), "other");
  assert.equal(detectPlatform(""), "other");
});

test("Darwin in a user agent is not Windows", () => {
  assert.equal(detectPlatform("Reader/1.0 CFNetwork/1490.0.4 Darwin/23.2.0"), "other");
});
