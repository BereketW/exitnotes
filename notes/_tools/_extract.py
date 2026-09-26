import pymupdf
import os

base = "/home/birat/Downloads/Telegram Desktop/PPTs/Database Lecture in PDF/"
dest = "/home/birat/exitnotes/notes/_sources/Database_Systems/"
os.makedirs(dest, exist_ok=True)

files = sorted([f for f in os.listdir(base) if f.endswith(".pdf")])

for f in files:
    path = os.path.join(base, f)
    doc = pymupdf.open(path)
    safe = f.replace(" ", "_").replace("-", "_").replace("(", "").replace(")", "").replace(",", "")
    out = os.path.join(dest, safe.replace(".pdf", ".md"))
    with open(out, "w") as fh:
        fh.write(f"# Source extract: {f}\n\n_Pages: {len(doc)}_\n\n")
        for i, page in enumerate(doc, 1):
            fh.write(f"\n## Page {i}\n\n")
            fh.write(page.get_text())
    print(f"OK: {f} -> {out} ({os.path.getsize(out)} bytes)")

print(f"\nTotal: {len(files)} chapters extracted")
