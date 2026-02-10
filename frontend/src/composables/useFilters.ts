import { fetchMeta } from "@/api/incidents";
import type { FilterCondition, IncidentsMeta } from "@/types/incident";
import { computed, ref, type ComputedRef, type Ref } from "vue";

interface QuickFilterPreset {
  key: string;
  label: string;
  getFilter: () => FilterCondition;
}

const QUICK_FILTER_PRESETS: QuickFilterPreset[] = [
  {
    key: "critical",
    label: "Critical",
    getFilter: () => ({ key: 'critical', field: "severity", operator: "equals", value: "critical" }),
  },
  {
    key: "open",
    label: "Open",
    getFilter: () => ({ key: 'open', field: "status", operator: "equals", value: "open" }),
  },
  {
    key: "unresolved",
    label: "Unresolved",
    getFilter: () => ({ key: 'unresolved', field: "status", operator: "in", value: ["open", "investigating"] }),
  },
  {
    key: "p1",
    label: "P1",
    getFilter: () => ({ key: 'p1', field: "priority", operator: "equals", value: "P1" }),
  },
  {
    key: "last24h",
    label: "Last 24h",
    getFilter: () => ({
      key: 'last24h',
      field: "createdAt",
      operator: "gt",
      value: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    }),
  },
];

export interface UseFiltersReturn {
  quickFilterPresets: QuickFilterPreset[];
  activeQuickKeys: Ref<string[]>;
  customFilters: Ref<FilterCondition[]>;
  allFilters: ComputedRef<FilterCondition[]>;
  meta: Ref<IncidentsMeta | null>;
  toggleQuickFilter: (key: string) => void;
  addCustomFilter: (filter: FilterCondition) => void;
  removeFilter: (index: number) => void;
  clearAll: () => void;
  loadMeta: () => Promise<void>;
}

export function useFilters(): UseFiltersReturn {
  const activeQuickKeys = ref<string[]>([]);
  const customFilters = ref<FilterCondition[]>([]);
  const meta = ref<IncidentsMeta | null>(null);

  const allFilters = computed<FilterCondition[]>(() => {
    const quickConditions: FilterCondition[] = [];

    for (const preset of QUICK_FILTER_PRESETS) {
      if (activeQuickKeys.value.find((activeKey) => activeKey === preset.key)) {
        quickConditions.push(preset.getFilter());
      }
    }

    return [...quickConditions, ...customFilters.value];
  });

  function toggleQuickFilter(filterName: string): void {
    const newFilters = [...activeQuickKeys.value];
    const targetFilter = newFilters.find((filter) => filter === filterName);

    if (!targetFilter) {
      newFilters.push(filterName);

      activeQuickKeys.value = newFilters;

      return;
    }

    activeQuickKeys.value = newFilters.filter((filter) => filter !== filterName);
  }

  function addCustomFilter(filter: FilterCondition): void {
    customFilters.value = [...customFilters.value, filter];
  }

  function removeFilter(index: number): void {
    const quickKeys = [...activeQuickKeys.value];
    const quickCount = quickKeys.length;

    if (index < quickCount) {
      const keyToRemove = quickKeys[index];

      toggleQuickFilter(keyToRemove);
    } else {
      const customIndex = index - quickCount;

      customFilters.value = customFilters.value.filter((_, i) => i !== customIndex);
    }
  }

  function clearAll(): void {
    activeQuickKeys.value = [];
    customFilters.value = [];
  }

  async function loadMeta(): Promise<void> {
    try {
      meta.value = await fetchMeta();
    } catch (err) {
      console.error("Failed to load meta:", err);
    }
  }

  return {
    quickFilterPresets: QUICK_FILTER_PRESETS,
    activeQuickKeys,
    customFilters,
    allFilters,
    meta,
    toggleQuickFilter,
    addCustomFilter,
    removeFilter,
    clearAll,
    loadMeta,
  };
}
