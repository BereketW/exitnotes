import { extractDocumentText } from "@/lib/extract";
import { analyzeBlueprintToCatalog } from "@/lib/notes";

export const runtime = "nodejs";

// Global setup: parse one blueprint into department + courses + per-course
// sections. Preview only — the result is saved via /api/blueprint/save.
export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const pastedText = String(formData.get("blueprintText") ?? "").trim();
    const file = formData.get("file");

    let blueprintText = pastedText;
    if (file instanceof File && file.size > 0) {
      blueprintText = await extractDocumentText(file.name, await file.arrayBuffer());
    }

    if (!blueprintText) {
      return Response.json(
        { error: "Provide a blueprint file or paste blueprint text." },
        { status: 400 },
      );
    }

    const { department, courses, diagnostics } = await analyzeBlueprintToCatalog({
      blueprintText,
    });

    return Response.json({ department, courses, diagnostics });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Blueprint analysis failed." },
      { status: 500 },
    );
  }
}
