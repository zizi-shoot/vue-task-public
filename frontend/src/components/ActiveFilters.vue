<script setup lang="ts">

import Chip from "primevue/chip";
import type { FilterCondition } from "@/types/incident";

interface Props {
  filters: FilterCondition[];
}

const { filters } = defineProps<Props>();

const emit = defineEmits<{
  remove: [index: number];
}>();

function formatFilter(filter: FilterCondition): string {
  const value = Array.isArray(filter.value) ? filter.value.join(", ") : filter.value;

  const displayValue = value.length > 20 ? value.substring(0, 16).replace("T", " ") : value;

  const operatorLabels: Record<string, string> = {
    equals: "=",
    not_equals: "≠",
    contains: "contains",
    gt: ">",
    lt: "<",
    in: "in",
  };

  const op = operatorLabels[filter.operator] ?? filter.operator;

  return `${filter.field} ${op} ${displayValue}`;
}
</script>

<template>
  <div v-if="filters.length > 0" class="active-filters" role="list" aria-label="Active filters">
    <span class="label">Active filters:</span>
    <Chip
      v-for="(filter, index) in filters"
      :key="filter.key"
      :label="formatFilter(filter)"
      removable
      @remove="emit('remove', index)"
      :aria-label="`Remove filter: ${formatFilter(filter)}`"
    />
  </div>
</template>

<style scoped>
.active-filters {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  padding: 0.5rem 0;
}

.label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #6b7280;
}
</style>
