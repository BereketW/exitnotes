import { saveBlueprint } from "@/lib/blueprint-store";
import type { CatalogCourseDraft } from "@/lib/notes";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      department?: string;
      courses?: CatalogCourseDraft[];
    };

    const courses = (body.courses ?? []).filter((course) => course.title?.trim());
    if (courses.length === 0) {
      return Response.json(
        { error: "The blueprint has no courses to save." },
        { status: 400 },
      );
    }

    const blueprint = saveBlueprint({
      department: body.department?.trim() || "Department",
      courses: courses.map((course) => ({
        title: course.title.trim(),
        description: course.description,
        sections: course.sections ?? [],
      })),
    });

    return Response.json({ blueprint });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Failed to save blueprint." },
      { status: 500 },
    );
  }
}
