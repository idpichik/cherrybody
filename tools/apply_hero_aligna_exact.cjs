/* eslint-disable no-console */
const fs = require("fs");
const path = require("path");

const pagePath = path.join(process.cwd(), "src", "app", "page.tsx");

function fail(msg) {
  console.error(`ERROR: ${msg}`);
  process.exit(1);
}

if (!fs.existsSync(pagePath)) {
  fail(`Не найден файл: ${pagePath}`);
}

let src = fs.readFileSync(pagePath, "utf8");

if (src.includes("<HeroAlignaExact") || src.includes("HeroAlignaExact")) {
  console.log("HeroAlignaExact уже подключён. Ничего не делаю.");
  process.exit(0);
}

// 1) Добавляем импорт (после последнего import ...; )
const importLine = `import HeroAlignaExact from "@/components/HeroAlignaExact";\n`;
const importMatches = [...src.matchAll(/^import .*?;\s*$/gm)];
if (importMatches.length === 0) fail("В page.tsx не нашёл ни одного import.");

const last = importMatches[importMatches.length - 1];
const insertAt = last.index + last[0].length;
src = src.slice(0, insertAt) + "\n" + importLine + src.slice(insertAt);

// 2) Заменяем hero-секцию (берём первую <section ... id="top">...</section>)
const heroRegex = /<section(?=[^>]*\bid\s*=\s*["'`]top["'`])[^>]*>[\s\S]*?<\/section>/m;
if (!heroRegex.test(src)) {
  fail('Не нашёл hero-секцию по шаблону: <section ... id="top"> ... </section>');
}

src = src.replace(heroRegex, "<HeroAlignaExact />");

fs.writeFileSync(pagePath, src, "utf8");
console.log("OK: HeroAlignaExact подключён в src/app/page.tsx");

