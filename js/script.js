/* ==========================================================================
   Ivan Jeff A. Revilla — Portfolio script
   Vanilla JavaScript, no libraries. Loaded with "defer", so the HTML is
   fully parsed before this file runs.
   ========================================================================== */

(function () {
  "use strict";

  /* Small helpers -------------------------------------------------------- */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Tells the CSS that JavaScript is running (used by the mobile menu).
  document.documentElement.classList.add("js");

  /* 1. Mobile navigation (hamburger menu) ------------------------------- */
  const menuToggle = $("#menu-toggle");
  const siteNav = $("#site-nav");

  function setMenu(open) {
    siteNav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    // Close the menu after choosing a link.
    $$(".nav-link", siteNav).forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    // Close the menu with the Escape key and return focus to the button.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    // Close the menu when clicking outside the header.
    document.addEventListener("click", (event) => {
      if (siteNav.classList.contains("is-open") && !event.target.closest(".site-header")) {
        setMenu(false);
      }
    });

    // Reset the menu if the window grows back to desktop size.
    window.matchMedia("(min-width: 769px)").addEventListener("change", (event) => {
      if (event.matches) setMenu(false);
    });
  }

  /* 2. Active navigation highlighting ----------------------------------- */
  const navLinks = $$(".nav-link");
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function setActiveLink(id) {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    // A section counts as "current" when it crosses the upper-middle of the screen.
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* 3. Back-to-top button ------------------------------------------------ */
  const backToTop = $("#back-to-top");

  if (backToTop) {
    const toggleBackToTop = () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 600);
    };
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTop.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
      // Move keyboard focus back to the start of the page.
      const brand = $(".brand");
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* 4. Light / dark theme toggle (saved in localStorage) ---------------- */
  const THEME_KEY = "ivan-portfolio-theme";
  const themeToggle = $("#theme-toggle");
  const themeColorMeta = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const next = theme === "dark" ? "light" : "dark";
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", "Switch to " + next + " mode");
      themeToggle.setAttribute("title", "Switch to " + next + " mode");
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", theme === "dark" ? "#111113" : "#fafafa");
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      // Storage can be blocked (for example in some private windows). The
      // theme still changes; it just will not be remembered.
    }
  }

  // theme-init.js already applied the saved theme; this syncs the button label.
  applyTheme(document.documentElement.getAttribute("data-theme") || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      saveTheme(next);
    });
  }

  /* 5. Project filtering ------------------------------------------------- */
  const filterButtons = $$(".filter-btn");
  const projectCards = $$(".project-card");
  const filterStatus = $("#filter-status");

  function filterProjects(category) {
    let visible = 0;
    projectCards.forEach((card) => {
      const categories = (card.dataset.category || "").split(" ");
      const show = category === "all" || categories.includes(category);
      card.hidden = !show;
      if (show) visible += 1;
    });

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === category;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    if (filterStatus) {
      filterStatus.textContent = "Showing " + visible + (visible === 1 ? " project" : " projects");
    }
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => filterProjects(button.dataset.filter));
  });

  /* 6. Project details modal -------------------------------------------- */
  // Details come only from information Ivan provided. Links are listed only
  // when a public link actually exists.
  // Screenshot paths: assets/images/projects/<project>/<name>.webp (full size)
  // and <name>-thumb.webp (small preview used in the details window).
  function shot(project, name, caption) {
    const base = "assets/images/projects/" + project + "/" + name;
    return { src: base + ".webp", thumb: base + "-thumb.webp", caption: caption };
  }

  const PROJECTS = {
    smartpark: {
      title: "SmartPark – Intelligent Parking Detection System",
      status: "In progress · Final testing",
      description:
        "A computer vision-based parking management system that detects vehicles and monitors parking slot availability in real time through a camera and an interactive dashboard.",
      features: [
        "Real-time vehicle detection from a camera feed",
        "Parking slot availability monitoring",
        "Interactive dashboard that shows slot status"
      ],
      contribution: [
        "Vehicle detection",
        "Parking slot monitoring",
        "Dashboard integration",
        "System testing and debugging"
      ],
      tech: ["Python", "OpenCV", "YOLOv8", "Flask", "HTML", "CSS", "JavaScript"],
      shots: [
        shot("smartpark", "dashboard", "Parking dashboard: total, occupied, and vacant slots with the recommended slot"),
        shot("smartpark", "camera-feed-and-slots", "Live camera feed after calibration, with every slot marked occupied or vacant"),
        shot("smartpark", "yolov8-detections", "YOLOv8 detection window: vehicles found in the camera frame with confidence scores")
      ],
      shotsNote: "Captured from a local run of the final app with the trained YOLOv8 model. A dataset photo (Eric Fischer, Flickr, CC BY 2.0, via Open Images) was played as the video source because the project has no recorded parking clip yet.",
      links: []
    },
    pamahagi: {
      title: "PAMAHAGI – Disaster Relief Inventory Management System",
      status: "Status to be confirmed",
      description:
        "A web-based inventory management system designed to manage relief goods, monitor donations and distributions, track available inventory, and generate reports.",
      features: [
        "Relief goods management",
        "Donation and distribution monitoring",
        "Available inventory tracking",
        "Report generation"
      ],
      contribution: [
        "Report generation",
        "Dynamic calendar functionality",
        "Activity logging",
        "Database integration",
        "System debugging"
      ],
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "PostgreSQL", "Postman"],
      shots: [
        shot("pamahagi", "dashboard", "Main dashboard: record totals, stock by category, and low-stock and expiry alerts"),
        shot("pamahagi", "inventory", "Inventory management: current stock, earliest expiry, and stock status per item"),
        shot("pamahagi", "donations", "Donation management: search, filters, and donation records"),
        shot("pamahagi", "distributions", "Distribution management: relief released per location, households, and claim status"),
        shot("pamahagi", "reports", "Reports: received by category, distributed by location, and top donors, with export")
      ],
      shotsNote: "Captured from a local run of the project with fictional demo data.",
      links: []
    },
    ecosync: {
      title: "EcoSync – Environmental Management System",
      status: "Resident Module implemented · Overall status to be confirmed",
      description:
        "A centralized web-based platform that connects residents, garbage collectors, and local government officials to improve waste management, garbage collection, environmental reporting, and community participation.",
      features: [
        "Garbage collection schedules for residents",
        "Environmental reporting",
        "Community cleanup participation",
        "One platform for residents, collectors, and local officials"
      ],
      contribution: [
        "Development and integration of the Resident Module",
        "Resident-facing interfaces",
        "Garbage collection schedules",
        "Environmental reporting and community cleanup participation features"
      ],
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "PostgreSQL", "REST APIs"],
      shots: [
        shot("ecosync", "resident-dashboard", "Resident dashboard: open reports, segregation compliance, collection schedule, and recent reports"),
        shot("ecosync", "report-illegal-dumping", "Illegal dumping reporting: title, description, barangay, photo, and map location"),
        shot("ecosync", "my-reports", "Resident’s dumping reports with status tracking"),
        shot("ecosync", "segregation-logs", "Waste segregation monitoring: compliance rate, weights, and daily logs"),
        shot("ecosync", "collection-schedule", "Collection schedule: weekly view and recent collection status for the resident’s barangay"),
        shot("ecosync", "collection-tracking", "Collection tracking (administrator view, built by a teammate): daily tracking records per route")
      ],
      shotsNote: "Captured from a local run of the project with its fictional demo accounts. Map tiles need an internet connection and were not available in the test environment, so map areas appear blank.",
      links: []
    },
    portfolio: {
      title: "Personal Portfolio Website",
      status: "IT110 final project",
      description:
        "This website. A static, responsive portfolio built for IT110 Web Systems and Technologies at Caraga State University and deployed on Vercel.",
      features: [
        "Responsive layout from 360 px phones to 1920 px desktops",
        "Dark and light themes saved in the browser",
        "Project filtering and this details window",
        "Contact form with validation that opens your email app"
      ],
      contribution: [
        "Design, development, testing, and deployment",
        "Technical documentation"
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub", "Vercel"],
      shots: [
        shot("portfolio", "home", "Home section with introduction and quick links (dark theme)"),
        shot("portfolio", "projects", "Projects section with category filter and project cards"),
        shot("portfolio", "skills", "Skills section in a bento grid"),
        shot("portfolio", "home-light", "Home section in the light theme"),
        shot("portfolio", "mobile", "Phone layout (390 px wide)")
      ],
      links: [
        { label: "GitHub repository", url: "https://github.com/navialliver-byte/ivan-revilla-portfolio" }
      ]
    }
  };

  const modal = $("#project-modal");
  let lastTrigger = null;

  function fillList(listElement, items) {
    listElement.replaceChildren(
      ...items.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      })
    );
  }

  function openProject(id) {
    const project = PROJECTS[id];
    if (!project || !modal) return;

    $("#modal-title").textContent = project.title;
    $("#modal-status").textContent = project.status;
    $("#modal-desc").textContent = project.description;
    fillList($("#modal-features"), project.features);
    fillList($("#modal-contribution"), project.contribution);

    renderShots(id, project);

    const techList = $("#modal-tech");
    fillList(techList, project.tech);
    $$("li", techList).forEach((li) => li.classList.add("tag"));

    const links = $("#modal-links");
    if (project.links.length) {
      links.replaceChildren(
        ...project.links.map((link) => {
          const a = document.createElement("a");
          a.className = "btn btn-secondary";
          a.href = link.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = link.label;
          return a;
        })
      );
    } else {
      links.textContent = "No public repository or live demo link is available for this project yet.";
    }

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
  }

  function renderShots(id, project) {
    const wrap = $("#modal-shots-wrap");
    const list = $("#modal-shots");
    const note = $("#modal-shots-note");
    if (!wrap || !list) return;
    const shots = project.shots || [];
    wrap.hidden = shots.length === 0;
    note.textContent = project.shotsNote || "";
    list.replaceChildren(
      ...shots.map((item, index) => {
        const li = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "shot-thumb";
        button.setAttribute("aria-label", "Enlarge screenshot: " + item.caption);
        const img = document.createElement("img");
        img.src = item.thumb;
        img.alt = "";
        img.width = 480;
        img.height = 300;
        img.loading = "lazy";
        img.decoding = "async";
        const text = document.createElement("span");
        text.textContent = item.caption;
        button.append(img, text);
        button.addEventListener("click", () => openLightbox(id, index, button));
        li.append(button);
        return li;
      })
    );
  }

  function closeProject() {
    if (!modal) return;
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
  }

  $$("[data-open]").forEach((button) => {
    button.addEventListener("click", () => {
      lastTrigger = button;
      openProject(button.dataset.open);
    });
  });

  if (modal) {
    $("#modal-close").addEventListener("click", closeProject);

    // Clicking the dark backdrop (outside the box) closes the modal.
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProject();
    });

    // Return keyboard focus to the button that opened the modal.
    modal.addEventListener("close", () => {
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* 6b. Enlarged screenshot preview (lightbox) ------------------------- */
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightbox-img");
  let lightboxShots = [];
  let lightboxIndex = 0;
  let lightboxTrigger = null;

  function showShot(index) {
    const count = lightboxShots.length;
    if (!count) return;
    lightboxIndex = (index + count) % count;
    const item = lightboxShots[lightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = "Screenshot: " + item.caption;
    $("#lightbox-caption").textContent = item.caption;
    $("#lightbox-count").textContent = count > 1 ? (lightboxIndex + 1) + " / " + count : "";
    $("#lightbox-prev").hidden = count < 2;
    $("#lightbox-next").hidden = count < 2;
  }

  function openLightbox(id, index, trigger) {
    const project = PROJECTS[id];
    if (!lightbox || !project || !project.shots || !project.shots.length) return;
    lightboxShots = project.shots;
    lightboxTrigger = trigger || null;
    showShot(index || 0);
    if (typeof lightbox.showModal === "function") {
      if (!lightbox.open) lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
    $("#lightbox-close").focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === "function") {
      lightbox.close();
    } else {
      lightbox.removeAttribute("open");
    }
  }

  if (lightbox) {
    $("#lightbox-close").addEventListener("click", closeLightbox);
    $("#lightbox-prev").addEventListener("click", () => showShot(lightboxIndex - 1));
    $("#lightbox-next").addEventListener("click", () => showShot(lightboxIndex + 1));

    // Clicking outside the picture closes the preview.
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox || event.target.classList.contains("lightbox-figure")) closeLightbox();
    });

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") showShot(lightboxIndex - 1);
      if (event.key === "ArrowRight") showShot(lightboxIndex + 1);
    });

    lightbox.addEventListener("close", () => {
      lightboxImg.src = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
      if (lightboxTrigger) lightboxTrigger.focus();
    });
  }

  // The screenshot on each project card opens the preview.
  $$("[data-lightbox]").forEach((button) => {
    button.addEventListener("click", () => openLightbox(button.dataset.lightbox, 0, button));
  });

  /* 7. Contact form validation (opens the visitor's email app) ---------- */
  const form = $("#contact-form");
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    name: (value) => (value.length >= 2 ? "" : "Please enter your name (at least 2 characters)."),
    email: (value) => (EMAIL_PATTERN.test(value) ? "" : "Please enter a valid email address, like name@example.com."),
    subject: (value) => (value.length >= 3 ? "" : "Please enter a subject (at least 3 characters)."),
    message: (value) => (value.length >= 10 ? "" : "Please write a message of at least 10 characters.")
  };

  function validateField(input) {
    const message = rules[input.name](input.value.trim());
    const field = input.closest(".field");
    const errorElement = $("#" + input.id + "-error");
    field.classList.toggle("has-error", Boolean(message));
    input.setAttribute("aria-invalid", String(Boolean(message)));
    errorElement.textContent = message;
    return !message;
  }

  if (form) {
    const inputs = $$("input, textarea", form);
    const status = $("#form-status");

    // Re-check a field as soon as the visitor fixes it.
    inputs.forEach((input) => {
      input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("has-error")) validateField(input);
      });
      input.addEventListener("blur", () => {
        if (input.value.trim()) validateField(input);
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const results = inputs.map(validateField);
      const firstInvalid = inputs[results.indexOf(false)];

      if (firstInvalid) {
        status.textContent = "Please fix the highlighted fields.";
        firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const subject = data.get("subject").trim();
      const body =
        data.get("message").trim() +
        "\n\n---\nFrom: " + data.get("name").trim() +
        "\nReply to: " + data.get("email").trim();

      const mailto =
        "mailto:Navialliver@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      window.location.href = mailto;

      // Honest status: the site cannot know whether the email was sent.
      status.textContent =
        "Your email app should now open with your message filled in. Press Send there to deliver it. " +
        "If nothing opened, email Navialliver@gmail.com directly.";
    });
  }

  /* 8. Copy email address ------------------------------------------------ */
  const copyButton = $("#copy-email");
  const copyStatus = $("#copy-status");

  if (copyButton && navigator.clipboard) {
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(copyButton.dataset.email);
        copyButton.classList.add("is-copied");
        copyStatus.textContent = "Email address copied.";
        setTimeout(() => {
          copyButton.classList.remove("is-copied");
          copyStatus.textContent = "";
        }, 2000);
      } catch (error) {
        copyStatus.textContent = "Could not copy. Please select the address and copy it manually.";
      }
    });
  } else if (copyButton) {
    // Older browsers without the Clipboard API: hide the button.
    copyButton.hidden = true;
  }

  /* 9. Subtle reveal-on-scroll ------------------------------------------- */
  if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
    const revealTargets = $$(".section-head, .card");
    revealTargets.forEach((element) => element.classList.add("reveal"));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    revealTargets.forEach((element) => revealObserver.observe(element));
  }
})();
