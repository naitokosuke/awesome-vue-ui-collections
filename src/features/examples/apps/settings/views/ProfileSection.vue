<script setup lang="ts">
import { ref } from "vue";
import { LANGUAGE_OPTIONS, TIMEZONE_OPTIONS } from "../model";
import { draft, errors } from "../state";
import { useKit } from "../../../../../shared/useKit";
import DeleteAccountDialog from "./DeleteAccountDialog.vue";

const { Button, DateInput, Select, Textarea, TextInput } = useKit();

const deleting = ref(false);
</script>

<template>
  <section aria-label="Profile" class="section">
    <div class="form">
      <span class="label">Name</span>
      <div class="control">
        <TextInput v-model="draft.profile.name" aria-label="Name" />
        <p v-if="errors.name" class="error">{{ errors.name }}</p>
      </div>
      <span class="label">Email</span>
      <div class="control">
        <TextInput v-model="draft.profile.email" aria-label="Email" placeholder="you@example.com" />
        <p v-if="errors.email" class="error">{{ errors.email }}</p>
      </div>
      <span class="label">Bio</span>
      <div class="control">
        <Textarea v-model="draft.profile.bio" aria-label="Bio" placeholder="A few words about you" />
      </div>
      <span class="label">Language</span>
      <div class="control">
        <Select v-model="draft.profile.language" :options="LANGUAGE_OPTIONS" aria-label="Language" />
      </div>
      <span class="label">Time zone</span>
      <div class="control">
        <Select v-model="draft.profile.timezone" :options="TIMEZONE_OPTIONS" aria-label="Time zone" />
      </div>
      <span class="label">Birthday</span>
      <div class="control">
        <DateInput v-model="draft.profile.birthday" aria-label="Birthday" />
      </div>
    </div>

    <div class="danger-zone">
      <h2 class="heading">Danger zone</h2>
      <div class="row">
        <span>Delete this account and everything in it</span>
        <Button aria-label="Delete account" variant="danger" @click="deleting = true">Delete account</Button>
      </div>
    </div>

    <DeleteAccountDialog v-model:open="deleting" />
  </section>
</template>

<style scoped>
/* Labels are visual only: each field is named by its aria-label (the kit contract). */
.section {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-6);
}

.form {
  display: grid;
  grid-template-columns: 8rem minmax(0, 1fr);
  align-items: start;
  gap: var(--avc-space-4);
}

.label {
  padding-block-start: var(--avc-space-2);
  font-size: var(--avc-text-sm);
  font-weight: var(--avc-weight-semibold);
}

.control {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-1);
  max-inline-size: 24rem;
}

.error {
  margin: 0;
  color: var(--avc-color-danger);
  font-size: var(--avc-text-sm);
}

.danger-zone {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-3);
  padding: var(--avc-space-4);
  border: 1px solid var(--avc-color-danger);
  border-radius: var(--avc-radius-md);
}

.heading {
  margin: 0;
  color: var(--avc-color-danger);
  font-size: var(--avc-text-lg);
  font-weight: var(--avc-weight-semibold);
  line-height: var(--avc-leading-tight);
}

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--avc-space-3);
}

@media (width < 36rem) {
  .form {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--avc-space-1);
  }
}
</style>
