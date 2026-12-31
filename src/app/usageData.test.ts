import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

import { faqs } from "./landingContent.ts";
import { safetyTopics } from "./safetyTopics.ts";

const privacyPage = readFileSync(new URL("./privacy/page.tsx", import.meta.url), "utf8");
const network = safetyTopics.find(({ id }) => id === "network");
const item = (title: string) => network?.items.find((entry) => entry.title === title)?.text ?? "";
const trafficFaq = faqs.find(({ question }) => question.startsWith("Does my database traffic"))?.answer ?? "";

test("the Safety page says how to turn usage data off", () => {
  const pings = item("Usage pings");
  assert.match(pings, /0\.24\.2/);
  assert.match(pings, /\*\*Preferences > Privacy\*\*/);
  assert.match(pings, /`DO_NOT_TRACK=1`/);
});

test("the Safety page says the telemetry service keeps no IP addresses", () => {
  assert.match(item("Usage pings"), /keeps no IP address/);
  assert.match(item("This website"), /keeps no IP address/);
  assert.ok(network?.sources.some(({ href }) => href.includes("sqlMate-telemetry")), "links the telemetry server's code");
});

test("the privacy policy names the off switch, DO_NOT_TRACK and the IP rule", () => {
  assert.match(privacyPage, /Preferences &gt; Privacy|Preferences > Privacy/);
  assert.match(privacyPage, /DO_NOT_TRACK=1/);
  assert.match(privacyPage, /keeps no IP address/);
  assert.match(privacyPage, /com\.sqlmate\.db\/\.env/);
  assert.doesNotMatch(privacyPage, /anonymous installation identifiers/);
});

test("the traffic FAQ says usage data can be turned off", () => {
  assert.match(trafficFaq, /Preferences > Privacy/);
});

// The app's own list of what a ping holds (sqlMate/src/utils/telemetryPreference.ts), when the app repo sits beside this one.
const appList = new URL("../../../sqlMate/src/utils/telemetryPreference.ts", import.meta.url);

test("the Safety page lists what the app's Privacy panel says is sent", { skip: !existsSync(appList) }, () => {
  const fields = [...readFileSync(appList, "utf8").matchAll(/field: '([a-z_]+)'/g)].map(([, field]) => field);
  assert.deepEqual(fields, ["installation_id", "app_version", "platform", "channel"]);
  const pings = item("Usage pings");
  for (const words of ["random installation ID", "app version", "operating system", "how it was installed"]) {
    assert.ok(pings.includes(words), `Usage pings should say "${words}": ${pings}`);
  }
});
