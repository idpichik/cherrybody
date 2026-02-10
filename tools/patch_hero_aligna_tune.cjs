/* eslint-disable no-console */
const fs = require("fs");
const path = require("path");

const TSX = path.join(process.cwd(), "src", "components", "HeroAlignaExact.tsx");
const CSS = path.join(process.cwd(), "src", "components", "HeroAlignaExact.module.css");

function fail(msg) {
  console.error("ERROR:", msg);
  process.exit(1);
}

function read(file) {
  if (!fs.existsSync(file)) fail(`Не найден файл: ${file}`);
  return fs.readFileSync(file, "utf8");
}

function write(file, content) {
  fs.writeFileSync(file, content, "utf8");
}

function replaceOrFail(src, re, replacement, label) {
  if (!re.test(src)) fail(`Не нашёл фрагмент для замены: ${label}`);
  return src.replace(re, replacement);
}

function replaceCssBlock(src, className, newBlock) {
  // заменяем только БАЗОВЫЙ блок (первое вхождение), не внутри @media (обычно он и так первый)
  const re = new RegExp(`(^|\\n)\\s*\\.${className}\\s*\\{[\\s\\S]*?\\n\\s*\\}`, "m");
  if (!re.test(src)) fail(`Не нашёл CSS-блок .${className}{...}`);
  return src.replace(re, `\n${newBlock}\n`);
}

console.log("Patching:", TSX);
let tsx = read(TSX);

// 1) H1: убираем принудительный <br /> и делаем одну строку как в Aligna (переносы будут естественные)
tsx = replaceOrFail(
  tsx,
  /<h1\s+className=\{\`\$\{styles\.h1\}\s+\$\{prata\.className\}\`\}\>[\s\S]*?<\/h1>/m,
  `<h1 className={\`\${styles.h1} \${prata.className}\`}>
              Естественная работа с формой и состоянием груди — <em>без операций</em>
            </h1>`,
  "HeroAlignaExact.tsx: <h1 ...>...</h1>"
);

write(TSX, tsx);
console.log("OK: updated H1 in HeroAlignaExact.tsx");

console.log("Patching:", CSS);
let css = read(CSS);

// 2) .left — шире и чуть другой top spacing
css = replaceCssBlock(
  css,
  "left",
  `.left{
  grid-column-gap: 20px;
  grid-row-gap: 20px;
  flex-flow: column;
  flex: 1;
  max-width: 650px;
  padding-top: 190px;
  padding-bottom: 80px;
  display: flex;
  position: relative;
  z-index: 2;
}`
);

// 3) .h1 — ближе к Aligna по масштабу/line-height, чтобы не "плакат"
css = replaceCssBlock(
  css,
  "h1",
  `.h1{
  margin: 0;
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: -0.02em;
  font-size: clamp(64px, 5.1vw, 90px);
  max-width: 720px;
}`
);

// 4) .imageWrap — уводим дугу вправо (важно для top-right воздуха под nav)
css = replaceCssBlock(
  css,
  "imageWrap",
  `.imageWrap{
  z-index: 1;
  border-top-left-radius: 9999px;
  border-bottom-left-radius: 9999px;
  width: clamp(520px, 46vw, 860px);
  height: 100%;
  position: absolute;
  top: 0;
  bottom: 0;
  right: -110px;
  overflow: hidden;
}`
);

// 5) .bannerImage — кадрируем ближе к референсу
css = replaceCssBlock(
  css,
  "bannerImage",
  `.bannerImage{
  object-fit: cover;
  object-position: 65% 45%;
  width: 100%;
  height: 112% !important;
  top: -6% !important;
}`
);

write(CSS, css);
console.log("OK: updated blocks in HeroAlignaExact.module.css");

console.log("DONE ✅");
