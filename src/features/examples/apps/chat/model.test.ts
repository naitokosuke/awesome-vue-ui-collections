import { describe, expect, test } from "vite-plus/test";
import {
  cannedReply,
  type Channel,
  channelNameError,
  channelSlug,
  dayLabel,
  groupByDay,
  highlight,
  latestAt,
  ME,
  parseChat,
  sampleChat,
  searchMessages,
  unreadCount,
} from "./model";

const now = new Date(2026, 11, 4, 15, 0);
const sample = sampleChat(now);
const channel = (id: string) => sample.channels.find((candidate) => candidate.id === id)!;

describe("unreadCount", () => {
  test("counts others' messages after the last read", () => {
    expect(unreadCount(channel("general"), sample.messages)).toBe(0);
    expect(unreadCount(channel("design"), sample.messages)).toBe(2);
    expect(unreadCount(channel("random"), sample.messages)).toBe(1);
    expect(unreadCount(channel("dm-ben"), sample.messages)).toBe(1);
  });

  test("is zero once read up to the latest message", () => {
    const design = channel("design");
    const read = { ...design, lastRead: latestAt(sample.messages, design.id, design.lastRead) };
    expect(unreadCount(read, sample.messages)).toBe(0);
  });

  test("leaves out the viewer's own messages", () => {
    const messages = [{ id: "x", channelId: "general", authorId: ME, at: now.toISOString(), text: "hi" }];
    expect(unreadCount({ ...channel("general"), lastRead: "" }, messages)).toBe(0);
  });
});

test("latestAt falls back without messages", () => {
  expect(latestAt([], "general", "fallback")).toBe("fallback");
});

test("groupByDay groups consecutive messages per day", () => {
  const days = groupByDay(sample.messages.filter((message) => message.channelId === "general"));
  expect(days.map((day) => day.day)).toEqual(["2026-12-03", "2026-12-04"]);
  expect(days.map((day) => day.messages.length)).toEqual([3, 2]);
  expect(groupByDay([])).toEqual([]);
});

test("dayLabel names today and yesterday, else the date", () => {
  expect(dayLabel("2026-12-04", now)).toBe("Today");
  expect(dayLabel("2026-12-03", now)).toBe("Yesterday");
  expect(dayLabel("2026-12-01", now)).toBe("Tue, Dec 1");
});

test("searchMessages matches the text case-insensitively", () => {
  expect(searchMessages(sample.messages, "MOCKUPS").map((message) => message.id)).toEqual(["m6", "m7"]);
  expect(searchMessages(sample.messages, "  ")).toHaveLength(sample.messages.length);
});

test("highlight splits the text around each match", () => {
  expect(highlight("Deploy the deploy", "deploy")).toEqual([
    { text: "Deploy", match: true },
    { text: " the ", match: false },
    { text: "deploy", match: true },
  ]);
  expect(highlight("abc", "")).toEqual([{ text: "abc", match: false }]);
  expect(highlight("abc", "x")).toEqual([{ text: "abc", match: false }]);
});

test("channelSlug lowercases and dashes a name", () => {
  expect(channelSlug("  Launch Plan! ")).toBe("launch-plan");
  expect(channelSlug("q4_roadmap -- draft")).toBe("q4-roadmap-draft");
  expect(channelSlug("!!!")).toBe("");
});

test("channelNameError rejects blank and taken names", () => {
  expect(channelNameError(" ", sample.channels)).toBe("Enter a name");
  expect(channelNameError("General", sample.channels)).toBe("#general already exists");
  expect(channelNameError("Aiko Tanaka", sample.channels)).toBeNull();
  expect(channelNameError("launch plan", sample.channels)).toBeNull();
});

test("cannedReply comes from someone else in the channel", () => {
  expect(cannedReply(channel("design"), sample.messages)).toEqual({
    authorId: "aiko",
    text: "Nice, let's go over it at standup.",
  });
  const alone: Channel = { ...channel("general"), id: "solo", memberIds: [ME] };
  expect(cannedReply(alone, sample.messages)).toBeNull();
});

describe("parseChat", () => {
  test("keeps a saved chat", () => {
    expect(parseChat(JSON.parse(JSON.stringify(sample)))).toEqual(sample);
  });

  test("drops malformed entries and rejects a broken chat", () => {
    expect(parseChat(null)).toBeNull();
    expect(parseChat([])).toBeNull();
    expect(parseChat({ ...sample, currentId: "missing" })).toBeNull();
    const saved = parseChat({
      ...sample,
      messages: [...sample.messages, { id: 1 }],
      channels: [...sample.channels, null],
    });
    expect(saved?.messages).toHaveLength(sample.messages.length);
    expect(saved?.channels).toHaveLength(sample.channels.length);
  });
});
