/**
 * Click every mapped clickable at least ROUNDS times, per role, at desktop and phone width, on the LOCAL copy only.
 * Reads .local/qa/map-<role>.json from crawl-map.ts. Records console errors, page errors, failed requests,
 * duplicate requests, slow actions, horizontal overflow and blank screens. Failures → .local/qa/.
 *
 *   BASE_URL=http://127.0.0.1:4313 ROLES=admin,sales-head,reader ROUNDS=10 npx playwright test click-everything
 *
 * Copy into the project's e2e folder and adapt: data-testid conventions, expected 401/403/404s, destructive buttons
 * that need a fresh seeded record first.
 */
import { test, expect, type Page } from "@playwright/test";
import fs from "node:fs";

const BASE = process.env.BASE_URL ?? "";
if (!/^http:\/\/(127\.0\.0\.1|localhost|\[::1\]):\d+/.test(BASE)) {
  throw new Error(`REFUSE: ${BASE} is not local. Writing tests never run against preview or production.`);
}
const ROLES = (process.env.ROLES ?? "admin").split(",");
const ROUNDS = Number(process.env.ROUNDS ?? 10);
const SLOW_MS = 3000;
const EXPECTED = new Set([401, 403, 404]);
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "phone", width: 375, height: 812 },
];

type Problem = { role: string; vp: string; page: string; el: string; round: number; what: string };
const problems: Problem[] = [];

function watch(page: Page, ctx: () => Omit<Problem, "what">) {
  const recent = new Map<string, number>();
  page.on("console", (m) => m.type() === "error" && problems.push({ ...ctx(), what: `console: ${m.text().slice(0, 200)}` }));
  page.on("pageerror", (e) => problems.push({ ...ctx(), what: `pageerror: ${e.message.slice(0, 200)}` }));
  page.on("response", (r) => {
    const s = r.status();
    if (s >= 400 && !EXPECTED.has(s)) problems.push({ ...ctx(), what: `HTTP ${s} ${r.request().method()} ${new URL(r.url()).pathname}` });
  });
  page.on("request", (r) => {
    const key = `${r.method()} ${r.url()}`;
    const now = Date.now();
    if (r.method() !== "GET" && now - (recent.get(key) ?? 0) < 1000) problems.push({ ...ctx(), what: `duplicate ${key}` });
    recent.set(key, now);
  });
}

async function health(page: Page, base: Omit<Problem, "what">) {
  const bodyText = (await page.locator("body").innerText().catch(() => "")).trim();
  if (!bodyText) problems.push({ ...base, what: "blank screen" });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (overflow) problems.push({ ...base, what: "horizontal overflow" });
}

for (const role of ROLES) {
  const mapFile = `.local/qa/map-${role}.json`;
  if (!fs.existsSync(mapFile)) continue;
  const map: Record<string, { items: { kind: string; selector: string; text: string }[] }> = JSON.parse(fs.readFileSync(mapFile, "utf8"));

  for (const vp of VIEWPORTS) {
    test.describe(`${role} @ ${vp.name}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height }, storageState: `.local/qa/${role}.json` });

      for (const [path, { items }] of Object.entries(map)) {
        test(`click everything on ${path}`, async ({ page }) => {
          test.setTimeout(30 * 60_000);
          let cur = { role, vp: vp.name, page: path, el: "", round: 0 };
          watch(page, () => cur);
          const realPath = path.replace(/:id/g, process.env.SAMPLE_ID ?? "1");
          const clickables = items.filter((i) => i.kind === "click");
          for (let round = 1; round <= ROUNDS; round++) {
            await page.goto(BASE + realPath, { waitUntil: "networkidle" });
            // Vary the order each round: forward, backward, shuffled.
            const order = round % 3 === 1 ? clickables : round % 3 === 2 ? [...clickables].reverse() : [...clickables].sort(() => Math.random() - 0.5);
            for (const it of order) {
              cur = { role, vp: vp.name, page: path, el: it.selector, round };
              const loc = page.locator(it.selector).first();
              if (!(await loc.isVisible().catch(() => false))) continue;
              const t0 = Date.now();
              await loc.click({ timeout: 5000, trial: false }).catch((e) => problems.push({ ...cur, what: `click failed: ${String(e).slice(0, 120)}` }));
              await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => problems.push({ ...cur, what: "spinner/network > 10 s" }));
              if (Date.now() - t0 > SLOW_MS) problems.push({ ...cur, what: `slow ${Date.now() - t0} ms` });
              await page.keyboard.press("Escape").catch(() => {});
              if (!page.url().startsWith(BASE + realPath.split("?")[0])) await page.goto(BASE + realPath, { waitUntil: "networkidle" });
            }
            await health(page, cur);
          }
          if (problems.length) {
            fs.mkdirSync(".local/qa", { recursive: true });
            await page.screenshot({ path: `.local/qa/fail-${role}-${vp.name}-${path.replace(/\W+/g, "_")}.png`, fullPage: true });
          }
        });
      }
    });
  }
}

test.afterAll(() => {
  fs.mkdirSync(".local/qa", { recursive: true });
  fs.writeFileSync(".local/qa/click-problems.json", JSON.stringify(problems, null, 2));
  expect(problems, `${problems.length} problems → .local/qa/click-problems.json`).toHaveLength(0);
});
