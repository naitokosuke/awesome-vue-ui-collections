/** The chat's data: channels, direct messages and their messages, as plain data and pure functions. */
import type { Tone } from "../../../../libs/kit";

export const PRESENCES = ["online", "away", "offline"] as const;
export type Presence = (typeof PRESENCES)[number];
export const PRESENCE_LABELS: Record<Presence, string> = { online: "Online", away: "Away", offline: "Offline" };
export const PRESENCE_TONES: Record<Presence, Tone> = { online: "green", away: "orange", offline: "gray" };

export interface Member {
  id: string;
  name: string;
  presence: Presence;
}

/** The viewer. */
export const ME = "me";

export const MEMBERS: Member[] = [
  { id: ME, name: "You", presence: "online" },
  { id: "aiko", name: "Aiko Tanaka", presence: "online" },
  { id: "ben", name: "Ben Carter", presence: "away" },
  { id: "chloe", name: "Chloe Martin", presence: "offline" },
  { id: "dev", name: "Dev Patel", presence: "online" },
];

export const memberById = (id: string): Member | undefined => MEMBERS.find((member) => member.id === id);

export interface Channel {
  id: string;
  /** A channel's name (`general`), or the other person's name for a direct message. */
  name: string;
  kind: "channel" | "dm";
  topic: string;
  private: boolean;
  memberIds: string[];
  /** ISO time of the last message read; later ones from others are unread. */
  lastRead: string;
}

export interface Message {
  id: string;
  channelId: string;
  authorId: string;
  /** ISO time. */
  at: string;
  text: string;
}

export interface Chat {
  channels: Channel[];
  messages: Message[];
  /** The channel shown. */
  currentId: string;
}

/** `YYYY-MM-DD` of a local date. */
export function isoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** `HH:MM`, local, 24-hour. */
export function formatTime(at: string): string {
  const date = new Date(at);
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

/** "Today", "Yesterday", or the date (`Mon, Dec 1`) of a `YYYY-MM-DD` day. */
export function dayLabel(day: string, today: Date): string {
  if (day === isoDate(today)) return "Today";
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (day === isoDate(yesterday)) return "Yesterday";
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year!, month! - 1, date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/** The sample chat, its messages dated back from `now`. */
export function sampleChat(now: Date): Chat {
  const ago = (minutes: number) => new Date(now.getTime() - minutes * 60_000).toISOString();
  const everyone = MEMBERS.map((member) => member.id);
  const message = (id: string, channelId: string, authorId: string, minutes: number, text: string): Message => ({
    id,
    channelId,
    authorId,
    at: ago(minutes),
    text,
  });
  const messages = [
    message("m1", "general", "aiko", 26 * 60, "Morning! The release notes draft is up for review."),
    message("m2", "general", "ben", 25 * 60, "Thanks, I'll read it after lunch."),
    message("m3", "general", ME, 24 * 60, "Left a few comments on the changelog section."),
    message("m4", "general", "dev", 50, "Deploy is green, the new build is on staging."),
    message("m5", "general", "aiko", 45, "Great, I'll start the smoke tests."),
    message("m6", "design", "chloe", 23 * 60, "Uploaded the new onboarding mockups."),
    message("m7", "design", "aiko", 40, "Love the empty states in the mockups."),
    message("m8", "design", "chloe", 12, "Can we review the color tokens tomorrow?"),
    message("m9", "random", "dev", 30, "Who's up for lunch at the noodle place?"),
    message("m10", "dm-aiko", "aiko", 3 * 60, "Do you have a minute to pair on the tests?"),
    message("m11", "dm-aiko", ME, 2 * 60, "Sure, after standup."),
    message("m12", "dm-ben", "ben", 20, "Sent you the slides for Friday."),
  ];
  const channel = (
    id: string,
    name: string,
    fields: Partial<Channel> & Pick<Channel, "memberIds" | "lastRead">,
  ): Channel => ({ id, name, kind: "channel", topic: "", private: false, ...fields });
  return {
    channels: [
      channel("general", "general", {
        topic: "Announcements and everyday questions",
        memberIds: everyone,
        lastRead: ago(0),
      }),
      channel("design", "design", {
        topic: "Mockups and reviews",
        memberIds: [ME, "aiko", "chloe"],
        lastRead: ago(60),
      }),
      channel("random", "random", { memberIds: everyone, lastRead: ago(60) }),
      channel("dm-aiko", "Aiko Tanaka", { kind: "dm", private: true, memberIds: [ME, "aiko"], lastRead: ago(0) }),
      channel("dm-ben", "Ben Carter", { kind: "dm", private: true, memberIds: [ME, "ben"], lastRead: ago(60) }),
    ],
    messages,
    currentId: "general",
  };
}

export const channelMessages = (messages: readonly Message[], channelId: string): Message[] =>
  messages.filter((message) => message.channelId === channelId);

/** Messages from others after the channel was last read. */
export function unreadCount(channel: Channel, messages: readonly Message[]): number {
  return messages.filter(
    (message) => message.channelId === channel.id && message.authorId !== ME && message.at > channel.lastRead,
  ).length;
}

/** The time of the channel's latest message, or `fallback` without any. */
export function latestAt(messages: readonly Message[], channelId: string, fallback: string): string {
  return channelMessages(messages, channelId).reduce(
    (latest, message) => (message.at > latest ? message.at : latest),
    fallback,
  );
}

export interface Day {
  /** `YYYY-MM-DD` */
  day: string;
  messages: Message[];
}

/** Consecutive messages per local day, in order. */
export function groupByDay(messages: readonly Message[]): Day[] {
  const days: Day[] = [];
  for (const message of messages) {
    const day = isoDate(new Date(message.at));
    if (days.at(-1)?.day === day) days.at(-1)!.messages.push(message);
    else days.push({ day, messages: [message] });
  }
  return days;
}

/** Messages whose text contains `query`, case-insensitively; all of them for a blank query. */
export function searchMessages(messages: readonly Message[], query: string): Message[] {
  const needle = query.trim().toLowerCase();
  return needle ? messages.filter((message) => message.text.toLowerCase().includes(needle)) : [...messages];
}

/** `text` split around each case-insensitive occurrence of `query`, to highlight the matches. */
export function highlight(text: string, query: string): { text: string; match: boolean }[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [{ text, match: false }];
  const parts: { text: string; match: boolean }[] = [];
  const haystack = text.toLowerCase();
  let from = 0;
  for (let at = haystack.indexOf(needle); at !== -1; at = haystack.indexOf(needle, from)) {
    if (at > from) parts.push({ text: text.slice(from, at), match: false });
    parts.push({ text: text.slice(at, at + needle.length), match: true });
    from = at + needle.length;
  }
  if (from < text.length) parts.push({ text: text.slice(from), match: false });
  return parts;
}

/** A channel name as typed, made a channel's: lowercase, words joined by dashes. */
export function channelSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Why a new channel can't be named `name`, or null when it can. */
export function channelNameError(name: string, channels: readonly Channel[]): string | null {
  const slug = channelSlug(name);
  if (!slug) return "Enter a name";
  if (channels.some((channel) => channel.kind === "channel" && channel.name === slug)) return `#${slug} already exists`;
  return null;
}

const REPLIES = ["Sounds good!", "Thanks, I'll take a look.", "On it.", "Nice, let's go over it at standup."];

/** The reply someone else in the channel sends to the viewer's message, or null when nobody else is in it. */
export function cannedReply(channel: Channel, messages: readonly Message[]): { authorId: string; text: string } | null {
  const authorId = channel.memberIds.find((id) => id !== ME);
  if (!authorId) return null;
  return { authorId, text: REPLIES[channelMessages(messages, channel.id).length % REPLIES.length]! };
}

/** A saved chat; null when it is malformed or its current channel is missing. */
export function parseChat(saved: unknown): Chat | null {
  if (typeof saved !== "object" || saved === null) return null;
  const { channels, messages, currentId } = saved as Record<string, unknown>;
  if (!Array.isArray(channels) || !Array.isArray(messages) || typeof currentId !== "string") return null;
  const strings = (record: Record<string, unknown>, keys: string[]) =>
    keys.every((key) => typeof record[key] === "string");
  const validChannels = channels.filter(
    (item): item is Channel =>
      typeof item === "object" &&
      item !== null &&
      strings(item, ["id", "name", "topic", "lastRead"]) &&
      (item.kind === "channel" || item.kind === "dm") &&
      typeof item.private === "boolean" &&
      Array.isArray(item.memberIds),
  );
  const validMessages = messages.filter(
    (item): item is Message =>
      typeof item === "object" && item !== null && strings(item, ["id", "channelId", "authorId", "at", "text"]),
  );
  if (!validChannels.some((channel) => channel.id === currentId)) return null;
  return { channels: validChannels, messages: validMessages, currentId };
}
