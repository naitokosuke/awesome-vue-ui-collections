<!-- Revenue as bars in plain SVG; a visually hidden table carries the same numbers for screen readers. -->
<script setup lang="ts">
import { computed, useId } from "vue";
import { type Bar, formatMoney } from "../model";

const props = defineProps<{ bars: Bar[] }>();

const titleId = useId();
const max = computed(() => Math.max(1, ...props.bars.map((bar) => bar.revenue)));
const height = (bar: Bar) => (bar.revenue / max.value) * 100;
</script>

<template>
  <figure class="chart" :aria-labelledby="titleId">
    <figcaption :id="titleId" class="title">Revenue</figcaption>
    <div class="plot">
      <span aria-hidden="true" class="max">{{ formatMoney(max) }}</span>
      <svg
        aria-hidden="true"
        class="bars"
        :viewBox="`0 0 ${bars.length * 10} 100`"
        focusable="false"
        preserveAspectRatio="none"
      >
        <rect
          v-for="(bar, index) in bars"
          :key="bar.label"
          class="bar"
          :x="index * 10 + 1.5"
          :y="100 - height(bar)"
          width="7"
          :height="height(bar)"
        >
          <title>{{ bar.label }}: {{ formatMoney(bar.revenue) }}</title>
        </rect>
      </svg>
      <div aria-hidden="true" class="axis">
        <span>{{ bars[0]?.label }}</span>
        <span>{{ bars.at(-1)?.label }}</span>
      </div>
    </div>
    <table class="visually-hidden">
      <caption>
        Revenue by period
      </caption>
      <thead>
        <tr>
          <th scope="col">Period</th>
          <th scope="col">Revenue</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="bar in bars" :key="bar.label">
          <th scope="row">{{ bar.label }}</th>
          <td>{{ formatMoney(bar.revenue) }}</td>
        </tr>
      </tbody>
    </table>
  </figure>
</template>

<style scoped>
.chart {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-3);
  margin: 0;
}

.title {
  font-weight: var(--avc-weight-semibold);
}

.plot {
  display: grid;
  gap: var(--avc-space-1);
}

.max,
.axis {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.bars {
  display: block;
  inline-size: 100%;
  block-size: 12rem;
  border-block-end: 1px solid var(--avc-color-border-control);
}

.bar {
  fill: var(--avc-color-text-muted);

  &:hover {
    fill: var(--avc-color-text);
  }
}

.axis {
  display: flex;
  justify-content: space-between;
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
