import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { faker } from "@faker-js/faker";
import {
  INCIDENT_STATUSES,
  SEVERITIES,
  PRIORITIES,
  INCIDENT_TYPES,
  SOURCES,
  TEAMS,
  ENVIRONMENTS,
  REGIONS,
  type Incident,
} from "../types/incident.js";

function generateIncident(index: number): Incident {
  const createdAt = faker.date.recent({ days: 30 });
  const updatedAt = faker.date.between({ from: createdAt, to: new Date() });

  return {
    id: `INC-${String(index + 1).padStart(3, "0")}`,
    title: faker.hacker.phrase(),
    description: faker.lorem.sentences({ min: 1, max: 3 }),
    status: faker.helpers.arrayElement([...INCIDENT_STATUSES]),
    severity: faker.helpers.arrayElement([...SEVERITIES]),
    priority: faker.helpers.arrayElement([...PRIORITIES]),
    type: faker.helpers.arrayElement([...INCIDENT_TYPES]),
    assignee: faker.person.fullName(),
    reporter: faker.person.fullName(),
    team: faker.helpers.arrayElement([...TEAMS]),
    source: faker.helpers.arrayElement([...SOURCES]),
    environment: faker.helpers.arrayElement([...ENVIRONMENTS]),
    region: faker.helpers.arrayElement([...REGIONS]),
    createdAt: createdAt.toISOString(),
    updatedAt: updatedAt.toISOString(),
  };
}

const TOTAL_INCIDENTS = 300;
const incidents: Incident[] = Array.from({ length: TOTAL_INCIDENTS }, (_, i) =>
  generateIncident(i)
);

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(__dirname, "../data/incidents.json");

writeFileSync(outputPath, JSON.stringify(incidents, null, 2), "utf-8");
console.log(`Generated ${TOTAL_INCIDENTS} incidents -> ${outputPath}`);
