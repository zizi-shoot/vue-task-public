export const INCIDENT_STATUSES = ["open", "investigating", "resolved", "closed"] as const;
export const SEVERITIES = ["critical", "high", "medium", "low"] as const;
export const PRIORITIES = ["P1", "P2", "P3", "P4"] as const;
export const INCIDENT_TYPES = ["bug", "security", "performance", "infrastructure", "network"] as const;
export const SOURCES = ["monitoring", "manual", "automated", "customer"] as const;
export const TEAMS = ["Platform", "Backend", "Frontend", "DevOps", "Security"] as const;
export const ENVIRONMENTS = ["production", "staging", "development"] as const;
export const REGIONS = ["us-east", "us-west", "eu-west", "ap-south"] as const;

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
