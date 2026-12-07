<script setup lang="ts">
import { computed, reactive, watch } from "vue";
import { canPlaceOrder, cartItems, type Checkout, earliestDelivery, formatPrice, PRODUCTS, totals } from "../model";
import { placeOrder, shop } from "../state";
import { useKit } from "../../../../../shared/useKit";

const props = defineProps<{ open: boolean }>();
const emit = defineEmits<{ close: []; placed: [] }>();

const { Button, Checkbox, DateInput, Dialog, Textarea, TextInput } = useKit();

const form = reactive<Checkout>({ name: "", address: "", delivery: "", terms: false });

// Each checkout starts on the earliest delivery day, with the terms to agree to again.
watch(
  () => props.open,
  (open) => {
    if (!open) return;
    form.delivery = earliestDelivery(new Date());
    form.terms = false;
  },
  { immediate: true },
);

const total = computed(() => totals(cartItems(shop.cart, PRODUCTS)).total);
const ready = computed(() => canPlaceOrder(form, new Date()));

function place() {
  if (!ready.value) return;
  placeOrder(form);
  emit("placed");
}

const onOpen = (open: boolean) => {
  if (!open) emit("close");
};
</script>

<template>
  <Dialog :open title="Checkout" @update:open="onOpen">
    <div class="form">
      <span class="label">Name</span>
      <TextInput v-model="form.name" aria-label="Full name" placeholder="Full name" />
      <span class="label">Address</span>
      <Textarea v-model="form.address" aria-label="Shipping address" placeholder="Street, city, postal code" />
      <span class="label">Delivery</span>
      <DateInput v-model="form.delivery" aria-label="Delivery date" />
      <span class="label">Total</span>
      <strong class="total">{{ formatPrice(total) }}</strong>
      <span class="check">
        <Checkbox v-model="form.terms" aria-label="I agree to the terms of sale" />
      </span>
      <span aria-hidden="true">I agree to the terms of sale</span>
    </div>
    <template #footer>
      <Button @click="emit('close')">Cancel</Button>
      <Button variant="primary" :disabled="!ready" @click="place">Place order</Button>
    </template>
  </Dialog>
</template>

<style scoped>
/* Labels are visual only: each field is named by its aria-label (the kit contract). */
.form {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: center;
  gap: var(--avc-space-3) var(--avc-space-4);
  min-inline-size: min(26rem, 70vw);
}

.label {
  font-size: var(--avc-text-sm);
  opacity: 0.75;
}

.total {
  font-variant-numeric: tabular-nums;
}

.check {
  display: flex;
  justify-content: end;
}
</style>
