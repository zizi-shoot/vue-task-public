<script setup lang="ts">
import type { Incident } from "@/types/incident";
import Column from "primevue/column";
import DataTable, { type DataTablePageEvent, type DataTableSortEvent } from "primevue/datatable";
import Tag from "primevue/tag";

interface Props {
  incidents: Incident[];
  totalRecords: number;
  loading: boolean;
  first: number;
  rows: number;
}

const { incidents, totalRecords, loading, first, rows } = defineProps<Props>();

const emit = defineEmits<{
  page: [event: DataTablePageEvent];
  sort: [event: DataTableSortEvent];
}>();

function getSeverityColor(severity: string): "danger" | "warn" | "info" | "secondary" {
  const map: Record<string, "danger" | "warn" | "info" | "secondary"> = {
    critical: "danger",
    high: "warn",
    medium: "info",
    low: "secondary",
  };
  return map[severity] ?? "secondary";
}

function getStatusColor(status: string): "danger" | "warn" | "success" | "secondary" {
  const map: Record<string, "danger" | "warn" | "success" | "secondary"> = {
    open: "danger",
    investigating: "warn",
    resolved: "success",
    closed: "secondary",
  };
  return map[status] ?? "secondary";
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
</script>

<template>
  <DataTable
    :value="incidents"
    lazy
    paginator
    :first="first"
    :rows="rows"
    :totalRecords="totalRecords"
    :loading="loading"
    :rowsPerPageOptions="[10, 20, 50]"
    dataKey="id"
    stripedRows
    removableSort
    sortField="createdAt"
    :sortOrder="-1"
    @page="emit('page', $event)"
    @sort="emit('sort', $event)"
    tableStyle="min-width: 80rem"
    aria-label="Incidents table"
  >
    <template #empty>
      <div style="text-align: center; padding: 2rem">No incidents found.</div>
    </template>

    <Column field="id" header="ID" sortable style="min-width: 7rem" />

    <Column field="title" header="Title" sortable style="min-width: 14rem" />

    <Column field="status" header="Status" sortable style="min-width: 8rem">
      <template #body="{ data }">
        <Tag :value="data.status" :severity="getStatusColor(data.status)" />
      </template>
    </Column>

    <Column field="severity" header="Severity" sortable style="min-width: 8rem">
      <template #body="{ data }">
        <Tag :value="data.severity" :severity="getSeverityColor(data.severity)" />
      </template>
    </Column>

    <Column field="priority" header="Priority" sortable style="min-width: 6rem" />

    <Column field="type" header="Type" sortable style="min-width: 8rem" />

    <Column field="assignee" header="Assignee" sortable style="min-width: 10rem" />

    <Column field="team" header="Team" sortable style="min-width: 7rem" />

    <Column field="source" header="Source" sortable style="min-width: 7rem" />

    <Column field="environment" header="Env" sortable style="min-width: 7rem" />

    <Column field="region" header="Region" sortable style="min-width: 7rem" />

    <Column field="createdAt" header="Created" sortable style="min-width: 9rem">
      <template #body="{ data }">
        {{ formatDate(data.createdAt) }}
      </template>
    </Column>
  </DataTable>
</template>
