import { createApp } from "vue";
import {
  Button,
  Card,
  Checkbox,
  DatePicker,
  Dialog,
  Field,
  Picker,
  Popup,
  Progress,
  Space,
  Tab,
  Tabs,
  Tag,
} from "vant";
import "vant/lib/index.css";
import App from "./App.vue";

const app = createApp(App);

app.use(Button);
app.use(Card);
app.use(Checkbox);
app.use(DatePicker);
app.use(Dialog);
app.use(Field);
app.use(Picker);
app.use(Popup);
app.use(Progress);
app.use(Space);
app.use(Tab);
app.use(Tabs);
app.use(Tag);

app.mount("#app");
