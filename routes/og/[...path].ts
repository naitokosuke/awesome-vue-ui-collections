/**
 * Each page's link preview image, 1200 × 630: `/og/index.png` for the comparison,
 * `/og/examples/todos/vuetify.png` for one library's build of an example (src/social.ts lists them).
 * Drawn from the libraries' and examples' own metadata, in the site's look: dark, monospace, the
 * three-bar mark.
 */
import { defineHandler } from "void";
import { html, type HtmlEscapedString } from "void/html";
import { OgImageResponse } from "void/image";
import geist400 from "@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2?inline";
import geist500 from "@fontsource/geist-mono/files/geist-mono-latin-500-normal.woff2?inline";
import geist700 from "@fontsource/geist-mono/files/geist-mono-latin-700-normal.woff2?inline";
import { DEMOS, KINDS, type LibraryMeta } from "../../src/libs/types.ts";
import { ofKind, pageOfImage, socialCard, socialData, type SocialCard, type Tab } from "../../src/social.ts";
import type { ExampleMeta } from "../../src/workspace/examples/types.ts";

const data = socialData(
  Object.values(import.meta.glob<LibraryMeta>("../../src/libs/*/meta.ts", { eager: true, import: "meta" })),
  Object.values(
    import.meta.glob<ExampleMeta>("../../src/workspace/examples/*/meta.ts", { eager: true, import: "meta" }),
  ),
);

/** Each library's logo as a data URL: the renderer loads nothing else. */
const logos = import.meta.glob<string>("../../src/libs/*/logo.{svg,png,ico}", {
  eager: true,
  import: "default",
  query: "?inline",
});
const logoOf = (lib: LibraryMeta) =>
  Object.entries(logos).find(([path]) => path.startsWith(`../../src/libs/${lib.id}/logo.`))?.[1];

/** Bundled, so a render looks the same locally (Chromium) and deployed (Browser Run), with nothing to fetch. */
const bytes = (dataUrl: string) => Uint8Array.from(atob(dataUrl.split(",")[1] ?? ""), (char) => char.charCodeAt(0));
const fonts = [
  { name: "Geist Mono", weight: 400, data: bytes(geist400) },
  { name: "Geist Mono", weight: 500, data: bytes(geist500) },
  { name: "Geist Mono", weight: 700, data: bytes(geist700) },
] as const;

const TABS: Tab[] = ["compare", "libraries", "examples", "code"];

const style = html`<style>
  * {
    box-sizing: border-box;
    margin: 0;
  }
  body {
    background: #09090b;
  }
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 1200px;
    height: 630px;
    padding: 52px 64px 48px;
    overflow: hidden;
    color: #fafafa;
    background: #09090b;
    font-family: "Geist Mono", monospace;
  }
  /* The comparison's canvas: a dot grid, fading out toward the bottom. */
  .dots {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(circle at 1px 1px, rgb(255 255 255 / 0.11) 1px, transparent 0);
    background-size: 24px 24px;
    mask-image: linear-gradient(to bottom, black, transparent 85%);
  }
  .glow {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(640px 360px at 100% 0%, rgb(66 184 131 / 0.16), transparent 70%),
      radial-gradient(520px 320px at 0% 100%, rgb(255 255 255 / 0.05), transparent 70%);
  }
  .card > :not(.dots, .glow) {
    position: relative;
  }
  header,
  footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .brand {
    display: flex;
    gap: 16px;
    align-items: center;
    font-size: 24px;
    font-weight: 500;
    letter-spacing: -0.01em;
  }
  nav {
    display: flex;
    gap: 4px;
    padding: 5px;
    font-size: 19px;
    background: rgb(24 24 27 / 0.8);
    border: 1px solid #27272a;
    border-radius: 12px;
  }
  nav span {
    padding: 6px 14px;
    color: #71717a;
    border-radius: 8px;
  }
  nav .on {
    color: #09090b;
    font-weight: 500;
    background: #fafafa;
  }
  main {
    display: flex;
    padding: 24px 0 20px;
    flex: 1;
    flex-direction: column;
    justify-content: center;
    gap: 36px;
  }
  h1 {
    font-size: 68px;
    font-weight: 700;
    line-height: 1.06;
    letter-spacing: -0.045em;
  }
  h1 em {
    color: #42b883;
    font-style: normal;
  }
  .lede {
    margin-top: 16px;
    color: #a1a1aa;
    font-size: 26px;
    line-height: 1.4;
  }
  footer {
    color: #71717a;
    font-size: 19px;
  }
  footer b {
    color: #a1a1aa;
    font-weight: 500;
  }
  .tile {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    background: #fff;
    box-shadow:
      0 0 0 1px rgb(255 255 255 / 0.1),
      0 8px 24px rgb(0 0 0 / 0.45);
  }
  .tile img {
    object-fit: contain;
  }
  .label {
    color: #71717a;
    font-size: 18px;
  }
  .label b {
    margin-left: 10px;
    color: #fafafa;
    font-weight: 500;
  }
  .kinds {
    display: flex;
    gap: 30px;
  }
  .kinds section + section {
    padding-left: 30px;
    border-left: 1px solid #27272a;
  }
  .tiles {
    display: grid;
    gap: 10px;
    margin-top: 14px;
  }
  .strip {
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .strip .label {
    margin-right: 12px;
  }
</style>`;

/** The favicon's three bars (public/favicon.svg), as its dark-mode variant draws them. */
const mark = (size: number) =>
  html`<svg width="${size}" height="${size}" viewBox="0 0 32 32">
    <rect width="32" height="32" rx="7" fill="#fafafa" />
    <path d="M10 8v16M16 8v16M22 8v16" fill="none" stroke="#09090b" stroke-width="3" stroke-linecap="round" />
  </svg>`;

/** A library's logo on a white tile, as the site's columns show it (most logos are drawn for a light page). */
const tile = (lib: LibraryMeta, size: number) => {
  const logo = logoOf(lib);
  const radius = Math.round(size * 0.24);
  const inner = Math.round(size * 0.62);
  return html`<span class="tile" style="width: ${size}px; height: ${size}px; border-radius: ${radius}px">
    ${
      logo
        ? html`<img src="${logo}" style="width: ${inner}px; height: ${inner}px" />`
        : html`<span style="color: #09090b; font-size: ${inner}px; font-weight: 700">${lib.name[0]}</span>`
    }
  </span>`;
};

/** Every library with demos, by kind: the comparison's four tabs. */
const kinds = (libraries: LibraryMeta[], size: number) =>
  html`<div class="kinds">
    ${KINDS.map((kind) => {
      const libs = ofKind(libraries, kind);
      const columns = Math.max(3, Math.ceil(libs.length / 2));
      return html`<section>
        <div class="label">${kind}<b>${libs.length}</b></div>
        <div class="tiles" style="grid-template-columns: repeat(${columns}, ${size}px)">
          ${libs.map((lib) => tile(lib, size))}
        </div>
      </section>`;
    })}
  </div>`;

/** A row of small tiles after a label. */
const strip = (label: string, libraries: LibraryMeta[], size: number) =>
  html`<div class="strip"><span class="label">${label}</span>${libraries.map((lib) => tile(lib, size))}</div>`;

function compare() {
  return html`<h1>Vue UI libraries,<br />side by side<em>.</em></h1>
    ${kinds(data.shown, 50)}`;
}

/** Every library, logo and name, in a column per kind (two for the long styled one). */
function libraries() {
  const column = (libs: LibraryMeta[]) =>
    html`<div style="display: flex; flex-direction: column; gap: 9px">
      ${libs.map(
        (lib) =>
          html`<div style="display: flex; gap: 11px; align-items: center; font-size: 17px; white-space: nowrap">
            ${tile(lib, 26)}<span>${lib.name}</span>
          </div>`,
      )}
    </div>`;
  return html`<h1 style="font-size: 60px">Every Vue UI library, by kind<em>.</em></h1>
    <div class="kinds">
      ${KINDS.map((kind) => {
        const libs = ofKind(data.libraries, kind);
        const half = libs.length > 7 ? Math.ceil(libs.length / 2) : libs.length;
        return html`<section>
          <div class="label" style="margin-bottom: 16px">${kind}<b>${libs.length}</b></div>
          <div style="display: flex; gap: 24px">
            ${column(libs.slice(0, half))}${libs.length > half ? column(libs.slice(half)) : ""}
          </div>
        </section>`;
      })}
    </div>`;
}

/** The example apps as cards, and the libraries each is built in. */
function examples() {
  return html`<h1 style="font-size: 58px">Same apps, every library<em>.</em></h1>
    <div style="display: flex; flex-direction: column; gap: 22px">
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px">
        ${data.examples.map(
          (example) =>
            html`<div
              style="padding: 15px 20px; background: rgb(24 24 27 / 0.85); border: 1px solid #27272a; border-radius: 14px"
            >
              <div style="font-size: 24px; font-weight: 700; letter-spacing: -0.03em">${example.name}</div>
              <div style="margin-top: 4px; color: #a1a1aa; font-size: 15px; line-height: 1.35">${example.summary}</div>
            </div>`,
        )}
      </div>
      ${strip("built in", data.shown, 30)}
    </div>`;
}

/** One example, in every library. */
function example({ example }: SocialCard) {
  if (!example) return html``;
  return html`<div>
      <h1 style="font-size: 92px">${example.name}<em>.</em></h1>
      <p class="lede">${example.summary}</p>
    </div>
    ${kinds(data.shown, 46)}`;
}

/** One library's build of an example: its logo, large, beside the app. */
function build({ example, library }: SocialCard) {
  if (!example || !library) return html``;
  const others = data.shown.filter((lib) => lib.id !== library.id);
  return html`<div style="display: flex; gap: 52px; align-items: center">
      ${tile(library, 196)}
      <div style="min-width: 0">
        <div class="label" style="font-size: 22px">examples / ${example.id}</div>
        <h1 style="margin-top: 6px; font-size: 84px">${example.name}</h1>
        <div style="margin-top: 4px; color: #a1a1aa; font-size: 44px; font-weight: 500; letter-spacing: -0.03em">
          in <span style="color: #fafafa">${library.name}</span><span style="color: #42b883">.</span>
        </div>
        <p class="lede" style="margin-top: 18px; font-size: 24px">${example.summary}</p>
      </div>
    </div>
    ${strip(`same code, ${others.length} more`, others, 28)}`;
}

/** The button in each library's own code, tag by tag, as an editor shows it. */
function code() {
  const libs = data.shown.filter((lib) => /^[A-Z]\w+$/.test(lib.components?.button?.name ?? "")).slice(0, 8);
  const line = (lib: LibraryMeta) => {
    const tag = lib.components?.button?.name ?? "";
    return html`<div style="display: flex; gap: 16px; align-items: center; height: 42px; white-space: nowrap">
      <span style="flex: 1">
        <span style="color: #71717a">&lt;</span><span style="color: #42b883">${tag}</span
        ><span style="color: #71717a">&gt;</span>OK<span style="color: #71717a">&lt;/</span
        ><span style="color: #42b883">${tag}</span><span style="color: #71717a">&gt;</span>
      </span>
      <span style="display: flex; gap: 10px; align-items: center; color: #71717a; font-size: 15px">
        ${lib.name}${tile(lib, 24)}
      </span>
    </div>`;
  };
  const half = Math.ceil(libs.length / 2);
  return html`<h1>Each library's own code<em>.</em></h1>
    <div style="overflow: hidden; background: rgb(17 17 19 / 0.92); border: 1px solid #27272a; border-radius: 16px">
      <div
        style="display: flex; gap: 8px; align-items: center; padding: 12px 18px; color: #71717a; font-size: 16px; border-bottom: 1px solid #27272a"
      >
        <span style="width: 11px; height: 11px; background: #3f3f46; border-radius: 50%"></span>
        <span style="width: 11px; height: 11px; background: #3f3f46; border-radius: 50%"></span>
        <span style="width: 11px; height: 11px; background: #3f3f46; border-radius: 50%"></span>
        <span style="margin-left: 12px">button.vue</span>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0 32px; padding: 12px 22px 14px; font-size: 20px">
        <div>${libs.slice(0, half).map(line)}</div>
        <div>${libs.slice(half).map(line)}</div>
      </div>
    </div>`;
}

function body(card: SocialCard): HtmlEscapedString | Promise<HtmlEscapedString> {
  if (card.library) return build(card);
  if (card.example) return example(card);
  return { compare, libraries, examples, code }[card.tab]();
}

function socialImage(card: SocialCard) {
  return html`${style}
    <div class="card">
      <div class="dots"></div>
      <div class="glow"></div>
      <header>
        <div class="brand">${mark(42)}<span>awesome-vue-ui-collections</span></div>
        <nav>${TABS.map((tab) => html`<span class="${tab === card.tab ? "on" : ""}">${tab}</span>`)}</nav>
      </header>
      <main>${body(card)}</main>
      <footer>
        <span
          ><b>${card.tab === "libraries" ? data.libraries.length : data.shown.length}</b> libraries ·
          <b>${KINDS.length}</b> kinds · <b>${DEMOS.length}</b> components · <b>${data.examples.length}</b> apps</span
        >
        <span>awesome-vue-ui-collections.void.app</span>
      </footer>
    </div>`;
}

export const GET = defineHandler((c) => {
  const path = pageOfImage(c.req.path);
  const card = path && socialCard(path, data);
  if (!card) return c.notFound();
  return new OgImageResponse(socialImage(card), { fonts: [...fonts], font: ["Geist Mono", "monospace"] });
});
