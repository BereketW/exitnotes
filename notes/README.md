# Exit Exam Notes — CSE

Comprehensive study notes for the **National Exit Examination** in Computer Science and Engineering (BSc).

Blueprint source: `Revised_Exit_Exam_Blue_Print_for_Computer_Science_and_Engineering.pdf` (MoE, 2016 E.C.)

## Structure

```
notes/
├── Database_Systems.md         ← you are here
├── _sources/                    ← raw PDF text extracts (reference only)
│   └── Database_Systems/
│       ├── 1_Chapter_One...
│       ├── 2_Chapter_Two...
│       └── ...
├── _tools/                      ← helper scripts (re-extract, outline)
│   ├── _extract.py
│   └── _outline.py
└── README.md                    ← this file
```

## Courses (planned, in order of blueprint weight)

| # | Course | Theme | Weight | Notes |
|---|---|---|---|---|
| 1 | **Database Systems** | System Development | 8.88% | ✅ done |
| 2 | Fundamentals of Software Engineering | System Development | 6.67% | pending |
| 3 | Digital Logic Design | Computer Architecture & OS | 8.88% | pending |
| 4 | Computer Organization & Architecture | Computer Architecture & OS | 6.67% | pending |
| 5 | Operating System | Computer Architecture & OS | 6.67% | pending |
| 6 | Microcontroller & Interfacing | Computer Architecture & OS | 6.67% | pending |
| 7 | Data Communication & Computer Networks | Computer Networking & Security | 8.88% | pending |
| 8 | Computer Systems Security | Computer Networking & Security | 6.67% | pending |
| 9 | Distributed Systems | Computer Networking & Security | 6.67% | pending |
| 10 | Fundamentals of Programming | Programming & Algorithms | 6.67% | pending |
| 11 | Object Oriented Programming | Programming & Algorithms | 6.67% | pending |
| 12 | Data Structures & Algorithms | Programming & Algorithms | 6.67% | pending |
| 13 | Compiler Design | Compiler & Complexity | 6.67% | pending |
| 14 | Introduction to AI | Intelligent Systems | 6.67% | pending |

## Source materials location

`/home/birat/Downloads/Telegram Desktop/PPTs/`
Sub-folders per course. `Database Lecture in PDF/` was used for this first set of notes.

## How to extend (when re-running extraction)

If you add new lecture PDFs to the source folder and want to refresh the extracts:

```bash
# Re-create venv (one time)
/tmp/pdfvenv/bin/pip install pymupdf pymupdf4llm

# Edit /home/birat/exitnotes/notes/_extract.py to point to the new course folder
# Then:
/tmp/pdfvenv/bin/python3 /home/birat/exitnotes/notes/_extract.py
```

## Note format

Each course note follows this structure:
1. Frontmatter (course, weight, theme, tags)
2. Blueprint LOs (mapped to specific sections)
3. Table of contents
4. Concept-by-concept explanation with **examples, ASCII diagrams, key terms, exam tips**
5. Worked examples + practice problems
6. Common pitfalls
7. Exam strategy (time allocation, recall cards)
8. Glossary
9. Related notes (cross-links)
