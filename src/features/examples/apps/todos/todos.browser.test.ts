/**
 * The todos example, driven the same way in every library's build in a real browser: each kit has to
 * honor the contract in kit.ts (accessible names on the native controls, v-model events, a dialog
 * with role="dialog") for these steps to pass.
 */
import "../../../../shared/styles/tokens.css";
import { describe, expect, test } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";
import { workspaceLibraries, type WorkspaceLibrary } from "../../../../shared/kits";
import { mountForTest } from "../testing";
import { resetTasks, tasks } from "./state";

async function mount(lib: WorkspaceLibrary) {
  resetTasks();
  const { app, errors } = await mountForTest("todos", lib);
  return { workspace: app, errors };
}

const taskNamed = (title: string) => tasks.find((task) => task.title === title);

describe.each(workspaceLibraries)("$id", (lib) => {
  test("renders the database, adds and checks off a task", async () => {
    const { workspace, errors } = await mount(lib);
    await expect.element(workspace.getByRole("heading", { name: "Tasks", level: 1 })).toBeVisible();
    await expect.element(workspace.getByRole("button", { name: "Sketch the database schema" })).toBeVisible();

    await workspace.getByRole("textbox", { name: "New task", exact: true }).fill("Write tests");
    await userEvent.keyboard("{Enter}");
    await expect.poll(() => taskNamed("Write tests")).toBeTruthy();
    await expect.element(workspace.getByRole("button", { name: "Write tests" })).toBeVisible();

    // By keyboard: a styled checkbox often covers its native control, which a pointer click would miss.
    (workspace.getByRole("checkbox", { name: "Done: Write tests", exact: true }).element() as HTMLElement).focus();
    await userEvent.keyboard(" ");
    await expect.poll(() => taskNamed("Write tests")?.status).toBe("done");
    (workspace.getByRole("checkbox", { name: "Done: Write tests", exact: true }).element() as HTMLElement).focus();
    await userEvent.keyboard(" ");
    await expect.poll(() => taskNamed("Write tests")?.status).toBe("todo");

    expect(errors).toEqual([]);
  });

  test("switches between the views", async () => {
    const { workspace, errors } = await mount(lib);
    const views = [
      ["Board", workspace.getByRole("region", { name: "In progress" })],
      ["List", workspace.getByRole("listitem").filter({ hasText: "Plan the launch" })],
      ["Calendar", workspace.getByText("No due date")],
      ["Table", workspace.getByRole("columnheader", { name: "Priority" })],
    ] as const;
    for (const [label, shown] of views) {
      await workspace.getByText(label, { exact: true }).first().click();
      await expect.element(shown, { timeout: 5000 }).toBeVisible();
    }
    expect(errors).toEqual([]);
  });

  test("edits a task in its dialog", async () => {
    const { workspace, errors } = await mount(lib);
    await workspace.getByRole("button", { name: "Sketch the database schema" }).click();
    // Dialogs render into the library's overlay host, which is its scope element here.
    await expect.element(workspace.getByRole("dialog").first()).toBeInTheDocument();
    const title = workspace.getByRole("textbox", { name: "Title", exact: true });
    await expect.element(title).toHaveValue("Sketch the database schema");
    await title.fill("Sketch the schema");
    await expect.poll(() => taskNamed("Sketch the schema")).toBeTruthy();
    await workspace.getByRole("button", { name: "Close", exact: true }).last().click();
    await expect
      .poll(() => document.querySelector(`[data-lib="${lib.id}"] [role="dialog"]`)?.checkVisibility() ?? false)
      .toBe(false);
    expect(errors).toEqual([]);
  });
});
