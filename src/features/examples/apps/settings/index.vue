<!--
  Account settings: four sections behind tabs, edited as a draft and saved or discarded from one bar.
  Written once against the kit contract (kit.ts); every library renders this same component.
-->
<script setup lang="ts">
import { ref } from "vue";
import { SECTION_OPTIONS } from "./model";
import { dirty, discard, save, valid } from "./state";
import { useKit } from "../../../../shared/useKit";
import BillingSection from "./views/BillingSection.vue";
import NotificationsSection from "./views/NotificationsSection.vue";
import ProfileSection from "./views/ProfileSection.vue";
import SecuritySection from "./views/SecuritySection.vue";

defineProps<{ libName: string }>();

const { Button, Tabs } = useKit();

const section = ref("profile");
/** Shown after a save, until the next edit. */
const justSaved = ref(false);

function onSave() {
  justSaved.value = save();
}

function onDiscard() {
  discard();
  justSaved.value = false;
}
</script>

<template>
  <div class="settings">
    <main class="page">
      <header class="page-header">
        <p aria-hidden="true" class="avatar">{{ libName.charAt(0) }}</p>
        <h1 class="page-title">Settings</h1>
      </header>

      <Tabs v-model="section" :items="SECTION_OPTIONS" aria-label="Sections" />

      <ProfileSection v-if="section === 'profile'" />
      <NotificationsSection v-else-if="section === 'notifications'" />
      <SecuritySection v-else-if="section === 'security'" />
      <BillingSection v-else />

      <p v-if="justSaved && !dirty" class="saved" role="status">Changes saved</p>
    </main>

    <div v-if="dirty" aria-label="Unsaved changes" class="save-bar" role="region">
      <span>You have unsaved changes</span>
      <div class="actions">
        <Button variant="ghost" @click="onDiscard">Discard</Button>
        <Button aria-label="Save" variant="primary" :disabled="!valid" @click="onSave">Save</Button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Shell tokens (--avc-*, src/shared/styles/tokens.css) for the page around the primitives; the primitives bring
   the library's own look. The font is the library's, inherited from its scope. */

.settings {
  display: flex;
  flex-direction: column;
  min-block-size: calc(100dvh - var(--avc-chrome-size, 0px));
  background: var(--avc-color-surface);
  color: var(--avc-color-text);
}

.page {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--avc-space-5);
  inline-size: 100%;
  max-inline-size: 46rem;
  margin-inline: auto;
  padding: var(--avc-space-6) var(--avc-space-4);
}

.page-header {
  display: flex;
  align-items: center;
  gap: var(--avc-space-3);
}

.avatar {
  display: grid;
  place-items: center;
  inline-size: 2.5rem;
  block-size: 2.5rem;
  margin: 0;
  border-radius: var(--avc-radius-full);
  background: var(--avc-color-text);
  color: var(--avc-color-bg);
  font-weight: var(--avc-weight-semibold);
}

.page-title {
  margin: 0;
  font-size: 2rem;
  line-height: var(--avc-leading-tight);
}

.saved {
  margin: 0;
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.save-bar {
  position: sticky;
  inset-block-end: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--avc-space-3);
  padding: var(--avc-space-3) max(var(--avc-space-4), calc((100% - 46rem) / 2 + var(--avc-space-4)));
  border-block-start: 1px solid var(--avc-color-border);
  background: var(--avc-color-subtle);
}

.actions {
  display: flex;
  gap: var(--avc-space-2);
}
</style>
