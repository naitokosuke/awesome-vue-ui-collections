<script setup lang="ts">
import { ClosePopup, QBtn, QDate, QInput, QPopupProxy } from "quasar";
import { useMountContext } from "../../mount";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

const vClosePopup = ClosePopup;

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
const { controls } = useMountContext();

// Typing only commits a complete date (or nothing); QDate emits null when its date is unpicked.
const onInput = (value: string | number | null) => {
  const text = String(value ?? "");
  if (text === "" || /^\d{4}-\d{2}-\d{2}$/.test(text)) emit("update:modelValue", text);
};
</script>

<!-- the calendar is portaled to <body>; index.ts moves it into the overlay host -->
<template>
  <q-input
    :model-value
    mask="####-##-##"
    placeholder="YYYY-MM-DD"
    :aria-label="ariaLabel"
    dense
    outlined
    :dark="controls.isDark"
    @update:model-value="onInput"
  >
    <template #append>
      <q-btn aria-label="Pick a date" dense flat icon="event" round size="sm">
        <q-popup-proxy>
          <q-date
            :model-value="modelValue || null"
            mask="YYYY-MM-DD"
            minimal
            :dark="controls.isDark"
            @update:model-value="emit('update:modelValue', $event ?? '')"
          >
            <div class="row justify-end">
              <q-btn v-close-popup flat label="Clear" no-caps @click="emit('update:modelValue', '')" />
              <q-btn v-close-popup color="primary" flat label="Done" no-caps />
            </div>
          </q-date>
        </q-popup-proxy>
      </q-btn>
    </template>
  </q-input>
</template>
