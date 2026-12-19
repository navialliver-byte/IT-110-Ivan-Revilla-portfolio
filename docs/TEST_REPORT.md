# Test Report

**Project:** Ivan Jeff A. Revilla Portfolio Website
**Test date:** December 15, 2026
**Build tested:** final source (same files as commit step 14), served locally with `python -m http.server`
**Browser:** Google Chrome (headless), driven by Playwright; accessibility by axe-core; performance by Lighthouse 13.8

> **Scope note:** Everything below was tested on a **local copy before deployment**, in Chrome only. Results on the live Vercel URL, in other browsers, and on real phones are listed under *Requires user verification* and must be done by Ivan.

Status key: **Passed** · **Failed** · **Not tested** · **Requires user verification**

## 1. Automated functional tests (18/18 passed)

The "A-" IDs are the automated script's checks. The documentation's Table 6 groups them into TC-01 to TC-16.

| ID | Req. | Test | Actual result | Status |
|---|---|---|---|---|
| A-01 | FR-01 | Home shows name, photo, intro | h1="Ivan Jeff A. Revilla", photo loaded=true | **Passed** |
| A-02 | FR-02 | Each nav link scrolls to its section and is highlighted | about: top=80px active=#about; skills: top=80px active=#skills; projects: top=80px active=#projects; contact: top=80px active=#contact; home: top=61px active=#home | **Passed** |
| A-03 | FR-05, NFR-04 | All images load and have alt text | 9/9 loaded, 9/9 with alt | **Passed** |
| A-04 | FR-03 | Internal file links (certificate PDFs) return HTTP 200 | 4 links checked | **Passed** |
| A-05 | FR-02 | Every in-page anchor points to an existing element |  | **Passed** |
| A-06 | FR-10 | Back-to-top button appears after scrolling and returns to top | visible=true, scrollY after click=0 | **Passed** |
| A-07 | FR-08 | Theme toggle switches dark to light | before=dark, after=light, body bg=rgb(250, 250, 250) | **Passed** |
| A-08 | FR-08 | Theme choice persists after reload (localStorage) | after reload=light, localStorage=light | **Passed** |
| A-09 | FR-09 | Project filter shows the right projects | {"web":4,"database":2,"vision":1,"all":4} | **Passed** |
| A-10 | FR-09 | Project details modal opens, shows data, closes with Esc and X, returns focus | title="PAMAHAGI – Disaster Relief Inventory Management System", features=4, focus returned to=pamahagi, repo link=https://github.com/navialliver-byte/ivan-revilla-portfolio | **Passed** |
| A-11 | FR-06 | Form blocks empty and invalid input with clear messages | empty submit errors=4, focus=name, invalid email message="Please enter a valid email address, like name@example.com." | **Passed** |
| A-12 | FR-06 | Valid form triggers the mailto: link and shows an honest status (no fake "sent"); actual email app opening verified separately by user | status="Your email app should now open with your message filled in. Press Send there to …", page stayed at http://localhost:8765/#home | **Passed** |
| A-13 | FR-06 | Copy button copies the email address | clipboard="Navialliver@gmail.com" | **Passed** |
| A-14 | FR-07 | Mobile hamburger menu opens, navigates, and closes (360 px) | hidden→visible, aria-expanded=true, closed after link=true, projects top=146px, Esc closes=true | **Passed** |
| A-15 | NFR-01 | No horizontal scrolling at 360 px | scrollWidth=360 | **Passed** |
| A-16 | NFR-04 | Keyboard: skip link first, visible focus ring on every stop | first=skip-link Skip to main content; next: View Projects[ring] / Contact Me[ring] / GitHub profile (opens in a new tab)[ring] / LinkedIn profile (opens in a new tab)[ring] / Facebook profile (opens in a new tab)[ring] / Send an email[ring] / View PDF of the W | **Passed** |
| A-17 | NFR-04 | axe-core accessibility scan (WCAG 2 A/AA + best practice), dark and light | {"dark":[],"light":[]} | **Passed** |
| A-18 | NFR-05 | No JavaScript console errors or failed requests during all tests |  | **Passed** |

## 2. Responsive layout

| Width (px) | Device class | Horizontal scroll | Layout | Status |
|---|---|---|---|---|
| 360 | Small Android phone | None (scrollWidth = 360) | 1 column, menu button | **Passed** |
| 390 | iPhone-size phone (emulated) | None | 1 column, menu button | **Passed** |
| 768 | Tablet portrait | None | 2-column bento, menu button | **Passed** |
| 1440 | Laptop | None | 6-column bento, full navigation | **Passed** |
| 1920 | Full HD monitor | None | Same, centered 1120 px container | **Passed** |

Screenshots: `docs/screenshots/`.

## 3. Lighthouse (local, before deployment)

| Category | Mobile | Desktop |
|---|---|---|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Mobile metrics: First Contentful Paint 1.1 s, Largest Contentful Paint 1.4 s, Total Blocking Time 0 ms, Cumulative Layout Shift 0.
These are **local** results. Record the **live-site** results using the steps in `DEPLOYMENT_GUIDE.md` §5; they may differ.

| Live-site Lighthouse (mobile) | Score |
|---|---|
| Performance | ____ |
| Accessibility | ____ |
| Best Practices | ____ |
| SEO | ____ |

## 4. Requires user verification (not tested here)

| Test | Why not tested here | Result |
|---|---|---|
| Live Vercel URL loads publicly (incognito) | Not deployed yet | ____ |
| Live site matches latest commit (Vercel Deployments page) | Not deployed yet | ____ |
| Valid contact form actually opens an email app | No email app in the test environment; the status message and validation were verified | ____ |
| GitHub, LinkedIn, Facebook links open the right profiles | External sites cannot be opened from the test environment | ____ |
| Microsoft Edge (Windows 11) | Not available here | ____ |
| Mozilla Firefox | Not tested | ____ |
| Real Android phone (Chrome) | Not available here | ____ |
| iPhone (Safari) | Not available here; Safari is not claimed as tested | ____ |

## 5. Defects found and fixed

| # | Problem | Fix | Retest |
|---|---|---|---|
| 1 | Logo link failed Lighthouse "label-content-name-mismatch" | Removed the aria-label so visible text is the name | Passed |
| 2 | Profile photo filled the first screen on 360–390 px phones | Photo 200 px on phones; caption hidden | Passed |
| 3 | Mobile-menu shadow showed under desktop nav in light mode | Shadow moved to `--menu-shadow`, used only by the mobile menu | Passed |
| 4 | Phone navigation would stay hidden if JavaScript failed | Hiding rules apply only with the `js` class | Passed |
| 5 | Main image not prioritized (Lighthouse) | `fetchpriority="high"` on the profile photo | Passed |

No known open defects.
