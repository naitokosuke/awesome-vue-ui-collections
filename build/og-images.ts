import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { chromium, type Page } from "playwright";
import { renderOgImage, type ImageRenderer } from "void/image";
import type { Plugin } from "vite-plus";
import { socialCard, socialPaths, type SocialData } from "../src/app/social.ts";
import { ogImage } from "./og-image.ts";

const require = createRequire(import.meta.url);
const font = (weight: number) => ({
  name: "Geist Mono",
  weight,
  data: readFileSync(require.resolve(`@fontsource/geist-mono/files/geist-mono-latin-${weight}-normal.woff2`)),
});

/**
 * Draws each page's link preview (build/og-image.ts) with Void's `renderOgImage`, in the build's
 * Chromium, into `og/` beside the pages: 154 PNGs shipped as plain files.
 *
 * Not drawn per request on the deployed site: the free plan allows Browser Run one render per 10 seconds,
 * so a few links shared at once (or a deploy's prerendering) would come back empty.
 */
export function ogImages(data: SocialData): Plugin {
  return {
    name: "og-images",
    apply: "build",
    applyToEnvironment: (environment) => environment.name === "client",
    async writeBundle({ dir }) {
      if (!dir) return;
      const browser = await chromium.launch();
      try {
        const pages = await Promise.all(
          Array.from({ length: 4 }, () =>
            browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light" }),
          ),
        );
        const fonts = [font(400), font(500), font(700)];
        const queue = socialPaths(data).map((path) => socialCard(path, data)!);
        await Promise.all(
          pages.map(async (page) => {
            for (let card = queue.shift(); card; card = queue.shift()) {
              const png = await renderOgImage(ogImage(card, data), {
                renderer: chromiumRenderer(page),
                fonts,
                font: ["Geist Mono", "monospace"],
              });
              const file = join(dir, card.image);
              mkdirSync(dirname(file), { recursive: true });
              writeFileSync(file, png);
            }
          }),
        );
      } finally {
        await browser.close();
      }
    },
  };
}

/** Screenshots the image's HTML in a page of the build's Chromium, as Browser Run would, with its fonts loaded. */
function chromiumRenderer(page: Page): ImageRenderer<"monospace", Uint8Array> {
  return async (input, { width, height, fonts = [], font = [] }) => {
    const faces = fonts
      .map(
        ({ name, weight, data }) =>
          `@font-face{font-family:"${name}";src:url(data:font/woff2;base64,${Buffer.from(data).toString("base64")});font-weight:${weight ?? "1 1000"}}`,
      )
      .join("");
    const family = [font].flat().map((name) => (name === "monospace" ? name : `"${name}"`));
    await page.setViewportSize({ width, height });
    await page.setContent(
      `<!doctype html><html><head><meta charset="utf-8" /><style>${faces}*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;overflow:hidden}body{font-family:${family.join(",")}}</style></head><body>${String(await input)}</body></html>`,
      { waitUntil: "load" },
    );
    await page.evaluate(() => document.fonts.ready);
    return new Uint8Array(await page.screenshot({ type: "png" }));
  };
}
