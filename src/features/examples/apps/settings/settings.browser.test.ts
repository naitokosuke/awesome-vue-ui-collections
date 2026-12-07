/**
 * The settings example, driven the same way in every library's build in a real browser: each kit has
 * to honor the contract in kit.ts for these steps to pass.
 */
import "../../../../shared/styles/tokens.css";
import { describe, expect, test } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";
import { workspaceLibraries, type WorkspaceLibrary } from "../../../../shared/kits";
import { mountForTest } from "../testing";
import { draft, resetSettings, saved, sessions } from "./state";

async function mount(lib: WorkspaceLibrary) {
  resetSettings();
  return mountForTest("settings", lib);
}

/** By keyboard: a styled checkbox often covers its native control, which a pointer click would miss. */
async function toggle(checkbox: { element: () => Element }) {
  (checkbox.element() as HTMLElement).focus();
  await userEvent.keyboard(" ");
}

describe.each(workspaceLibraries)("$id", (lib) => {
  test("edits the profile, refuses an invalid email, saves and discards", async () => {
    const { app, errors } = await mount(lib);
    await expect.element(app.getByRole("heading", { name: "Settings", level: 1 })).toBeVisible();

    const name = app.getByRole("textbox", { name: "Name", exact: true });
    await expect.element(name).toHaveValue("Ada Lovelace");
    await name.fill("Grace Hopper");
    await expect.element(app.getByRole("region", { name: "Unsaved changes" })).toBeVisible();

    const email = app.getByRole("textbox", { name: "Email", exact: true });
    await email.fill("grace@");
    await expect.element(app.getByText("Enter a valid email")).toBeVisible();
    await expect.element(app.getByRole("button", { name: "Save", exact: true })).toBeDisabled();

    await email.fill("grace@example.com");
    await expect.element(app.getByText("Enter a valid email")).not.toBeInTheDocument();
    await app.getByRole("button", { name: "Save", exact: true }).click();
    await expect.poll(() => saved.profile.name).toBe("Grace Hopper");
    await expect.poll(() => saved.profile.email).toBe("grace@example.com");
    await expect.element(app.getByRole("status").filter({ hasText: "Changes saved" })).toBeVisible();
    await expect.element(app.getByRole("region", { name: "Unsaved changes" })).not.toBeInTheDocument();

    await name.fill("Someone else");
    await app.getByRole("button", { name: "Discard", exact: true }).click();
    await expect.element(name).toHaveValue("Grace Hopper");

    expect(errors).toEqual([]);
  });

  test("switches sections, toggles a notification and signs out a session", async () => {
    const { app, errors } = await mount(lib);

    await app.getByText("Notifications", { exact: true }).first().click();
    const push = app.getByRole("checkbox", { name: "Push: Mentions", exact: true });
    await expect.element(push).toBeInTheDocument();
    await toggle(push);
    await expect.poll(() => draft.notifications["mentions:push"]).toBe(false);
    await app.getByRole("button", { name: "Save", exact: true }).click();
    await expect.poll(() => saved.notifications["mentions:push"]).toBe(false);

    await app.getByText("Security", { exact: true }).first().click();
    await expect.element(app.getByRole("heading", { name: "Sessions" })).toBeVisible();
    await app.getByRole("button", { name: "Sign out Safari on iPhone" }).click();
    await expect.poll(() => sessions.map((session) => session.id)).toEqual(["s1", "s3"]);

    await app.getByText("Billing", { exact: true }).first().click();
    await app.getByRole("button", { name: "Switch to Team" }).click();
    await expect.poll(() => draft.plan).toBe("team");

    expect(errors).toEqual([]);
  });

  test("rates the new password and changes it once it's strong and confirmed", async () => {
    const { app, errors } = await mount(lib);
    await app.getByText("Security", { exact: true }).first().click();

    await app.getByRole("textbox", { name: "Current password", exact: true }).fill("old");
    await app.getByRole("textbox", { name: "New password", exact: true }).fill("short");
    await expect.element(app.getByText("Weak", { exact: true })).toBeVisible();
    const change = app.getByRole("button", { name: "Change password" });
    await expect.element(change).toBeDisabled();

    await app.getByRole("textbox", { name: "New password", exact: true }).fill("Correct-Horse-42");
    await expect.element(app.getByText("Strong", { exact: true })).toBeVisible();
    await app.getByRole("textbox", { name: "Confirm password", exact: true }).fill("Correct-Horse-42");
    await change.click();
    await expect.element(app.getByRole("status").filter({ hasText: "Password changed" })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("deletes the account only once its name is typed", async () => {
    const { app, errors } = await mount(lib);
    await app.getByRole("textbox", { name: "Name", exact: true }).fill("Grace Hopper");
    await app.getByRole("button", { name: "Save", exact: true }).click();
    await expect.poll(() => saved.profile.name).toBe("Grace Hopper");

    await app.getByRole("button", { name: "Delete account" }).click();
    await expect.element(app.getByRole("dialog").first()).toBeInTheDocument();
    // The dialog's button comes after the page's in the document.
    const confirm = app.getByRole("button", { name: "Delete account" }).last();
    await expect.element(confirm).toBeDisabled();
    const typed = app.getByRole("textbox", { name: "Account name", exact: true });
    await typed.fill("Grace");
    await expect.element(confirm).toBeDisabled();
    await typed.fill("Grace Hopper");
    await expect.element(confirm).toBeEnabled();
    await confirm.click();
    await expect.poll(() => saved.profile.name).toBe("Ada Lovelace");
    await expect
      .poll(() => document.querySelector(`[data-lib="${lib.id}"] [role="dialog"]`)?.checkVisibility() ?? false)
      .toBe(false);

    expect(errors).toEqual([]);
  });
});
