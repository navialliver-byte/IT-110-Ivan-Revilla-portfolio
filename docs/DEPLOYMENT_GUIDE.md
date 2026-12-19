# Vercel Deployment Guide

The portfolio is a **static website** (HTML, CSS, JavaScript, images). Vercel serves the files as they are. There is no build step, no server code, and no settings file needed.

> Do this after your **first push** to GitHub (Day 1 of the commit plan). From then on, every `git push` updates the live site automatically, so the live site always matches the latest commit — which is what the rubric checks.

---

## 1. Sign in to Vercel

1. Go to https://vercel.com and click **Log In**.
2. Choose **Continue with GitHub** and sign in as **navialliver-byte**. (You already have a Hobby (free) account.)

## 2. Connect GitHub and import the repository

1. On the dashboard click **Add New…** → **Project**.
2. Under **Import Git Repository**, find `ivan-revilla-portfolio`.
   - If it is not listed, click **Adjust GitHub App Permissions** (or **Configure GitHub App**), allow access to `ivan-revilla-portfolio` (or all repositories), save, and return.
3. Click **Import**.

## 3. Configure the project

| Setting | Value |
|---|---|
| **Project Name** | `ivan-revilla` (this becomes the address `ivan-revilla.vercel.app` if it is free) |
| **Framework Preset** | **Other** |
| **Root Directory** | `./` (leave as is — `index.html` is at the top level) |
| **Build Command** | leave empty / default (override off) |
| **Output Directory** | leave empty / default |
| **Install Command** | leave empty / default |
| **Environment Variables** | none |

Click **Deploy**. It usually finishes in under a minute.

## 4. Get a clean public URL

1. When it says **Congratulations**, click **Continue to Dashboard**.
2. Your address is shown under **Domains**, e.g. `https://ivan-revilla.vercel.app`.
3. If Vercel added random letters (e.g. `ivan-revilla-abc123.vercel.app`) or you want another name:
   **Project → Settings → Domains → Edit** the `.vercel.app` domain → type e.g. `ivan-revilla.vercel.app` or `ivanrevilla.vercel.app` → **Save**. If it is taken, try another clean variation.
4. Use only this production domain in your submission. Do **not** submit long preview URLs that contain `-git-` or random hashes.

## 5. Test the deployed website

Open the live URL and check (write the results in `docs/TEST_REPORT.md` and Chapter 6 of the documentation):

- [ ] Opens in a private/incognito window (proves it is public)
- [ ] All 5 navigation links work; mobile menu works on your phone
- [ ] Profile photo, project images, and certificate images load
- [ ] Each certificate **View PDF** opens
- [ ] GitHub, LinkedIn, and Facebook links open the right profiles
- [ ] Theme toggle works and is remembered after refresh
- [ ] Project filter and **View details** work
- [ ] Contact form shows errors for empty fields; a valid form opens your email app (Gmail app on Android / Mail on iPhone / Outlook or default mail app on Windows)
- [ ] **F12 → Console**: no red errors
- [ ] Phone: no sideways scrolling
- [ ] Also test in **Edge** and (if possible) **Firefox**, and on a real **Android or iPhone**

### Run Lighthouse on the live site

1. Open the live URL in **Chrome** in an **Incognito** window (extensions can lower scores).
2. Press **F12** → open the **Lighthouse** tab (click **»** if hidden).
3. Mode: **Navigation**. Device: **Mobile**. Categories: Performance, Accessibility, Best Practices, SEO.
4. Click **Analyze page load**. Take a screenshot of the four scores.
5. Repeat with Device: **Desktop** (optional).
6. Write the four **mobile** scores into Table 7 of the documentation and into `docs/TEST_REPORT.md`. Record the real numbers even if they differ from the local test.

## 6. Redeploy after changes

You never click Deploy again. Just:

```powershell
git add .
git commit -m "Describe the change"
git push
```

Vercel detects the push and redeploys in about a minute. Check **Project → Deployments**: the newest deployment should show your latest commit message and **Ready**. The production domain always points to the latest successful deployment of `main`.

## 7. Record the live URL in your files (final commit)

1. **README.md** — replace `https://YOUR-PROJECT.vercel.app` with the real URL.
2. **GitHub repository About** — gear icon → **Website** → paste the URL → Save.
3. **Technical documentation** (`docs/technical-documentation.docx`, open in Word):
   - Cover table → **Live Website** and **Date Submitted**
   - Revision History → fill the 1.0 row
   - Chapter 5 → replace the yellow sentence with your real commit count and dates (from `git log --oneline`); Table 5 → Live URL and version/date
   - Chapter 6 → TC-17 and TC-18 results, Table 7 browsers/devices and **live** Lighthouse scores
   - Chapter 7 → replace the yellow sentence
   - Delete the yellow **DRAFT** line on the cover, remove all yellow highlights (**Home → Text Highlight Color → No Color**)
   - Right-click the Table of Contents → **Update Field → Update entire table**
   - Check it is still at most 12 pages
   - **File → Save As → PDF** named exactly `REVILLA_Ivan_IT110_Documentation.pdf` into the `docs` folder (replace the draft)
4. Commit and push:

```powershell
git add .
git commit -m "Add live Vercel URL and final test results to README and documentation"
git push
```

## Troubleshooting

| Problem | Fix |
|---|---|
| 404 NOT_FOUND on the live URL | Root Directory is wrong. Settings → Build and Deployment → Root Directory must be empty / `./` because `index.html` is at the top of the repository. |
| Site shows without styles | A file name's capital letters do not match. Vercel is case-sensitive (`Style.css` ≠ `style.css`). Keep the names from the project. |
| Old version still showing | Check **Deployments** for a failed build; hard-refresh with **Ctrl + Shift + R**. |
| Repository not visible in Vercel | Adjust the GitHub App permissions (Step 2). |
