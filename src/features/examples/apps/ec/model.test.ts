import { describe, expect, test } from "vite-plus/test";
import {
  addToCart,
  browse,
  canPlaceOrder,
  cartItems,
  earliestDelivery,
  formatPrice,
  freeShippingProgress,
  itemCount,
  parseShop,
  PRODUCTS,
  removeFromCart,
  setQuantity,
  totals,
} from "./model";

const ids = (products: { id: string }[]) => products.map((product) => product.id);

describe("browse", () => {
  test("searches the name case-insensitively, within a category", () => {
    expect(ids(browse(PRODUCTS, { query: "MUG", category: "all", sort: "featured" }))).toEqual(["p2"]);
    expect(ids(browse(PRODUCTS, { query: " ", category: "kitchen", sort: "featured" }))).toEqual(["p2", "p5"]);
    expect(browse(PRODUCTS, { query: "mug", category: "home", sort: "featured" })).toEqual([]);
  });

  test("sorts by price or name, featured keeping the catalog's order", () => {
    const all = { query: "", category: "all" } as const;
    expect(ids(browse(PRODUCTS, { ...all, sort: "featured" }))).toEqual(ids([...PRODUCTS]));
    expect(browse(PRODUCTS, { ...all, sort: "price-asc" }).map((p) => p.price)).toEqual(
      PRODUCTS.map((p) => p.price).sort((a, b) => a - b),
    );
    expect(browse(PRODUCTS, { ...all, sort: "price-desc" })[0]!.name).toBe("Linen throw");
    expect(browse(PRODUCTS, { ...all, sort: "name" })[0]!.name).toBe("Brass pen");
  });
});

describe("cart", () => {
  test("adding a product again adds to its line", () => {
    const cart = addToCart(addToCart(addToCart([], "p1"), "p2"), "p1", 2);
    expect(cart).toEqual([
      { productId: "p1", quantity: 3 },
      { productId: "p2", quantity: 1 },
    ]);
  });

  test("setQuantity caps the quantity and removes the line at 0", () => {
    const cart = [{ productId: "p1", quantity: 1 }];
    expect(setQuantity(cart, "p1", 500)).toEqual([{ productId: "p1", quantity: 99 }]);
    expect(setQuantity(cart, "p1", 0)).toEqual([]);
    expect(removeFromCart(cart, "p1")).toEqual([]);
    expect(cart).toEqual([{ productId: "p1", quantity: 1 }]);
  });

  test("cartItems prices each line and drops unknown products", () => {
    const items = cartItems(
      [
        { productId: "p2", quantity: 2 },
        { productId: "gone", quantity: 1 },
      ],
      PRODUCTS,
    );
    expect(items.map((item) => [item.product.id, item.total])).toEqual([["p2", 3600]]);
    expect(itemCount(items)).toBe(2);
  });

  test("shipping is free from the threshold and for an empty cart", () => {
    expect(totals([])).toEqual({ subtotal: 0, shipping: 0, total: 0 });
    const small = cartItems([{ productId: "p2", quantity: 1 }], PRODUCTS);
    expect(totals(small)).toEqual({ subtotal: 1800, shipping: 500, total: 2300 });
    const big = cartItems([{ productId: "p3", quantity: 1 }], PRODUCTS);
    expect(totals(big)).toEqual({ subtotal: 6800, shipping: 0, total: 6800 });
    expect(freeShippingProgress(1800)).toBe(36);
    expect(freeShippingProgress(6800)).toBe(100);
  });
});

test("formatPrice shows dollars from cents", () => {
  expect(formatPrice(1800)).toBe("$18.00");
  expect(formatPrice(123456)).toBe("$1,234.56");
});

test("canPlaceOrder needs every field, an allowed delivery day and the terms", () => {
  const today = new Date(2026, 11, 30);
  expect(earliestDelivery(today)).toBe("2027-01-01");
  const form = { name: "Ada", address: "1 Main St", delivery: "2027-01-01", terms: true };
  expect(canPlaceOrder(form, today)).toBe(true);
  expect(canPlaceOrder({ ...form, name: " " }, today)).toBe(false);
  expect(canPlaceOrder({ ...form, address: "" }, today)).toBe(false);
  expect(canPlaceOrder({ ...form, delivery: "2026-12-31" }, today)).toBe(false);
  expect(canPlaceOrder({ ...form, delivery: "" }, today)).toBe(false);
  expect(canPlaceOrder({ ...form, terms: false }, today)).toBe(false);
});

test("parseShop keeps well-formed lines and orders", () => {
  expect(parseShop(null)).toBeNull();
  expect(parseShop({ cart: "nope" })).toBeNull();
  const order = { number: "AB12", name: "Ada", address: "1 Main St", delivery: "2027-01-01", items: 2, total: 3600 };
  expect(
    parseShop({
      cart: [{ productId: "p1", quantity: 2 }, { productId: "p2", quantity: 0 }, { productId: 3 }, null],
      order,
    }),
  ).toEqual({ cart: [{ productId: "p1", quantity: 2 }], order });
  expect(parseShop({ cart: [], order: { number: 1 } })).toEqual({ cart: [], order: null });
});
