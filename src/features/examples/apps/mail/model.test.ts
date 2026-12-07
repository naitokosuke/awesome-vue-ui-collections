import { describe, expect, test } from "vite-plus/test";
import {
  filterMessages,
  formatDate,
  inFolder,
  ME,
  parseMessages,
  replyDraft,
  sampleMessages,
  sentMessage,
  snippet,
  unreadCount,
} from "./model";

const now = new Date(2026, 11, 4, 12, 0);
const messages = sampleMessages(now);
const ids = (list: { id: string }[]) => list.map((message) => message.id);

describe("folders", () => {
  test("hold their messages, newest first, trash apart from the rest", () => {
    expect(ids(filterMessages(messages, "inbox", ""))).toEqual(["m1", "m2", "m3", "m4", "m5", "m6"]);
    expect(ids(filterMessages(messages, "starred", ""))).toEqual(["m3", "m6"]);
    expect(ids(filterMessages(messages, "sent", ""))).toEqual(["m7"]);
    expect(ids(filterMessages(messages, "trash", ""))).toEqual(["m8"]);
  });

  test("a trashed starred message leaves Starred", () => {
    expect(inFolder({ ...messages[2]!, trashed: true }, "starred")).toBe(false);
  });

  test("count their unread messages", () => {
    expect(unreadCount(messages, "inbox")).toBe(3);
    expect(unreadCount(messages, "sent")).toBe(0);
  });
});

test("search matches sender, subject and body case-insensitively", () => {
  expect(ids(filterMessages(messages, "inbox", "GRACE"))).toEqual(["m2"]);
  expect(ids(filterMessages(messages, "inbox", "invoice"))).toEqual(["m5"]);
  expect(ids(filterMessages(messages, "inbox", "ramen"))).toEqual(["m2"]);
  expect(filterMessages(messages, "inbox", "  ")).toHaveLength(6);
});

test("snippet puts the body on one line and cuts it", () => {
  expect(snippet("Hi,\n\n  there")).toBe("Hi, there");
  expect(snippet("a".repeat(100), 10)).toBe(`${"a".repeat(9)}…`);
});

test("formatDate shows the time today, the day this year, else the full date", () => {
  expect(formatDate(new Date(2026, 11, 4, 9, 5).toISOString(), now)).toBe("09:05");
  expect(formatDate(new Date(2026, 10, 30, 9, 5).toISOString(), now)).toBe("Nov 30");
  expect(formatDate(new Date(2025, 0, 2).toISOString(), now)).toBe("2025-01-02");
});

test("replyDraft answers the sender, with one Re: and the quote", () => {
  const draft = replyDraft(messages[1]!);
  expect(draft.to).toBe("grace@example.com");
  expect(draft.subject).toBe("Re: Lunch on Friday?");
  expect(draft.body).toContain("> There's a new ramen place");
  expect(replyDraft({ ...messages[1]!, subject: "RE: Hi" }).subject).toBe("RE: Hi");
  expect(replyDraft(messages[6]!).to).toBe("linus@example.com");
});

test("sentMessage is read, in Sent, from me", () => {
  const message = sentMessage({ to: " bob@example.com ", subject: "", body: "Hi" }, "x", now);
  expect(message).toMatchObject({ from: ME, to: "bob@example.com", subject: "(no subject)", mailbox: "sent" });
  expect(inFolder(message, "sent")).toBe(true);
  expect(message.read).toBe(true);
});

test("parseMessages keeps the well-formed messages", () => {
  expect(parseMessages(null)).toBeNull();
  expect(parseMessages(JSON.parse(JSON.stringify(messages)))).toEqual(messages);
  expect(parseMessages([{ ...messages[0], labels: ["spam"] }, { ...messages[1], date: "nope" }, 3])).toEqual([]);
});
