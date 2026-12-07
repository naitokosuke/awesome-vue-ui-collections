/** The shop's data: a catalog, a cart and an order, as plain data and pure functions (no Vue, no storage). */
import type { KitOption, Tone } from "../../../../libs/kit";

export const CATEGORIES = ["bags", "kitchen", "home", "stationery"] as const;
export type Category = (typeof CATEGORIES)[number];
export const CATEGORY_LABELS: Record<Category, string> = {
  bags: "Bags",
  kitchen: "Kitchen",
  home: "Home",
  stationery: "Stationery",
};
export const CATEGORY_OPTIONS: KitOption[] = [
  { value: "all", label: "All categories" },
  ...CATEGORIES.map((value) => ({ value, label: CATEGORY_LABELS[value] })),
];

export const SORTS = ["featured", "price-asc", "price-desc", "name"] as const;
export type Sort = (typeof SORTS)[number];
export const SORT_OPTIONS: KitOption[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name" },
];

export interface Product {
  id: string;
  name: string;
  category: Category;
  /** In cents. */
  price: number;
  emoji: string;
  badge?: { label: string; tone: Tone };
}

/** The catalog, in featured order. */
export const PRODUCTS: readonly Product[] = [
  { id: "p1", name: "Canvas tote", category: "bags", price: 2400, emoji: "👜", badge: { label: "New", tone: "blue" } },
  {
    id: "p2",
    name: "Ceramic mug",
    category: "kitchen",
    price: 1800,
    emoji: "☕",
    badge: { label: "Sale", tone: "red" },
  },
  { id: "p3", name: "Linen throw", category: "home", price: 6800, emoji: "🧺" },
  { id: "p4", name: "Dot grid notebook", category: "stationery", price: 1400, emoji: "📓" },
  { id: "p5", name: "Pour-over kettle", category: "kitchen", price: 5400, emoji: "🫖" },
  {
    id: "p6",
    name: "Soy candle",
    category: "home",
    price: 2200,
    emoji: "🕯️",
    badge: { label: "Popular", tone: "green" },
  },
  { id: "p7", name: "Leather card holder", category: "bags", price: 3200, emoji: "👛" },
  {
    id: "p8",
    name: "Brass pen",
    category: "stationery",
    price: 3600,
    emoji: "🖋️",
    badge: { label: "Low stock", tone: "orange" },
  },
];

export const FREE_SHIPPING_FROM = 5000;
export const SHIPPING_FEE = 500;
export const MAX_QUANTITY = 99;

const price = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const formatPrice = (cents: number) => price.format(cents / 100);

export interface CatalogQuery {
  /** Case-insensitive, on the name. */
  query: string;
  category: Category | "all";
  sort: Sort;
}

/** The products matching `query`'s search and category, in its sort order. */
export function browse(products: readonly Product[], { query, category, sort }: CatalogQuery): Product[] {
  const needle = query.trim().toLowerCase();
  const found = products.filter(
    (product) => (category === "all" || product.category === category) && product.name.toLowerCase().includes(needle),
  );
  if (sort === "price-asc") return found.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return found.sort((a, b) => b.price - a.price);
  if (sort === "name") return found.sort((a, b) => a.name.localeCompare(b.name));
  return found;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

/** The cart with `quantity` more of a product, added as a new line at the end if it isn't in it yet. */
export function addToCart(cart: readonly CartLine[], productId: string, quantity = 1): CartLine[] {
  const line = cart.find((line) => line.productId === productId);
  if (!line) return [...cart, { productId, quantity: Math.min(quantity, MAX_QUANTITY) }];
  return setQuantity(cart, productId, line.quantity + quantity);
}

/** The cart with a line's quantity set, capped at MAX_QUANTITY; 0 or less removes the line. */
export function setQuantity(cart: readonly CartLine[], productId: string, quantity: number): CartLine[] {
  if (quantity <= 0) return removeFromCart(cart, productId);
  return cart.map((line) =>
    line.productId === productId ? { productId, quantity: Math.min(quantity, MAX_QUANTITY) } : line,
  );
}

export const removeFromCart = (cart: readonly CartLine[], productId: string): CartLine[] =>
  cart.filter((line) => line.productId !== productId);

export interface CartItem {
  product: Product;
  quantity: number;
  /** In cents. */
  total: number;
}

/** The cart's lines with their products; a line whose product is gone is left out. */
export function cartItems(cart: readonly CartLine[], products: readonly Product[]): CartItem[] {
  return cart.flatMap(({ productId, quantity }) => {
    const product = products.find((product) => product.id === productId);
    return product ? [{ product, quantity, total: product.price * quantity }] : [];
  });
}

export const itemCount = (items: readonly CartItem[]) => items.reduce((sum, item) => sum + item.quantity, 0);

export interface Totals {
  subtotal: number;
  shipping: number;
  total: number;
}

/** Shipping is free from FREE_SHIPPING_FROM, and nothing for an empty cart. */
export function totals(items: readonly CartItem[]): Totals {
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: subtotal + shipping };
}

/** How close `subtotal` is to free shipping, 0–100, rounded down. */
export const freeShippingProgress = (subtotal: number) =>
  Math.min(100, Math.floor((subtotal / FREE_SHIPPING_FROM) * 100));

/** `YYYY-MM-DD` of a local date. */
export function isoDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The first day an order placed `today` can be delivered: two days on. */
export function earliestDelivery(today: Date): string {
  const day = new Date(today);
  day.setDate(day.getDate() + 2);
  return isoDate(day);
}

export interface Checkout {
  name: string;
  address: string;
  /** `YYYY-MM-DD`, or "" for none. */
  delivery: string;
  terms: boolean;
}

/** Whether `checkout` can be placed `today`: every field filled, a delivery date no earlier than allowed, terms agreed. */
export function canPlaceOrder({ name, address, delivery, terms }: Checkout, today: Date): boolean {
  return name.trim() !== "" && address.trim() !== "" && delivery >= earliestDelivery(today) && terms;
}

export interface Order {
  number: string;
  name: string;
  address: string;
  delivery: string;
  items: number;
  /** In cents. */
  total: number;
}

export interface Shop {
  cart: CartLine[];
  /** The last order placed, shown until the shopper goes back to the catalog. */
  order: Order | null;
}

/** A saved shop; malformed cart lines are dropped, a malformed order is none. Null when it isn't a shop at all. */
export function parseShop(saved: unknown): Shop | null {
  if (typeof saved !== "object" || saved === null) return null;
  const { cart, order } = saved as Record<string, unknown>;
  if (!Array.isArray(cart)) return null;
  const lines = cart.flatMap((item): CartLine[] => {
    if (typeof item !== "object" || item === null) return [];
    const { productId, quantity } = item as Record<string, unknown>;
    if (typeof productId !== "string" || !Number.isInteger(quantity)) return [];
    const count = quantity as number;
    return count > 0 && count <= MAX_QUANTITY ? [{ productId, quantity: count }] : [];
  });
  return { cart: lines, order: parseOrder(order) };
}

function parseOrder(saved: unknown): Order | null {
  if (typeof saved !== "object" || saved === null) return null;
  const { number, name, address, delivery, items, total } = saved as Record<string, unknown>;
  const strings = [number, name, address, delivery].every((value) => typeof value === "string");
  if (!strings || !Number.isInteger(items) || !Number.isInteger(total)) return null;
  return { number, name, address, delivery, items, total } as Order;
}
