<script setup lang="ts">
import { ref } from "vue";
import { Button } from "../ui/button";

const count = ref(0);
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <Button @click="count++">Click</Button>
    <Button variant="outline">Cancel</Button>
    <Button variant="ghost">Skip</Button>
    <Button variant="destructive">Delete</Button>
    <Button disabled>Disabled</Button>
  </div>
  <p class="mt-3">Clicked {{ count }} times</p>
</template>
