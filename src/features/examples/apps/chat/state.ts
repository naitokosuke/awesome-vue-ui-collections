import { nanoid } from "nanoid";
import { reactive, watch } from "vue";
import {
  type Channel,
  type Chat,
  channelSlug,
  latestAt,
  ME,
  MEMBERS,
  type Message,
  parseChat,
  sampleChat,
} from "./model";

const STORAGE_KEY = "avc-example-chat";

/** The chat, shared by every library's build and saved per viewer; the page works the same without it. */
export const chat = reactive<Chat>(restore() ?? sampleChat(new Date()));

watch(chat, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {}
});

function restore(): Chat | null {
  try {
    return parseChat(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"));
  } catch {
    return null;
  }
}

const channelById = (id: string) => chat.channels.find((channel) => channel.id === id);

function markRead(channel: Channel) {
  channel.lastRead = latestAt(chat.messages, channel.id, channel.lastRead);
}

/** Shows the channel and marks it read. */
export function openChannel(id: string) {
  const channel = channelById(id);
  if (!channel) return;
  chat.currentId = id;
  markRead(channel);
}

/** Posts to the channel; the channel shown stays read. */
export function postMessage(channelId: string, authorId: string, text: string, at = new Date()): Message {
  chat.messages.push({ id: nanoid(8), channelId, authorId, at: at.toISOString(), text });
  const channel = channelById(channelId);
  if (channel && channelId === chat.currentId) markRead(channel);
  return chat.messages.at(-1)!;
}

/** Adds a channel (everyone in it, or only the viewer when private) and shows it. */
export function addChannel(fields: { name: string; topic: string; private: boolean }): Channel {
  chat.channels.push({
    id: nanoid(8),
    name: channelSlug(fields.name),
    kind: "channel",
    topic: fields.topic.trim(),
    private: fields.private,
    memberIds: fields.private ? [ME] : MEMBERS.map((member) => member.id),
    lastRead: new Date().toISOString(),
  });
  const channel = chat.channels.at(-1)!;
  chat.currentId = channel.id;
  return channel;
}

export function resetChat() {
  Object.assign(chat, sampleChat(new Date()));
}
