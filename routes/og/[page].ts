import { defineHandler } from "void";
import { html } from "void/html";
import { OgImageResponse } from "void/image";

/** Each page's social preview: its title and the line under it, as in the page's own <head>. */
const pages: Record<string, { title: string; description: string }> = {
  comparison: {
    title: "Vue UI libraries, side by side",
    description: "The same button, input, select, switch and dialog in every library, row by row.",
  },
  libraries: {
    title: "Libraries",
    description: "Every Vue UI library in the comparison, by kind, with its npm stats and links.",
  },
  examples: {
    title: "Examples",
    description: "The same small apps, built from each Vue UI library's own components.",
  },
  code: {
    title: "Code",
    description: "The code each Vue UI library takes for the same parts, side by side.",
  },
};

/** The favicon's three bars (public/favicon.svg), drawn larger. */
const logo = html`<svg width="96" height="96" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="#fafafa" />
  <path d="M10 8v16M16 8v16M22 8v16" fill="none" stroke="#18181b" stroke-width="3" stroke-linecap="round" />
</svg>`;

export const GET = defineHandler((c) => {
  const page = pages[c.req.param("page") ?? ""];
  if (!page) return c.notFound();

  return new OgImageResponse(
    html`<div
      style="box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-between; width: 1200px; height: 630px; padding: 80px; background: #18181b; color: #fafafa"
    >
      ${logo}
      <div style="display: flex; flex-direction: column; gap: 24px">
        <h1 style="margin: 0; font-size: 72px; line-height: 1.1">${page.title}</h1>
        <p style="margin: 0; font-size: 36px; line-height: 1.4; color: #a1a1aa">${page.description}</p>
      </div>
      <p style="margin: 0; font-size: 32px; color: #a1a1aa">awesome-vue-ui-collections</p>
    </div>`,
  );
});
