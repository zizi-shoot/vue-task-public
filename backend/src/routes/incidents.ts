import type {FastifyInstance} from "fastify";
import {getIncidents, getMeta} from "../services/incidents.service.js";
import type {FilterCondition} from "../types/incident.js";

export async function incidentRoutes(app: FastifyInstance): Promise<void> {
  app.get("/api/incidents", async (request, reply) => {
    const query = request.query as Record<string, string | undefined>;

    const page = Math.max(1, parseInt(query.page ?? "1", 10));
    const pageSize = Math.max(1, Math.min(100, parseInt(query.pageSize ?? "20", 10)));
    const sortField = query.sortField ?? "createdAt";
    const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";

    let filters: FilterCondition[] = [];
    try {
      const raw = query.filters ?? "[]";
      filters = JSON.parse(raw);
    } catch {
      return reply.status(400).send({ error: "Invalid filters JSON" });
    }

    return getIncidents(page, pageSize, sortField, sortOrder, filters);
  });

  app.get("/api/incidents/meta", async () => {
    return getMeta();
  });
}
