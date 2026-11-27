#!/usr/bin/env node
// Generates README.md and README.es.md from profile/*.json.
// Run: node scripts/build.mjs

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => JSON.parse(readFileSync(join(root, "profile", name), "utf8"));
const profile = read("profile.json");
const projects = read("projects.json");
const links = read("links.json");

const esc = (s) => String(s)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const write = (path, data) => {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), data, "utf8");
};

const socialBadgeUrls = {
  "GitHub": "https://img.shields.io/badge/GitHub-smouj-181717?style=flat-square&logo=github&logoColor=white",
  "Hugging Face": "https://img.shields.io/badge/Hugging%20Face-Smouj013-FFD21E?style=flat-square&logo=huggingface&logoColor=black",
  "Bluesky": "https://img.shields.io/badge/Bluesky-%40smouj013-0085FF?style=flat-square&logo=bluesky&logoColor=white",
  "Discord": "https://img.shields.io/badge/Discord-Smouj013-5865F2?style=flat-square&logo=discord&logoColor=white"
};

const focusEs = {
  "Local inference": "Inferencia local",
  "Developer IDE": "IDE para desarrollo",
  "Agent tooling": "Herramientas para agentes",
  "Agent identity": "Identidad de agentes",
  "Storage hygiene": "Limpieza de almacenamiento",
  "System monitoring": "Monitorización del sistema",
  "Desktop widget": "Widget de escritorio",
  "Hardware panel": "Panel de hardware",
  "Android TV": "Android TV",
  "Live TV": "Televisión en directo",
  "Smartwatch companion": "Compañero para smartwatch",
  "Screen recording": "Grabación de pantalla",
  "Screenshots": "Capturas de pantalla",
  "Media download": "Descarga de medios",
  "Video editing": "Edición de vídeo",
  "Spreadsheet viewer": "Visor de hojas de cálculo",
  "Creative suite": "Suite creativa",
  "Design": "Diseño",
  "Photo": "Fotografía",
  "Vector": "Arte vectorial",
  "Photo workflow": "Flujo fotográfico",
  "Motion": "Efectos visuales",
  "Video": "Vídeo",
  "Audio": "Audio",
  "Documents": "PDF y documentos",
  "Music studio": "Estudio de música",
  "Speech": "Síntesis de voz",
  "Information": "Información",
  "Social ops": "Gestión de redes",
  "Languages": "Lenguajes",
  "Workflow": "Flujos de trabajo",
  "Operations": "Operaciones",
  "ROM research": "Investigación de ROM",
  "Simulation": "Simulación",
  "Fan game": "Juego de fans",
  "Game UI": "Interfaz de juego",
  "Desktop pet": "Mascota de escritorio"
};

const copy = {
  en: {
    profile: "Profile",
    selected: "Applications",
    deckSelected: "Independent projects, grouped by purpose.",
    project: "Project",
    overview: "Overview",
    practice: "Practice",
    toolchain: "Toolchain",
    elsewhere: "Elsewhere",
    channel: "Channel",
    where: "Where",
    support: "Support the work",
    language: "Español",
    other: "README.es.md",
    headerAlt: "SMOUJ — independent software",
    footer: "SMOUJ / 013 — independent software",
    also: "Also on",
    and: "and",
    focus: {}
  },
  es: {
    profile: "Perfil",
    selected: "Aplicaciones",
    deckSelected: "Proyectos independientes, agrupados por su propósito.",
    project: "Proyecto",
    overview: "Descripción",
    practice: "Práctica",
    toolchain: "Herramientas",
    elsewhere: "Enlaces",
    channel: "Canal",
    where: "Dónde",
    support: "Apoyar el trabajo",
    language: "English",
    other: "README.md",
    headerAlt: "SMOUJ — software independiente",
    footer: "SMOUJ / 013 — software independiente",
    also: "También en",
    and: "y",
    focus: focusEs
  }
};

function socialBadges(lang) {
  const c = copy[lang];
  const items = links.header.map((link) => [
    link.label,
    link.url,
    socialBadgeUrls[link.label]
  ]);
  items.push([
    "PayPal",
    links.support.url,
    "https://img.shields.io/badge/PayPal-Donate-00457C?style=flat-square&logo=paypal&logoColor=white"
  ]);
  items.push([
    c.language,
    c.other,
    "https://img.shields.io/badge/" + encodeURIComponent(c.language) + "-README-6E7681?style=flat-square"
  ]);
  return items.map(([alt, href, src]) =>
    '<a href="' + esc(href) + '"><img src="' + esc(src) + '" alt="' + esc(alt) + '"></a>'
  ).join("&nbsp;\n  ");
}

function starBadge(project) {
  const src = "https://img.shields.io/github/stars/smouj/" + project.repo +
    "?style=flat-square&label=%E2%98%85&color=B5762E";
  return '<a href="https://github.com/smouj/' + esc(project.repo) +
    '/stargazers"><img src="' + src + '" alt="GitHub stars"></a>';
}

function groupTable(group, lang) {
  const c = copy[lang];
  const rows = group.items.map((project) => {
    const focus = c.focus[project.focus] || project.focus;
    const metadata = (project.tags || []).map(esc).concat(
      (project.links || []).map((link) => "[" + esc(link[lang]) + "](" + esc(link.url) + ")")
    ).join(" · ");
    return '| <img src="assets/icons/' + esc(project.icon) +
      '" width="34" height="34" alt=""> **[' + esc(project.name) + '](' + esc(project.url) +
      ')**<br><sub>' + esc(focus) + '</sub> | ' + project.desc[lang] +
      '<br><sub>' + metadata + '</sub><br>' + starBadge(project) + ' |';
  }).join("\n");
  return "| " + c.project + " | " + c.overview + " |\n|:--|:--|\n" + rows;
}

function selectedSection(lang) {
  return projects.groups.map((group) =>
    "### " + group.title[lang] + "\n\n" +
    "<sub>" + group.deck[lang] + "</sub>\n\n" +
    groupTable(group, lang)
  ).join("\n\n");
}

function practiceList(lang) {
  return profile.practice.map((principle) =>
    "- **" + principle.title[lang] + ".** " + principle.body[lang]
  ).join("\n");
}

function toolchainList(lang) {
  return profile.toolchain.map((category) =>
    "- **" + category.label[lang] + "** · " + category.items.join(" · ")
  ).join("\n");
}

function elsewhereTable(lang) {
  const c = copy[lang];
  const rows = links.elsewhere.map((link) =>
    "| **" + link.label[lang] + "** | [" + link.value + "](" + link.url + ") |"
  ).join("\n");
  return "| " + c.channel + " | " + c.where + " |\n|:--|:--|\n" + rows;
}

function joinHuman(list, andWord) {
  const parts = list.map((link) =>
    '<a href="' + esc(link.url) + '">' + esc(link.label) + '</a>'
  );
  if (parts.length < 2) return parts.join("");
  return parts.slice(0, -1).join(", ") + " " + andWord + " " + parts[parts.length - 1];
}

function readme(lang) {
  const c = copy[lang];
  const intro = profile.intro[lang].join("\n\n");
  const social = joinHuman(links.social, c.and);

  return '<p align="center">\n' +
    '  <picture>\n' +
    '    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">\n' +
    '    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.png">\n' +
    '    <img src="assets/banner-light.png" alt="' + esc(c.headerAlt) + '" width="100%">\n' +
    '  </picture>\n' +
    '</p>\n\n' +
    '<p align="center">\n  ' + socialBadges(lang) + '\n</p>\n\n' +
    '## ' + c.profile + '\n\n' +
    '<p align="center"><strong>' + esc(profile.tagline[lang]) + '</strong></p>\n\n' +
    intro + '\n\n' +
    '## ' + c.selected + '\n\n<sub>' + c.deckSelected + '</sub>\n\n' +
    selectedSection(lang) + '\n\n' +
    '## ' + c.practice + '\n\n' + practiceList(lang) + '\n\n' +
    '## ' + c.toolchain + '\n\n' + toolchainList(lang) + '\n\n' +
    '## ' + c.elsewhere + '\n\n' + elsewhereTable(lang) + '\n\n' +
    '<sub>' + c.also + ' ' + social + '. [' + c.support + '](' + esc(links.support.url) + ')</sub>\n\n' +
    '---\n\n' +
    '<p align="center"><sub>' + esc(c.footer) + '</sub></p>\n';
}

for (const lang of ["en", "es"]) {
  write(lang === "en" ? "README.md" : "README.es.md", readme(lang));
}

console.log("Built README.md and README.es.md.");
