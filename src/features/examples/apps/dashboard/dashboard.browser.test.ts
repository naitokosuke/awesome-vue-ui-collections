/**
 * The dashboard example, driven the same way in every library's build in a real browser. Each kit's
 * Select is its library's own widget (a native select, a listbox popup, a bottom picker), so the tests
 * set the period and the status filter through the state they write to, and check the page follows.
 */
import "../../../../shared/styles/tokens.css";
import { describe, expect, test } from "vite-plus/test";
import { workspaceLibraries, type WorkspaceLibrary } from "../../../../shared/kits";
import { mountForTest } from "../testing";
import { formatMoney, isoDate, ordersBetween } from "./model";
import { filters, resetFilters, setPeriod } from "./state";

async function mount(lib: WorkspaceLibrary) {
  resetFilters();
  const { app, errors } = await mountForTest("dashboard", lib);
  return { dashboard: app, errors };
}

const today = () => isoDate(new Date());

describe.each(workspaceLibraries)("$id", (lib) => {
  test("shows the figures for the period", async () => {
    const { dashboard, errors } = await mount(lib);
    await expect.element(dashboard.getByRole("heading", { name: "Dashboard", level: 1 })).toBeVisible();
    await expect.element(dashboard.getByRole("figure", { name: "Revenue" })).toBeVisible();

    const revenue = dashboard.getByRole("region", { name: "Revenue", exact: true });
    const before = revenue.element().querySelector("[data-kpi]")!.textContent;
    setPeriod("7");
    await expect.poll(() => revenue.element().querySelector("[data-kpi]")!.textContent).not.toBe(before);
    expect(dashboard.element().querySelectorAll("rect.bar")).toHaveLength(7);
    expect(filters).toMatchObject({ period: "7", to: today() });
    expect(errors).toEqual([]);
  });

  test("searches and filters the orders, and opens one", async () => {
    const { dashboard, errors } = await mount(lib);
    await dashboard.getByText("Orders", { exact: true }).first().click();
    const search = dashboard.getByRole("textbox", { name: "Search orders", exact: true });
    await expect.element(search).toBeVisible();

    const orders = ordersBetween(filters.from, filters.to, today());
    const order = orders.find((candidate) => candidate.status !== "pending")!;
    await search.fill(order.id);
    await expect.poll(() => filters.query).toBe(order.id);
    await expect.element(dashboard.getByRole("button", { name: order.id, exact: true })).toBeVisible();
    await expect.element(dashboard.getByText("1 order", { exact: true })).toBeVisible();

    filters.status = "pending";
    await expect.element(dashboard.getByText("No orders match.")).toBeVisible();
    filters.status = order.status;
    await dashboard.getByRole("button", { name: order.id, exact: true }).click();

    // Dialogs render into the library's overlay host, which is its scope element here.
    await expect.element(dashboard.getByRole("dialog").first()).toBeInTheDocument();
    await expect.element(dashboard.getByText(order.email).first()).toBeVisible();
    await expect.element(dashboard.getByText(formatMoney(order.total)).last()).toBeVisible();
    await dashboard.getByRole("button", { name: "Close", exact: true }).last().click();
    await expect
      .poll(() => document.querySelector(`[data-lib="${lib.id}"] [role="dialog"]`)?.checkVisibility() ?? false)
      .toBe(false);
    expect(errors).toEqual([]);
  });
});
