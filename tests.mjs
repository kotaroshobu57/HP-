import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "playwright";
const base = process.env.TEST_ORIGIN || "http://localhost:3000";
const prefix = new URL(base).pathname.replace(/\/$/, "");
const browser = await chromium.launch({
  executablePath: existsSync("/usr/bin/chromium")
    ? "/usr/bin/chromium"
    : undefined,
});
const errors = [],
  paths = [
    "/",
    "/company",
    "/faq",
    "/contact",
    "/privacy",
    "/body",
    "/maintenance",
    "/custom",
    "/sales",
    "/works",
    ...Array.from({ length: 6 }, (_, i) => "/works/" + (i + 1)),
  ];
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" && !m.text().includes("404"))
      errors.push(m.text());
  });
  page.on("request", (r) => {
    if (!r.url().startsWith(base) || r.method() !== "GET") errors.push(r.url());
  });
  for (const width of process.env.QUICK ? [390] : [1440, 820, 320, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of process.env.QUICK ? ["/"] : paths) {
      const r = await page.goto(base + path);
      assert.equal(r.status(), 200);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator('meta[property="og:image"]').count(), 1);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
        );
      });
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        width + path,
      );
      for (const url of await page
        .locator("a")
        .evaluateAll((links) => links.map((a) => a.pathname)))
        assert(
          url.startsWith(prefix + "/") &&
            paths.includes(url.slice(prefix.length).replace(/\/$/, "") || "/"),
          url,
        );
    }
    console.log(width, process.env.QUICK ? 1 : paths.length, "pages OK");
  }
  await page.goto(base + "/");
  const click = (s) => page.locator(s).first().click();
  await click(".menu");
  await click("nav button");
  await click(".drop a");
  await page.waitForURL(/\/body\/?$/);
  await page.goto(base + "/");
  await click('[aria-label="次の写真"]');
  await page.waitForSelector('img[src$="/mechanic.webp"].back');
  await click('[aria-label="前の写真"]');
  for (const s of [".fixedbar .tel", ".fixedbar .line", ".social"]) {
    await click(s);
    await click("dialog[open] button");
  }
  await click(".actions a:last-child");
  await click(".filters button:nth-child(3)");
  assert.equal(await page.locator(".work").count(), 2);
  await click(".work");
  await page.locator(".compare input").press("ArrowRight");
  assert.equal(await page.locator(".compare input").inputValue(), "51");
  await click("main .split a.btn");
  await page.waitForSelector(".reference");
  assert.match(await page.locator(".reference").innerText(), /ハリアー/);
  assert.equal(await page.locator("select").inputValue(), "車検・一般整備");
  await click(".reference button");
  assert.equal(await page.locator(".reference").count(), 0);
  await page.goto(base + "/body");
  await click(".service-detail .text-link");
  await page.waitForSelector(".filters button:nth-child(2)[aria-pressed=true]");
  assert.equal(await page.locator(".work").count(), 3);
  await page.goto(base + "/");
  await click('[aria-label="次の事例"]');
  assert.match(await page.locator(".showcase h3").innerText(), /ヘッドライト/);
  await click(".showcase .text-link");
  await page.waitForURL(/\/works\/3\/?$/);
  await page.goto(base + "/faq");
  await click("summary");
  assert(await page.locator("details[open] p").isVisible());
  await click(".fixedbar > a");
  await click("form button");
  assert(await page.locator("form:invalid").count());
  await page.locator("form input").first().fill("テスト");
  await page.locator("input[type=email]").fill("demo@example.com");
  await page.selectOption("select", { index: 1 });
  await page.fill("textarea", "修理のご相談");
  await page.check("input[type=checkbox]");
  await click("form button");
  await page.waitForSelector("[role=status]");
  assert.equal((await page.goto(base + "/missing")).status(), 404);
  assert.deepEqual(errors, []);
  console.log(
    "Navigation, demo dialogs, hero, filter, comparison, FAQ, form, 404 OK",
  );
} finally {
  await browser.close();
}
