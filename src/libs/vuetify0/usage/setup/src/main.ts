import { createApp } from "vue";
import App from "./App.vue";
import vuetify0 from "./plugins/vuetify0";

const app = createApp(App);

vuetify0(app);

app.mount("#app");
