import Fastify from "fastify";
import cors from "@fastify/cors";
import { incidentRoutes } from "./routes/incidents.js";

const app = Fastify({ logger: true });

await app.register(cors, {
  origin: "http://localhost:5173",
});

await app.register(incidentRoutes);

try {
  await app.listen({ port: 3001 });
  console.log("Server running at http://localhost:3001");
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
