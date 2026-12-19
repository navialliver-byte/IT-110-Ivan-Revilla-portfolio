# Ivan Jeff A. Revilla — Portfolio Website

Personal portfolio website for **IT110 – Web Systems and Technologies**, Caraga State University.
A static, responsive, single-page site built with semantic HTML5, CSS3 (Grid, Flexbox, media queries), and vanilla JavaScript, deployed on Vercel.

| | |
|---|---|
| **Live site** | `https://YOUR-PROJECT.vercel.app` ← replace after deploying |
| **Repository** | https://github.com/navialliver-byte/ivan-revilla-portfolio |
| **Author** | Ivan Jeff A. Revilla · BSIT 3-IJY11 |
| **Instructor** | Kier Patrick A. Empang |

## Sections

- **Home**: photo, name, academic title, introduction, buttons, social links
- **About**: background, education, career interests, outside academics, certificates
- **Skills**: languages, frameworks and libraries, databases, development tools
- **Projects**: filterable bento grid of projects with real screenshots, a details window with a screenshot gallery, and an enlarged preview
- **Contact**: email (with copy button), social links, and a validated form that opens the visitor's email app

## Features

- Responsive layout tested from 360 px to 1920 px, no horizontal scrolling
- Hamburger menu on screens 768 px and below (Esc closes it)
- Active navigation highlighting while scrolling (Intersection Observer)
- Dark theme by default, optional light theme, choice saved in `localStorage`
- Project filter (All, Web, Database, Computer Vision) and project details modal (`<dialog>`)
- Screenshot gallery and enlarged preview (lightbox) with Previous/Next buttons, arrow keys, and Esc
- Contact form validation; opens the visitor's email app with a `mailto:` link (no fake "sent" message)
- Back-to-top button, skip link, visible keyboard focus, reduced-motion support
- Self-hosted fonts, no frameworks, no build step, no external requests

## Tech stack

| Technology | Used for |
|---|---|
| HTML5 | Semantic structure: `header`, `nav`, `main`, `section`, `article`, `figure`, `form`, `dialog`, `footer` |
| CSS3 | Custom properties (themes), Grid (bento layouts), Flexbox (header, buttons, tags), media queries |
| JavaScript | DOM manipulation, event handling, `localStorage`, Intersection Observer, Clipboard API |
| Tools | VS Code, Git, GitHub, Chrome DevTools, Lighthouse, Vercel |

## Folder structure

```
ivan-revilla-portfolio/
├── index.html              # page structure and content
├── css/
│   └── style.css           # all styles, themes, and responsive rules
├── js/
│   ├── theme-init.js       # applies the saved theme before the page is drawn
│   └── script.js           # all interactive features
├── assets/
│   ├── images/             # profile photo, project screenshots (WebP), certificate previews
│   ├── fonts/              # Inter and JetBrains Mono (woff2)
│   ├── icons/              # favicon
│   └── documents/          # certificate PDFs
├── docs/                   # technical documentation, diagrams, wireframes, screenshots, guides
├── README.md
└── .gitignore
```

## Run locally

No installation is needed.

1. Download or clone this repository.
2. Open the folder in Visual Studio Code.
3. Right-click `index.html` → **Open with Live Server** (Live Server extension), or simply double-click `index.html` to open it in a browser.

## Project screenshots

Screenshots are in `assets/images/projects/<project>/`:

| File | Used for |
|---|---|
| `card.webp`, `card-640.webp` | Image on the project card (960×600 and 640×400) |
| `<name>.webp` | Full-size screenshot shown in the enlarged preview (up to 1440 px wide) |
| `<name>-thumb.webp` | Small preview in the details window (480 px wide) |

To change a screenshot, replace the file with one of the same name, or edit the `shots` list for that project in `js/script.js`.

## Deployment

The site is deployed on Vercel as a static site (Framework Preset: **Other**, no build command, root directory `./`).
Every push to the `main` branch redeploys the site automatically. See [`docs/DEPLOYMENT_GUIDE.md`](docs/DEPLOYMENT_GUIDE.md).

## Documentation

- [Technical documentation (PDF)](docs/REVILLA_Ivan_IT110_Documentation.pdf)
- [Test report](docs/TEST_REPORT.md)
- [User manual](docs/USER_MANUAL.md)

## Credits

- Fonts: [Inter](https://rsms.me/inter/) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (SIL Open Font License)
- Icons: [Lucide](https://lucide.dev/) (ISC License)
- Project images are screenshots of the actual systems, captured from local runs with demo data. The SmartPark screenshots use a dataset photo by Eric Fischer (Flickr, CC BY 2.0, via Open Images) as the camera source.

© 2026 Ivan Jeff A. Revilla
