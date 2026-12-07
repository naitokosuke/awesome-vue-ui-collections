<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { resetSettings, saved } from "../state";
import { useKit } from "../../../../../shared/useKit";

const open = defineModel<boolean>("open", { required: true });

const { Button, Dialog, TextInput } = useKit();

const typed = ref("");
const confirmed = computed(() => typed.value.trim() === saved.profile.name);

watch(open, () => (typed.value = ""));

/** There's no server: deleting starts over from the sample account. */
function remove() {
  if (!confirmed.value) return;
  resetSettings();
  open.value = false;
}
</script>

<template>
  <Dialog v-model:open="open" title="Delete account">
    <div class="body">
      <p class="text">
        Type <strong>{{ saved.profile.name }}</strong> to confirm.
      </p>
      <TextInput v-model="typed" aria-label="Account name" @submit="remove" />
    </div>
    <template #footer>
      <Button @click="open = false">Cancel</Button>
      <Button aria-label="Delete account" variant="danger" :disabled="!confirmed" @click="remove">
        Delete account
      </Button>
    </template>
  </Dialog>
</template>

<style scoped>
.body {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-3);
  min-inline-size: min(22rem, 70vw);
}

.text {
  margin: 0;
}
</style>
