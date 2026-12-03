<template>
    <Tabs
        :value="props.value"
        unstyled
        :pt="theme"
        :ptOptions="{
            mergeProps: ptViewMerge
        }"
    >
        <slot></slot>
    </Tabs>
</template>

<script setup lang="ts">
import Tabs, { type TabsPassThroughOptions } from 'primevue/tabs';
import { ref } from 'vue';
import { ptViewMerge } from './utils';

// Changed from Volt: its `interface Props extends /* @vue-ignore */ TabsProps {}` and `defineProps<Props>()` are removed
// Vize can't resolve the imported type. Like @vue-ignore, nothing is declared, so `value` falls through to PrimeVue
// (a declared `value` prop would also drop an `update:value` listener); `props.value` stays undefined, as upstream.
const props = {} as { value: string | number };

const theme = ref<TabsPassThroughOptions>({
    root: `flex flex-col`
});
</script>
