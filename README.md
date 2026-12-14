# awesome-vue-ui-collections

A side-by-side comparison of Vue UI libraries on one page: <https://awesome-vue-ui-collections.void.app/>
Every library renders the same five demos (button, input, select, switch, dialog) in its own column, so their look and behavior can be compared row by row

The libraries are grouped into four tabs

- Styled libraries ship a complete visual design as a package (Vuetify, Element Plus, Naive UI, Quasar, …)
- Copy-paste libraries are styled components a CLI copies into your project (shadcn-vue, Volt, AI Elements Vue)
- Headless libraries are unstyled, accessible primitives (Reka UI, Vuetify0, Vize UI, Akaza UI, UI SDK, Hamur)
- Fancy libraries are animated, effect-first components (Vue Bits, nxui, Inspira UI), copied in by a CLI too

The page can switch dark mode (the OS's setting until one is picked), size, primary color, the button label and each row's disabled state
Columns can be reordered per tab, by dragging a column's grip or with its arrow keys, and the order is kept
Column headers show npm stats (version, release age, weekly downloads) fetched once a day
A second page, `/libraries/`, lists every library by kind with those stats and links to its docs, npm and GitHub, without loading any of them
A library's name there links to its column on the comparison (`/?lib=<id>` opens its tab and scrolls to it)

## Code

`/code/` compares the code it takes to build the same small UI with two libraries of one kind, side by side, part by part. The parts follow the kind's role (`KIND_PARTS`, `src/features/code/sources.ts`): styled, copy-paste and headless libraries build an app's UI, so they are compared on its parts (button, text input, select, dialog, …); fancy libraries bring a page to life, so they are compared on the effects they lead with (text animation, background, animation, and their effect buttons and cards)
It is laid out like the compare page: the same kind tabs (the choice is shared), the part, then the two libraries, by default the kind's first two columns
The view is kept in the address (`/code/?part=Dialog&libs=vuetify,element-plus`), and every library's links on the other pages open it (`/code/?libs=<id>`)

- Each library's code is its usage file, `src/libs/<id>/usage/<Part>.vue`: the UI written the way that library's own docs would, with its own components and nothing of the kit
- Under the code, the library's components it uses, each with its docs and its implementation on GitHub at the installed version (`src/libs/<id>/usage/refs.ts`)
- A component's name opens its implementation under the code, read on the page (`src/features/code/Implementation.vue`), at the version the result runs: for a package, its source at the git tag of the installed version (as written, not the built files npm ships), with npm's latest linked when it's another; for a copy-paste library, this repository's copy, or the upstream commit it was copied at. Each file is shown with its copyright line and license, linked at the same tag or commit (`license` in `src/libs/<id>/usage/refs.ts`; a copy-paste library's is its upstream project's). Files on GitHub are fetched from raw.githubusercontent.com when opened
- The code can be edited: it is compiled in the browser (`vue/compiler-sfc`, TypeScript stripped by Sucrase) as it is typed, and what it renders is shown under it, with its line count beside the library's name
- What it renders runs in an iframe of its own (`code/frame.html`, `src/features/code/frame.ts`), a window like an app's: the code is written as for a plain app, and what it teleports to `<body>`, fixes or opens in the top layer (popups, dialogs and their scrims) stays in that frame; the page's dark switch is the frame's `prefers-color-scheme`
- Headless libraries ship no look, so their usage files style themselves from CSS variables (`--accent`, `--accent-text`, `--radius`, `--space`), which the headless tab's style controls set (`src/features/code/theme.ts`): both libraries restyle alike as they change
- Setup shows how each library is installed in a Vite + Vue app, as its own docs say: the files in `src/libs/<id>/usage/setup/` (`install.sh`, then the files of that app it adds or changes), shown, not run or type-checked
- Code is highlighted by [Shiki](https://shiki.style) with its WebAssembly engine
- `src/features/code/usage.test.ts` checks every library with a kit has usage files for the parts it provides and a setup with nothing of this site, that each usage compiles, that it imports only what the page can load (`build/usage-modules.ts` lists the packages they import), and that its refs list every part's components as the code names them

Every page shares the top bar, the page edges and the tab row (`src/shared/styles/chrome.css`), so moving between them moves nothing

## Examples

Examples are small apps that every library builds from its own components, at `/examples/<example>/<id>/`
`/examples/` lists the examples, `/examples/<example>/` lists the libraries building one, and each page links back up a level

- `todos` (e.g. `/examples/todos/vuetify/`) is a task workspace: a task database with table, board, list and calendar views, quick add, search, a status filter, progress, and a dialog to edit a task
- `ec` (e.g. `/examples/ec/vuetify/`) is a small online shop: a product catalog with search, a category filter and sorting, a cart with quantities and a free-shipping progress bar, and a checkout dialog that places an order
- `mail` (e.g. `/examples/mail/vuetify/`) is an email inbox: folders, search, labels, bulk mark read and trash, a reading pane with reply and delete, and a compose dialog
- `dashboard` (e.g. `/examples/dashboard/vuetify/`) is an analytics dashboard: a period and date range that every figure follows, KPI cards with their change, a revenue chart, goal progress, and the orders with search, a status filter and a dialog per order
- `chat` (e.g. `/examples/chat/vuetify/`) is a team chat: channels with unread counts and direct messages, a timeline grouped by day, a composer with simulated replies, message search with highlights, a members dialog, and a dialog to create a channel
- `settings` (e.g. `/examples/settings/vuetify/`) is an account settings page: profile, notification, security and billing sections behind tabs, field validation, a password strength meter, sessions to sign out, plans and usage, a save bar for unsaved changes, and a dialog to delete the account

An example's data is shared by every library (and kept in the browser), so switching libraries compares like for like
Each library's links (on the compare and libraries pages) include its todos example

Each example is a folder, `src/features/examples/apps/<id>/`: `meta.ts` (its id, name and order), `index.vue` (its app) and a `<id>.browser.test.ts`
A new folder is picked up by the lists, the breadcrumb, the routes and the build, and `src/features/examples/apps/examples.browser.test.ts` checks every library builds it without an error
Every example is written once against a kit interface, `src/features/examples/kit.ts`
Each library implements that interface in `src/libs/<id>/kit/` with its own components, one per primitive

- `Root` wraps the workspace in the library's theme or config provider
- `Button`, `TextInput`, `Textarea`, `Select`, `Checkbox`, `DateInput` are the controls, named by their `ariaLabel`
- `Tag`, `Tabs`, `Card`, `Dialog`, `Progress` are the rest of the page

The example is mounted through the library's own adapter (`mount()` with a `root`), so its plugins, theme and workarounds are the compare page's
Each example's browser test drives every kit through the same steps (for todos: add, check off, switch views, edit in the dialog), and the shared test fails for a library with demos but no kit

The pages are Void pages: `pages/examples/[example]/index.vue` and `pages/examples/[example]/[lib].vue`, with the top bar and breadcrumb in `pages/examples/layout.vue`
Their `getPrerenderPaths()` lists every example and every library's build of it, so only those are prebuilt and any other URL is a 404

## Link previews

Every page, every example and every library's build of it has its own preview image, so a shared link shows what it points to
`src/app/social.ts` lists the pages and what each preview says, from the libraries' and examples' `meta.ts`

- `src/app/head.ts` is every page's `head()`: its title, description, `og:*` and `twitter:card` tags
- `build/og-image.ts` lays out the 1200 × 630 image: the page's headline, the libraries' own logos and the top bar's tabs, in Geist Mono
- `build/og-images.ts` draws every one at build time with [Void's `renderOgImage`](https://void.cloud/guide/og-images) in Playwright's Chromium, into `og/` beside the pages

They are plain files, not drawn per request: Void's free plan allows Browser Run one render per 10 seconds, so a deploy's prerendering or a few links shared at once came back empty
The build needs Chromium (`vp exec playwright install chromium`), as the browser tests do

Run `vp run build` and `vp preview`, then open `/og/index.png` or `/og/examples/todos/vuetify.png` to see one

## Licenses

`/licenses/` lists the licenses of what the site ships; no page links to it

- Copied components: each copy-paste library copied into `src/libs/<id>/ui/`, with its upstream project's copyright and license (`license` in `src/libs/<id>/usage/refs.ts`)
- Packages: every package bundled into the pages, with its version, license and license text. `build/licenses.ts` writes them to `/licenses.json` at build time from the modules the build bundled and the files it emitted (fonts), each traced to its package in `node_modules`, so the list follows the dependencies. The dev server lists the installed dependency tree instead, which also takes in build tools

## How libraries share one page

Each library is mounted as its own Vue app, so its plugins and global config stay inside it
Its demos are teleported into the table cells, and its dialogs and popups go into an overlay host of its own

Each library's global CSS is rewritten at build time to apply only under `[data-lib="<id>"]` (see `build/scope-library-css.ts`)
Where a library still writes to `<html>` or `<body>` at runtime, its adapter in `src/libs/<id>/index.ts` turns that off or undoes it, with the reason in a comment

## Project structure

The site is a [Void](https://void.cloud) app prerendered to static files (`output: "static"` in `void.config.ts`)
Code is grouped by feature, not by technical role, and depends only downward: `pages/` → `src/app/` → `src/features/` → `src/shared/` and `src/libs/`

- `pages/` holds the routes, one file per URL, as Void's [pages routing](https://void.cloud/guide/pages-routing/overview) maps them. Each page only hands its params to a feature's component, and its `.server.ts` sets `ssr = false` (every page reads the color mode from `localStorage`), its `head()` and, for the examples, `getPrerenderPaths()`
- `src/app/` is what the pages share: the link previews (`social.ts`), the libraries and examples they are built from (`site.ts`), and the `head()` that writes them (`head.ts`)
- `src/features/<page>/` holds one page's components, state and tests: `compare`, `libraries`, `examples`, `code` and `licenses`. A feature doesn't import another feature, except that the code page renders through the examples' kits
- `src/shared/` is what several features use: the top bar and other UI (`ui/`), the styles (`styles/`), the saved controls (`store.ts`) and the board's labels and formatting (`board.ts`)
- `src/libs/<id>/` is everything about one library: its metadata, adapter, demos, kit and usage files

## Development

This project uses [Vite+](https://viteplus.dev) (`vp`) with [Vize](https://vizejs.dev) for `.vue` files, and pnpm

```bash
vp install
```

```bash
vp dev
```

`vp run check` formats, lints and type-checks everything

```bash
vp run check
```

`vp test run` runs three test projects

- `unit` covers the pure helpers (CSS scoping, npm stats, dates, saved controls, colors)
- `build` builds the site for production and checks that every shipped CSS rule is scoped
- `browser` loads every library into the shell in headless Chromium and checks that nothing reaches outside its scope, including after unmounting, and renders the libraries page

```bash
vp test run
```

The browser tests need Playwright's Chromium once

```bash
vp exec playwright install chromium
```

`vp run build` type-checks and builds into `dist`
It reads the npm stats from `build/npm-stats.json` and never calls npm: a scheduled workflow (`.github/workflows/npm-stats.yml`) fetches them once a day, commits the file and deploys
That fetch retries failed requests and fails without committing if any package's stats, weekly downloads included, can't be fetched, so the file never has silently missing numbers
A library added since the last fetch shows no stats until the next one

```bash
vp run build
```

## Adding a library

Create `src/libs/<id>/` with three files

- `meta.ts` holds the library's static info (name, package, kind, column order, the CSS files to scope, dark-mode attributes)
- `index.ts` exports `mount(context)`, which creates the library's app with `mountLibrary()` and pushes the shared primary color into it
- `Demos.vue` renders `<DemoCells>` with one slot per demo row, using `<NotProvided>` for a row the library has no component for

Then add its example kit in `src/libs/<id>/kit/` (see Examples above), with `src/libs/vuetify/kit/` as a reference

Anything `mount()` changes outside its app goes through `workaround()` (`src/libs/mount.ts`): why it's needed, what it relies on in the library (checked first, so an upgrade that breaks it shows as an error in the column), and how to undo it
Then run `vp test run`, which fails if the library's CSS or DOM side effects leak, or if a demo is taller than `ROW_HEIGHTS` in `src/features/compare/Shell.vue` allows
