<script setup lang="ts">
import { Button } from "@hamur/ui-vue/button";
import { Dialog } from "@hamur/ui-vue/dialog";
import { Field } from "@hamur/ui-vue/field";
import { Select } from "@hamur/ui-vue/select";
import { Switch } from "@hamur/ui-vue/switch";
import { ref } from "vue";
import DemoCells from "../DemoCells.vue";
import { useMountContext } from "../mount";

const { controls, overlay } = useMountContext();

const fruits = ["Apple", "Banana", "Cherry"].map((fruit) => ({ value: fruit, label: fruit }));
const name = ref("");
const fruit = ref<string | null>(null);
const enabled = ref(true);
const open = ref(false);
</script>

<template>
  <DemoCells class="hm-demo" :class="`hm-size-${controls.size}`">
    <template #button="{ disabled }">
      <Button class="control button primary" :disabled>{{ controls.label }}</Button>
    </template>

    <template #input="{ disabled }">
      <Field.Root class="field" :disabled>
        <Field.Label class="label">Name</Field.Label>
        <Field.Control v-model:value="name" class="control input" placeholder="Name" />
      </Field.Root>
    </template>

    <!-- modal=false: a modal select locks the page's scroll and blocks pointer events outside it. -->
    <template #select="{ disabled }">
      <Select.Root v-model:value="fruit" :items="fruits" :disabled :modal="false">
        <Select.Trigger aria-label="Fruit" class="control trigger">
          <Select.Value placeholder="Fruit" />
          <Select.Icon class="chevron">▾</Select.Icon>
        </Select.Trigger>
        <Select.Portal :container="overlay">
          <Select.Positioner class="hm-positioner" :side-offset="4" :align-item-with-trigger="false">
            <Select.Popup class="hm-popup hm-listbox">
              <Select.List>
                <Select.Item v-for="item in fruits" :key="item.value" class="hm-option" :value="item.value">
                  <Select.ItemText>{{ item.label }}</Select.ItemText>
                </Select.Item>
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </template>

    <template #switch="{ disabled }">
      <label class="field row">
        <Switch.Root v-model:checked="enabled" class="hm-switch" :disabled>
          <Switch.Thumb class="hm-thumb" />
        </Switch.Root>
        Notifications
      </label>
    </template>

    <!--
      modal="trap-focus": a modal dialog also locks the page's scroll and blocks pointer events
      outside it; this one keeps focus in it, and a press on the backdrop still closes it.
    -->
    <template #dialog="{ disabled }">
      <Dialog.Root v-model:open="open" modal="trap-focus">
        <Dialog.Trigger class="control button" :disabled>Open dialog</Dialog.Trigger>
        <Dialog.Portal :container="overlay">
          <Dialog.Backdrop class="hm-backdrop" />
          <Dialog.Popup class="hm-popup hm-dialog">
            <Dialog.Title class="hm-title">Hamur</Dialog.Title>
            <Dialog.Description class="hm-text">
              This dialog is portalled into the Hamur overlay host.
            </Dialog.Description>
            <div class="hm-actions">
              <Dialog.Close class="control button">Close</Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </template>
  </DemoCells>
</template>

<!-- Deliberately plain styles: Hamur is headless, these only make the parts visible. -->
<style>
/* Each cell's frame (DemoCells), colored by the shared headless look (../headless-theme.css). */
[data-lib='hamur'] .hm-demo {
  --hm-height: 32px;
  --hm-font: 14px;

  color: var(--hl-fg);
  font: var(--hm-font) / 1.4 system-ui, sans-serif;
}

[data-lib='hamur'] .hm-size-small {
  --hm-height: 24px;
  --hm-font: 12px;
}

[data-lib='hamur'] .hm-size-large {
  --hm-height: 40px;
  --hm-font: 16px;
}

/* Portalled parts live in the overlay host, outside the cells, so they set their own font. */
[data-lib='hamur'] .hm-popup {
  box-sizing: border-box;
  border: 1px solid var(--hl-border);
  border-radius: 6px;
  background: var(--hl-bg);
  color: var(--hl-fg);
  font: 14px / 1.4 system-ui, sans-serif;
  box-shadow: 0 4px 16px rgb(0 0 0 / 0.15);
}

/* Switch.Root renders its hidden input beside it, so it never gets the scoped attribute. */
[data-lib='hamur'] .hm-switch {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  width: calc(var(--hm-height) * 1.5);
  height: calc(var(--hm-height) * 0.75);
  border-radius: 999px;
  background: var(--hl-off);
  cursor: pointer;

  &[data-checked] {
    background: var(--hl-accent);
  }

  &:focus-visible {
    outline: 2px solid var(--hl-focus);
    outline-offset: 1px;
  }

  &[data-disabled] {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

[data-lib='hamur'] .hm-thumb {
  display: block;
  width: calc(var(--hm-height) * 0.75 - 4px);
  height: calc(var(--hm-height) * 0.75 - 4px);
  border-radius: 50%;
  background: var(--hl-bg);
  transform: translateX(2px);
  transition: transform 0.15s;

  &[data-checked] {
    transform: translateX(calc(var(--hm-height) * 0.75 + 2px));
  }
}

[data-lib='hamur'] .hm-positioner {
  z-index: 1000;
}

[data-lib='hamur'] .hm-listbox {
  min-width: var(--anchor-width);
  padding: 4px;
  outline: none;
}

[data-lib='hamur'] .hm-option {
  padding: 6px 8px;
  border-radius: 4px;
  cursor: pointer;
  outline: none;
}

[data-lib='hamur'] .hm-option[data-highlighted] {
  background: var(--hl-hover);
}

[data-lib='hamur'] .hm-option[data-selected] {
  font-weight: 600;
}

[data-lib='hamur'] .hm-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgb(0 0 0 / 0.4);
}

[data-lib='hamur'] .hm-dialog {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 1001;
  width: min(400px, calc(100vw - 32px));
  padding: 20px;
  transform: translate(-50%, -50%);
}

[data-lib='hamur'] .hm-title {
  margin: 0 0 8px;
  font-size: 18px;
}

[data-lib='hamur'] .hm-text {
  margin: 0;
  color: var(--hl-muted);
}

[data-lib='hamur'] .hm-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>

<style scoped>
.control {
  box-sizing: border-box;
  /* The dialog's Close button sits in the overlay host, outside the cell that sets the height. */
  height: var(--hm-height, 32px);
  padding: 0 12px;
  border: 1px solid var(--hl-border);
  border-radius: var(--hl-radius);
  background: var(--hl-bg);
  color: var(--hl-fg);
  font: inherit;
}

.control:focus-visible {
  outline: 2px solid var(--hl-focus);
  outline-offset: 1px;
}

.control[data-disabled] {
  opacity: 0.5;
  cursor: not-allowed;
}

.button {
  cursor: pointer;
}

.button:not([data-disabled]):hover {
  background: var(--hl-hover);
}

.primary {
  border-color: var(--hl-accent);
  background: var(--hl-accent);
  color: var(--hl-accent-fg);
}

.primary:not([data-disabled]):hover {
  background: var(--hl-accent);
  opacity: 0.85;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}

.field.row {
  flex-direction: row;
  align-items: center;
  gap: 8px;
}

.label {
  color: var(--hl-muted);
}

.input {
  width: 100%;
}

.trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  cursor: pointer;
}

.trigger[data-placeholder] {
  color: var(--hl-muted);
}

.chevron {
  color: var(--hl-muted);
}
</style>
