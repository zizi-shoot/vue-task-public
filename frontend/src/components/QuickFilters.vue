<script setup lang="ts">
import Button from "primevue/button";

interface QuickFilterPreset {
  key: string;
  label: string;
}

interface Props {
  presets: QuickFilterPreset[];
  activeKeys: string[];
}

const { presets, activeKeys } = defineProps<Props>();

const emit = defineEmits<{
  toggle: [key: string];
}>();

function isActive(key: string): boolean {
  return activeKeys.find((activeKey) => activeKey === key) != null;
}
</script>

<template>
  <div class="quick-filters" role="toolbar" aria-label="Quick filters">
    <Button
      v-for="preset in presets"
      :key="preset.key"
      :label="preset.label"
      :outlined="!isActive(preset.key)"
      :severity="isActive(preset.key) ? undefined : 'secondary'"
      size="small"
      @click="emit('toggle', preset.key)"
      :aria-pressed="isActive(preset.key)"
      :aria-label="`Filter by ${preset.label}`"
      tabindex="0"
    />
  </div>
</template>

<style scoped>
.quick-filters {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
</style>
