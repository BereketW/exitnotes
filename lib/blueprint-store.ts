import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { BlueprintSection } from "@/lib/notes";

export type BlueprintCourse = {
  id: string;
  title: string;
  description?: string;
  sections: BlueprintSection[];
};

export type Blueprint = {
  department: string;
  createdAt: string;
  courses: BlueprintCourse[];
};

const DATA_DIR = join(process.cwd(), ".data");
const BLUEPRINT_PATH = join(DATA_DIR, "blueprint.json");

const globalForBlueprint = globalThis as typeof globalThis & {
  exitBlueprint?: Blueprint | null;
  exitBlueprintLoaded?: boolean;
};

export function getBlueprint(): Blueprint | null {
  if (globalForBlueprint.exitBlueprintLoaded) {
    return globalForBlueprint.exitBlueprint ?? null;
  }

  try {
    const raw = readFileSync(BLUEPRINT_PATH, "utf8");
    globalForBlueprint.exitBlueprint = JSON.parse(raw) as Blueprint;
  } catch {
    globalForBlueprint.exitBlueprint = null;
  }

  globalForBlueprint.exitBlueprintLoaded = true;
  return globalForBlueprint.exitBlueprint ?? null;
}

export function saveBlueprint(input: {
  department: string;
  courses: Array<{
    title: string;
    description?: string;
    sections: BlueprintSection[];
  }>;
}): Blueprint {
  const usedIds = new Set<string>();
  const courses: BlueprintCourse[] = input.courses.map((course) => ({
    id: uniqueSlug(course.title, usedIds),
    title: course.title,
    description: course.description,
    sections: course.sections,
  }));

  const blueprint: Blueprint = {
    department: input.department,
    createdAt: new Date().toISOString(),
    courses,
  };

  mkdirSync(DATA_DIR, { recursive: true });
  writeFileSync(BLUEPRINT_PATH, JSON.stringify(blueprint, null, 2), "utf8");

  globalForBlueprint.exitBlueprint = blueprint;
  globalForBlueprint.exitBlueprintLoaded = true;
  return blueprint;
}

export function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "course"
  );
}

function uniqueSlug(title: string, used: Set<string>) {
  const base = slugify(title);
  let candidate = base;
  let counter = 2;
  while (used.has(candidate)) {
    candidate = `${base}-${counter}`;
    counter += 1;
  }
  used.add(candidate);
  return candidate;
}
