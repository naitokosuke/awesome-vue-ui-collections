<script setup lang="ts">
import { CHANNELS, EVENTS } from "../model";
import { draft } from "../state";
import { useKit } from "../../../../../shared/useKit";

const { Checkbox } = useKit();
</script>

<template>
  <section aria-label="Notifications" class="section">
    <table class="table">
      <thead>
        <tr>
          <th scope="col">Event</th>
          <th v-for="channel in CHANNELS" :key="channel.id" class="channel" scope="col">{{ channel.label }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="event in EVENTS" :key="event.id">
          <th scope="row">{{ event.label }}</th>
          <td v-for="channel in CHANNELS" :key="channel.id" class="channel">
            <span class="cell">
              <Checkbox
                v-model="draft.notifications[`${event.id}:${channel.id}`]"
                :aria-label="`${channel.label}: ${event.label}`"
              />
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
.table {
  inline-size: 100%;
  border-collapse: collapse;

  & th,
  & td {
    padding: var(--avc-space-2) var(--avc-space-3);
    border-block-end: 1px solid var(--avc-color-border);
    text-align: start;
  }

  & thead th {
    color: var(--avc-color-text-muted);
    font-size: var(--avc-text-sm);
    font-weight: var(--avc-weight-semibold);
  }

  & tbody th {
    font-weight: var(--avc-weight-regular);
  }
}

.table .channel {
  inline-size: 6rem;
  text-align: center;
}

.cell {
  display: inline-flex;
  justify-content: center;
}
</style>
