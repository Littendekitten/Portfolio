/** UI strings and language helpers. */
const STRINGS = {
  en: {
    skipToContent:   "Skip to content",
    navAbout:        "About",
    navProjects:     "Projects",
    heroEyebrow:     "Portfolio",
    heroSub:         "Developer · Creator · Student",
    btnViewProjects: "View projects",
    sectionAbout:    "About me",
    aboutText:       "I'm Sven Hildering, a student with a focus on web development and technology. This portfolio brings together my software projects and hands-on school work, from AI apps and websites to scale models and electronics prototypes.",
    sectionProjects: "Projects",
    project:         "project",
    projects:        "projects",
    switchLabel:     "Switch to Dutch",
  },
  nl: {
    skipToContent:   "Ga naar inhoud",
    navAbout:        "Over mij",
    navProjects:     "Projecten",
    heroEyebrow:     "Portfolio",
    heroSub:         "Ontwikkelaar · Creator · Student",
    btnViewProjects: "Bekijk projecten",
    sectionAbout:    "Over mij",
    aboutText:       "Ik ben Sven Hildering, student met een focus op webontwikkeling en technologie. Dit portfolio bundelt mijn softwareprojecten en praktische schoolopdrachten, van AI-apps en websites tot schaalmodellen en elektronica-prototypes.",
    sectionProjects: "Projecten",
    project:         "project",
    projects:        "projecten",
    switchLabel:     "Switch to English",
  },
};

/** Inline SVG flags (emoji flags don't render on Windows). */
const FLAGS = {
  nl: `<svg class="flag" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="14" fill="#AE1C28"/><rect y="13" width="60" height="14" fill="#fff"/><rect y="26" width="60" height="14" fill="#21468B"/></svg>`,
  en: `<svg class="flag" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13"/><path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="8"/></svg>`,
};

/** Folder icons for the project categories (closed / open). */
const FOLDER_ICON = `<svg class="cat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
  <path class="folder-closed" d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/>
  <path class="folder-open" d="M3 8V7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V10M3.4 19h15.4a2 2 0 0 0 1.9-1.4l1.5-5.2a1.5 1.5 0 0 0-1.4-1.9H6.2a2 2 0 0 0-1.9 1.4L2.5 17.5A1.5 1.5 0 0 0 3.4 19z"/>
</svg>`;

const LANG_KEY = "portfolio-lang";

function getInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "nl") return saved;
  } catch { /* storage unavailable */ }
  return (navigator.language || "en").toLowerCase().startsWith("nl") ? "nl" : "en";
}

function saveLang(lang) {
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* ignore */ }
}
