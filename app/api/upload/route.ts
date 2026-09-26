import { extractPptxText, orderDecks, type ExtractedDeck, type SlideText } from "@/lib/pptx";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const files = formData
      .getAll("files")
      .filter((item): item is File => item instanceof File);

    if (files.length === 0) {
      return Response.json(
        { error: "Upload at least one PPTX or PDF file." },
        { status: 400 },
      );
    }

    const extracted = await Promise.all(
      files.map(async (file) => {
        const ext = file.name.toLowerCase().split(".").pop() ?? "";
        if (ext === "pptx") {
          return extractPptxText(file.name, await file.arrayBuffer());
        }
        if (ext === "pdf") {
          return extractPdfAsDeck(file.name, await file.arrayBuffer());
        }
        throw new Error(`Unsupported format ".${ext}". Use PPTX or PDF.`);
      }),
    );

    // Order by the sequence inferred from each filename (lecture/chapter/week
    // numbers) so generation and the raw export follow the real lecture order.
    const decks = orderDecks(extracted);

    return Response.json({ decks });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Upload failed." },
      { status: 500 },
    );
  }
}

async function extractPdfAsDeck(
  fileName: string,
  bytes: ArrayBuffer,
): Promise<ExtractedDeck> {
  // pdf-parse is CommonJS; lazy import keeps it off the client path.
  const pdfParse = (await import("pdf-parse/lib/pdf-parse.js")).default as (
    data: Buffer,
  ) => Promise<{ text: string; numpages: number }>;
  const result = await pdfParse(Buffer.from(bytes));
  const text = result.text.trim();
  if (!text) {
    throw new Error(
      "No text found in the PDF. It may be a scanned/image-only document.",
    );
  }

  // Pages are typically separated by form-feed characters.
  const pageTexts = text.split(/\f/).filter(Boolean);
  const slides: SlideText[] =
    pageTexts.length > 1
      ? pageTexts.map((pageText, i) => ({
          slideNumber: i + 1,
          text: reflowPdfText(pageText.trim()),
        }))
      : [{ slideNumber: 1, text: reflowPdfText(text) }];

  return {
    fileName,
    slides,
    rawText: slides
      .map((s) => `Slide ${s.slideNumber}\n${s.text}`)
      .join("\n\n"),
  };
}

/**
 * PDF text extraction places each word on its own line. This rejoins
 * intra-paragraph lines into proper sentences, preserving only blank-line
 * paragraph breaks.
 */
function reflowPdfText(text: string): string {
  return text
    .split(/\n\n+/)
    .filter(Boolean)
    .map((para) =>
      para
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .join(" "),
    )
    .join("\n\n");
}
