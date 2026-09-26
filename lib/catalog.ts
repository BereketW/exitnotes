import { builtInCourses } from "@/lib/courses";
import { getBlueprint, type BlueprintCourse } from "@/lib/blueprint-store";

// A resolved course always carries sections (empty for built-in fallback courses).
export type CatalogCourse = BlueprintCourse;

export function isConfigured(): boolean {
  return getBlueprint() !== null;
}

export function getDepartment(): string | null {
  return getBlueprint()?.department ?? null;
}

export function getCourses(): CatalogCourse[] {
  const blueprint = getBlueprint();
  if (blueprint) {
    return blueprint.courses;
  }
  return builtInCourses.map((course) => ({
    id: course.id,
    title: course.title,
    description: course.description,
    sections: [],
  }));
}

export function getCourseById(id: string): CatalogCourse | undefined {
  return getCourses().find((course) => course.id === id);
}
