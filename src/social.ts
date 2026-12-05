/**
 * What each page's link preview says: its Open Graph tags, written into the prebuilt pages
 * (build/social-tags.ts), and its image, drawn by the worker (routes/og). Plain data with no Vue,
 * so vite.config and the worker can both read it.
 */
import { compareLibraries, type Kind, type LibraryMeta } from "./libs/types.ts";
import type { ExampleMeta } from "./workspace/examples/types.ts";

export const SITE_NAME = "awesome-vue-ui-collections";

/** Social apps need absolute URLs, and the pages are prebuilt, with no request to resolve one against. */
export const SITE_URL = "https://awesome-vue-ui-collections.void.app";

/** The pages in the top bar (TopBar.vue), as it names them. */
export type Tab = "compare" | "libraries" | "examples" | "code";

/** One page's preview. */
export interface SocialCard {
  /** The page, e.g. `/examples/todos/vuetify/`. */
  path: string;
  tab: Tab;
  /** `og:title`: the page's own <title> (App.vue builds the examples' the same way). */
  title: string;
  /** `og:description`, shown beside the image, which therefore doesn't repeat it. */
  description: string;
  /** The image's path, e.g. `/og/examples/todos/vuetify.png`. */
  image: string;
  /** `og:image:alt`: what the image shows. */
  alt: string;
  /** For an example's pages. */
  example?: ExampleMeta;
  /** For one library's build of an example. */
  library?: LibraryMeta;
}

/** What the previews are drawn from: every library and example, in the site's order. */
export interface SocialData {
  /** Every library, stats-only ones too (the libraries page lists them). */
  libraries: LibraryMeta[];
  /** The ones with demos: the comparison's columns and the examples' builds. */
  shown: LibraryMeta[];
  examples: ExampleMeta[];
}

export function socialData(libraries: LibraryMeta[], examples: ExampleMeta[]): SocialData {
  const sorted = [...libraries].sort(compareLibraries);
  return {
    libraries: sorted,
    shown: sorted.filter((lib) => !lib.withoutDemos),
    examples: [...examples].sort((a, b) => a.order - b.order),
  };
}

/** The libraries of one kind, in order. */
export function ofKind(libraries: LibraryMeta[], kind: Kind) {
  return libraries.filter((lib) => lib.kind === kind);
}

/** Every page with a preview: the four tabs, each example and each library's build of it. */
export function socialPaths({ shown, examples }: SocialData): string[] {
  return [
    "/",
    "/libraries/",
    "/examples/",
    "/code/",
    ...examples.flatMap((example) => [
      `/examples/${example.id}/`,
      ...shown.map((lib) => `/examples/${example.id}/${lib.id}/`),
    ]),
  ];
}

/** `/` → `/og/index.png`, `/examples/todos/` → `/og/examples/todos.png`. */
export function imagePath(path: string) {
  return `/og/${path === "/" ? "index" : path.slice(1, -1)}.png`;
}

/** The reverse of imagePath: the page an image is for, or null for a path that isn't one. */
export function pageOfImage(image: string) {
  const match = /^\/og\/(.+)\.png$/.exec(image);
  if (!match) return null;
  return match[1] === "index" ? "/" : `/${match[1]}/`;
}

const title = (...parts: string[]) => [...parts, SITE_NAME].join(" · ");

/** The preview for a page, or undefined for a page without one. */
export function socialCard(path: string, data: SocialData): SocialCard | undefined {
  const { libraries, shown, examples } = data;
  const card = (tab: Tab, rest: Omit<SocialCard, "path" | "tab" | "image">): SocialCard => ({
    path,
    tab,
    image: imagePath(path),
    ...rest,
  });

  switch (path) {
    case "/":
      return card("compare", {
        title: SITE_NAME,
        description:
          "Vue UI libraries side by side: the same button, input, select, switch and dialog in every library, row by row.",
        alt: `Vue UI libraries, side by side: the logos of ${shown.length} libraries, grouped by kind.`,
      });
    case "/libraries/":
      return card("libraries", {
        title: title("Libraries"),
        description: "Every Vue UI library in the comparison, by kind, with its npm stats and links.",
        alt: `Every Vue UI library, by kind: ${libraries.map((lib) => lib.name).join(", ")}.`,
      });
    case "/examples/":
      return card("examples", {
        title: title("Examples"),
        description: "The same small apps, built from each Vue UI library's own components.",
        alt: `The same apps, in every library: ${examples.map((example) => example.name).join(", ")}.`,
      });
    case "/code/":
      return card("code", {
        title: title("Code"),
        description: "The code each Vue UI library takes for the same parts, side by side.",
        alt: "The same button in each library's own code: its component, tag by tag.",
      });
  }

  const [, exampleId, libId] = /^\/examples\/([^/]+)\/(?:([^/]+)\/)?$/.exec(path) ?? [];
  const example = examples.find((it) => it.id === exampleId);
  if (!example) return undefined;
  if (!libId) {
    return card("examples", {
      title: title(example.name, "Examples"),
      description: `${example.summary} Written once, then built from each of ${shown.length} Vue UI libraries' own components.`,
      alt: `${example.name}, in every library: ${example.summary}`,
      example,
    });
  }
  const library = shown.find((lib) => lib.id === libId);
  if (!library) return undefined;
  return card("examples", {
    title: title(library.name, example.name, "Examples"),
    description: `${example.summary} Built from ${library.name}'s own components, from the same code as the other ${shown.length - 1} libraries.`,
    alt: `${example.name}, in ${library.name}: ${example.summary}`,
    example,
    library,
  });
}
