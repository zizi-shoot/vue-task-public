<script setup lang="ts">
import type { FilterCondition, FilterOperator, IncidentsMeta } from "@/types/incident";
import { FILTERABLE_FIELDS, OPERATORS_BY_TYPE } from "@/types/incident";
import Button from "primevue/button";
import DatePicker from "primevue/datepicker";
import Dialog from "primevue/dialog";
import InputText from "primevue/inputtext";
import MultiSelect from "primevue/multiselect";
import Select from "primevue/select";
import { computed, ref, watch } from "vue";

interface Props {
  visible: boolean;
  meta: IncidentsMeta | null;
}

const { meta, visible } = defineProps<Props>();

const emit = defineEmits<{
  apply: [filter: FilterCondition];
  close: [];
}>();

const selectedField = ref<string | null>(null);
const selectedOperator = ref<FilterOperator | null>(null);
const singleValue = ref("");
const multiValue = ref<string[]>([]);
const dateValue = ref<Date | null>(null);

const fieldConfig = computed(() =>
  FILTERABLE_FIELDS.find((f) => f.field === selectedField.value)
);

const availableOperators = computed(() => {
  if (!fieldConfig.value) return [];
  return OPERATORS_BY_TYPE[fieldConfig.value.type];
});

const enumOptions = computed(() => {
  if (!fieldConfig.value?.metaKey || !meta) return [];
  const values = meta[fieldConfig.value.metaKey];
  return values.map((v) => ({ label: v, value: v }));
});

const inputType = computed<"select" | "multiselect" | "text" | "date" | "none">(() => {
  if (!fieldConfig.value || !selectedOperator.value) return "none";

  if (fieldConfig.value.type === "date") return "date";
  if (selectedOperator.value === "in") return "multiselect";
  if (fieldConfig.value.type === "enum") return "select";
  return "text";
});

const isFormValid = computed(() => {
  if (!selectedField.value || !selectedOperator.value) return false;

  switch (inputType.value) {
    case "text":
      return singleValue.value.trim().length > 0;
    case "select":
      return singleValue.value.length > 0;
    case "multiselect":
      return multiValue.value.length > 0;
    case "date":
      return dateValue.value !== null;
    default:
      return false;
  }
});

watch(selectedField, () => {
  selectedOperator.value = null;
  singleValue.value = "";
  multiValue.value = [];
  dateValue.value = null;
});

watch(selectedOperator, () => {
  singleValue.value = "";
  multiValue.value = [];
  dateValue.value = null;
});

function handleApply(): void {
  if (!selectedField.value || !selectedOperator.value) return;

  let value: string | string[];

  switch (inputType.value) {
    case "multiselect":
      value = multiValue.value;
      break;
    case "date":
      value = dateValue.value?.toISOString() ?? "";
      break;
    default:
      value = singleValue.value;
  }

  emit("apply", {
    key: `custom_${Date.now()}`,
    field: selectedField.value,
    operator: selectedOperator.value,
    value,
  });

  handleClose();
}

function handleClose(): void {
  selectedField.value = null;
  selectedOperator.value = null;
  singleValue.value = "";
  multiValue.value = [];
  dateValue.value = null;
  emit("close");
}

const fieldOptions = FILTERABLE_FIELDS.map((f) => ({
  label: f.label,
  value: f.field,
}));
</script>

<template>
  <Dialog
    :visible="visible"
    header="Add Custom Filter"
    modal
    :closable="true"
    :style="{ width: '28rem' }"
    @update:visible="(val: boolean) => { if (!val) handleClose(); }"
    aria-label="Custom filter dialog"
  >
    <div class="filter-form">
      <!-- Field selector -->
      <div class="form-field">
        <label for="filter-field">Field</label>
        <Select
          id="filter-field"
          v-model="selectedField"
          :options="fieldOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="Select field"
          class="w-full"
          aria-label="Select filter field"
        />
      </div>

      <!-- Operator selector -->
      <div class="form-field">
        <label for="filter-operator">Operator</label>
        <Select
          id="filter-operator"
          v-model="selectedOperator"
          :options="availableOperators"
          optionLabel="label"
          optionValue="value"
          placeholder="Select operator"
          :disabled="!selectedField"
          class="w-full"
          aria-label="Select filter operator"
        />
      </div>

      <!-- Dynamic value input -->
      <div class="form-field">
        <label for="filter-value">Value</label>

        <!-- Enum single select -->
        <Select
          v-if="inputType === 'select'"
          id="filter-value"
          v-model="singleValue"
          :options="enumOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="Select value"
          class="w-full"
          aria-label="Select filter value"
        />

        <!-- Enum multi select (for "in" operator) -->
        <MultiSelect
          v-else-if="inputType === 'multiselect'"
          id="filter-value"
          v-model="multiValue"
          :options="enumOptions"
          optionLabel="label"
          optionValue="value"
          placeholder="Select values"
          class="w-full"
          aria-label="Select multiple filter values"
        />

        <!-- Date picker -->
        <DatePicker
          v-else-if="inputType === 'date'"
          id="filter-value"
          v-model="dateValue"
          showTime
          hourFormat="24"
          class="w-full"
          aria-label="Select date"
        />

        <!-- Free text input -->
        <InputText
          v-else-if="inputType === 'text'"
          id="filter-value"
          v-model="singleValue"
          placeholder="Enter value"
          class="w-full"
          aria-label="Enter filter value"
        />

        <!-- Placeholder when nothing selected -->
        <InputText
          v-else
          disabled
          placeholder="Select field and operator first"
          class="w-full"
        />
      </div>
    </div>

    <template #footer>
      <Button
        label="Cancel"
        severity="secondary"
        text
        @click="handleClose"
        aria-label="Cancel filter"
      />
      <Button
        label="Apply"
        :disabled="!isFormValid"
        @click="handleApply"
        aria-label="Apply filter"
      />
    </template>
  </Dialog>
</template>

<style scoped>
.filter-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-field label {
  font-weight: 600;
  font-size: 0.875rem;
}

.w-full {
  width: 100%;
}
</style>
