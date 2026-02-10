import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type {
  Incident,
  FilterCondition,
  IncidentsResponse,
  IncidentsMeta,
} from "../types/incident.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = resolve(__dirname, "../data/incidents.json");

const allIncidents: Incident[] = JSON.parse(
  readFileSync(dataPath, "utf-8")
);

console.log(`Loaded ${allIncidents.length} incidents into memory`);

function matchesFilter(incident: Incident, filter: FilterCondition): boolean {
  const fieldValue = incident[filter.field as keyof Incident];
  if (fieldValue === undefined) return false;

  const val = String(fieldValue).toLowerCase();

  switch (filter.operator) {
    case "equals":
      return val === String(filter.value).toLowerCase();

    case "not_equals":
      return val !== String(filter.value).toLowerCase();

    case "contains":
      return val.includes(String(filter.value).toLowerCase());

    case "gt":
      return fieldValue > String(filter.value);

    case "lt":
      return fieldValue < String(filter.value);

    case "in": {
      const allowed = Array.isArray(filter.value) ? filter.value : [filter.value];
      return allowed.map((v) => v.toLowerCase()).includes(val);
    }

    default:
      return true;
  }
}

let requestCount = -1;

export async function getIncidents(
  page: number,
  pageSize: number,
  sortField: string,
  sortOrder: string,
  filters: FilterCondition[]
): Promise<IncidentsResponse> {
  requestCount++;
  const isSlowRequest = requestCount % 2 !== 0;
  const baseDelay = isSlowRequest ? 800 : 100;
  const jitter = Math.random() * (isSlowRequest ? 600 : 200);
  await new Promise(resolve => setTimeout(resolve, baseDelay + jitter));

  let result = allIncidents;
  if (filters.length > 0) {
    result = result.filter((incident) =>
      filters.every((f) => matchesFilter(incident, f))
    );
  }

  const order = sortOrder === "asc" ? 1 : -1;

  result = [...result].sort((a, b) => {
    const aVal = a[sortField as keyof Incident] ?? "";
    const bVal = b[sortField as keyof Incident] ?? "";
    if (aVal < bVal) return -1 * order;
    if (aVal > bVal) return 1 * order;
    return 0;
  });

  const total = result.length;

  const start = (page - 1) * pageSize;
  const data = result.slice(start, start + pageSize);

  return { data, total, page, pageSize };
}

export function getMeta(): IncidentsMeta {
  const unique = (field: keyof Incident): string[] =>
    [...new Set(allIncidents.map((i) => i[field]))].sort();

  return {
    statuses: unique("status"),
    severities: unique("severity"),
    priorities: unique("priority"),
    types: unique("type"),
    teams: unique("team"),
    assignees: unique("assignee"),
    reporters: unique("reporter"),
    sources: unique("source"),
    environments: unique("environment"),
    regions: unique("region"),
  };
}
