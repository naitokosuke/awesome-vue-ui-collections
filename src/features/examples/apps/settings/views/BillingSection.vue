<script setup lang="ts">
import { computed } from "vue";
import { PLANS, planOf, STORAGE_USED, usage } from "../model";
import { draft } from "../state";
import { useKit } from "../../../../../shared/useKit";

const { Button, Card, Progress, Tag } = useKit();

const plan = computed(() => planOf(draft.plan));
</script>

<template>
  <section aria-label="Billing" class="section">
    <h2 class="heading">Plan</h2>
    <ul class="plans">
      <li v-for="option in PLANS" :key="option.id">
        <Card>
          <div class="plan">
            <span class="plan-name">
              {{ option.name }}
              <Tag v-if="option.id === draft.plan" tone="blue">Current</Tag>
            </span>
            <span class="price">{{ option.price }}</span>
            <span class="meta">{{ option.storage }} GB storage</span>
            <Button
              v-if="option.id !== draft.plan"
              :aria-label="`Switch to ${option.name}`"
              @click="draft.plan = option.id"
            >
              Switch
            </Button>
          </div>
        </Card>
      </li>
    </ul>

    <h2 class="heading">Usage</h2>
    <div class="usage">
      <span class="meta">{{ STORAGE_USED }} GB of {{ plan.storage }} GB</span>
      <Progress :value="usage(draft.plan)" aria-label="Storage used" />
    </div>
  </section>
</template>

<style scoped>
.section {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-4);
}

.heading {
  margin: 0;
  font-size: var(--avc-text-lg);
  font-weight: var(--avc-weight-semibold);
  line-height: var(--avc-leading-tight);
}

.plans {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: var(--avc-space-3);
  margin: 0;
  padding: 0;
  list-style: none;

  & > li {
    display: grid;
  }
}

.plan {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--avc-space-2);
  min-block-size: 8rem;
}

.plan-name {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  font-weight: var(--avc-weight-semibold);
}

.price {
  font-size: var(--avc-text-lg);
}

.meta {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.usage {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-2);
  max-inline-size: 24rem;
}
</style>
