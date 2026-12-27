import assert from "node:assert/strict";
import test from "node:test";

import { formatFileSize } from "./formatting.ts";

test("file sizes print in decimal megabytes, as Finder shows them", () => {
  assert.equal(formatFileSize(78091523), "78.1 MB");
  assert.equal(formatFileSize(22815044), "22.8 MB");
  assert.equal(formatFileSize(32866304), "32.9 MB");
});
