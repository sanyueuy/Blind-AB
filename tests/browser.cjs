const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
async function run() {
  const browser = await chromium.launch({
    channel: process.env.BROWSER_CHANNEL,
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 930 },
      locale: "zh-CN",
    });
    const failures = [];
    page.setDefaultTimeout(6000);
    page.on("pageerror", (e) => failures.push(e.message));
    page.on("request", (r) => {
      if (/^https?:/.test(r.url())) failures.push(r.url());
    });
    await page.goto(
      pathToFileURL(path.resolve(__dirname, "../index.html")).href,
    );
    const click = (s) => page.locator(s).click();
    const ready = () => page.waitForSelector(".ballot button:enabled");
    async function snap(name) {
      if (process.env.PREVIEW_DIR)
        await page.screenshot({
          path: path.join(process.env.PREVIEW_DIR, name + ".png"),
        });
    }
    await snap("home");
    await click("#lang");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await click("#lang");
    await click("#demo");
    await ready();
    await click("#left");
    assert.ok(await page.locator("#zoom").isVisible());
    await page.keyboard.press("Escape");
    await page.waitForSelector("#zoom", { state: "hidden" });
    await page.locator(".ballot").first().locator("button").first().click();
    await snap("vote");
    assert.ok(await page.locator("#next").isDisabled());
    const snapshot = await page.evaluate(() => JSON.stringify(session));
    await page.reload();
    await click("#demo");
    await ready();
    assert.equal(await page.evaluate(() => JSON.stringify(session)), snapshot);
    await page.setViewportSize({ width: 375, height: 814 });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await snap("mobile");
    for (let i = 0; i < 3; i++) {
      await ready();
      for (let j = 0; j < 3; j++)
        await page.locator(".ballot").nth(j).locator("button").nth(j).click();
      await click("#next");
    }
    await page.waitForSelector("#results");
    const [d] = await Promise.all([
      page.waitForEvent("download"),
      click("#export"),
    ]);
    const result = JSON.parse(fs.readFileSync(await d.path(), "utf8"));
    assert.equal(result.rows.length, 3);
    assert.equal(result.stats.style.tie, 3);
    for (const row of result.rows) {
      assert.equal(row.votes.layout, row.left);
      assert.notEqual(row.votes.overall, row.left);
    }
    assert.ok(!JSON.stringify(result).includes(".png"));
    await click("#new");
    const img = await page.evaluate(async () =>
      Array.from(new Uint8Array(await (await demoFile(0, 0)).arrayBuffer())),
    );
    const file = (name) => ({
      name,
      mimeType: "image/png",
      buffer: Buffer.from(img),
    });
    await page.setInputFiles("#a", file("tree.png"));
    await page.setInputFiles("#b", file("other.png"));
    await click("#start");
    await page.waitForFunction(() =>
      document.querySelector("#message").textContent.includes("一一对应"),
    );
    await page.setInputFiles("#b", file("tree.png"));
    await click("#start");
    await ready();
    assert.equal(await page.locator("#counter").innerText(), "1 / 1");
    assert.deepEqual(failures, []);
    console.log(
      "Offline pairing, shuffle, scoring, resume, export, mobile and zoom passed.",
    );
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
