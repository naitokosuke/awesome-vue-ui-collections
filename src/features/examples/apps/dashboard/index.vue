<!--
  An analytics dashboard: a date range that every figure follows, an overview (figures, a revenue chart,
  goals) and the orders in the range. Written once against the kit contract (kit.ts).
-->
<script setup lang="ts">
import { ref } from "vue";
import { type Order, type Period, PERIOD_OPTIONS, type Tab, TABS } from "./model";
import { filters, resetFilters, setPeriod, setRange } from "./state";
import { useKit } from "../../../../shared/useKit";
import OrderDialog from "./views/OrderDialog.vue";
import OrdersView from "./views/OrdersView.vue";
import OverviewView from "./views/OverviewView.vue";

// The library's name comes in as `libName`; the dashboard doesn't show it.
defineOptions({ inheritAttrs: false });

const { Button, Select, DateInput, Tabs } = useKit();

const tab = ref<Tab>("overview");
/** The order open in the dialog. */
const openOrder = ref<Order | null>(null);

const setTab = (value: string) => (tab.value = value as Tab);
</script>

<template>
  <main class="dashboard">
    <header class="header">
      <h1 class="title">Dashboard</h1>
      <div aria-label="Date range" class="range" role="group">
        <div class="field">
          <Select
            :model-value="filters.period"
            :options="PERIOD_OPTIONS"
            aria-label="Period"
            @update:model-value="(value: string) => setPeriod(value as Period)"
          />
        </div>
        <div class="field date">
          <DateInput
            :model-value="filters.from"
            aria-label="From"
            @update:model-value="(value: string) => setRange('from', value)"
          />
        </div>
        <span aria-hidden="true" class="dash">–</span>
        <div class="field date">
          <DateInput
            :model-value="filters.to"
            aria-label="To"
            @update:model-value="(value: string) => setRange('to', value)"
          />
        </div>
        <Button variant="ghost" @click="resetFilters">Reset</Button>
      </div>
    </header>

    <Tabs :model-value="tab" :items="TABS" aria-label="Sections" @update:model-value="setTab" />

    <OverviewView v-if="tab === 'overview'" />
    <OrdersView v-else @open="openOrder = $event" />

    <OrderDialog :order="openOrder" @close="openOrder = null" />
  </main>
</template>

<style scoped>
/* Shell tokens (--avc-*, ../tokens.css) for the page around the primitives; the primitives bring
   the library's own look. The font is the library's, inherited from its scope. */

.dashboard {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
  /* Fills the window under the page's chrome (the examples app sets its size; none in tests). */
  min-block-size: calc(100dvh - var(--avc-chrome-size, 0px));
  padding: var(--avc-space-6) clamp(var(--avc-space-4), 5vw, 4rem);
  background: var(--avc-color-surface);
  color: var(--avc-color-text);
}

.header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--avc-space-3);
}

.title {
  margin: 0;
  font-size: 2rem;
  line-height: var(--avc-leading-tight);
}

.range {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-2);
}

.field {
  inline-size: 11rem;
  max-inline-size: 100%;
}

.dash {
  color: var(--avc-color-text-muted);
}
</style>
