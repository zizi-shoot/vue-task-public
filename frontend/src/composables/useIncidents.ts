import { fetchIncidents } from "@/api/incidents";
import type { FilterCondition, Incident } from "@/types/incident";
import type { DataTableSortEvent } from "primevue/datatable";
import { ref, type Ref } from "vue";

export interface LazyParams {
  page: number;
  pageSize: number;
  sortField: string;
  sortOrder: "asc" | "desc";
}

export interface UseIncidentsReturn {
  incidents: Ref<Incident[]>;
  totalRecords: Ref<number>;
  loading: Ref<boolean>;
  error: Ref<string | null>;
  lazyParams: Ref<LazyParams>;
  loadIncidents: (filters: FilterCondition[]) => Promise<void>;
  onPage: (
    event: { first: number; rows: number },
    filters: FilterCondition[],
  ) => void;
  onSort: (
    event: DataTableSortEvent,
    filters: FilterCondition[],
  ) => void;
}

export function useIncidents(): UseIncidentsReturn {
  const incidents = ref<Incident[]>([]);
  const totalRecords = ref(0);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const lazyParams = ref<LazyParams>({
    page: 1,
    pageSize: 20,
    sortField: "createdAt",
    sortOrder: "desc",
  });

  async function loadIncidents(filters: FilterCondition[]): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
      const result = await fetchIncidents({
        page: lazyParams.value.page,
        pageSize: lazyParams.value.pageSize,
        sortField: lazyParams.value.sortField,
        sortOrder: lazyParams.value.sortOrder,
        filters,
      });

      incidents.value = result.data;
      totalRecords.value = result.total;
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : "Failed to load incidents";
      console.error("Failed to load incidents:", err);
    } finally {
      loading.value = false;
    }
  }

  function onPage(
    event: { first: number; rows: number },
    filters: FilterCondition[],
  ): void {
    lazyParams.value.page = Math.floor(event.first / event.rows) + 1;
    loadIncidents(filters);
  }

  function onSort(
    event: DataTableSortEvent,
    filters: FilterCondition[],
  ): void {
    lazyParams.value.sortField = typeof event.sortField === "string" ? event.sortField : "createdAt";
    lazyParams.value.sortOrder = event.sortOrder === 1 ? "asc" : "desc";
    loadIncidents(filters);
  }

  return {
    incidents,
    totalRecords,
    loading,
    error,
    lazyParams,
    loadIncidents,
    onPage,
    onSort,
  };
}
