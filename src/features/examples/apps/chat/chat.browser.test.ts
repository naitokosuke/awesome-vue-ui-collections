/**
 * The chat example, driven the same way in every library's build in a real browser: each kit has to
 * honor the contract in kit.ts for these steps to pass.
 */
import "../../../../shared/styles/tokens.css";
import { describe, expect, test } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";
import { workspaceLibraries, type WorkspaceLibrary } from "../../../../shared/kits";
import { mountForTest } from "../testing";
import { chat, resetChat } from "./state";

async function mount(lib: WorkspaceLibrary) {
  resetChat();
  const { app, errors } = await mountForTest("chat", lib);
  return { app, errors };
}

const channelNamed = (name: string) => chat.channels.find((channel) => channel.name === name);

describe.each(workspaceLibraries)("$id", (lib) => {
  test("switches channel, clears its unread count, and posts a message", async () => {
    const { app, errors } = await mount(lib);
    await expect.element(app.getByRole("heading", { name: "general", level: 1 })).toBeVisible();
    const design = app.getByRole("listitem").filter({ hasText: "design" });
    await expect.element(design.getByText("unread")).toBeInTheDocument();

    await app.getByRole("button", { name: "design", exact: true }).click();
    await expect.element(app.getByRole("heading", { name: "design", level: 1 })).toBeVisible();
    await expect.element(design.getByText("unread")).not.toBeInTheDocument();
    const log = app.getByRole("log", { name: "Messages in #design" });
    await expect.element(log.getByText("Can we review the color tokens tomorrow?")).toBeVisible();

    await app.getByRole("textbox", { name: "Message #design", exact: true }).fill("Tomorrow works");
    await userEvent.keyboard("{Enter}");
    await expect.element(log.getByText("Tomorrow works")).toBeVisible();
    // Someone replies, and the channel shown stays read.
    await expect.element(log.getByText("Sounds good!")).toBeVisible();
    await expect.element(design.getByText("unread")).not.toBeInTheDocument();

    await app.getByRole("textbox", { name: "Message #design", exact: true }).fill("See you then");
    await app.getByRole("button", { name: "Send", exact: true }).click();
    await expect.element(log.getByText("See you then")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("searches the channel's messages", async () => {
    const { app, errors } = await mount(lib);
    const log = app.getByRole("log", { name: "Messages in #general" });
    await app.getByRole("textbox", { name: "Search messages", exact: true }).fill("deploy");
    await expect.element(log.getByText("Deploy", { exact: true })).toBeVisible();
    expect(log.getByText("Deploy", { exact: true }).element().tagName).toBe("MARK");
    await expect.element(log.getByText("Great, I'll start the smoke tests.")).not.toBeInTheDocument();
    await app.getByRole("textbox", { name: "Search messages", exact: true }).fill("nothing like this");
    await expect.element(log.getByText("No messages match")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("creates a private channel through its dialog", async () => {
    const { app, errors } = await mount(lib);
    await app.getByRole("button", { name: "New channel", exact: true }).click();
    // Dialogs render into the library's overlay host, which is its scope element here.
    await expect.element(app.getByRole("dialog").first()).toBeInTheDocument();
    await app.getByRole("textbox", { name: "Channel name", exact: true }).fill("Launch Plan");
    await app.getByRole("textbox", { name: "Topic", exact: true }).fill("Dates and owners");
    // A DOM click: a styled checkbox often covers its native control, which a pointer click would miss,
    // and a dialog still opening can move focus (Bootstrap's focuses itself), losing a keypress.
    const isPrivate = app.getByRole("checkbox", { name: "Private", exact: true });
    (isPrivate.element() as HTMLElement).click();
    await expect.element(isPrivate).toBeChecked();
    await app.getByRole("button", { name: "Create", exact: true }).last().click();

    await expect.poll(() => channelNamed("launch-plan")).toMatchObject({ topic: "Dates and owners", private: true });
    await expect.element(app.getByRole("heading", { name: "launch-plan", level: 1 })).toBeVisible();
    await expect.element(app.getByText("1 member", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("lists the channel's members", async () => {
    const { app, errors } = await mount(lib);
    await expect.element(app.getByText("5 members", { exact: true })).toBeVisible();
    await app.getByRole("button", { name: "Members", exact: true }).click();
    const dialog = app.getByRole("dialog").first();
    await expect.element(dialog.getByText("Ben Carter")).toBeInTheDocument();
    await expect.element(dialog.getByText("Away")).toBeInTheDocument();
    await app.getByRole("button", { name: "Done", exact: true }).last().click();
    await expect
      .poll(() => document.querySelector(`[data-lib="${lib.id}"] [role="dialog"]`)?.checkVisibility() ?? false)
      .toBe(false);
    expect(errors).toEqual([]);
  });
});
