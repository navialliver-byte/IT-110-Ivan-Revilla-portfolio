# Possible Instructor Questions and Answers

Each answer has a short **English** version and a **Bisaya** explanation so you understand the idea, plus **where to show it** in the code. Practise answering in your own words.

---

## Semantic HTML

**1. What is semantic HTML and where did you use it?**
Tags that describe their meaning, not just their look. I used `header`, `nav`, `main`, `section`, `article`, `figure`, `form`, `dialog`, and `footer`.
*Bisaya:* Imbes puro `div`, gigamit nako ang tags nga naay meaning, para masabtan sa browser, screen reader, ug search engine kung unsa ang matag bahin.
*Show:* `index.html`, the five `<section id="…">` tags.

**2. Why did you use `<button>` for the filters and menu, not `<div>` or `<a>`?**
Buttons perform actions, links go to places. Buttons work with the keyboard (Enter/Space) and screen readers automatically.
*Bisaya:* Ang `<a>` para sa pag-adto sa lain nga lugar; ang `<button>` para sa action. Automatic na ang keyboard support sa button.

**3. What does `aria-expanded` do on the menu button?**
It tells screen readers whether the menu is open (`true`) or closed (`false`). JavaScript updates it in `setMenu()`.

## CSS Grid and Flexbox

**4. What is the difference between Grid and Flexbox?**
Flexbox arranges items in **one direction** (a row or a column). Grid arranges items in **two directions** (rows and columns).
*Bisaya:* Flexbox — usa ra ka linya (pahigda o patindog). Grid — rows ug columns dungan, sama sa table.
*Show:* `.header-inner` (Flexbox) and `.bento` / `.about-bento` (Grid).

**5. How does your bento grid work?**
`.bento` has `grid-template-columns: repeat(6, 1fr)`. Each card spans a number of columns (e.g. `grid-column: span 3`), and the About section uses `grid-template-areas` to name where each card goes.

**6. What are CSS custom properties and why use them?**
Variables like `--bg` and `--text`. I define colors once in `:root`; the light theme only changes the variables, so I didn't write the styles twice.

## Media queries and responsiveness

**7. What breakpoints did you use and why?**
1024 px (tablets: 2 columns), 768 px (phones: 1 column + hamburger menu), 480 px (small phones: less padding, full-width buttons). They match common device sizes.

**8. Is your CSS mobile-first or desktop-first?**
Desktop-first: the base styles are for large screens and `max-width` media queries adjust them for smaller screens.
*Bisaya:* Gisugdan nako sa desktop, unya ang media queries mo-adjust para sa gagmay nga screens.

**9. How did you prevent horizontal scrolling?**
`box-sizing: border-box`, images with `max-width: 100%`, `minmax(0, 1fr)` grid columns, `overflow-wrap: anywhere` for long emails/links, and testing at 360 px where page width equals screen width.

## JavaScript and the DOM

**10. What is the DOM? Give an example from your code.**
The DOM is the page structure as objects that JavaScript can read and change. Example: `card.hidden = !show` in `filterProjects()` hides project cards; `modal.showModal()` opens the dialog.

**11. Explain how the project filter works.**
Each card has `data-category="web database"`. Clicking a filter button calls `filterProjects(category)`, which loops through the cards, checks if the category is in the card's list, and sets `hidden`. It also updates `aria-pressed` on the buttons.

**12. How does the modal get its content?**
A `PROJECTS` object in `script.js` stores each project's details. `openProject(id)` fills the dialog's elements with `textContent` and then calls `showModal()`. Using `textContent` (not `innerHTML`) is safer.

**13. Why is the script loaded with `defer`?**
So the HTML is fully parsed before the script runs, and the page isn't blocked while the script downloads.

**14. What does Intersection Observer do in your site?**
It watches when a section enters the middle of the screen and highlights its nav link. It's more efficient than checking positions on every scroll event. It's also used for the subtle reveal animation.

## localStorage

**15. How does the theme stay after a refresh?**
On click, `saveTheme()` stores `"light"` or `"dark"` with `localStorage.setItem("ivan-portfolio-theme", …)`. On the next visit, `theme-init.js` reads it with `getItem` and sets `data-theme` on `<html>` before the page appears, so there is no flash.

**16. What is the difference between localStorage and a cookie / sessionStorage?**
localStorage stays until cleared and is never sent to a server. sessionStorage is cleared when the tab closes. Cookies are sent with every request to the server. My site has no server, so localStorage is the right choice.

**17. What if localStorage is blocked?**
The code uses `try…catch`, so the theme still changes; it just won't be remembered.

## Contact form

**18. Does your contact form really send messages?**
No, and the site says so. After validation it builds a `mailto:` link with the subject and message and opens the visitor's email app; the visitor presses Send. A static site has no server, so I chose honesty over a fake "Message sent!" A future improvement is a form service or small back end.

**19. How is the form validated?**
`novalidate` turns off the browser's default bubbles, and my JavaScript checks each field (name ≥ 2 chars, email pattern, subject ≥ 3, message ≥ 10). Errors appear under the fields, the field gets `aria-invalid="true"`, and focus moves to the first wrong field.

## Git and GitHub

**20. What is the difference between Git and GitHub?**
Git is the version-control tool on my laptop that records commits. GitHub is the website that hosts my repository online.

**21. Explain `git add`, `git commit`, and `git push`.**
`add` stages the changes, `commit` saves a snapshot with a message in my local history, `push` uploads the commits to GitHub.

**22. Why many small commits instead of one?**
Each commit is one feature, so the history shows how the site was built, and I can find or undo a specific change.

**23. What is in your `.gitignore`?**
Files that should not be uploaded: OS files (`Thumbs.db`, `.DS_Store`), editor folders (`.vscode/`), logs, `node_modules/`, `.env`, and `.vercel`.

## Hosting and deployment

**24. Why Vercel?**
Free Hobby plan, connects to GitHub, automatic deployment on every push, HTTPS, fast CDN, and a clean `.vercel.app` address.

**25. What settings did you use on Vercel?**
Framework Preset **Other**, no build command, root directory `./`, because it's plain HTML/CSS/JS.

**26. How do you know the live site matches the latest code?**
Every push to `main` triggers a deployment. The Vercel **Deployments** page shows the latest deployment with the same commit message as the latest commit on GitHub.

## Accessibility

**27. What did you do for accessibility?**
Alt text on all images, a skip link, visible focus outlines (`:focus-visible`), labels on all form fields, `aria-label` on icon-only buttons, color contrast of at least 4.5:1, keyboard support (Esc closes the menu and modal), and `prefers-reduced-motion` support. axe-core found 0 issues in both themes.

**28. What is `prefers-reduced-motion`?**
A user setting for people who get dizzy from animations. When it is on, my CSS removes transitions and the reveal animation.

## Performance and testing

**29. How did you make the site fast?**
No frameworks, self-hosted fonts in woff2, images resized and in WebP (project screenshots are about 5–70 KB each), `loading="lazy"` on images below the fold, `fetchpriority="high"` on the main photo, and `width`/`height` attributes to prevent layout shift. Lighthouse locally scored 100 in all four categories. *(Quote your live-site scores.)*

**30. How did you test the website?**
One test case for each requirement in Chapter 6: navigation, menu, theme and persistence, filter, modal, form validation, back-to-top, images, links, keyboard, accessibility (axe-core), console errors, and widths from 360 to 1920 px. Then I tested the live site on my phone and laptop and ran Lighthouse.

## Design decisions and limitations

**31. Why monochrome and why a bento grid?**
Monochrome looks professional and puts attention on content; the bento grid organizes different kinds of information into cards of different sizes so it doesn't look like a plain list or a generic template.

**32. What are the limitations of your website?**
The form depends on the visitor's email app; some projects don't have public links yet; there's no back end or database. The project screenshots were taken from local runs with demo data, not from live deployments. I'd add live demo links, a form service, and a custom domain next.

**33. Did you use a template or AI?**
Answer honestly. Suggested: *"I didn't use a ready-made template. I used AI assistance as a learning and development aid, then I went through every commit, tested it, and I can explain each part of the code."* Then offer to explain any file.
