export const INCIDENT_STATUSES = ["open", "investigating", "resolved", "closed"] as const;
export const SEVERITIES = ["critical", "high", "medium", "low"] as const;
export const PRIORITIES = ["P1", "P2", "P3", "P4"] as const;
export const INCIDENT_TYPES = ["bug", "security", "performance", "infrastructure", "network"] as const;
export const SOURCES = ["monitoring", "manual", "automated", "customer"] as const;

export type IncidentStatus = (typeof INCIDENT_STATUSES)[number];
export type Severity = (typeof SEVERITIES)[number];
export type Priority = (typeof PRIORITIES)[number];
export type IncidentType = (typeof INCIDENT_TYPES)[number];
export type IncidentSource = (typeof SOURCES)[number];

export interface Incident {
  id: string;
  title: string;
  description: string;
  status: IncidentStatus;
  severity: Severity;
  priority: Priority;
  type: IncidentType;
  assignee: string;
  reporter: string;
  team: string;
  source: IncidentSource;
  environment: string;
  region: string;
  createdAt: string;
  updatedAt: string;
}

export type FilterOperator = "equals" | "not_equals" | "contains" | "gt" | "lt" | "in";

export interface FilterCondition {
  key: string;
  field: string;
  operator: FilterOperator;
  value: string | string[];
}

export interface IncidentsResponse {
  data: Incident[];
  total: number;
  page: number;
  pageSize: number;
}

export interface IncidentsMeta {
  statuses: string[];
  severities: string[];
  priorities: string[];
  types: string[];
  teams: string[];
  assignees: string[];
  reporters: string[];
  sources: string[];
  environments: string[];
  regions: string[];
}

export type FieldType = "enum" | "string" | "date";

export interface FieldConfig {
  label: string;
  field: string;
  type: FieldType;
  metaKey?: keyof IncidentsMeta;
}

export const FILTERABLE_FIELDS: FieldConfig[] = [
  { label: "ID", field: "id", type: "string" },
  { label: "Status", field: "status", type: "enum", metaKey: "statuses" },
  { label: "Severity", field: "severity", type: "enum", metaKey: "severities" },
  { label: "Priority", field: "priority", type: "enum", metaKey: "priorities" },
  { label: "Type", field: "type", type: "enum", metaKey: "types" },
  { label: "Team", field: "team", type: "enum", metaKey: "teams" },
  { label: "Assignee", field: "assignee", type: "enum", metaKey: "assignees" },
  { label: "Reporter", field: "reporter", type: "enum", metaKey: "reporters" },
  { label: "Source", field: "source", type: "enum", metaKey: "sources" },
  { label: "Environment", field: "environment", type: "enum", metaKey: "environments" },
  { label: "Region", field: "region", type: "enum", metaKey: "regions" },
  { label: "Title", field: "title", type: "string" },
  { label: "Description", field: "description", type: "string" },
  { label: "Created At", field: "createdAt", type: "date" },
  { label: "Updated At", field: "updatedAt", type: "date" },
];

export const OPERATORS_BY_TYPE: Record<FieldType, { label: string; value: FilterOperator }[]> = {
  enum: [
    { label: "Equals", value: "equals" },
    { label: "Not Equals", value: "not_equals" },
    { label: "In", value: "in" },
  ],
  string: [
    { label: "Equals", value: "equals" },
    { label: "Not Equals", value: "not_equals" },
    { label: "Contains", value: "contains" },
  ],
  date: [
    { label: "Equals", value: "equals" },
    { label: "After", value: "gt" },
    { label: "Before", value: "lt" },
  ],
};
