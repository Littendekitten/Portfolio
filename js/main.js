/** Rendering and language switching. Depends on data.js and i18n.js. */
let currentLang = "en";

/** Which category groups are open; all start closed. */
const openCategories = new Set();

/** Escape text that is inserted as plain text (descriptions are trusted HTML from data.js). */
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
  ));
}

function createCard(project, lang) {
  const card = document.createElement("article");
  card.className = "card" + (project.image ? " has-image" : "");
  if (project.accent) card.style.setProperty("--card-accent", project.accent);

  const title = project.title[lang];
  const parts = [];

  if (project.badge) parts.push(`<span class="card-badge">${escapeHtml(project.badge[lang])}</span>`);
  parts.push(`<h3>${escapeHtml(title)}</h3>`);
  parts.push(`<p>${project.description[lang]}</p>`);
  if (project.note) parts.push(`<p class="card-note">${escapeHtml(project.note[lang])}</p>`);

  if (project.tags) {
    const tags = project.tags[lang].map(t => `<li class="tag">${escapeHtml(t)}</li>`).join("");
    parts.push(`<ul class="card-tags" aria-label="Tags">${tags}</ul>`);
  }
  if (project.link) {
    parts.push(
      `<a class="card-link" href="${escapeHtml(project.link)}" target="_blank" rel="noopener">${escapeHtml(project.linkText[lang])}</a>`
    );
  }
  if (project.image) {
    const alt = project.imageAlt ? project.imageAlt[lang] : title;
    parts.push(`<img class="card-img" src="${escapeHtml(project.image)}" alt="${escapeHtml(alt)}" loading="lazy">`);
  }

  card.innerHTML = parts.join("");
  return card;
}

function createCategory(category, items, lang) {
  const details = document.createElement("details");
  details.className = "cat";
  details.open = openCategories.has(category.id);
  details.addEventListener("toggle", () => {
    if (details.open) openCategories.add(category.id);
    else openCategories.delete(category.id);
  });

  const countWord = items.length === 1 ? STRINGS[lang].project : STRINGS[lang].projects;
  details.innerHTML = `
    <summary class="cat-summary">
      ${FOLDER_ICON}
      <span class="cat-name">${escapeHtml(category.label[lang])}</span>
      <span class="cat-count">${items.length} ${countWord}</span>
      <span class="cat-arrow" aria-hidden="true"></span>
    </summary>
    <div class="project-grid"></div>`;

  const grid = details.querySelector(".project-grid");
  items.forEach(p => grid.appendChild(createCard(p, lang)));
  return details;
}

function renderProjects(lang) {
  const container = document.getElementById("projectGrid");
  container.replaceChildren();
  for (const category of CATEGORIES) {
    const items = PROJECTS.filter(p => p.category === category.id);
    if (items.length) container.appendChild(createCategory(category, items, lang));
  }
}

function setLang(lang) {
  currentLang = lang;
  saveLang(lang);
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const text = STRINGS[lang][el.dataset.i18n];
    if (text !== undefined) el.textContent = text;
  });

  const btn = document.getElementById("langBtn");
  const target = lang === "en" ? "nl" : "en";
  btn.innerHTML = `${FLAGS[target]}<span>${target.toUpperCase()}</span>`;
  btn.setAttribute("aria-label", STRINGS[lang].switchLabel);

  renderProjects(lang);
}

document.getElementById("langBtn").addEventListener("click", () => {
  setLang(currentLang === "en" ? "nl" : "en");
});
document.getElementById("year").textContent = new Date().getFullYear();

setLang(getInitialLang());
