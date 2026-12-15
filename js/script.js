"use strict";

const DATA_URL = "data/portfolio.json"; // relative path: works on GitHub Pages subpaths
let galleryTitles = {};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/* Small helper: create an element safely (textContent, never innerHTML) */
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  children.flat().forEach((child) => child && node.append(child));
  return node;
}

/* ---------- Load: fetch -> check -> parse -> render ---------- */
async function loadPortfolio() {
  showLoading();
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`The server answered ${response.status} for ${DATA_URL}.`);
    }
    const data = await response.json();
    render(data);
    hideStatus();
  } catch (error) {
    showError(error);
  }
}

function showLoading() {
  const status = $("#status");
  status.hidden = false;
  status.className = "";
  status.replaceChildren(
    el("span", { class: "spinner", "aria-hidden": "true" }),
    el("p", { text: "Loading portfolio…" })
  );
  $("#main").hidden = true;
}

function hideStatus() {
  $("#status").hidden = true;
  $("#main").hidden = false;
}

function showError(error) {
  const status = $("#status");
  const hint = location.protocol === "file:"
    ? "You opened this page as a file. Run it with a local server (such as VS Code Live Server) or open the GitHub Pages link."
    : "Check that data/portfolio.json exists and is valid JSON, then try again.";
  const retry = el("button", { class: "btn", type: "button", text: "Try again" });
  retry.addEventListener("click", loadPortfolio);
  status.className = "error";
  status.replaceChildren(
    el("h2", { text: "The portfolio could not be loaded" }),
    el("p", { text: hint }),
    el("p", { class: "detail", text: `Details: ${error.message}` }),
    retry
  );
}

/* ---------- Render ---------- */
function render(data) {
  const { personalInfo, navigation, sectionTitles } = data;
  document.title = `${personalInfo.name} | Portfolio`;

  $("#brand").textContent = personalInfo.shortName || personalInfo.name;
  $("#nav-list").replaceChildren(
    ...navigation.map((item) =>
      el("li", {}, el("a", { href: `#${item.id}`, text: item.label }))
    )
  );
  $$("[data-title]").forEach((h) => (h.textContent = sectionTitles[h.dataset.title] || ""));

  renderHero(personalInfo);
  renderAbout(data.about);
  renderSkills(data.skills);
  renderExperience(data.experience);
  renderProjects(data.projects);
  galleryTitles = data.galleryTitles || {};
  renderGallery(data.gallery || []);
  renderEducation(data.education);
  renderContact(data.contact, personalInfo, data.socialLinks);
  renderFooter(data.footer);

  initNavInteractions();
}

function renderHero(info) {
  $("#hero-content").replaceChildren(
    el("div", { class: "hero-text" },
      el("h1", { id: "hero-name", text: info.name }),
      el("p", { class: "hero-title", text: info.title }),
      el("p", { class: "lead", text: info.tagline }),
      el("a", { class: "btn", href: info.cta.link, text: info.cta.text })
    ),
    el("img", {
      class: "profile", src: info.profileImage, alt: info.profileImageAlt,
      width: "340", height: "425"
    })
  );
}

function renderAbout(about) {
  $("#about-content").replaceChildren(
    el("p", { class: "lead", text: about.intro }),
    el("div", { class: "grid" },
      about.details.map((d) =>
        el("article", { class: "card" },
          el("h3", { text: d.heading }),
          d.text ? el("p", { text: d.text }) : null,
          d.items ? el("ul", { class: "tags" }, d.items.map((i) => el("li", { text: i }))) : null
        )
      )
    )
  );
}

function renderSkills(skills) {
  $("#skills-list").replaceChildren(
    ...skills.map((group) =>
      el("article", { class: "card" },
        el("h3", { text: group.category }),
        el("ul", { class: "tags" }, group.items.map((item) => el("li", { text: item })))
      )
    )
  );
}

function renderExperience(jobs) {
  $("#experience-list").replaceChildren(
    ...jobs.map((job) =>
      el("li", {},
        el("h3", { text: job.role }),
        el("p", { class: "meta", text: `${job.company}, ${job.location} · ${job.period}` }),
        el("p", { text: job.description })
      )
    )
  );
}

function renderProjects(projects) {
  $("#project-list").replaceChildren(
    ...projects.map((p) =>
      el("article", { class: "card project", "data-category": p.category || "" },
        el("img", { src: p.image, alt: p.imageAlt, width: "640", height: "360", loading: "lazy" }),
        el("div", { class: "card-body" },
          el("h3", { text: p.title }),
          el("p", { text: p.description }),
          el("ul", { class: "tags" }, p.technologies.map((t) => el("li", { text: t }))),
          el("a", { class: "text-link", href: p.link, target: "_blank", rel: "noopener", text: p.linkLabel || "View project" })
        )
      )
    )
  );
  buildProjectFilter(projects);
}

function renderGallery(items) {
  $("#gallery-list").replaceChildren(
    ...items.map((item) =>
      el("li", { "data-category": item.category || "", hidden: "" },
        el("button", {
          class: "shot", type: "button", "data-full": item.image, "data-alt": item.imageAlt,
          "aria-label": `View larger: ${item.title}`
        },
          el("img", { src: item.image, alt: item.imageAlt, width: "480", height: "360", loading: "lazy" }),
          el("span", { text: item.title })
        )
      )
    )
  );
}

function renderEducation(list) {
  $("#education-list").replaceChildren(
    ...list.map((e) =>
      el("article", { class: "card" },
        el("h3", { text: e.program }),
        el("p", { class: "meta", text: `${e.institution} · ${e.period}` }),
        el("p", { text: e.description })
      )
    )
  );
}

function renderContact(contact, info, links) {
  $("#contact-content").replaceChildren(
    el("p", { class: "lead", text: contact.intro }),
    el("p", {}, el("a", { class: "btn", href: `mailto:${info.email}`, text: info.email })),
    el("p", { class: "meta", text: info.location })
  );
  $("#social-list").replaceChildren(
    ...links.map((l) =>
      el("li", {}, el("a", { class: "text-link", href: l.url, target: "_blank", rel: "noopener", text: l.label }))
    )
  );
}

function renderFooter(footer) {
  $("#footer").replaceChildren(
    el("p", { text: `© ${new Date().getFullYear()} ${footer.siteName}. ${footer.text}` })
  );
}

/* ---------- Interactions ---------- */

/* 1. Dark / light mode (remembered between visits) */
function initTheme() {
  const root = document.documentElement;
  const button = $("#theme-toggle");
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage unavailable */ }
  const start = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  function apply(theme) {
    root.dataset.theme = theme;
    button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  }
  apply(start);

  button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
  });
}

/* 2. Back-to-top button */
function initBackToTop() {
  const button = $("#to-top");
  window.addEventListener("scroll", () => {
    button.hidden = window.scrollY < 500;
  }, { passive: true });
  button.addEventListener("click", () => window.scrollTo({ top: 0 }));
}

/* 3. Mobile menu  4. Active nav highlight (set up after nav exists) */
function initNavInteractions() {
  const toggle = $("#menu-toggle");
  const nav = $("#site-nav");
  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.onclick = () => setOpen(!nav.classList.contains("open"));
  nav.onclick = (e) => { if (e.target.closest("a")) setOpen(false); };
  document.onkeydown = (e) => { if (e.key === "Escape") setOpen(false); };

  const links = $$("#nav-list a");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        const active = a.hash === `#${entry.target.id}`;
        a.classList.toggle("active", active);
        if (active) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section[id]").forEach((section) => observer.observe(section));
}

/* 5. Project filter (buttons are built from the categories found in the JSON) */
function buildProjectFilter(projects) {
  const box = $("#project-filters");
  const categories = ["All", ...new Set(projects.map((p) => p.category).filter(Boolean))];
  box.replaceChildren(
    ...categories.map((name) =>
      el("button", { class: "chip-btn", type: "button", "aria-pressed": String(name === "All"), text: name })
    )
  );
  box.onclick = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    $$("button", box).forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    const selected = button.textContent;
    $$("#project-list .project").forEach((card) => {
      card.hidden = selected !== "All" && card.dataset.category !== selected;
    });
    showGalleryFor(selected);
  };
}

/* 6. Image gallery: shows the images of the selected category, enlarged in a dialog */
function showGalleryFor(selected) {
  const items = $$("#gallery-list li");
  items.forEach((li) => { li.hidden = li.dataset.category !== selected; });
  $("#gallery").hidden = !items.some((li) => !li.hidden);
  $("#gallery-title").textContent = galleryTitles[selected] || selected;
}

function initGalleryDialog() {
  const dialog = $("#gallery-dialog");
  const image = $("#gallery-dialog-img");
  $("#gallery-list").addEventListener("click", (e) => {
    const button = e.target.closest("button.shot");
    if (!button) return;
    image.src = button.dataset.full;
    image.alt = button.dataset.alt;
    dialog.showModal();
  });
  $("#gallery-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
}

initTheme();
initBackToTop();
initGalleryDialog();
loadPortfolio();
