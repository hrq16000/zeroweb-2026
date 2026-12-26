import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const base = process.env.E2E_BASE_URL || "http://127.0.0.1:4173";
const dir = "artifacts/gosto-r5";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const report = [];
const check = (condition, label) => assert.ok(condition, label);
try {
  for (const width of [390, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 }, reducedMotion: "no-preference" });
    await page.goto(base + "/portfolio/gosto-de-verao", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => !!document.querySelector(".gv-page")?.style.getPropertyValue("--depth"));
    await page.locator(".gv-page .hero img").first().evaluate(img => img.decode());
    const scroll = async y => {
      await page.evaluate(y => window.scrollTo({top:y,behavior:"instant"}), y);
      await page.waitForTimeout(250);
    };
    await scroll(0);
    await page.waitForTimeout(2200);
    await page.screenshot({ path: dir + "/" + width + "-hero.png" });
    const getHero = () => page.locator(".gv-page .hero-art").evaluate(el => ({transform:getComputedStyle(el).transform, depth:Number(el.closest(".gv-page").style.getPropertyValue("--depth"))}));
    const first = await getHero();
    await scroll(300);
    const later = await getHero();
    check(later.depth > first.depth + .05 && first.transform !== later.transform, width + " hero motion not responding");
    await page.screenshot({ path: dir + "/" + width + "-hero-scroll.png" });
    const scenes = await page.locator(".scene-track").evaluate(el => {
      let y = el.getBoundingClientRect().top + scrollY;
      return [...el.querySelectorAll(".scene")].map(scene => {
        const point = { id:scene.id, y, h:scene.offsetHeight }; y += point.h; return point;
      });
    });
    for (const {id,y,h} of scenes) {
      await scroll(y - 80);
      const scene = page.locator("#" + id);
      const read = () => scene.evaluate(el => Number(el.style.getPropertyValue("--scene-depth")));
      const before = await read();
      await scroll(y + Math.min(h*.28, 210));
      const after = await read();
      check(Math.abs(after-before)>.08, width + " scene depth " + id);
      await scroll(y);
      await scene.locator("img").first().evaluate(img => img.decode());
      await page.screenshot({ path: dir + "/" + width + "-" + id + ".png" });
      report.push({ width, id, before, after });
    }
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+2), width + " horizontal overflow");
    // Fixed contact is tested using the visible action, not a synthetic submit.
    await page.locator(".gv-page .floating").click();
    await page.locator("#funnel[open]").waitFor();
    await page.locator("#form select[name=tipo]").selectOption("Pote para levar");
    await page.locator("#form button[type=submit]").click();
    await page.locator("#confirmation").waitFor({state:"visible"});
    check((await page.locator("#review").inputValue()).includes("Pote para levar"), width + " funnel review");
    await page.screenshot({ path: dir + "/" + width + "-funnel.png" });
    await page.locator("#close").click();
    check(await page.locator(".gv-page .hero h1").count()===1, "unique hero H1");
    report.push({width, heroBefore:first,heroAfter:later,review:true});
    await page.close();
  }
  const reduced = await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"});
  await reduced.goto(base + "/portfolio/gosto-de-verao",{waitUntil:"domcontentloaded"});
  await reduced.waitForFunction(()=>document.querySelector(".gv-page")?.style.getPropertyValue("--depth")==="0.0000");
  check(await reduced.locator(".gv-intro").evaluate(el=>getComputedStyle(el).display==="none"),"reduced motion intro");
  await reduced.evaluate(()=>scrollTo(0,300));
  check(await reduced.locator(".hero-art").evaluate(el=>getComputedStyle(el).animationName==="none"),"reduced motion animation");
  check(await reduced.locator("#audio").getAttribute("aria-pressed")==="false","reduced motion audio");
  await reduced.screenshot({path:dir+"/390-reduced.png"});
  report.push({reducedMotion:true});
} finally {
  writeFileSync(dir+"/observations.json",JSON.stringify(report,null,2));
  console.log(JSON.stringify(report));
  await browser.close();
}
