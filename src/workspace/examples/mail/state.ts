import { nanoid } from "nanoid";
import { reactive, watch } from "vue";
import { type Draft, type Message, parseMessages, sampleMessages, sentMessage } from "./model";

const STORAGE_KEY = "avc-example-mail";

/** The mailbox, shared by every library's build so switching libraries keeps the same mail. Saved per viewer. */
export const messages = reactive<Message[]>(restore() ?? sampleMessages(new Date()));

watch(messages, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {}
});

function restore(): Message[] | null {
  try {
    return parseMessages(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"));
  } catch {
    return null;
  }
}

const each = (ids: Iterable<string>, update: (message: Message) => void) => {
  const set = new Set(ids);
  for (const message of messages) if (set.has(message.id)) update(message);
};

export const markRead = (ids: Iterable<string>, read = true) => each(ids, (message) => (message.read = read));
export const moveToTrash = (ids: Iterable<string>) => each(ids, (message) => (message.trashed = true));
export const toggleStar = (id: string) => each([id], (message) => (message.starred = !message.starred));

export function deleteForever(ids: Iterable<string>) {
  const set = new Set(ids);
  messages.splice(0, messages.length, ...messages.filter((message) => !set.has(message.id)));
}

export function send(draft: Draft): Message {
  messages.push(sentMessage(draft, nanoid(8), new Date()));
  return messages.at(-1)!;
}

export function resetMail() {
  messages.splice(0, messages.length, ...sampleMessages(new Date()));
}
