/** The mail example, driven the same way in every library's build in a real browser. */
import "../../../../shared/styles/tokens.css";
import { describe, expect, test } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";
import { workspaceLibraries, type WorkspaceLibrary } from "../../../../shared/kits";
import { mountForTest } from "../testing";
import { messages, resetMail } from "./state";

async function mount(lib: WorkspaceLibrary) {
  resetMail();
  return mountForTest("mail", lib);
}

/** A message row's open button, whose name runs sender, date, subject and snippet together. */
const rowNamed = (subject: string) => new RegExp(subject.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

const messageAbout = (subject: string) => messages.find((message) => message.subject === subject);

describe.each(workspaceLibraries)("$id", (lib) => {
  test("searches, reads, marks read and trashes", async () => {
    const { app, errors } = await mount(lib);
    await expect.element(app.getByRole("heading", { name: "Inbox", level: 1 })).toBeVisible();
    const row = (subject: string) => app.getByRole("button", { name: rowNamed(subject) });

    await app.getByRole("textbox", { name: "Search mail", exact: true }).fill("ramen");
    await expect.element(row("Quarterly report")).not.toBeInTheDocument();
    await app.getByRole("textbox", { name: "Search mail", exact: true }).fill("");
    await expect.element(row("Quarterly report")).toBeVisible();

    await row("Lunch on Friday?").click();
    await expect.element(app.getByRole("heading", { name: "Lunch on Friday?", level: 2 })).toBeVisible();
    expect(messageAbout("Lunch on Friday?")?.read).toBe(true);

    // By keyboard: a styled checkbox often covers its native control, which a pointer click would miss.
    const check = async (subject: string) => {
      (app.getByRole("checkbox", { name: `Select: ${subject}`, exact: true }).element() as HTMLElement).focus();
      await userEvent.keyboard(" ");
    };
    await check("Quarterly report");
    await app.getByRole("button", { name: "Mark read", exact: true }).click();
    await expect.poll(() => messageAbout("Quarterly report")?.read).toBe(true);

    await check("Your flight to Lisbon");
    await app.getByRole("button", { name: /^(Move to trash ?)+$/ }).click();
    await expect.poll(() => messageAbout("Your flight to Lisbon")?.trashed).toBe(true);
    await expect.element(row("Your flight to Lisbon")).not.toBeInTheDocument();

    expect(errors).toEqual([]);
  });

  test("composes and sends a message", async () => {
    const { app, errors } = await mount(lib);
    // Patterns, not exact names, for primary and danger buttons: Inspira UI's hover slide repeats the label.
    await app.getByRole("button", { name: /^(Compose ?)+$/ }).click();
    // Dialogs render into the library's overlay host, which is its scope element here.
    await expect.element(app.getByRole("dialog").first()).toBeInTheDocument();
    await app.getByRole("textbox", { name: "To", exact: true }).fill("bob@example.com");
    await app.getByRole("textbox", { name: "Subject", exact: true }).fill("Hello Bob");
    await app.getByRole("textbox", { name: "Message", exact: true }).fill("See you soon.");
    await app
      .getByRole("button", { name: /^(Send ?)+$/ })
      .last()
      .click();
    await expect.poll(() => messageAbout("Hello Bob")?.mailbox).toBe("sent");
    await expect
      .poll(() => document.querySelector(`[data-lib="${lib.id}"] [role="dialog"]`)?.checkVisibility() ?? false)
      .toBe(false);

    await app.getByText("Sent", { exact: true }).first().click();
    await expect.element(app.getByRole("heading", { name: "Sent", level: 1 })).toBeVisible();
    await expect.element(app.getByRole("button", { name: rowNamed("Hello Bob") })).toBeVisible();
    expect(errors).toEqual([]);
  });
});
