# Presentation Script and Demo Guide (Bisaya-English)

**Presenter:** Ivan Jeff A. Revilla · BSIT 3-IJY11
**Target length:** about **8 minutes** demo + Q&A. A **5-minute version** is at the end. Confirm the time limit with Sir Empang and practise with a timer.

> Ayaw i-memorize word-for-word. Sabta ang **unsa** ug **ngano**, unya isulti sa imong kaugalingong pagkasulti. The rubric penalizes "reads from notes" and "cannot explain own work".

---

## Before you start (5 minutes before your turn)

- [ ] Live site open in Chrome: `https://YOUR-PROJECT.vercel.app` (tab 1)
- [ ] GitHub repository → **Commits** page open (tab 2)
- [ ] Vercel dashboard → project **Deployments** open (tab 3)
- [ ] VS Code open with `index.html`, `css/style.css`, `js/script.js`
- [ ] Theme set to **dark** (default) · Browser zoom 100% · Close other tabs and notifications
- [ ] Internet works. **Backup:** VS Code Live Server running locally, and screenshots in `docs/screenshots/`

---

## Part 1 — Opening (≈30 sec)

> "Good morning, Sir Empang and classmates. I'm **Ivan Jeff A. Revilla** from **BSIT 3-IJY11**. Ang akong ipresent karon kay akong **personal portfolio website** para sa IT110. Kini nga website kay live na sa Vercel, ang source code naa sa public GitHub repository, ug naa koy technical documentation nga nagsunod sa IT110 template.
> Ang tumong sa site kay para makita dayon sa instructor, OJT coordinator, o employer kung kinsa ko, unsa akong skills, ug unsa akong mga projects — bisan sa phone o sa laptop."

## Part 2 — Design rationale (≈1 min)

Show the Home section.

> "Para sa design, nipili ko og **monochrome** nga style — shades of charcoal, grey, black, ug white. Ang inspiration kay mga modern developer sites sama sa Linear ug Vercel. Ngano monochrome? Kay **professional** siya tan-awon ug ang attention sa visitor maadto sa **content**, dili sa colors.
> **Dark mode** ang default kay mao akong preference, pero naa say **light mode**.
> Sa layout, gigamit nako ang **bento grid** — mga cards nga lain-lain ang gidak-on sulod sa usa ka grid — para organized tan-awon ang About, Skills, ug Projects.
> Ang font kay **Inter** para sa text ug **JetBrains Mono** para sa gagmay nga labels. Self-hosted sila, so wala nay request sa Google Fonts."

## Part 3 — Live walkthrough of the sections (≈2 min)

1. **Home** — "Diri makita akong photo, name, title, ug short intro. Naa poy **View Projects** ug **Contact Me** buttons, ug links sa GitHub, LinkedIn, Facebook, ug email."
2. Click **About** in the nav — "Pag-click nako sa nav, mo-scroll siya smoothly sa section, ug ma-**highlight** ang link sa section nga akong gitan-aw." Show Background, Education (CSU BSIT 3rd year; Agay National High School STEM, with honors), Career interests, Outside academics (taekwondo, MMA), **Certificates** → click one **View PDF**.
3. **Skills** — "Gi-group nako akong skills: programming languages, frameworks and libraries, databases, ug tools. Wala koy gibutang nga percentage bars kay dili man accurate i-measure ang skill as percent."
4. **Projects** — "Naa koy upat ka projects: **SmartPark**, **PAMAHAGI**, **EcoSync**, ug kining portfolio mismo." Click **Database** filter → "Ang filter kay JavaScript — gitago niya ang cards nga dili match sa category." Click **All**. Click **View details** on SmartPark → "Mo-abli og modal nga naay features, akong contribution, technologies, ug links." Press **Esc** → "Ma-close siya gamit ang Esc, ang X button, o pag-click sa gawas."
   - Click a screenshot → "Kini kay **actual screenshots** sa akong mga systems, gikuha gikan sa local run gamit ang demo data. Pwede nimo i-click aron mo-dako, ug gamiton ang arrow keys para sa sunod nga screenshot."
5. **Contact** — Click **Open email app** with empty fields → "Naa koy **validation** — makita nimo ang error messages ug ang focus mobalik sa unang field nga sayop." Fill it properly → "Kung valid na, i-abli niya ang **email app** sa visitor nga naka-fill na ang message. Wala koy fake nga 'message sent' kay ang website mismo dili mo-send; ang visitor pa ang mo-press og Send." Click the **copy** button beside the email.

## Part 4 — Responsive design demo (≈1 min)

Press **F12** → **Toggle device toolbar** (Ctrl + Shift + M) → choose a 360 px phone (e.g. Galaxy S8+ / custom 360).

> "Karon naa ta sa 360 pixels, sama sa gamay nga Android phone. Makita nimo nga ang grid nahimong **one column**, ang photo naa sa ibabaw, ug ang navigation nahimong **hamburger menu**." Open the menu, tap **Projects**. "Wala pud **horizontal scrolling**."
> "Gibuhat ni gamit ang **media queries** sa 1024, 768, ug 480 pixels."

Switch to 768 (tablet) briefly → "Sa tablet, two columns."

## Part 5 — JavaScript features (≈1 min)

> "Ang JavaScript nako kay **vanilla** — walay library. Walo ka features: hamburger menu, active link highlighting, back-to-top button, theme toggle, project filter, project modal, form validation, ug copy email."

Click the **theme toggle**, then **refresh** the page → "Na-save sa **localStorage** ang akong choice, so pag-refresh, light gihapon. Naay gamay nga `theme-init.js` sa head para dili mo-flash ang dark theme sa pag-load."

Scroll down → show **back-to-top** button.

## Part 6 — Source code explanation (≈1 min)

Switch to VS Code.

- `index.html` — "**Semantic HTML**: `header`, `nav`, `main`, `section`, `article`, `form`, `dialog`, `footer`. Makatabang ni sa accessibility ug SEO."
- `style.css` — Scroll to the top comment → "Organized siya into 17 parts. Sa taas kay **CSS custom properties** — variables para sa colors ug spacing. Ang light theme kay nag-override lang sa variables." Show `.bento` → "**CSS Grid**, six columns." Show `.header-inner` → "**Flexbox**." Show `@media (max-width: 768px)`.
- `script.js` — Show `filterProjects` → "Ang filter mo-loop sa cards, mo-check sa `data-category`, ug mo-set sa `hidden`." Show `applyTheme`/`saveTheme` → "`setAttribute('data-theme')` ug `localStorage.setItem`."

## Part 7 — GitHub and deployment (≈1 min)

Tab 2 (GitHub commits):

> "Ang code naa sa public repo nga **ivan-revilla-portfolio**. Naa koy **___ commits** sulod sa **___ ka adlaw**, usa ka commit kada feature — pananglitan 'Add project filter and project details modal'. Naa koy README ug .gitignore."

Tab 3 (Vercel):

> "Gi-deploy nako sa **Vercel** kay libre, naka-connect diretso sa GitHub, ug naay HTTPS. Static site ra ni, so ang Framework Preset kay **Other** ug walay build command. Matag `git push` sa main branch, mo-**redeploy automatically** — mao nga ang live site kanunay match sa latest code. Ang URL kay **___.vercel.app**."

## Part 8 — Testing and conclusion (≈45 sec)

> "Para sa testing, naa koy test case sa matag requirement. Gi-test nako ang navigation, responsive layout gikan 360 hangtod 1920 pixels, theme, filter, modal, form validation, keyboard navigation, ug console errors. Sa **Lighthouse** sa live site, akong scores kay **___ / ___ / ___ / ___** para sa Performance, Accessibility, Best Practices, ug SEO.
> Sa sunod, gusto nako idugang ang **real screenshots** sa akong projects, mga repository links, ug usa ka **form service** para direkta na ma-deliver ang messages.
> Mao ra to akong presentation. Thank you, and I'm ready for your questions."

---

## 5-minute version

1. Opening (20 s) → 2. Design rationale (40 s) → 3. Quick scroll of all sections + filter + modal (1 min 30 s) → 4. Phone view + hamburger (40 s) → 5. Theme + refresh (20 s) → 6. GitHub commits + Vercel (50 s) → 7. Testing + closing (30 s). Skip the VS Code tour unless asked.

## If something goes wrong

| Problem | What to say / do |
|---|---|
| No internet | "Wala tay internet karon, so ipakita nako ang same code gamit ang Live Server." Use local copy + screenshots. |
| Email app does not open on the classroom PC | "Walay email app naka-set up niining computer; mao nang naa koy copy button ug direct email address." |
| You forget a term | Open the related file in VS Code and explain from the code. |
