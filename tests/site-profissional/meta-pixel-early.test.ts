import { describe, expect, test } from "bun:test";
import { runInNewContext } from "node:vm";
import { earlyCampaignMetaPixelScript } from "../../src/lib/meta-pixel-early";

const id = "123456789012345";
const script = earlyCampaignMetaPixelScript(id);
function setup(raw: string | null) {
  const window: Record<string, any> = {};
  const injected: any[] = [];
  const context = {
    window,
    localStorage: { getItem: () => raw },
    document: {
      createElement: () => ({ dataset: {} }),
      head: { appendChild: (element: any) => injected.push(element) },
    },
  };
  return { window, injected, run: () => runInNewContext(script, context) };
}
describe("Annual campaign early Meta PageView", () => {
  test("absent, denied and malformed consent never inject the pixel", () => {
    for (const raw of [
      null,
      "bad",
      "{}",
      '{"decided":true,"ad_storage":"denied"}',
      '{"decided":"true","ad_storage":"granted"}',
    ]) {
      const x = setup(raw);
      x.run();
      expect(x.injected).toHaveLength(0);
      expect(x.window.fbq).toBeUndefined();
    }
  });
  test("existing opt-in queues one init and PageView before hydration", () => {
    const x = setup('{"decided":true,"ad_storage":"granted"}');
    x.run();
    x.run();
    expect(x.injected).toHaveLength(1);
    expect(x.injected[0].async).toBe(true);
    expect(x.injected[0].fetchPriority).toBe("low");
    expect(x.window.fbq.queue).toEqual([
      ["init", id],
      ["track", "PageView"],
    ]);
    expect(x.window.__0web_analytics_loaded.metaPixel).toBe(id);
    expect(x.window.__0web_meta_pixel_id).toBe(id);
  });
  test("invalid dataset or independently initialized fbq remains untouched", () => {
    expect(earlyCampaignMetaPixelScript('"bad"')).toBe("");
    const x = setup('{"decided":true,"ad_storage":"granted"}');
    const old = () => {};
    x.window.fbq = old;
    x.run();
    expect(x.injected).toHaveLength(0);
    expect(x.window.fbq).toBe(old);
  });
});
