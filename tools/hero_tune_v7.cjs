"use strict";

const fs = require("fs");
const path = require("path");

function read(p) {
  return fs.readFileSync(p, "utf8");
}
function write(p, s) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, s, "utf8");
  console.log("WROTE:", p);
}
function die(msg) {
  console.error("ERROR:", msg);
  process.exit(1);
}

const root = process.cwd();
const tsxPath = path.join(root, "src", "components", "HeroAlignaExact.tsx");
const cssPath = path.join(root, "src", "components", "HeroAlignaExact.module.css");

if (!fs.existsSync(tsxPath)) die(`Not found: ${tsxPath}`);
if (!fs.existsSync(cssPath)) die(`Not found: ${cssPath}`);

let tsx = read(tsxPath);
let changed = false;

/** 1) Маркер на корневой секции, чтобы можно было точно и безопасно оверрайдить */
if (!/data-hero\s*=\s*["']aligna["']/.test(tsx)) {
  const reSection = /<section\b([^>]*)>/m;
  if (!reSection.test(tsx)) die("Не нашёл <section ...> в HeroAlignaExact.tsx");
  tsx = tsx.replace(reSection, (m, attrs) => `<section${attrs} data-hero="aligna">`);
  changed = true;
}

/** 2) Компактный H1 (2 строки, “ритм” как у Aligna) */
const reH1 = /<h1\b([^>]*)>[\s\S]*?<\/h1>/m;
if (!reH1.test(tsx)) die("Не нашёл <h1>...</h1> в HeroAlignaExact.tsx");
tsx = tsx.replace(reH1, (m, attrs) => {
  const newInner = `Естественная<br />форма груди`;
  return `<h1${attrs}>${newInner}</h1>`;
});
changed = true;

/** 3) Короче lead, чтобы кнопки точно были в первом экране */
const NEW_LEAD = `Без операций. Осанка, телесные практики и поддержка — в вашем темпе.`;

function replaceLead(varName) {
  const re = new RegExp(
    `<p\\b([^>]*?)className=\\{${varName}\\.lead\\}([^>]*)>[\\s\\S]*?<\\/p>`,
    "m"
  );
  if (!re.test(tsx)) return false;
  tsx = tsx.replace(re, (m, a1, a2) => `<p${a1}className={${varName}.lead}${a2}>${NEW_LEAD}</p>`);
  return true;
}

if (!replaceLead("s") && !replaceLead("styles")) {
  // fallback: первый <p> сразу после </h1>
  const reAfterH1 = /(<\/h1>\s*)(<p\b[^>]*>)[\s\S]*?<\/p>/m;
  if (reAfterH1.test(tsx)) {
    tsx = tsx.replace(reAfterH1, (m, gap, pOpen) => `${gap}${pOpen}${NEW_LEAD}</p>`);
  } else {
    console.warn("WARN: не смог найти lead-параграф для замены — пропускаю.");
  }
}

if (changed) write(tsxPath, tsx);

/** 4) CSS: гарантируем, что медиа НЕ уедет вниз и НЕ выйдет за 100vh */
let css = read(cssPath);

// убираем предыдущий v7-блок, если уже был
css = css.replace(/\/\* === v7 tuning:[\s\S]*$/m, "").trimEnd();

const V7 = `
/* === v7 tuning: компактнее заголовок + картинка строго в пределах экрана === */
:global([data-hero="aligna"]) h1{
  font-size: clamp(56px, 5.2vw, 92px);
  line-height: 0.98;
  letter-spacing: -0.02em;
}

/* чтобы медиа не "уезжало" вниз и не выходило за 100vh */
:global([data-hero="aligna"]){
  overflow: hidden;
}

/* ловим локальные классы из CSS-модуля по имени (Next обычно оставляет local-name внутри className) */
:global([data-hero="aligna"] [class*="media"]),
:global([data-hero="aligna"] [class*="Media"]),
:global([data-hero="aligna"] [class*="imageWrap"]),
:global([data-hero="aligna"] [class*="ImageWrap"]),
:global([data-hero="aligna"] [class*="imgWrap"]),
:global([data-hero="aligna"] [class*="ImgWrap"]){
  top: 0 !important;
  bottom: 0 !important;
  height: 100% !important;
  max-height: 100svh !important;
}

:global([data-hero="aligna"] img){
  max-height: 100svh;
}
`;

css = `${css}\n${V7}\n`;
write(cssPath, css);

console.log("\nDONE: hero title + viewport-fit tweaks applied.");
console.log("Перезапусти dev-server (npm run dev), если он был запущен.\n");
