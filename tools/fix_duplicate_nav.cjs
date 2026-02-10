const fs = require("fs");
const path = require("path");

const file = path.join(process.cwd(), "src", "app", "page.tsx");
let s = fs.readFileSync(file, "utf8");
const before = s;

// 1) Удаляем старую шапку, если она есть в page.tsx (className="nav..." или "navbar...")
s = s.replace(/<header[^>]*className\s*=\s*["']nav[^"']*["'][\s\S]*?<\/header>\s*/m, "");
s = s.replace(/<header[^>]*className\s*=\s*["']navbar[^"']*["'][\s\S]*?<\/header>\s*/m, "");

// 2) Убираем id="top" у <main>, чтобы не было двух top-якорей (hero сам содержит id="top")
s = s.replace(/<main([^>]*?)\s+id=["']top["']([^>]*)>/, "<main$1$2>");

if (s === before) {
  console.log("NOTE: page.tsx не изменён. Возможно, старой шапки уже нет или у неё другой className.");
} else {
  fs.writeFileSync(file, s, "utf8");
  console.log("OK: убрал дубль шапки из page.tsx (nav/navbar) и снял id=\"top\" с <main> (если был).");
}
