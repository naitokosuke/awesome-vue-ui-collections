/** The mail example's data: a mailbox, as plain data and pure functions (no Vue, no storage). */
import type { KitOption, Tone } from "../../../../libs/kit";

export const FOLDERS = ["inbox", "starred", "sent", "trash"] as const;
export type Folder = (typeof FOLDERS)[number];
export const FOLDER_LABELS: Record<Folder, string> = {
  inbox: "Inbox",
  starred: "Starred",
  sent: "Sent",
  trash: "Trash",
};
export const FOLDER_OPTIONS: KitOption[] = FOLDERS.map((value) => ({ value, label: FOLDER_LABELS[value] }));

export const LABELS = ["work", "personal", "travel", "finance"] as const;
export type Label = (typeof LABELS)[number];
export const LABEL_NAMES: Record<Label, string> = {
  work: "Work",
  personal: "Personal",
  travel: "Travel",
  finance: "Finance",
};
export const LABEL_TONES: Record<Label, Tone> = { work: "blue", personal: "green", travel: "orange", finance: "red" };

/** The address mail is sent from. */
export const ME = "me@example.com";

export interface Message {
  id: string;
  from: string;
  to: string;
  subject: string;
  body: string;
  /** When it was sent, as an ISO date-time. */
  date: string;
  /** Whether it came in (inbox) or went out (sent). */
  mailbox: "inbox" | "sent";
  read: boolean;
  starred: boolean;
  trashed: boolean;
  labels: Label[];
}

/** What the compose dialog edits. */
export interface Draft {
  to: string;
  subject: string;
  body: string;
}

export const EMPTY_DRAFT: Draft = { to: "", subject: "", body: "" };

export function inFolder(message: Message, folder: Folder): boolean {
  if (folder === "trash") return message.trashed;
  if (message.trashed) return false;
  return folder === "starred" ? message.starred : message.mailbox === folder;
}

/** A folder's messages matching `query` (case-insensitive, on sender, recipient, subject and body), newest first. */
export function filterMessages(messages: readonly Message[], folder: Folder, query: string): Message[] {
  const needle = query.trim().toLowerCase();
  return messages
    .filter((message) => inFolder(message, folder))
    .filter((message) =>
      [message.from, message.to, message.subject, message.body].some((text) => text.toLowerCase().includes(needle)),
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function unreadCount(messages: readonly Message[], folder: Folder): number {
  return messages.filter((message) => inFolder(message, folder) && !message.read).length;
}

/** The start of the body on one line, cut at `length` characters. */
export function snippet(body: string, length = 80): string {
  const line = body.replace(/\s+/g, " ").trim();
  return line.length > length ? `${line.slice(0, length - 1).trimEnd()}…` : line;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const pad = (n: number) => String(n).padStart(2, "0");

/** The time for today's mail, the day for this year's, else the full date. */
export function formatDate(iso: string, now: Date): string {
  const date = new Date(iso);
  if (date.toDateString() === now.toDateString()) return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  if (date.getFullYear() === now.getFullYear()) return `${MONTHS[date.getMonth()]} ${date.getDate()}`;
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** A reply to `message`: back to its sender, its subject prefixed once with "Re:", the original quoted. */
export function replyDraft(message: Message): Draft {
  const subject = /^re:/i.test(message.subject) ? message.subject : `Re: ${message.subject}`;
  const quoted = message.body
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
  return { to: message.mailbox === "sent" ? message.to : message.from, subject, body: `\n\n${quoted}` };
}

/** The sent message for `draft`. */
export function sentMessage(draft: Draft, id: string, now: Date): Message {
  return {
    id,
    from: ME,
    to: draft.to.trim(),
    subject: draft.subject.trim() || "(no subject)",
    body: draft.body,
    date: now.toISOString(),
    mailbox: "sent",
    read: true,
    starred: false,
    trashed: false,
    labels: [],
  };
}

/** The sample mailbox, dated in the hours and days before `now`. */
export function sampleMessages(now: Date): Message[] {
  const ago = (hours: number) => new Date(now.getTime() - hours * 3_600_000).toISOString();
  const message = (
    id: string,
    from: string,
    subject: string,
    body: string,
    hoursAgo: number,
    fields: Partial<Message> = {},
  ): Message => ({
    id,
    from,
    to: ME,
    subject,
    body,
    date: ago(hoursAgo),
    mailbox: "inbox",
    read: false,
    starred: false,
    trashed: false,
    labels: [],
    ...fields,
  });
  return [
    message(
      "m1",
      "ada@example.com",
      "Quarterly report",
      "Hi,\n\nThe quarterly numbers are in. Revenue is up 12% and the new plan is doing better than we hoped.\n\nCan we go through them on Thursday?\n\nAda",
      1,
      { labels: ["work", "finance"] },
    ),
    message(
      "m2",
      "grace@example.com",
      "Lunch on Friday?",
      "There's a new ramen place near the office. Want to try it on Friday around noon?",
      3,
      { labels: ["personal"] },
    ),
    message(
      "m3",
      "bookings@example.com",
      "Your flight to Lisbon",
      "Your booking is confirmed. Departure 08:40 from gate B12. Check in opens 24 hours before departure.",
      20,
      { labels: ["travel"], starred: true },
    ),
    message(
      "m4",
      "linus@example.com",
      "Design review notes",
      "Thanks for the review today. I've written up the notes and the open questions; the biggest one is the navigation.",
      28,
      { labels: ["work"], read: true },
    ),
    message(
      "m5",
      "billing@example.com",
      "Invoice #1042",
      "Your invoice for November is ready. The amount will be charged to your card on file on the 15th.",
      50,
      { labels: ["finance"], read: true },
    ),
    message(
      "m6",
      "margaret@example.com",
      "Photos from the trip",
      "I finally sorted the photos from the hike. The view from the top came out great!",
      80,
      { labels: ["personal", "travel"], read: true, starred: true },
    ),
    message("m7", ME, "Re: Design review notes", "Looks good. Let's start with the navigation next week.", 26, {
      from: ME,
      to: "linus@example.com",
      mailbox: "sent",
      read: true,
      labels: ["work"],
    }),
    message("m8", "deals@example.com", "50% off everything", "This weekend only: half price on the whole store.", 100, {
      read: true,
      trashed: true,
    }),
  ];
}

/** A saved mailbox, message by message; anything malformed is dropped. Null when it isn't a list at all. */
export function parseMessages(saved: unknown): Message[] | null {
  if (!Array.isArray(saved)) return null;
  return saved.flatMap((item): Message[] => {
    if (typeof item !== "object" || item === null) return [];
    const { id, from, to, subject, body, date, mailbox, read, starred, trashed, labels } = item as Record<
      string,
      unknown
    >;
    const isString = (value: unknown): value is string => typeof value === "string";
    const isBoolean = (value: unknown): value is boolean => typeof value === "boolean";
    if (!isString(id) || !isString(from) || !isString(to) || !isString(subject) || !isString(body)) return [];
    if (!isString(date) || Number.isNaN(Date.parse(date))) return [];
    if (mailbox !== "inbox" && mailbox !== "sent") return [];
    if (!isBoolean(read) || !isBoolean(starred) || !isBoolean(trashed)) return [];
    if (!Array.isArray(labels) || !labels.every((label) => LABELS.includes(label))) return [];
    return [{ id, from, to, subject, body, date, mailbox, read, starred, trashed, labels }];
  });
}
