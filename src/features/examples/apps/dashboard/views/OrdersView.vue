<script setup lang="ts">
import { computed } from "vue";
import {
  filterOrders,
  formatDate,
  formatMoney,
  isoDate,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_OPTIONS,
  ORDER_STATUS_TONES,
  type Order,
  type OrderStatus,
  ordersBetween,
} from "../model";
import { filters } from "../state";
import { useKit } from "../../../../../shared/useKit";

const emit = defineEmits<{ open: [order: Order] }>();

const { TextInput, Select, Tag } = useKit();

/** Rows shown at most; the rest are counted. */
const LIMIT = 50;
const FILTER_OPTIONS = [{ value: "all", label: "All statuses" }, ...ORDER_STATUS_OPTIONS];

const matching = computed(() => filterOrders(ordersBetween(filters.from, filters.to, isoDate(new Date())), filters));
const shown = computed(() => matching.value.slice(0, LIMIT));
const count = computed(() => {
  const total = matching.value.length;
  if (total > LIMIT) return `${LIMIT} of ${total} orders`;
  return total === 1 ? "1 order" : `${total} orders`;
});

const setStatus = (value: string) => (filters.status = value as OrderStatus | "all");
</script>

<template>
  <div class="orders">
    <div class="toolbar">
      <div class="field">
        <TextInput v-model="filters.query" aria-label="Search orders" placeholder="Search" />
      </div>
      <div class="field">
        <Select
          :model-value="filters.status"
          :options="FILTER_OPTIONS"
          aria-label="Filter by status"
          @update:model-value="setStatus"
        />
      </div>
      <p aria-live="polite" class="count">
        {{ count }}
      </p>
    </div>

    <div class="scroller">
      <table class="table">
        <caption class="visually-hidden">
          Recent orders
        </caption>
        <thead>
          <tr>
            <th scope="col">Order</th>
            <th scope="col">Customer</th>
            <th scope="col">Date</th>
            <th scope="col">Status</th>
            <th class="number" scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in shown" :key="order.id">
            <td>
              <button type="button" class="open" @click="emit('open', order)">{{ order.id }}</button>
            </td>
            <td>{{ order.customer }}</td>
            <td>{{ formatDate(order.date) }}</td>
            <td>
              <Tag :tone="ORDER_STATUS_TONES[order.status]">{{ ORDER_STATUS_LABELS[order.status] }}</Tag>
            </td>
            <td class="number">{{ formatMoney(order.total) }}</td>
          </tr>
          <tr v-if="shown.length === 0">
            <td class="empty" colspan="5">No orders match.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.orders {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
}

.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-2);
}

.field {
  inline-size: 13rem;
  max-inline-size: 100%;
}

.count {
  margin: 0 0 0 auto;
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.scroller {
  overflow-x: auto;
}

.table {
  inline-size: 100%;
  min-inline-size: 36rem;
  border-collapse: collapse;
}

th {
  padding: var(--avc-space-2);
  border-block-end: 1px solid var(--avc-color-border);
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
  font-weight: var(--avc-weight-regular);
  text-align: start;
}

td {
  padding: var(--avc-space-2);
  border-block-end: 1px solid var(--avc-color-border);
  vertical-align: middle;
}

.number {
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.open {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: var(--avc-weight-semibold);
  font-variant-numeric: tabular-nums;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}

.empty {
  padding: var(--avc-space-6);
  color: var(--avc-color-text-muted);
  text-align: center;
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
