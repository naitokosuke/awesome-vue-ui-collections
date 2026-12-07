<!--
  A small online shop: a catalog, a cart and a checkout. Written once against the kit contract
  (kit.ts); every library's page renders this same component with its own primitives.
-->
<script setup lang="ts">
import { computed, ref } from "vue";
import { cartItems, itemCount, PRODUCTS } from "./model";
import { resetShop, shop } from "./state";
import { useKit } from "../../../../shared/useKit";
import CartView from "./views/CartView.vue";
import CatalogView from "./views/CatalogView.vue";
import CheckoutDialog from "./views/CheckoutDialog.vue";

defineProps<{ libName: string }>();

const { Button, Tabs } = useKit();

const tab = ref("catalog");
const checkingOut = ref(false);

const count = computed(() => itemCount(cartItems(shop.cart, PRODUCTS)));
const tabs = computed(() => [
  { value: "catalog", label: "Catalog" },
  { value: "cart", label: `Cart (${count.value})` },
]);

function reset() {
  resetShop();
  tab.value = "catalog";
}

function ordered() {
  checkingOut.value = false;
  tab.value = "cart";
}
</script>

<template>
  <div class="shop">
    <header class="header">
      <p class="brand">
        <span aria-hidden="true" class="logo">{{ libName.charAt(0) }}</span>
        {{ libName }} store
      </p>
      <Button variant="ghost" @click="reset">Reset shop</Button>
    </header>

    <main class="page">
      <h1 class="title">Shop</h1>
      <Tabs v-model="tab" :items="tabs" aria-label="Shop sections" />
      <CatalogView v-if="tab === 'catalog'" />
      <CartView v-else @checkout="checkingOut = true" @continue="tab = 'catalog'" />
    </main>

    <CheckoutDialog :open="checkingOut" @close="checkingOut = false" @placed="ordered" />
  </div>
</template>

<style scoped>
/* Shell tokens (--avc-*, ../tokens.css) for the page around the primitives; the primitives bring
   the library's own look. The font is the library's, inherited from its scope. */

.shop {
  display: flex;
  flex-direction: column;
  /* Fills the window under the page's chrome (the examples app sets its size; none in tests). */
  min-block-size: calc(100dvh - var(--avc-chrome-size, 0px));
  background: var(--avc-color-surface);
  color: var(--avc-color-text);
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--avc-space-3);
  padding: var(--avc-space-3) clamp(var(--avc-space-4), 5vw, 4rem);
  border-block-end: 1px solid var(--avc-color-border);
  background: var(--avc-color-subtle);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  margin: 0;
  font-weight: var(--avc-weight-semibold);
}

.logo {
  display: grid;
  place-items: center;
  inline-size: 1.5rem;
  block-size: 1.5rem;
  border-radius: var(--avc-radius-sm);
  background: var(--avc-color-text);
  color: var(--avc-color-bg);
  font-size: var(--avc-text-sm);
}

.page {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
  inline-size: 100%;
  max-inline-size: 72rem;
  margin-inline: auto;
  padding: var(--avc-space-6) clamp(var(--avc-space-4), 5vw, 4rem);
}

.title {
  margin: 0;
  font-size: 2rem;
  line-height: var(--avc-leading-tight);
}
</style>
