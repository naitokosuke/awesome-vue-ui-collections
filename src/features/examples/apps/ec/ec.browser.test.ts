/**
 * The shop, driven the same way in every library's build in a real browser: each kit has to honor the
 * contract in kit.ts (accessible names on the native controls, v-model events, a dialog with
 * role="dialog") for these steps to pass.
 */
import "../../../../shared/styles/tokens.css";
import { describe, expect, test } from "vite-plus/test";
import { userEvent } from "vite-plus/test/browser";
import { workspaceLibraries } from "../../../../shared/kits";
import { mountForTest } from "../testing";
import { resetShop, shop } from "./state";

const quantityOf = (productId: string) => shop.cart.find((line) => line.productId === productId)?.quantity ?? 0;

describe.each(workspaceLibraries)("$id", (lib) => {
  test("searches, fills the cart and places an order", async () => {
    resetShop();
    const { app, errors } = await mountForTest("ec", lib);
    await expect.element(app.getByRole("heading", { name: "Shop", level: 1 })).toBeVisible();

    const search = app.getByRole("textbox", { name: "Search products", exact: true });
    await search.fill("mug");
    await expect.element(app.getByRole("heading", { name: "Canvas tote" })).not.toBeInTheDocument();
    await app.getByRole("button", { name: "Add Ceramic mug to cart" }).click();
    await expect.poll(() => quantityOf("p2")).toBe(1);
    await search.fill("");
    await app.getByRole("button", { name: "Add Canvas tote to cart" }).click();
    await expect.poll(() => quantityOf("p1")).toBe(1);

    await app.getByText("Cart (2)", { exact: true }).first().click();
    await app.getByRole("button", { name: "Increase Ceramic mug" }).click();
    await expect.poll(() => quantityOf("p2")).toBe(2);
    await expect.element(app.getByText("$60.00", { exact: true }).first()).toBeVisible();
    await app.getByRole("button", { name: "Remove Canvas tote" }).click();
    await expect.poll(() => quantityOf("p1")).toBe(0);

    // A pattern, not the exact name: some primary buttons repeat their label (Inspira UI's hover slide).
    await app.getByRole("button", { name: /Checkout/ }).click();
    // Dialogs render into the library's overlay host, which is its scope element here.
    await expect.element(app.getByRole("dialog").first()).toBeInTheDocument();
    await app.getByRole("textbox", { name: "Full name", exact: true }).fill("Ada Lovelace");
    await app.getByRole("textbox", { name: "Shipping address", exact: true }).fill("1 Main St\nLondon");
    // By keyboard: a styled checkbox often covers its native control, which a pointer click would miss.
    (app.getByRole("checkbox", { name: "I agree to the terms of sale" }).element() as HTMLElement).focus();
    await userEvent.keyboard(" ");
    const placeOrder = app.getByRole("button", { name: /Place order/ });
    await placeOrder.last().click();

    await expect.poll(() => shop.order?.name).toBe("Ada Lovelace");
    expect(shop.order).toMatchObject({ items: 2, total: 4100 });
    expect(shop.cart).toEqual([]);
    await expect.element(app.getByRole("heading", { name: "Order confirmed" })).toBeVisible();
    await expect
      .poll(() => document.querySelector(`[data-lib="${lib.id}"] [role="dialog"]`)?.checkVisibility() ?? false)
      .toBe(false);
    expect(errors).toEqual([]);
  });
});
