<script setup lang="ts">
import { ref } from "vue";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";

const title = ref("Write the docs");
</script>

<template>
  <Dialog>
    <DialogTrigger as-child>
      <Button>Edit task</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit task</DialogTitle>
      </DialogHeader>
      <Input v-model="title" aria-label="Title" />
      <DialogFooter>
        <DialogClose as-child>
          <Button>Done</Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
  <p class="mt-3">Task: {{ title }}</p>
</template>
