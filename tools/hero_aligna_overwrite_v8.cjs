/* tools/hero_aligna_overwrite_v8.cjs */
const fs = require("fs");
const path = require("path");

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function writeFile(rel, content) {
  const abs = path.join(process.cwd(), rel);
  ensureDir(path.dirname(abs));
  fs.writeFileSync(abs, content.replace(/\r\n/g, "\n"), "utf8");
  console.log("WROTE:", rel);
}

function patchLayoutForHeroFont() {
  const rel = "src/app/layout.tsx";
  const abs = path.join(process.cwd(), rel);
  if (!fs.existsSync(abs)) {
    console.log("SKIP: layout.tsx not found:", rel);
    return;
  }

  let s = fs.readFileSync(abs, "utf8");

  // 1) import Cormorant_Garamond
  if (!s.includes("Cormorant_Garamond")) {
    s = s.replace(
      /import\s+\{\s*([^}]+)\s*\}\s+from\s+"next\/font\/google";/m,
      (m, inside) => {
        const parts = inside
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean);
        if (!parts.includes("Cormorant_Garamond")) parts.push("Cormorant_Garamond");
        return `import { ${parts.join(", ")} } from "next/font/google";`;
      }
    );
  }

  // 2) add cormorant const
  if (!s.includes("const cormorant")) {
    const insertAfterPrata = /const\s+prata\s*=\s*Prata\([\s\S]*?\);\s*\n/m;
    if (insertAfterPrata.test(s)) {
      s = s.replace(
        insertAfterPrata,
        (m) =>
          m +
          `\nconst cormorant = Cormorant_Garamond({\n` +
          `  subsets: ["latin", "cyrillic"],\n` +
          `  weight: ["400"],\n` +
          `  variable: "--font-hero",\n` +
          `  display: "swap",\n` +
          `});\n`
      );
    } else {
      // fallback: append before metadata
      s = s.replace(
        /export\s+const\s+metadata:/m,
        `const cormorant = Cormorant_Garamond({\n` +
          `  subsets: ["latin", "cyrillic"],\n` +
          `  weight: ["400"],\n` +
          `  variable: "--font-hero",\n` +
          `  display: "swap",\n` +
          `});\n\nexport const metadata:`
      );
    }
  }

  // 3) add cormorant.variable to html className
  s = s.replace(
    /className=\{`([^`]+)`\}/m,
    (m, inner) => {
      if (inner.includes("${cormorant.variable}")) return m;
      return `className={\`${inner} \${cormorant.variable}\`}`;
    }
  );

  fs.writeFileSync(abs, s.replace(/\r\n/g, "\n"), "utf8");
  console.log("PATCHED:", rel, "(added --font-hero via Cormorant Garamond)");
}

const heroTsx = `import Image from "next/image";
import s from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <section className={s.hero} id="top">
      <header className={s.nav} role="banner">
        <div className={s.navInner}>
          <a className={s.brand} href="#top" aria-label="Home">
            CherryBody
          </a>

          <nav className={s.links} aria-label="Primary">
            <a className={s.link} href="#demos">DEMOS</a>
            <a className={s.link} href="#about">ABOUT US</a>
            <a className={s.link} href="#classes">CLASSES</a>
            <a className={s.link} href="#events">EVENTS</a>
            <a className={s.link} href="#pages">ALL PAGES</a>
          </nav>

          <div className={s.right}>
            <a className={s.phone} href="tel:+18004567890" aria-label="Phone">
              <span className={s.phoneIcon} aria-hidden="true">☎</span>
              <span>+1 (800) 456-7890</span>
            </a>

            <a className={s.cta} href="#tariff">
              <span className={s.ctaText}>BOOK CLASS</span>
              <span className={s.ctaDot} aria-hidden="true">+</span>
            </a>
          </div>
        </div>
      </header>

      <div className={s.wrap}>
        <div className={s.left}>
          <div className={s.kicker}>CRAFTED FOR WOMEN</div>

          <h1 className={s.h1}>
            Graceful Body
            <br />
            Movement
          </h1>

          <p className={s.lead}>
            At Aligna, we believe in the art of mindful movement. Our studio offers a serene space where body and mind come into harmony through graceful, intentional practice.
          </p>

          <div className={s.actions}>
            <a className={s.primary} href="#classes">
              <span className={s.primaryText}>OUR CLASSES</span>
              <span className={s.primaryDot} aria-hidden="true">+</span>
            </a>

            <a className={s.secondary} href="#about">
              MEET ALIGNA STUDIO <span className={s.arrow} aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      <div className={s.media} aria-hidden="true">
        <Image
          src="/media/hero.png"
          alt=""
          fill
          priority
          sizes="(max-width: 991px) 100vw, 720px"
          className={s.img}
        />
      </div>
    </section>
  );
}
`;

const heroCss = `/* src/components/HeroAlignaExact.module.css */

/* Key fixes:
   1) НЕ используем глобальный .container вообще -> убираем “лишний воздух” слева.
   2) Для H1 используем отдельный более “тонкий” serif: var(--font-hero).
   3) Media прибита к правому краю и ограничена высотой hero (без ухода вниз).
*/

.hero{
  --bg: #f3ede3;
  --ink: #233027;
  --muted: rgba(25,19,17,.62);

  --wrap: 1200px;     /* как у Aligna */
  --pad: 15px;        /* как у Aligna */
  --navH: 86px;

  position: relative;
  background: var(--bg);
  height: 100svh;
  min-height: 720px;
  overflow: hidden;
}

/* NAV */
.nav{
  position: absolute;
  inset: 0 0 auto 0;
  z-index: 10;
  padding: 26px 0;
}

.navInner{
  max-width: var(--wrap);
  margin: 0 auto;
  padding: 0 var(--pad);
  display: flex;
  align-items: center;
  gap: 26px;
}

.brand{
  font-family: var(--font-hero, var(--font-serif));
  font-weight: 400;
  color: var(--ink);
  text-decoration: none;
  font-size: 34px;
  line-height: 1;
  transform: translateY(-1px);
}

.links{
  display: flex;
  align-items: center;
  gap: 28px;
  margin-left: 46px;
}

.link{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: rgba(25,19,17,.72);
  text-decoration: none;
  white-space: nowrap;
}

.link:hover{ color: rgba(25,19,17,.92); }

.right{
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 18px;
}

.phone{
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-sans);
  font-size: 13px;
  color: rgba(25,19,17,.72);
  text-decoration: none;
  white-space: nowrap;
}

.phoneIcon{
  font-size: 14px;
  opacity: .9;
}

.cta{
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px 10px 18px;
  border-radius: 999px;
  background: #d9ddad;
  border: 1px solid rgba(25,19,17,.10);
  text-decoration: none;
}

.ctaText{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: rgba(25,19,17,.78);
}

.ctaDot{
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #2f3d32;
  color: #fff;
  font-size: 18px;
  line-height: 1;
}

/* CONTENT */
.wrap{
  position: relative;
  z-index: 5;
  max-width: var(--wrap);
  margin: 0 auto;
  padding: 0 var(--pad);
  height: 100%;
  display: flex;
  align-items: flex-start;
}

.left{
  max-width: 640px;
  padding-top: 170px; /* чтобы всё помещалось в первый экран */
}

.kicker{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: rgba(25,19,17,.66);
  margin-bottom: 18px;
}

.h1{
  font-family: var(--font-hero, var(--font-serif));
  font-weight: 400; /* главное: убираем “жирность” */
  color: var(--ink);
  letter-spacing: -0.02em;
  line-height: .92;
  font-size: clamp(78px, 7.6vw, 112px);
  margin: 0 0 20px 0;
}

.lead{
  font-family: var(--font-sans);
  color: var(--muted);
  font-size: 16px;
  line-height: 1.75;
  max-width: 52ch;
  margin: 0 0 34px 0;
}

.actions{
  display: flex;
  align-items: center;
  gap: 26px;
}

.primary{
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px 10px 18px;
  border-radius: 999px;
  background: #2f3d32;
  color: #fff;
  text-decoration: none;
  border: 1px solid rgba(25,19,17,.10);
}

.primaryText{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: rgba(255,255,255,.92);
}

.primaryDot{
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: rgba(255,255,255,.16);
  color: rgba(255,255,255,.95);
  font-size: 18px;
  line-height: 1;
}

.secondary{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: rgba(25,19,17,.70);
  text-decoration: none;
  white-space: nowrap;
}

.arrow{
  margin-left: 10px;
  font-size: 14px;
}

/* MEDIA (right) */
.media{
  position: absolute;
  top: 0;
  right: 0;
  height: 100%;
  width: min(48vw, 720px);
  z-index: 2;
  overflow: hidden;

  /* форма как у Aligna: “дуга” слева, прижатая к правому краю */
  clip-path: ellipse(110% 95% at 100% 50%);
  border-bottom-left-radius: 999px;
}

.img{
  object-fit: cover;
  object-position: 50% 28%;
  transform: scale(1.02);
}

/* responsive */
@media (max-width: 991px){
  .hero{
    height: auto;
    min-height: 0;
    padding-bottom: 34px;
  }
  .nav{ position: relative; padding: 18px 0; }
  .links{ display:none; }
  .wrap{ height: auto; }
  .left{ padding-top: 24px; }
  .media{
    position: relative;
    width: 100%;
    height: 520px;
    clip-path: ellipse(140% 100% at 100% 50%);
    margin-top: 18px;
  }
}
`;

patchLayoutForHeroFont();
writeFile("src/components/HeroAlignaExact.tsx", heroTsx);
writeFile("src/components/HeroAlignaExact.module.css", heroCss);

console.log("\\nDONE: hero overwritten + layout patched for --font-hero. Restart dev server (npm run dev).");
`;

