import type { License, UsageRefs } from "../../../code/refs";

const sha = "ef595379fb6678c36dec9a453e8e3302a295a52b";
const ref = (name: string, page: string, folder = page) => ({
  name,
  docs: `https://www.ai-elements-vue.com/components/chatbot/${page}`,
  source: `https://github.com/vuepont/ai-elements-vue/blob/${sha}/packages/elements/src/${folder}/${name}.vue`,
});
const promptInput = (name: string) => ref(name, "prompt-input");
const modelSelector = (name: string) => ref(name, "model-selector");

export const refs: UsageRefs = {
  Button: [ref("Suggestions", "suggestion"), ref("Suggestion", "suggestion")],
  Textarea: [
    promptInput("PromptInput"),
    promptInput("PromptInputBody"),
    promptInput("PromptInputTextarea"),
    promptInput("PromptInputFooter"),
    promptInput("PromptInputTools"),
    promptInput("PromptInputSubmit"),
  ],
  Select: [
    promptInput("PromptInputSelect"),
    promptInput("PromptInputSelectTrigger"),
    promptInput("PromptInputSelectValue"),
    promptInput("PromptInputSelectContent"),
    promptInput("PromptInputSelectItem"),
  ],
  Dialog: [
    modelSelector("ModelSelector"),
    modelSelector("ModelSelectorTrigger"),
    promptInput("PromptInputButton"),
    modelSelector("ModelSelectorContent"),
    modelSelector("ModelSelectorInput"),
    modelSelector("ModelSelectorList"),
    modelSelector("ModelSelectorEmpty"),
    modelSelector("ModelSelectorGroup"),
    modelSelector("ModelSelectorItem"),
  ],
};

/** Its license, shown with every implementation file. */
export const license: License = {
  name: "Apache-2.0",
  copyright: "Copyright 2025 cwandev",
  url: `https://github.com/vuepont/ai-elements-vue/blob/${sha}/LICENSE`,
};
