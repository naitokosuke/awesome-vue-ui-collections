<script setup lang="ts">
import { Badge } from "../ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
</script>

<template>
  <div class="flex flex-wrap gap-4">
    <Card>
      <CardHeader>
        <CardTitle>Write the docs</CardTitle>
        <CardDescription>Explain the API to new contributors.</CardDescription>
      </CardHeader>
      <CardContent>
        <Badge class="bg-blue-500/15 text-blue-700 dark:text-blue-300" variant="secondary">In review</Badge>
      </CardContent>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>Ship 1.0</CardTitle>
        <CardDescription>Cut the release and publish it.</CardDescription>
      </CardHeader>
      <CardContent>
        <Badge class="bg-orange-500/15 text-orange-700 dark:text-orange-300" variant="secondary">Waiting</Badge>
      </CardContent>
    </Card>
  </div>
</template>
