"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { CatalogCourseDraft } from "@/lib/notes";

type SetupState = "idle" | "analyzing" | "preview" | "saving" | "error";

export default function BlueprintSetup() {
  const router = useRouter();
  const [status, setStatus] = useState<SetupState>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [department, setDepartment] = useState("");
  const [courses, setCourses] = useState<CatalogCourseDraft[] | null>(null);
  const [error, setError] = useState("");

  async function analyze() {
    if (!file && !text.trim()) {
      setError("Add a blueprint file or paste the blueprint text first.");
      return;
    }

    setStatus("analyzing");
    setError("");
    setCourses(null);

    const formData = new FormData();
    formData.append("blueprintText", text);
    if (file) {
      formData.append("file", file);
    }

    const response = await fetch("/api/blueprint/analyze", {
      method: "POST",
      body: formData,
    });
    const payload = await response.json();

    if (!response.ok) {
      setError(payload.error ?? "Blueprint analysis failed.");
      setStatus("error");
      return;
    }

    setDepartment(payload.department ?? "");
    setCourses(payload.courses ?? []);
    setStatus("preview");
  }

  async function save() {
    if (!courses || courses.length === 0) {
      return;
    }
    setStatus("saving");
    setError("");

    const response = await fetch("/api/blueprint/save", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ department, courses }),
    });
    const payload = await response.json();

    if (!response.ok) {
      setError(payload.error ?? "Failed to save blueprint.");
      setStatus("error");
      return;
    }

    router.push("/");
    router.refresh();
  }

  const totalSections = courses?.reduce((sum, c) => sum + c.sections.length, 0) ?? 0;

  return (
    <div className="border border-[#17130f]/15 bg-white p-5 shadow-[8px_8px_0_#17130f]">
      <label className="flex cursor-pointer items-center justify-between gap-4 border-2 border-dashed border-[#17130f]/25 bg-[#fdf9ef] px-4 py-4 text-sm transition-colors hover:border-[#d9482e]">
        <span className="truncate font-bold">
          {file ? file.name : "Choose blueprint file (PPTX, PDF, TXT, MD)"}
        </span>
        <span className="shrink-0 text-xs font-black uppercase tracking-[0.18em] text-[#d9482e]">
          Browse
        </span>
        <input
          className="sr-only"
          type="file"
          accept=".pptx,.pdf,.txt,.md,.markdown"
          onChange={(event) => {
            setFile(event.target.files?.[0] ?? null);
            setCourses(null);
            setStatus("idle");
          }}
        />
      </label>

      <textarea
        className="mt-3 min-h-32 w-full resize-y border border-[#17130f]/20 bg-[#fdf9ef] p-4 text-base outline-none focus:border-[#d9482e]"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="…or paste the blueprint text (courses, units, exam sections, marks)."
      />

      <button
        className="mt-3 h-12 w-full bg-[#17130f] px-5 text-sm font-black uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#2c2419] disabled:cursor-not-allowed disabled:bg-[#c9c1b5]"
        type="button"
        disabled={status === "analyzing" || status === "saving" || (!file && !text.trim())}
        onClick={analyze}
      >
        {status === "analyzing"
          ? "Analyzing blueprint…"
          : courses
            ? "Re-analyze"
            : "Analyze blueprint"}
      </button>

      {error && (
        <p className="mt-4 border border-[#d9482e] bg-[#fff1ed] p-3 text-sm font-bold text-[#9f2d1d]">
          {error}
        </p>
      )}

      {courses && (
        <div className="mt-6 border-t border-[#17130f]/15 pt-5">
          <label className="block">
            <span className="text-xs font-black uppercase tracking-[0.18em] text-[#635a4d]">
              Department
            </span>
            <input
              className="mt-2 w-full border border-[#17130f]/20 bg-[#fdf9ef] p-3 text-lg font-black outline-none focus:border-[#d9482e]"
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
            />
          </label>

          <p className="mt-4 text-xs font-black uppercase tracking-[0.18em] text-[#635a4d]">
            {courses.length} course{courses.length === 1 ? "" : "s"} · {totalSections}{" "}
            exam section{totalSections === 1 ? "" : "s"} detected
          </p>

          <div className="mt-3 space-y-3">
            {courses.map((course, index) => (
              <div
                key={`${course.title}-${index}`}
                className="border border-[#17130f]/15 bg-[#fdf9ef] p-3"
              >
                <p className="font-black">
                  {index + 1}. {course.title}
                </p>
                {course.description && (
                  <p className="mt-1 text-sm text-[#635a4d]">{course.description}</p>
                )}
                {course.sections.length > 0 && (
                  <ul className="mt-2 space-y-1 text-sm text-[#4d463e]">
                    {course.sections.map((section, sIndex) => (
                      <li key={sIndex}>
                        <span className="font-bold">{section.title}</span>
                        {section.weight ? (
                          <span className="text-[#d9482e]"> ({section.weight})</span>
                        ) : null}
                        {section.keyPoints.length > 0 && (
                          <span className="text-[#635a4d]">
                            {" "}
                            — {section.keyPoints.length} key point
                            {section.keyPoints.length === 1 ? "" : "s"}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <button
            className="mt-5 h-12 w-full bg-[#d9482e] px-5 text-sm font-black uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#b73622] disabled:cursor-not-allowed disabled:bg-[#c9c1b5]"
            type="button"
            disabled={status === "saving" || courses.length === 0}
            onClick={save}
          >
            {status === "saving" ? "Saving…" : "Use this setup →"}
          </button>
        </div>
      )}
    </div>
  );
}
