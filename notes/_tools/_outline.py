import pymupdf
import os

base = "/home/birat/Downloads/Telegram Desktop/PPTs/Database Lecture in PDF/"
dest = "/home/birat/exitnotes/notes/_sources/Database_Systems/"

for fname in sorted(os.listdir(base)):
    if not fname.endswith(".pdf"):
        continue
    path = os.path.join(base, fname)
    doc = pymupdf.open(path)
    sections = []
    for i, page in enumerate(doc, 1):
        text = page.get_text()
        lines = [l.strip() for l in text.split("\n") if l.strip()]
        if lines:
            header = lines[0]
            if 5 < len(header) < 80 and not header.startswith("10/") and not header.startswith("06/") and not header[0].isdigit():
                sections.append(f"  p{i}: {header}")
    print(f"\n=== {fname} ({len(doc)} pages) ===")
    print("\n".join(sections[:40]))
