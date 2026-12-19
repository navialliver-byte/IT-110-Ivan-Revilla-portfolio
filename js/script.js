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

})();
