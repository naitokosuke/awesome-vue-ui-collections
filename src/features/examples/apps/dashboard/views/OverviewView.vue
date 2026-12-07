<script setup lang="ts">
import { computed } from "vue";
import {
  changeTone,
  compareRanges,
  daysBetween,
  formatChange,
  formatMoney,
  formatNumber,
  formatPercent,
  goals,
  percentChange,
  revenueBars,
  type Summary,
} from "../model";
import { filters } from "../state";
import { useKit } from "../../../../../shared/useKit";
import RevenueChart from "./RevenueChart.vue";

const { Card, Tag, Progress } = useKit();

const comparison = computed(() => compareRanges(filters.from, filters.to));

const KPIS: { key: keyof Summary; label: string; format: (value: number) => string }[] = [
  { key: "revenue", label: "Revenue", format: formatMoney },
  { key: "orders", label: "Orders", format: formatNumber },
  { key: "conversion", label: "Conversion", format: formatPercent },
  { key: "activeUsers", label: "Active users", format: formatNumber },
];

const kpis = computed(() =>
  KPIS.map(({ key, label, format }) => {
    const { current, previous } = comparison.value;
    const change = percentChange(current[key], previous[key]);
    return { key, label, value: format(current[key]), change: formatChange(change), tone: changeTone(change) };
  }),
);

const bars = computed(() => revenueBars(filters.from, filters.to));
const GOAL_FORMATS: Record<string, (value: number) => string> = {
  Revenue: formatMoney,
  Orders: formatNumber,
  Conversion: formatPercent,
};
const goalRows = computed(() =>
  goals(comparison.value.current, daysBetween(filters.from, filters.to).length).map((goal) => {
    const format = GOAL_FORMATS[goal.label] ?? formatNumber;
    return { ...goal, shown: `${format(goal.value)} of ${format(goal.target)}` };
  }),
);
</script>

<template>
  <div class="overview">
    <ul aria-label="Key figures" class="kpis">
      <li v-for="kpi in kpis" :key="kpi.key">
        <Card>
          <section class="kpi" :aria-label="kpi.label">
            <h2 class="kpi-label">{{ kpi.label }}</h2>
            <p class="kpi-value" data-kpi>{{ kpi.value }}</p>
            <div class="kpi-change">
              <Tag :tone="kpi.tone">{{ kpi.change }}</Tag>
              <span class="muted">vs previous period</span>
            </div>
          </section>
        </Card>
      </li>
    </ul>

    <div class="panels">
      <Card>
        <RevenueChart :bars />
      </Card>
      <Card>
        <section aria-label="Goals" class="goals">
          <h2 class="panel-title">Goals</h2>
          <div v-for="goal in goalRows" :key="goal.label" class="goal">
            <div class="goal-row">
              <span>{{ goal.label }}</span>
              <span class="muted">{{ goal.shown }}</span>
            </div>
            <Progress :value="goal.progress" :aria-label="`${goal.label} goal`" />
          </div>
        </section>
      </Card>
    </div>
  </div>
</template>

<style scoped>
.overview {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
}

.kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: var(--avc-space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.kpi {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-2);
}

.kpi-label,
.panel-title {
  margin: 0;
  font-size: var(--avc-text-md);
  font-weight: var(--avc-weight-semibold);
}

.kpi-value {
  margin: 0;
  font-size: 1.75rem;
  font-weight: var(--avc-weight-bold);
  line-height: var(--avc-leading-tight);
  font-variant-numeric: tabular-nums;
}

.kpi-change {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-2);
}

.muted {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.panels {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(16rem, 1fr);
  gap: var(--avc-space-4);
}

.goals {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
}

.goal {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-2);
}

.goal-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--avc-space-2);
}

@media (width < 60rem) {
  .panels {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
