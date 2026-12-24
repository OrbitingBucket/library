import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { classify } from "./freshness.mjs";

const examples = [
  ["А · ровно на границе", 172, 180, "ok"],
  ["Б · секунда спустя", 173, 181, "stale-samples"],
  ["В · отчёт опоздал", 181, 189, "stale-report"],
  ["Г · измерение позже отчёта", 10, 9, "clock-skew"],
];
for (const [label, report, sample, wanted] of examples) {
  test(label, () => assert.equal(classify(report, sample), wanted));
}
test("Порог применяется к обоим возрастам без округления", () => {
  assert.equal(classify(180, 180), "ok");
  assert.equal(classify(180, 180.1), "stale-samples");
  assert.equal(classify(180.1, 180.1), "stale-report");
  assert.equal(classify(10, 11, 10), "stale-samples");
  assert.throws(() => classify(1, 1, -1), RangeError);
});
test("Время отсутствует или противоречиво", () => {
  assert.equal(classify(-1, 0), "future-report");
  assert.equal(classify(undefined, 0), "invalid-report");
  assert.equal(classify(0, null), "invalid-sample-time");
  assert.equal(classify(0, 0), "ok");
});
test("В браузере показаны те же четыре примера и используется та же функция", () => {
  const page = readFileSync(new URL("./index.html", import.meta.url), "utf8");
  const inPage = page.split('<script id="rule">')[1].split("</script>")[0].trim();
  assert.equal(inPage, classify.toString());
  const cases = [...page.matchAll(/data-report="(\d+)" data-sample="(\d+)"/g)];
  assert.deepEqual(cases.map(([_, r, s]) => [+r, +s]), examples.map(e => e.slice(1,3)));
});

test("Просроченный отчёт проверяем раньше порядка событий", () => {
  assert.equal(classify(181, 180), "stale-report");
});
