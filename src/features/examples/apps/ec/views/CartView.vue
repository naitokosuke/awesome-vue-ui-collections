<script setup lang="ts">
import { computed } from "vue";
import { cartItems, formatPrice, FREE_SHIPPING_FROM, freeShippingProgress, PRODUCTS, totals } from "../model";
import { dismissOrder, removeFromCart, setQuantity, shop } from "../state";
import { useKit } from "../../../../../shared/useKit";

const emit = defineEmits<{ checkout: []; continue: [] }>();

const { Button, Card, Progress } = useKit();

const items = computed(() => cartItems(shop.cart, PRODUCTS));
const sums = computed(() => totals(items.value));
const toFreeShipping = computed(() => FREE_SHIPPING_FROM - sums.value.subtotal);

function keepShopping() {
  dismissOrder();
  emit("continue");
}
</script>

<template>
  <section v-if="shop.order" aria-labelledby="ec-confirmed" class="confirmed">
    <p aria-hidden="true" class="confirmed-icon">✅</p>
    <h2 id="ec-confirmed" class="heading">Order confirmed</h2>
    <dl class="order">
      <dt>Order</dt>
      <dd>#{{ shop.order.number }}</dd>
      <dt>Ship to</dt>
      <dd class="address">{{ shop.order.name }}<br />{{ shop.order.address }}</dd>
      <dt>Delivery</dt>
      <dd>
        <time :datetime="shop.order.delivery">{{ shop.order.delivery }}</time>
      </dd>
      <dt>Total</dt>
      <dd>{{ formatPrice(shop.order.total) }} ({{ shop.order.items }} items)</dd>
    </dl>
    <Button variant="primary" @click="keepShopping">Continue shopping</Button>
  </section>

  <section v-else-if="items.length === 0" aria-label="Cart" class="empty">
    <p>Your cart is empty.</p>
    <Button @click="emit('continue')">Browse the catalog</Button>
  </section>

  <section v-else aria-label="Cart" class="cart">
    <ul class="lines">
      <li v-for="item in items" :key="item.product.id" class="line">
        <span aria-hidden="true" class="thumb">{{ item.product.emoji }}</span>
        <span class="line-name">
          <span class="product">{{ item.product.name }}</span>
          <span class="unit">{{ formatPrice(item.product.price) }} each</span>
        </span>
        <span class="stepper">
          <Button
            variant="secondary"
            :aria-label="`Decrease ${item.product.name}`"
            @click="setQuantity(item.product.id, item.quantity - 1)"
          >
            −
          </Button>
          <output class="quantity" :aria-label="`Quantity of ${item.product.name}`">{{ item.quantity }}</output>
          <Button
            variant="secondary"
            :aria-label="`Increase ${item.product.name}`"
            @click="setQuantity(item.product.id, item.quantity + 1)"
          >
            +
          </Button>
        </span>
        <span class="line-total">{{ formatPrice(item.total) }}</span>
        <Button variant="ghost" :aria-label="`Remove ${item.product.name}`" @click="removeFromCart(item.product.id)">
          Remove
        </Button>
      </li>
    </ul>

    <Card>
      <div class="summary">
        <h2 class="heading">Summary</h2>
        <p class="shipping-note">
          <template v-if="toFreeShipping > 0">{{ formatPrice(toFreeShipping) }} more for free shipping</template>
          <template v-else>Free shipping</template>
        </p>
        <Progress :value="freeShippingProgress(sums.subtotal)" aria-label="Free shipping" />
        <dl class="sums">
          <dt>Subtotal</dt>
          <dd>{{ formatPrice(sums.subtotal) }}</dd>
          <dt>Shipping</dt>
          <dd>{{ sums.shipping ? formatPrice(sums.shipping) : "Free" }}</dd>
          <dt class="total">Total</dt>
          <dd class="total">{{ formatPrice(sums.total) }}</dd>
        </dl>
        <Button variant="primary" @click="emit('checkout')">Checkout</Button>
      </div>
    </Card>
  </section>
</template>

<style scoped>
.cart {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 20rem;
  align-items: start;
  gap: var(--avc-space-6);
}

.lines {
  margin: 0;
  padding: 0;
  list-style: none;
}

.line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-3);
  padding: var(--avc-space-3) 0;
  border-block-end: 1px solid var(--avc-color-border);
}

.thumb {
  display: grid;
  place-items: center;
  inline-size: 3rem;
  block-size: 3rem;
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-subtle);
  font-size: 1.5rem;
}

.line-name {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-inline-size: 8rem;
}

.product {
  font-weight: var(--avc-weight-semibold);
}

.unit,
.shipping-note {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.stepper {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
}

.quantity {
  min-inline-size: 2ch;
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.line-total {
  min-inline-size: 5rem;
  font-weight: var(--avc-weight-semibold);
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.summary {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-3);
}

.heading {
  margin: 0;
  font-size: var(--avc-text-lg);
}

.shipping-note {
  margin: 0;
}

.sums,
.order {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  gap: var(--avc-space-2) var(--avc-space-4);
  margin: 0;

  & dd {
    margin: 0;
    text-align: end;
    font-variant-numeric: tabular-nums;
  }
}

.total {
  padding-block-start: var(--avc-space-2);
  border-block-start: 1px solid var(--avc-color-border);
  font-weight: var(--avc-weight-semibold);
}

.empty,
.confirmed {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--avc-space-4);
  padding: var(--avc-space-6);
  color: var(--avc-color-text-muted);

  & p {
    margin: 0;
  }
}

.confirmed {
  color: inherit;

  & .order {
    min-inline-size: min(22rem, 100%);
  }
}

.confirmed-icon {
  font-size: 2.5rem;
  line-height: 1;
}

.address {
  white-space: pre-line;
}

@media (width < 48rem) {
  .cart {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
