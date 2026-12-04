import "../tokens.css";
import "../chrome.css";
import { createApp } from "vue";
import { createWebHistory, type Router } from "vue-router";
import { handleHotUpdate, resolver } from "vue-router/auto-resolver";
import { DataLoaderPlugin, experimental_createRouter } from "vue-router/experimental";
import App from "./App.vue";

// The experimental router: routes come from the file-based resolver (src/workspace/pages, with the
// param parsers in src/workspace/params), so `/examples/<example>/<lib>/` only matches real examples and libraries.
const router = experimental_createRouter({ history: createWebHistory(import.meta.env.BASE_URL), resolver });
if (import.meta.hot) handleHotUpdate(router);

const app = createApp(App);
// The data loaders (see the library page) run on the experimental router too, but their options are
// still typed for the classic one.
app.use(DataLoaderPlugin, { router: router as unknown as Router });
app.use(router);
// Mounted at once, in this render-blocking script, so the chrome (top bar and breadcrumb, all that
// travels from the other pages) is there for the incoming view transition; the page below it follows
// when the first route has loaded.
app.mount("#app");
