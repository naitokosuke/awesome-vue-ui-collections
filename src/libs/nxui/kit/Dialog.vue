<script setup lang="ts">
import { useTemplateRef, watch } from "vue";
import IconX from "~icons/lucide/x";
import { useMountContext } from "../../mount";
import type { KitDialogEmits, KitDialogProps, KitDialogSlots } from "../../../workspace/kit";

defineProps<KitDialogProps>();
const emit = defineEmits<KitDialogEmits>();
defineSlots<KitDialogSlots>();
const { overlay } = useMountContext();

const dialog = useTemplateRef<HTMLDialogElement>("dialog");
watch(dialog, (element) => element?.showModal());

/** A click on the dialog element itself, not its panel, is on the backdrop. */
const onClick = (event: MouseEvent) => {
  if (event.target === event.currentTarget) emit("update:open", false);
};
</script>

<!--
  nxui's AuthModal always renders its sign-in form, so this is a native <dialog> in AuthModal's look.
  showModal() makes the rest of the page inert without touching <body>.
-->
<template>
  <Teleport :to="overlay">
    <dialog
      v-if="open"
      ref="dialog"
      class="dialog m-auto w-full max-w-lg overflow-visible rounded-3xl border border-zinc-100 bg-white p-0 text-zinc-900 shadow-2xl ring-1 ring-zinc-950/5 dark:border-zinc-900 dark:bg-zinc-950 dark:text-zinc-50"
      :aria-label="title"
      @cancel.prevent="emit('update:open', false)"
      @click="onClick"
    >
      <div class="relative flex flex-col gap-6 p-6">
        <button
          type="button"
          aria-label="Close"
          class="absolute top-4 right-4 rounded-full p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-500 dark:hover:bg-zinc-900"
          @click="emit('update:open', false)"
        >
          <IconX class="size-4" />
        </button>
        <h2 class="text-2xl font-semibold tracking-tight">{{ title }}</h2>
        <slot />
        <div class="flex justify-end gap-2">
          <slot name="footer" />
        </div>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
.dialog {
  transition:
    opacity 0.3s ease-in-out,
    scale 0.3s ease-in-out;

  @starting-style {
    opacity: 0;
    scale: 0.95;
  }

  &::backdrop {
    background: rgb(9 9 11 / 0.2);
    backdrop-filter: blur(4px);
  }
}
</style>

<!-- Unscoped: a scoped `:global(.dark)` compiles to a bare `.dark`, outside the library's scope. -->
<style>
[data-lib="nxui"].dark .dialog::backdrop {
  background: rgb(9 9 11 / 0.4);
}
</style>
