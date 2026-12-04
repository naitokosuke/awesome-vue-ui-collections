<script setup lang="ts">
import { BFormCheckbox } from "bootstrap-vue-next";
import { ref } from "vue";

const done = ref(false);
</script>

<template>
  <BFormCheckbox v-model="done">Write the docs</BFormCheckbox>
  <p>{{ done ? "Done" : "Not done yet" }}</p>
</template>
