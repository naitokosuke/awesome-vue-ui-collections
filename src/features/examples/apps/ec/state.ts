import { nanoid } from "nanoid";
import { reactive, watch } from "vue";
import * as model from "./model";
import { type Checkout, parseShop, PRODUCTS, type Shop } from "./model";

const STORAGE_KEY = "avc-example-ec";

/** The cart and the last order, shared by every library's shop. Saved per viewer; the page works the same without it. */
export const shop = reactive<Shop>(restore() ?? { cart: [], order: null });

watch(shop, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {}
});

function restore(): Shop | null {
  try {
    return parseShop(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"));
  } catch {
    return null;
  }
}

export function addToCart(productId: string) {
  shop.cart = model.addToCart(shop.cart, productId);
  shop.order = null;
}

export function setQuantity(productId: string, quantity: number) {
  shop.cart = model.setQuantity(shop.cart, productId, quantity);
}

export function removeFromCart(productId: string) {
  shop.cart = model.removeFromCart(shop.cart, productId);
}

/** Places the cart as an order and empties it. */
export function placeOrder({ name, address, delivery }: Checkout): model.Order {
  const items = model.cartItems(shop.cart, PRODUCTS);
  const order = {
    number: nanoid(8).toUpperCase(),
    name: name.trim(),
    address: address.trim(),
    delivery,
    items: model.itemCount(items),
    total: model.totals(items).total,
  };
  shop.cart = [];
  shop.order = order;
  return order;
}

export function dismissOrder() {
  shop.order = null;
}

export function resetShop() {
  shop.cart = [];
  shop.order = null;
}
