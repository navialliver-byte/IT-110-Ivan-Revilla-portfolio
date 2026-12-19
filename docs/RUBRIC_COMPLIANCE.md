# Rubric Compliance Checklist

Source: *IT110 FINALS Portfolio Rubric* (4 pages) and the *IT110 Portfolio Technical Documentation Template*.
Status as of **December 15, 2026** (before deployment).

**Key:** ✅ done and verified · 🟡 ready, needs Ivan to finish or verify · ❌ not done

> The final grade is decided by the instructor. This checklist only shows which rubric items are covered by evidence.

## 1. Design and Web Technologies — 25 pts

| Level 5 requirement | Evidence | Status |
|---|---|---|
| Home, About, Projects/Skills, Contact | `index.html` sections `#home`, `#about`, `#skills`, `#projects`, `#contact` | ✅ |
| Clean, consistent design | Monochrome design system (Table 3 of documentation); custom, not a template | ✅ |
| Responsive | Media queries at 1024/768/480 px; no horizontal scroll at 360/768/1440/1920 px (TC-14) | ✅ |
| Semantic HTML | `header, nav, main, section, article, figure, form, dialog, footer` | ✅ |
| Organized external CSS with Flexbox/Grid | `css/style.css`, 17 commented parts; Grid bento layouts, Flexbox header/buttons | ✅ |
| JavaScript used for real features | 8 features in `js/script.js` (menu, active link, back-to-top, theme, filter, modal, validation, copy) | ✅ |
| No broken links | Internal anchors and PDFs tested (TC-02, TC-03). External profile links: check on live site | 🟡 |
| No console errors | 0 errors during all tests (TC-16) | ✅ (repeat on live site) |
| Can explain own code (Level 1 trap) | Read each commit diff while committing; study `DEFENSE_QUESTIONS.md` | 🟡 Ivan |

## 2. Deployed Online — 20 pts

| Level 5 requirement | Evidence | Status |
|---|---|---|
| Live on Vercel | Static, no-build project ready; `DEPLOYMENT_GUIDE.md` | 🟡 Ivan deploys |
| Works on any device | Tested in Chrome desktop + phone emulation only | 🟡 test real phone, Edge, Firefox |
| Matches latest code in repo | Auto-deploy on every push to `main` | 🟡 check Deployments page |
| Clean URL (e.g. `ivan-revilla.vercel.app`) | Guide step 4 | 🟡 Ivan |

## 3. GitHub Repository — 15 pts

| Level 5 requirement | Evidence | Status |
|---|---|---|
| Public repo with clear name | `ivan-revilla-portfolio` | 🟡 Ivan creates |
| 10+ meaningful commits over several days | 14 snapshot steps + 1 final commit, spread over 5–6 days (`COMMIT_PLAN.md`) | 🟡 Ivan commits on real days |
| Organized folders | `css/ js/ assets/ docs/` | ✅ |
| .gitignore | Present | ✅ |
| README | Complete `README.md` | ✅ (add live URL) |

## 4. Technical Documentation — 25 pts

| Level 5 requirement | Evidence | Status |
|---|---|---|
| All chapters of the template | Chapters 1–7, References, Appendix A, cover, revision history, TOC | ✅ |
| "8 chapters" in rubric | Template has **7** numbered chapters + References + Appendix A. Template kept as is. | 🟡 **Ask instructor** |
| References (APA 7) | 14 references | ✅ |
| Appendices | Appendix A screenshots (desktop + phone) | ✅ (local build) |
| Labeled figures and tables | Figures 1–6, Tables 1–8 | ✅ |
| Design, development, deployment, testing explained | Chapters 3–6 | ✅ / 🟡 add live results |
| Format: A4, Arial 11, 1.15, 1-inch margins, ≤12 pages, guide boxes removed | Template styles kept; 12 pages; all Guide boxes removed | ✅ |
| Own words | Written as a first draft in Ivan's voice | 🟡 Ivan reviews and personalizes |
| PDF named `REVILLA_Ivan_IT110_Documentation.pdf` | `docs/REVILLA_Ivan_IT110_Documentation.pdf` (draft) | 🟡 re-export after deployment |

## 5. Presentation — 15 pts

| Level 5 requirement | Evidence | Status |
|---|---|---|
| Live demo within the time limit | `PRESENTATION_SCRIPT.md` (8-minute and 5-minute versions) | 🟡 time limit unknown |
| Explains design, build, deployment | Script parts 2–8 | ✅ prepared |
| Answers questions confidently | 30 questions in `DEFENSE_QUESTIONS.md` | 🟡 Ivan practices |

## Submission checklist (rubric page 4)

- [ ] Live site link
- [ ] GitHub repo link (public, with README)
- [ ] Technical documentation PDF from the template
- [ ] Desktop and phone screenshots in the appendix
- [x] Home, About, Projects/Skills, Contact
- [ ] All links and images work **on the live site**
- [ ] Presentation ready
