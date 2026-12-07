<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { type PasswordForm, passwordProblem, passwordStrength } from "../model";
import { sessions, signOut } from "../state";
import { useKit } from "../../../../../shared/useKit";

const { Button, Card, Progress, Tag, TextInput } = useKit();

const form = reactive<PasswordForm>({ current: "", next: "", confirm: "" });
const strength = computed(() => passwordStrength(form.next));
const problem = computed(() => passwordProblem(form));
/** Shown after a change, until the form is edited again. */
const changed = ref(false);

function change() {
  if (problem.value) return;
  Object.assign(form, { current: "", next: "", confirm: "" });
  changed.value = true;
}

function edit(field: keyof PasswordForm, value: string) {
  form[field] = value;
  changed.value = false;
}
</script>

<template>
  <section aria-label="Security" class="section">
    <h2 class="heading">Password</h2>
    <div class="form">
      <span class="label">Current</span>
      <TextInput
        :model-value="form.current"
        aria-label="Current password"
        @update:model-value="(value: string) => edit('current', value)"
      />
      <span class="label">New</span>
      <div class="control">
        <TextInput
          :model-value="form.next"
          aria-label="New password"
          @update:model-value="(value: string) => edit('next', value)"
        />
        <div class="strength">
          <div class="meter"><Progress :value="strength.score" aria-label="Password strength" /></div>
          <Tag :tone="strength.tone">{{ strength.label }}</Tag>
        </div>
      </div>
      <span class="label">Confirm</span>
      <TextInput
        :model-value="form.confirm"
        aria-label="Confirm password"
        @update:model-value="(value: string) => edit('confirm', value)"
        @submit="change"
      />
      <span />
      <div class="submit">
        <Button aria-label="Change password" variant="primary" :disabled="problem !== null" @click="change">
          Change password
        </Button>
        <span v-if="changed" class="hint" role="status">Password changed</span>
        <span v-else-if="form.current || form.next || form.confirm" class="hint">{{ problem }}</span>
      </div>
    </div>

    <h2 class="heading">Sessions</h2>
    <ul class="sessions">
      <li v-for="session in sessions" :key="session.id">
        <Card>
          <div class="session">
            <div class="session-text">
              <span class="device">
                {{ session.device }}
                <Tag v-if="session.current" tone="green">This device</Tag>
              </span>
              <span class="meta">{{ session.location }} · {{ session.lastActive }}</span>
            </div>
            <Button
              v-if="!session.current"
              variant="secondary"
              :aria-label="`Sign out ${session.device}`"
              @click="signOut(session.id)"
            >
              Sign out
            </Button>
          </div>
        </Card>
      </li>
    </ul>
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

.form {
  display: grid;
  grid-template-columns: 8rem minmax(0, 24rem);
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
  gap: var(--avc-space-2);
}

.strength {
  display: flex;
  align-items: center;
  gap: var(--avc-space-3);
}

.meter {
  flex: 1;
}

.submit {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-3);
}

.hint {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

.sessions {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

.session {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--avc-space-3);
}

.session-text {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-1);
}

.device {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--avc-space-2);
  font-weight: var(--avc-weight-semibold);
}

.meta {
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
}

@media (width < 36rem) {
  .form {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--avc-space-1);
  }
}
</style>
