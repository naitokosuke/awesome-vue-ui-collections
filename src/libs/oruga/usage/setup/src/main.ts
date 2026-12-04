import { createApp } from "vue";
import { createOruga } from "@oruga-ui/oruga-next";
import "@oruga-ui/theme-oruga/style.css";
import "@mdi/font/css/materialdesignicons.css";
import App from "./App.vue";

const oruga = createOruga();
const app = createApp(App);

app.use(oruga);
app.mount("#app");
