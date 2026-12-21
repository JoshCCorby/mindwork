// Run with Playwright available on Node's module path and Chrome installed.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");
const { readFile } = require("node:fs/promises");

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({ acceptDownloads: true });
    const unexpected = [];
    page.on("pageerror", e => unexpected.push(e.message));
    page.on("request", r => { if (!r.url().startsWith("file:")) unexpected.push(r.url()); });
    page.on("dialog", dialog => dialog.accept());
    page.setDefaultTimeout(4000);
    await page.goto(pathToFileURL(resolve(__dirname, "../review.html")).href);
    const value = id => page.inputValue("#" + id);
    const file = (name, body) => ({ name, mimeType: "text/plain", buffer: Buffer.from(body) });
    await page.click("#demo");
    assert.match(await page.textContent("#second"), /umbrella/);
    await page.click("#clear");
    await page.fill("#impression", "I never had time to draw.");
    await page.setInputFiles("#files", [file("private.md", "Never share me.\r\n\r\nI drew after lunch.\r\nAnother line."), file("day.txt","<b>Busy all day.</b>")]);
    await page.waitForSelector(".passage");
    assert.equal(await page.locator(".passage").count(), 3);
    assert.equal(await page.locator("#entries b").count(), 0);
    assert.equal(await page.locator("input:checked").count(), 0);
    await page.locator(".passage input").nth(1).check();
    await page.locator(".passage input").nth(2).check();
    await page.click("summary");
    await page.fill("#note", "Just my words.");
    const packet = await value("packet");
    assert.doesNotMatch(packet, /Never share|private.md|Just my words/);
    const {review, passages} = JSON.parse(packet.slice(packet.indexOf("{")));
    assert.deepEqual(passages, {"E1.P2":"I drew after lunch.\nAnother line.","E2.P1":"<b>Busy all day.</b>"});
    const reply = {review, fits:"E2.P1", complicates:"E1.P2", question:"What made lunch different?"};
    async function apply(obj) {
      await page.fill("#reply", JSON.stringify(obj));
      await page.click("#apply");
      return page.textContent("#error");
    }
    assert.match(await apply({...reply, fits:"E1.P1"}), /outside/);
    assert.match(await apply({...reply, extra:1}), /Expected/);
    assert.match(await apply({...reply, fits:reply.complicates}), /same passage/);
    assert.match(await apply({...reply, fits:null, complicates:null}), /Check the suggestion/);
    await apply(reply);
    assert.equal(await page.textContent("#second"), passages["E1.P2"]);
    assert.equal(await page.textContent("#first"), passages["E2.P1"]);
    assert.equal(await page.textContent("#question"), reply.question);
    await page.locator(".passage input").nth(2).uncheck();
    assert.match(await apply(reply), /different selection/);
    assert.equal(await page.textContent("#first"), "");
    const download = page.waitForEvent("download");
    await page.click("#save");
    assert.equal(await readFile(await (await download).path(), "utf8"), "Just my words.");
    await page.click("#clear");
    assert.equal(await value("note"), "");
    assert.equal(await page.locator(".passage").count(), 0);
    await page.click("#paste");
    await page.fill("#entry","Plan for tomorrow.\n\nNo time today.");
    await page.click("#add");
    assert.equal(await page.locator(".passage").count(), 2);
    await page.setInputFiles("#files", file("invalid.pdf","not supported"));
    await page.waitForSelector("#notice:not(:empty)");
    assert.equal(await page.locator(".passage").count(), 2);
    await page.click("#demo");
    for (const width of [390, 820, 1250]) {
      await page.setViewportSize({ width, height: 810 });
      assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
      await page.locator("#note").scrollIntoViewIfNeeded();
      assert.ok(await page.locator("#note").isVisible());
    }
    assert.deepEqual(unexpected, []);
    console.log("Review checks passed, including selection, stale replies, plain-text export, layouts and no network requests.");
  } finally { await browser.close(); }
})().catch(err => {console.error(err); process.exitCode = 1;});
