import ky from "ky";
import type { IncidentsResponse, IncidentsMeta, FilterCondition } from "@/types/incident";

const api = ky.create({
  prefixUrl: "http://localhost:3001/api",
  timeout: 10000,
});

export interface FetchIncidentsParams {
  page: number;
  pageSize: number;
  sortField: string;
  sortOrder: "asc" | "desc";
  filters: FilterCondition[];
}

export async function fetchIncidents(params: FetchIncidentsParams): Promise<IncidentsResponse> {
  return api
    .get("incidents", {
      searchParams: {
        page: params.page,
        pageSize: params.pageSize,
        sortField: params.sortField,
        sortOrder: params.sortOrder,
        filters: JSON.stringify(params.filters),
      },
    })
    .json<IncidentsResponse>();
}

export async function fetchMeta(): Promise<IncidentsMeta> {
  return api.get("incidents/meta").json<IncidentsMeta>();
}
