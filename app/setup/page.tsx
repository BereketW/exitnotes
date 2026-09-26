import Link from "next/link";
import BlueprintSetup from "@/components/blueprint-setup";
import { getBlueprint } from "@/lib/blueprint-store";

export const dynamic = "force-dynamic";

export default function SetupPage() {
  const existing = getBlueprint();

  return (
    <main className="min-h-screen bg-[#f6f2e8] text-[#17130f]">
      <div className="mx-auto max-w-4xl px-5 py-6 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between gap-4">
          <Link href="/" className="text-sm font-black uppercase tracking-[0.24em]">
            ExitNotes
          </Link>
          {existing && (
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-[0.18em] text-[#635a4d] hover:text-[#d9482e]"
            >
              Back to dashboard
            </Link>
          )}
        </nav>

        <header className="mt-8">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#d9482e]">
            One-time setup
          </p>
          <h1 className="mt-4 text-4xl font-black leading-none sm:text-6xl">
            Upload your exit-exam blueprint.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#4d463e]">
            The blueprint seeds everything: the department, the full course list,
            and each course&apos;s exam sections. Upload it once (PPTX, PDF, TXT,
            or MD), review what was detected, then save.
          </p>
        </header>

        {existing && (
          <p className="mt-6 border border-[#17130f]/15 bg-white p-4 text-sm font-bold shadow-[6px_6px_0_#d9482e]">
            Current setup: {existing.department} · {existing.courses.length} course
            {existing.courses.length === 1 ? "" : "s"}. Uploading a new blueprint
            replaces it.
          </p>
        )}

        <div className="mt-8">
          <BlueprintSetup />
        </div>
      </div>
    </main>
  );
}
