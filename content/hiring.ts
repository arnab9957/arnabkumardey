import type { HiringRole } from "./types";

/**
 * Open roles. Only shown when siteConfig.features.hiring is true.
 * TODO (owner): replace the placeholder below with real roles before enabling.
 */
export const hiringRoles: HiringRole[] = [
  {
    id: "todo-role",
    title: "TODO: role title",
    type: "TODO: e.g. Part-time / Contract",
    location: "Remote",
    description: { en: "TODO: describe the work." },
    requirements: ["TODO: requirement 1", "TODO: requirement 2"],
  },
];
