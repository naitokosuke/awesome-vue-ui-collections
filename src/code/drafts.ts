import { reactive } from "vue";

/** Edited usage files, by path, kept while the page is open (switching parts or libraries keeps them). */
export const drafts = reactive<Record<string, string>>({});
