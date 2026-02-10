<script setup lang="ts">
import ActiveFilters from "@/components/ActiveFilters.vue";
import CustomFilterForm from "@/components/CustomFilterForm.vue";
import IncidentsTable from "@/components/IncidentsTable.vue";
import QuickFilters from "@/components/QuickFilters.vue";
import { useFilters } from "@/composables/useFilters";
import { useIncidents } from "@/composables/useIncidents";
import Button from "primevue/button";
import type { DataTableSortEvent } from "primevue/datatable";
import Message from "primevue/message";
import { computed, onMounted, ref, watch } from "vue";

const {
  incidents,
  totalRecords,
  loading,
  error,
  lazyParams,
  loadIncidents,
  onPage,
  onSort,
} = useIncidents();

const {
  quickFilterPresets,
  activeQuickKeys,
  allFilters,
  meta,
  toggleQuickFilter,
  addCustomFilter,
  removeFilter,
  loadMeta,
} = useFilters();

const isFilterDialogVisible = ref(false);

const first = computed(
  () => (lazyParams.value.page - 1) * lazyParams.value.pageSize,
);

watch(
  allFilters,
  () => {
    lazyParams.value.page = 1;
    loadIncidents(allFilters.value);
  },
  { deep: true },
);

onMounted(() => {
  loadMeta();
  loadIncidents(allFilters.value);
});

function handlePage(event: { first: number; rows: number }): void {
  onPage(event, allFilters.value);
}

function handleSort(event: DataTableSortEvent): void {
  onSort(event, allFilters.value);
}
</script>

<template>
  <div class="app-container">
    <div class="toolbar">
      <QuickFilters
        :presets="quickFilterPresets"
        :activeKeys="activeQuickKeys"
        @toggle="toggleQuickFilter"
      />
      <Button
        label="+ Add Filter"
        severity="secondary"
        outlined
        size="small"
        @click="isFilterDialogVisible = true"
        aria-label="Add custom filter"
      />
    </div>

    <ActiveFilters :filters="allFilters" @remove="removeFilter" />

    <Message
      v-if="error"
      severity="error"
      :closable="false"
      class="error-message"
    >
      {{ error }}
    </Message>

    <IncidentsTable
      :incidents="incidents"
      :totalRecords="totalRecords"
      :loading="loading"
      :first="first"
      :rows="lazyParams.pageSize"
      @page="handlePage"
      @sort="handleSort"
    />

    <CustomFilterForm
      :visible="isFilterDialogVisible"
      :meta="meta"
      @apply="addCustomFilter"
      @close="isFilterDialogVisible = false"
    />
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: var(--p-font-family, system-ui, -apple-system, sans-serif);
  background: #f8f9fa;
}

.app-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.5rem 2rem;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.error-message {
  margin-bottom: 1rem;
}
</style>
