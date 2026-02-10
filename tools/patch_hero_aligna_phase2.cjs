/* eslint-disable no-console */
const fs = require("fs");
const path = require("path");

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

function replaceCssBlock(src, className, newBlock) {
  const re = new RegExp(`(^|\\n)\\s*\\.${className}\\s*\\{[\\s\\S]*?\\n\\s*\\}`, "m");
  if (!re.test(src)) fail(`Не нашёл CSS-блок .${className}{...}`);
  return src.replace(re, `\n${newBlock}\n`);
}

let css = read(CSS);

/**
 * Цель:
 * - контент ближе к левому краю на 1365px: увеличиваем container max-width (уменьшает "гуттер")
 * - всё помещается в 1 экран: уменьшаем padding-top у .left и размер H1
 * - картинка НЕ вылетает за экран: right:0 и разумная ширина
 * - скругление картинки: только border-bottom-left-radius (как Aligna по твоему описанию)
 */

// 1) container: уменьшить левый "гуттер" на 1365px
css = replaceCssBlock(
  css,
  "navContainer",
  `.navContainer{
  justify-content: flex-start;
  align-items: center;
  width: 100%;
  max-width: 1320px;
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
  max-width: 1320px;
  margin-left: auto;
  margin-right: auto;
  padding-left: 15px;
  padding-right: 15px;
}`
);

// 2) left: поднять вверх, чтобы CTA/подписи влезли в 1 экран
css = replaceCssBlock(
  css,
  "left",
  `.left{
  grid-column-gap: 18px;
  grid-row-gap: 18px;
  flex-flow: column;
  flex: 1;
  max-width: 620px;
  padding-top: 155px;
  padding-bottom: 55px;
  display: flex;
  position: relative;
  z-index: 2;
}`
);

// 3) h1: чуть меньше и плотнее по высоте
css = replaceCssBlock(
  css,
  "h1",
  `.h1{
  margin: 0;
  font-weight: 400;
  line-height: 1.03;
  letter-spacing: -0.02em;
  font-size: clamp(60px, 4.8vw, 86px);
  max-width: 720px;
}`
);

// 4) buttons: меньше вертикальных “потерь”, чтобы всё было видно
css = replaceCssBlock(
  css,
  "buttons",
  `.buttons{
  display: flex;
  align-items: center;
  gap: 26px;
  flex-wrap: wrap;
}`
);

// 5) imageWrap: В ПРЕДЕЛАХ ЭКРАНА + только левый-нижний радиус
css = replaceCssBlock(
  css,
  "imageWrap",
  `.imageWrap{
  z-index: 1;
  border-top-left-radius: 0;
  border-bottom-left-radius: clamp(420px, 42vw, 600px);

  width: clamp(420px, 36vw, 620px);
  height: 100%;

  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;             /* НЕ вылетает за экран */
  overflow: hidden;
}`
);

// 6) bannerImage: кадрирование ближе к референсу и чтобы верх не “резало”
css = replaceCssBlock(
  css,
  "bannerImage",
  `.bannerImage{
  object-fit: cover;
  object-position: 65% 40%;
  width: 100%;
  height: 110% !important;
  top: -5% !important;
}`
);

write(CSS, css);
console.log("DONE ✅ phase2 applied to HeroAlignaExact.module.css");
