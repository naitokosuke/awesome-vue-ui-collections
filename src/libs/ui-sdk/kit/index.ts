import "../../headless-kit.css";
import { defineKit } from "../../../workspace/kit";
import Button from "./Button.vue";
import Card from "./Card.vue";
import Checkbox from "./Checkbox.vue";
import DateInput from "./DateInput.vue";
import Dialog from "./Dialog.vue";
import Progress from "./Progress.vue";
import Root from "./Root.vue";
import Select from "./Select.vue";
import Tabs from "./Tabs.vue";
import Tag from "./Tag.vue";
import Textarea from "./Textarea.vue";
import TextInput from "./TextInput.vue";

export default defineKit({
  Root,
  Button,
  TextInput,
  Textarea,
  Select,
  Checkbox,
  DateInput,
  Tag,
  Tabs,
  Card,
  Dialog,
  Progress,
});
