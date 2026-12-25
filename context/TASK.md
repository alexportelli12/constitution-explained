# TASK.md — Maltese Constitution Explained Task Log

> This file tracks **active**, **completed**, and **discovered** tasks.
> Always update this file **before starting a task** and **immediately after completing one**.

---

## ✅ Completed Tasks

| Date       | Task ID               | Description                                                                                                                                       | Owner  |
| ---------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 2026-12-25 | `feat-refined-reader` | New interface: a reader with contents, search and law beside meaning; harbour pictures throughout                                                 | Claude |
| 2026-12-24 | `feat-rebuild-opus`   | New design, pictures and codebase; page for every article; search, questions, words; static HTML                                                  | Claude |
| 2026-12-25 | `feat-reader-first`   | The home page asks who is reading; chapter lines for each level; questions first; the law one step away; one set of small movements on every page | Claude |
| 2026-12-25 | `feat-living-harbour` | Moving harbour on the home page, night pictures, new logo and typeface, animated page changes, law and meaning side by side                       | Claude |

---

## 🚧 In Progress

| Task ID | Description | Owner | Started |
| ------- | ----------- | ----- | ------- |
|         |             |       |         |

---

## 🆕 New Tasks

> Add new tasks here before starting them. Use `YYYY-MM-DD` format.

| Date | Task ID | Description | Owner |
| ---- | ------- | ----------- | ----- |
|      |         |             |       |

---

## 🔍 Discovered During Work

> Log new bugs, improvement ideas, or tech debt here.

| Date       | Area         | Description                                                                                                                                                                            | Suggested Action                                       |
| ---------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| 2026-12-24 | Legal text   | 30 articles do not match the official Constitution (`content/official-check.json`)                                                                                                     | Replace them with the text from legislation.mt         |
| 2026-12-24 | Legal text   | Article 5A and the four schedules are missing                                                                                                                                          | Add them                                               |
| 2026-12-24 | History      | Three texts say neutrality entered the Constitution in 1974; the official text dates it to Act IV of 1987                                                                              | Correct the texts, then remove the note on `/history/` |
| 2026-12-24 | Explanations | Chapter 5 says a President can be chosen twice; chapter 10 (age 15) gives the Public Service Commission the Prime Minister's decisions; the adult overview lists the schedules wrongly | Correct the texts, then remove `src/content/notes.ts`  |

---

## 🧾 Task ID Convention

| Prefix      | Meaning                     |
| ----------- | --------------------------- |
| `feat-`     | New feature implementation  |
| `fix-`      | Bug fix                     |
| `refactor-` | Code restructuring          |
| `test-`     | Testing-related task        |
| `intl-`     | Internationalization/i18n   |
| `doc-`      | Documentation update        |
| `ci-`       | CI/CD or deployment-related |

---

## 🔄 Maintenance Tips

- Use clear, concise task IDs and descriptions.
- Assign an owner to every task — person or agent.
- Keep this file current and clean up abandoned entries regularly.
