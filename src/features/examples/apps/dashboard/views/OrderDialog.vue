<script setup lang="ts">
import { formatDate, formatMoney, ORDER_STATUS_LABELS, ORDER_STATUS_TONES, type Order } from "../model";
import { useKit } from "../../../../../shared/useKit";

/** The order to show, or null for none (closed). */
defineProps<{ order: Order | null }>();
const emit = defineEmits<{ close: [] }>();

const { Button, Dialog, Tag } = useKit();

const onOpen = (open: boolean) => {
  if (!open) emit("close");
};
</script>

<template>
  <Dialog :open="order !== null" :title="order ? `Order ${order.id}` : ''" @update:open="onOpen">
    <div v-if="order" class="detail">
      <dl class="facts">
        <dt>Status</dt>
        <dd>
          <Tag :tone="ORDER_STATUS_TONES[order.status]">{{ ORDER_STATUS_LABELS[order.status] }}</Tag>
        </dd>
        <dt>Customer</dt>
        <dd>{{ order.customer }}</dd>
        <dt>Email</dt>
        <dd>{{ order.email }}</dd>
        <dt>Date</dt>
        <dd>{{ formatDate(order.date) }}</dd>
      </dl>
      <table class="items">
        <caption class="visually-hidden">
          Items
        </caption>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th class="number" scope="col">Qty</th>
            <th class="number" scope="col">Price</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in order.items" :key="index">
            <td>{{ item.product }}</td>
            <td class="number">{{ item.quantity }}</td>
            <td class="number">{{ formatMoney(item.price * item.quantity) }}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th colspan="2" scope="row">Total</th>
            <td class="number">{{ formatMoney(order.total) }}</td>
          </tr>
        </tfoot>
      </table>
    </div>
    <template #footer>
      <Button variant="primary" @click="emit('close')">Close</Button>
    </template>
  </Dialog>
</template>

<style scoped>
.detail {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
  min-inline-size: min(24rem, 70vw);
}

.facts {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: center;
  gap: var(--avc-space-2) var(--avc-space-4);
  margin: 0;
}

dt {
  font-size: var(--avc-text-sm);
  opacity: 0.75;
}

dd {
  margin: 0;
}

.items {
  inline-size: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: var(--avc-space-1) 0;
  border-block-end: 1px solid color-mix(in oklab, currentColor 15%, transparent);
  text-align: start;
}

th {
  font-size: var(--avc-text-sm);
  font-weight: var(--avc-weight-regular);
  opacity: 0.75;
}

tfoot th,
tfoot td {
  border-block-end: 0;
  font-weight: var(--avc-weight-semibold);
  opacity: 1;
}

.number {
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.visually-hidden {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
