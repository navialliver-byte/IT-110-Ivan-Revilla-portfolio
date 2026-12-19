# GitHub Setup Guide (Windows 11)

This guide uploads the portfolio to a **public** GitHub repository with a real, step-by-step commit history.
You do everything yourself on your own laptop. Nobody else needs your password or tokens.

> **Where to type commands:** in VS Code, open **Terminal → New Terminal**. It opens PowerShell inside the folder you have open. Every command below is typed there, one line at a time, then press **Enter**.

---

## 1. Check that Git works

```powershell
git --version
```

You should see something like `git version 2.56.1.windows.2`. If you see an error, install Git from https://git-scm.com/download/win and reopen VS Code.

## 2. Tell Git who you are (one time only)

Use the same email as your GitHub account so the commits are linked to your profile.

```powershell
git config --global user.name "Ivan Jeff A. Revilla"
git config --global user.email "YOUR-GITHUB-EMAIL@example.com"
git config --global init.defaultBranch main
```

Check it:

```powershell
git config --global --list
```

## 3. Extract the ZIP

1. Create a folder with a short path, for example `C:\IT110`.
2. Right-click `Ivan_Revilla_IT110_Portfolio_Final.zip` → **Extract All…** → choose `C:\IT110`.
3. You now have `C:\IT110\Ivan_Revilla_IT110_Portfolio_Final\` with:
   - `1_FINAL_PROJECT\ivan-revilla-portfolio\` — the finished site (for reference)
   - `2_COMMIT_SNAPSHOTS\step-01` … `step-14` — the site at each development step
   - `2_COMMIT_SNAPSHOTS\COMMIT_PLAN.md` — which step to commit on which day

## 4. Create your working (repository) folder

```powershell
mkdir C:\IT110\ivan-revilla-portfolio
code C:\IT110\ivan-revilla-portfolio
```

(If `code` is not recognized, open VS Code → **File → Open Folder…** → choose `C:\IT110\ivan-revilla-portfolio`.)

## 5. Create the repository on GitHub

1. Go to https://github.com and sign in as **navialliver-byte**.
2. Click **+** (top right) → **New repository**.
3. Repository name: **`ivan-revilla-portfolio`** (exactly this; the site links to it).
4. Description: `Personal portfolio website for IT110 – Web Systems and Technologies`.
5. Choose **Public**.
6. Leave **Add a README**, **.gitignore**, and **license** all **unchecked** (the project already has them).
7. Click **Create repository**. Keep the page open; you need its URL:
   `https://github.com/navialliver-byte/ivan-revilla-portfolio.git`

## 6. Initialize Git in the working folder

In the VS Code terminal (inside `C:\IT110\ivan-revilla-portfolio`):

```powershell
git init
git remote add origin https://github.com/navialliver-byte/ivan-revilla-portfolio.git
git remote -v
```

## 7. Make each commit (repeat for every step)

Follow the days in `COMMIT_PLAN.md`. For each step **NN**:

**a. Copy the snapshot into your working folder**

```powershell
Copy-Item -Path "C:\IT110\Ivan_Revilla_IT110_Portfolio_Final\2_COMMIT_SNAPSHOTS\step-NN\*" -Destination "C:\IT110\ivan-revilla-portfolio" -Recurse -Force
```

(Replace `NN` with `01`, `02`, …)

**b. Read what changed before committing.** Click the **Source Control** icon in VS Code (left bar). Click each changed file to see the green (added) and red (removed) lines. Make sure you can explain them. Open the site with Live Server to see the change.

**c. Stage and commit with the message from the plan**

```powershell
git add .
git status
git commit -m "Set up project structure, semantic page skeleton, and planning wireframes"
```

**d. Push**

The first push:

```powershell
git push -u origin main
```

A browser window from **Git Credential Manager** asks you to sign in to GitHub. Choose **Sign in with your browser** and approve. You do not need a token or to share your password.

Every later push:

```powershell
git push
```

## 8. Updating the repository later

After any change you make yourself:

```powershell
git add .
git commit -m "Describe what you changed, e.g. Fix project card spacing on tablets"
git push
```

Good commit messages say **what** changed, start with a verb, and describe one change. Avoid messages like `update` or `final`.

## 9. Verify the commit history

On your computer:

```powershell
git log --oneline
```

On GitHub: open the repository → click **Commits** (clock icon near the top of the file list). You should see **14 commits on different dates** at the end of the plan (15 after you add the live URL).

## 10. Final checks for the rubric

- [ ] Repository is **Public** (Settings → General → Danger Zone shows "Change visibility" — it should say it is public)
- [ ] Clear name: `ivan-revilla-portfolio`
- [ ] 10+ meaningful commits over several days
- [ ] Organized folders (`css/`, `js/`, `assets/`, `docs/`)
- [ ] `README.md` and `.gitignore` are visible on the repository page
- [ ] Add the live URL in **About** (gear icon on the right of the repository page → Website)

## Troubleshooting

| Problem | Fix |
|---|---|
| `fatal: not a git repository` | You are in the wrong folder. Run `cd C:\IT110\ivan-revilla-portfolio`. |
| `remote origin already exists` | Run `git remote set-url origin https://github.com/navialliver-byte/ivan-revilla-portfolio.git` |
| `failed to push… rejected (fetch first)` | You added a file on GitHub's website. Run `git pull --rebase origin main`, then `git push`. |
| `src refspec main does not match any` | You have not committed yet. Do step 7c first. |
| Sign-in window does not appear | Run `git config --global credential.helper manager` and push again. |
