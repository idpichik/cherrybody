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
  const re = new RegExp(`(^|\\n)\\s*\\.${className}\\s*\\{[\\s\\S]*?\\n\\s*\\}`, "m");
  if (!re.test(src)) fail(`Не нашёл CSS-блок .${className}{...}`);
  return src.replace(re, `\n${newBlock}\n`);
}

console.log("Patching TSX:", TSX);
let tsx = read(TSX);

// H1 делаем “как в Aligna”: контролируем переносы, чтобы не раздувало высоту
tsx = replaceOrFail(
  tsx,
  /<h1\s+className=\{\`\$\{styles\.h1\}\s+\$\{prata\.className\}\`\}\>[\s\S]*?<\/h1>/m,
  `<h1 className={\`\${styles.h1} \${prata.className}\`}>
              Естественная работа<br />
              с формой и состоянием груди —<br />
              <em>без операций</em>
            </h1>`,
  "HeroAlignaExact.tsx: <h1 ...>...</h1>"
);

write(TSX, tsx);
console.log("OK: TSX updated");

console.log("Patching CSS:", CSS);
let css = read(CSS);

// HERO full-bleed: чтобы игнорировать padding/ограничения внешнего layout’а
css = replaceCssBlock(
  css,
  "hero",
  `.hero{
  --primary: #3e4939;
  --hover-green: #547f69;
  --light-yellow: #fcffd8;
  --bg-light: #fbfbf9;
  --white: #ffffff;

  color: var(--primary);
  background: var(--bg-light);
  min-height: 100svh;
  position: relative;
  overflow: hidden;

  /* FULL-BLEED как у Webflow секции */
  width: 100vw;
  margin-left: calc(50% - 50vw);
  margin-right: calc(50% - 50vw);
}`
);

// Контейнеры — ровно как в Aligna: 1200 + 15px
css = replaceCssBlock(
  css,
  "navContainer",
  `.navContainer{
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 15px;
  padding-right: 15px;
  display: flex;
}`
);

css = replaceCssBlock(
  css,
  "container",
  `.container{
  width: 100%;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 15px;
  padding-right: 15px;
}`
);

// Левая колонка — ровно как в Aligna
css = replaceCssBlock(
  css,
  "left",
  `.left{
  grid-column-gap: 20px;
  grid-row-gap: 20px;
  flex-flow: column;
  flex: 1;
  max-width: 580px;
  padding-top: 200px;
  padding-bottom: 80px;
  display: flex;
  position: relative;
  z-index: 2;
}`
);

// H1 базово (дальше добавим медиа как в Aligna)
css = replaceCssBlock(
  css,
  "h1",
  `.h1{
  margin: 0;
  font-weight: 400;
  line-height: 1.12;
  letter-spacing: -0.02em;
  font-size: 72px;
}`
);

// Текст/кнопки — как в Aligna
css = replaceCssBlock(
  css,
  "textWrap",
  `.textWrap{
  grid-column-gap: 40px;
  grid-row-gap: 40px;
  flex-flow: column;
  max-width: 810px;
  display: flex;
}`
);

css = replaceCssBlock(
  css,
  "paragraph",
  `.paragraph{
  color: var(--primary);
  margin: 0;
  font-weight: 300;
  line-height: 1.5em;
  font-size: 20px;
  max-width: 520px;
}`
);

css = replaceCssBlock(
  css,
  "buttons",
  `.buttons{
  display: flex;
  align-items: center;
  gap: 40px;
  flex-wrap: wrap;
}`
);

// Картинка справа — как в Aligna (НЕ вылезает за экран, скругление только слева снизу)
css = replaceCssBlock(
  css,
  "imageWrap",
  `.imageWrap{
  z-index: 1;
  border-top-left-radius: 0;
  border-bottom-left-radius: 600px;
  width: 380px;
  height: 100%;
  position: absolute;
  inset: 0% 0% 0% auto; /* top right bottom left(auto) */
  overflow: hidden;
}`
);

css = replaceCssBlock(
  css,
  "bannerImage",
  `.bannerImage{
  object-fit: cover;
  object-position: 70% 50%;
  width: 100%;
  max-width: none;
  height: 110% !important;
}`
);

// В конце добавляем медиа-правила точь-в-точь как у Aligna
css += `

/* ===== Aligna breakpoints ===== */
@media screen and (min-width: 1280px){
  .h1{ font-size: 80px; }
  .imageWrap{
    border-bottom-left-radius: 500px;
    width: 450px;
  }
  .bannerImage{ object-position: 50% 50%; }
}

@media screen and (min-width: 1440px){
  .h1{ font-size: 96px; }
  .imageWrap{ width: 600px; }
}

@media screen and (min-width: 1920px){
  .h1{ font-size: 120px; }
  .imageWrap{
    border-bottom-left-radius: 600px;
    width: 850px;
  }
  .bannerImage{ object-position: 100% 50%; }
}
`;

write(CSS, css);
console.log("DONE ✅ Aligna reference metrics applied");
