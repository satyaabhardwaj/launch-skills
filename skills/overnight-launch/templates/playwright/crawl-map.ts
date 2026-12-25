/**
 * Crawl the LOCAL app as one role and list every page and every clickable / form field / upload control.
 * Output: .local/qa/map-<role>.json (feed it into QA_MAP.md).
 *
 *   BASE_URL=http://127.0.0.1:4313 ROLE=admin STATE=.local/qa/admin.json npx tsx crawl-map.ts
 *
 * Refuses any BASE_URL that is not local. Never submits, never clicks: it only reads the DOM.
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";

const BASE = process.env.BASE_URL ?? "";
if (!/^http:\/\/(127\.0\.0\.1|localhost|\[::1\]):\d+/.test(BASE)) {
  console.error(`REFUSE: ${BASE} is not local`);
  process.exit(1);
}
const ROLE = process.env.ROLE ?? "anon";
const STATE = process.env.STATE;
const SEEDS = (process.env.SEEDS ?? "/").split(",");
const MAX_PAGES = Number(process.env.MAX_PAGES ?? 300);

type Item = { kind: string; text: string; selector: string };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext(STATE ? { storageState: STATE } : {});
  const page = await ctx.newPage();
  const seen = new Set<string>();
  const queue = [...SEEDS];
  const out: Record<string, { status: number | null; items: Item[] }> = {};

  while (queue.length && seen.size < MAX_PAGES) {
    const path = queue.shift()!;
    // Collapse ids so /leads/123 and /leads/456 count as one page shape.
    const shape = path.replace(/\/[0-9a-f-]{6,}|\/\d+/gi, "/:id");
    if (seen.has(shape)) continue;
    seen.add(shape);
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" }).catch(() => null);
    const items: Item[] = await page.evaluate(() => {
      const sel = (el: Element) => {
        const tid = el.getAttribute("data-testid");
        if (tid) return `[data-testid="${tid}"]`;
        const label = el.getAttribute("aria-label");
        if (label) return `${el.tagName.toLowerCase()}[aria-label="${label}"]`;
        const t = (el.textContent ?? "").trim().slice(0, 40);
        return t ? `${el.tagName.toLowerCase()}:has-text("${t.replace(/"/g, '\\"')}")` : el.tagName.toLowerCase();
      };
      const q = 'a[href],button,[role=button],[role=tab],[role=menuitem],[role=option],[role=switch],[role=checkbox],' +
        'input,select,textarea,summary,[tabindex]:not([tabindex="-1"]),th[aria-sort],[draggable=true]';
      return Array.from(document.querySelectorAll(q))
        .filter((el) => (el as HTMLElement).offsetParent !== null)
        .map((el) => {
          const tag = el.tagName.toLowerCase();
          const type = el.getAttribute("type") ?? "";
          const kind = type === "file" ? "upload" : ["input", "select", "textarea"].includes(tag) ? "field" : "click";
          return { kind, text: ((el as HTMLElement).innerText || el.getAttribute("aria-label") || "").trim().slice(0, 60), selector: sel(el) };
        });
    });
    out[shape] = { status: res?.status() ?? null, items };
    const links: string[] = await page.$$eval("a[href]", (as) =>
      as.map((a) => a.getAttribute("href") || "").filter((h) => h.startsWith("/") && !h.startsWith("//")),
    );
    for (const l of links) queue.push(l.split("#")[0]);
  }

  fs.mkdirSync(".local/qa", { recursive: true });
  fs.writeFileSync(`.local/qa/map-${ROLE}.json`, JSON.stringify(out, null, 2));
  const total = Object.values(out).reduce((n, p) => n + p.items.length, 0);
  console.log(`${ROLE}: ${Object.keys(out).length} page shapes, ${total} elements → .local/qa/map-${ROLE}.json`);
  console.log("Add by hand what a crawl cannot see: hover/right-click menus, keyboard shortcuts, drag-and-drop, dialog contents.");
  await browser.close();
})();
