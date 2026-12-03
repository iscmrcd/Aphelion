import assert from "node:assert/strict";
import { test } from "node:test";
import { eligibleLastmod } from "./sitemap-dates.mjs";
const now = new Date("2026-12-03T03:30:00.000Z");
test("preserves a real past date and the current UTC date", () => {
  assert.equal(eligibleLastmod("2026-11-30", now), "2026-11-30");
  assert.equal(eligibleLastmod("2026-12-03", now), "2026-12-03");
});
test("omits a future date without substituting the build date", () => {
  assert.equal(eligibleLastmod("2026-12-05", now), undefined);
});
test("omits invalid dates rather than allowing calendar rollover", () => {
  for (const date of [undefined, "", "tomorrow", "2026-02-30", "2026-13-01"]) {
    assert.equal(eligibleLastmod(date, now), undefined);
  }
});
test("leaves the editorial source intact", () => {
  const post = Object.freeze({ date: "2026-12-05", modified: "2026-12-05" });
  const before = JSON.stringify(post);
  assert.equal(eligibleLastmod(post.modified, now), undefined);
  assert.equal(JSON.stringify(post), before);
});

