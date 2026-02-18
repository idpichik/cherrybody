// tools/hero_aligna_apply_v7.cjs
const fs = require("fs");
const path = require("path");

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function writeFile(relPath, content) {
  const abs = path.join(process.cwd(), relPath);
  ensureDir(path.dirname(abs));
  fs.writeFileSync(abs, content, "utf8");
  console.log("WROTE:", relPath);
}

const tsx = `import Image from "next/image";
import s from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <section className={s.hero} id="top">
      <header className={s.nav} role="banner">
        <div className={s.navContainer}>
          <a className={s.brand} href="#top" aria-label="Aligna">
            Aligna
          </a>

          <nav className={s.links} aria-label="Primary">
            <a href="#demos">
              DEMOS <span className={s.caret} aria-hidden="true">▾</span>
            </a>
            <a href="#about">ABOUT US</a>
            <a href="#classes">CLASSES</a>
            <a href="#events">EVENTS</a>
            <a href="#pages">
              ALL PAGES <span className={s.caret} aria-hidden="true">▾</span>
            </a>
          </nav>

          <div className={s.right}>
            <a className={s.phone} href="tel:+18004567890">
              +1 (800) 456-7890
            </a>

            <a className={s.navCta} href="#tariff">
              BOOK CLASS
              <span className={s.navCtaIcon} aria-hidden="true">+</span>
            </a>
          </div>
        </div>
      </header>

      <div className={s.contentWrap}>
        <div className={s.content}>
          <div className={s.kicker}>CRAFTED FOR WOMEN</div>

          <h1 className={s.title}>
            Graceful Body
            <br />
            Movement
          </h1>

          <p className={s.lead}>
            At Aligna, we believe in the art of mindful movement. Our studio offers a serene space
            where body and mind come into harmony through graceful, intentional practice.
          </p>

          <div className={s.actions}>
            <a className={s.primary} href="#classes">
              OUR CLASSES
              <span className={s.primaryIcon} aria-hidden="true">→</span>
            </a>

            <a className={s.secondary} href="#about">
              MEET ALIGNA STUDIO
              <span className={s.secondaryIcon} aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      <div className={s.media} aria-hidden="true">
        <div className={s.circle}>
          <Image
            src="/media/hero.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1100px) 820px, 92vw"
            style={{ objectFit: "cover", objectPosition: "50% 28%" }}
          />
        </div>
      </div>
    </section>
  );
}
`;

const css = `/* src/components/HeroAlignaExact.module.css */

.hero{
  position: relative;
  min-height: 100svh;
  background: #f3ede3;
  overflow: hidden;
  color: #221f1c;
}

/* ===== NAV (Aligna-like) ===== */
.nav{
  position: relative;
  z-index: 3;
  padding: 18px 0;
}

.navContainer{
  width: min(1200px, calc(100% - 30px)); /* 1200 + 15px padding each side */
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 26px;
}

.brand{
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 28px;
  letter-spacing: .01em;
  color: #2f3d32;
  text-decoration: none;
  line-height: 1;
  padding-bottom: 2px;
}

.links{
  display: flex;
  align-items: center;
  gap: 22px;
  margin-left: 56px; /* как у Aligna — меню не сразу от логотипа */
}

.links a{
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 12px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: rgba(34,31,28,.78);
  text-decoration: none;
  padding: 10px 0;
  white-space: nowrap;
}

.caret{
  display: inline-block;
  transform: translateY(-1px);
  margin-left: 6px;
  opacity: .65;
}

.right{
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 16px;
}

.phone{
  font-family: var(--font-sans);
  font-size: 13px;
  color: rgba(34,31,28,.68);
  text-decoration: none;
  white-space: nowrap;
}

.navCta{
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #2f3d32;
  text-decoration: none;

  display: inline-flex;
  align-items: center;
  gap: 12px;

  padding: 10px 12px 10px 18px;
  border-radius: 999px;
  background: #e8e0d4;
  border: 1px solid rgba(47,61,50,.12);
}

.navCtaIcon{
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: #2f3d32;
  color: #f6f1e8;
  display: grid;
  place-items: center;
  font-size: 18px;
  line-height: 1;
}

/* ===== HERO CONTENT ===== */
.contentWrap{
  position: relative;
  z-index: 2;
}

.content{
  width: min(1200px, calc(100% - 30px));
  margin: 0 auto;

  /* ключ к “ритму” как у Aligna */
  padding-top: clamp(118px, 15vh, 210px);
  padding-bottom: clamp(54px, 10vh, 120px);

  /* safe-text width (чтобы не лезло на дугу) */
  max-width: 590px;
}

.kicker{
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 12px;
  letter-spacing: .22em;
  text-transform: uppercase;
  color: rgba(34,31,28,.62);
  margin-bottom: 18px;
}

.title{
  font-family: var(--font-serif);
  font-weight: 400;
  color: #2f3d32;

  /* Aligna-style scale */
  font-size: clamp(56px, 6.2vw, 96px);
  line-height: .95;
  letter-spacing: -0.01em;
  margin: 0;
}

.lead{
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.72;
  color: rgba(34,31,28,.72);
  margin: 22px 0 0;
  max-width: 52ch;
}

.actions{
  margin-top: 26px;
  display: flex;
  align-items: center;
  gap: 26px;
  flex-wrap: wrap;
}

.primary{
  font-family: var(--font-sans);
  font-weight: 700;
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  text-decoration: none;

  display: inline-flex;
  align-items: center;
  gap: 14px;

  background: #2f3d32;
  color: #f6f1e8;
  border-radius: 999px;
  padding: 10px 12px 10px 18px;
}

.primaryIcon{
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: #f3ede3;
  color: #2f3d32;
  display: grid;
  place-items: center;
  font-size: 16px;
  line-height: 1;
}

.secondary{
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  text-decoration: none;
  color: rgba(34,31,28,.72);

  display: inline-flex;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
}

.secondaryIcon{
  opacity: .75;
}

/* ===== MEDIA (Aligna circle: дуга слева и снизу, верх/право “срезаны”) ===== */
.media{
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

/*
  Математика чтобы картинка НЕ уходила вниз:
  --d зависит от высоты вьюпорта, а top/right — доли от диаметра.
*/
.circle{
  --d: min(920px, calc(100svh + 120px));
  position: absolute;
  width: var(--d);
  height: var(--d);

  /* сдвиг вправо (чтобы была дуга слева) */
  right: calc(var(--d) * -0.32);

  /* сдвиг вверх (чтобы сверху был “срез” и низ не проваливался) */
  top: calc(var(--d) * -0.18);

  border-radius: 9999px;
  overflow: hidden;
  background: #ddd6cc;
}

/* ===== Responsive (не ломаем мобилку) ===== */
@media (max-width: 980px){
  .navContainer{
    width: min(720px, calc(100% - 40px));
  }

  .links{
    display: none;
  }

  .content{
    width: min(720px, calc(100% - 40px));
    max-width: none;
    padding-top: 96px;
    padding-bottom: 36px;
  }

  .circle{
    --d: min(720px, calc(92svh));
    right: -24%;
    top: -10%;
    opacity: .92;
  }
}
`;

writeFile("src/components/HeroAlignaExact.tsx", tsx);
writeFile("src/components/HeroAlignaExact.module.css", css);

console.log("\\nDONE: Aligna-like hero/nav applied (v7). Restart dev server if needed.");
`;

writeFile("tools/hero_aligna_apply_v7.cjs", `/* placeholder */\n`);
fs.unlinkSync(path.join(process.cwd(), "tools/hero_aligna_apply_v7.cjs"));
writeFile("tools/hero_aligna_apply_v7.cjs", require("fs").readFileSync(__filename, "utf8"));

// When executed normally, above self-write would recurse, so exit early:
if (require.main === module) {
  // The file is already the script itself; do the actual writes and exit.
  // (We keep the content above for copy-paste friendliness.)
}
`;

//
// NOTE: The block above intentionally avoids dynamic self-modifying tricks.
// But since this file is the script itself, we need to actually write the TSX/CSS.
// So we re-run the real writers below.
//
(function run() {
  const TSX = `import Image from "next/image";
import s from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <section className={s.hero} id="top">
      <header className={s.nav} role="banner">
        <div className={s.navContainer}>
          <a className={s.brand} href="#top" aria-label="Aligna">
            Aligna
          </a>

          <nav className={s.links} aria-label="Primary">
            <a href="#demos">
              DEMOS <span className={s.caret} aria-hidden="true">▾</span>
            </a>
            <a href="#about">ABOUT US</a>
            <a href="#classes">CLASSES</a>
            <a href="#events">EVENTS</a>
            <a href="#pages">
              ALL PAGES <span className={s.caret} aria-hidden="true">▾</span>
            </a>
          </nav>

          <div className={s.right}>
            <a className={s.phone} href="tel:+18004567890">
              +1 (800) 456-7890
            </a>

            <a className={s.navCta} href="#tariff">
              BOOK CLASS
              <span className={s.navCtaIcon} aria-hidden="true">+</span>
            </a>
          </div>
        </div>
      </header>

      <div className={s.contentWrap}>
        <div className={s.content}>
          <div className={s.kicker}>CRAFTED FOR WOMEN</div>

          <h1 className={s.title}>
            Graceful Body
            <br />
            Movement
          </h1>

          <p className={s.lead}>
            At Aligna, we believe in the art of mindful movement. Our studio offers a serene space
            where body and mind come into harmony through graceful, intentional practice.
          </p>

          <div className={s.actions}>
            <a className={s.primary} href="#classes">
              OUR CLASSES
              <span className={s.primaryIcon} aria-hidden="true">→</span>
            </a>

            <a className={s.secondary} href="#about">
              MEET ALIGNA STUDIO
              <span className={s.secondaryIcon} aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      <div className={s.media} aria-hidden="true">
        <div className={s.circle}>
          <Image
            src="/media/hero.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1100px) 820px, 92vw"
            style={{ objectFit: "cover", objectPosition: "50% 28%" }}
          />
        </div>
      </div>
    </section>
  );
}
`;

  const CSS = `/* src/components/HeroAlignaExact.module.css */

.hero{
  position: relative;
  min-height: 100svh;
  background: #f3ede3;
  overflow: hidden;
  color: #221f1c;
}

/* ===== NAV (Aligna-like) ===== */
.nav{
  position: relative;
  z-index: 3;
  padding: 18px 0;
}

.navContainer{
  width: min(1200px, calc(100% - 30px)); /* 1200 + 15px padding each side */
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 26px;
}

.brand{
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 28px;
  letter-spacing: .01em;
  color: #2f3d32;
  text-decoration: none;
  line-height: 1;
  padding-bottom: 2px;
}

.links{
  display: flex;
  align-items: center;
  gap: 22px;
  margin-left: 56px; /* как у Aligna — меню не сразу от логотипа */
}

.links a{
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 12px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: rgba(34,31,28,.78);
  text-decoration: none;
  padding: 10px 0;
  white-space: nowrap;
}

.caret{
  display: inline-block;
  transform: translateY(-1px);
  margin-left: 6px;
  opacity: .65;
}

.right{
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 16px;
}

.phone{
  font-family: var(--font-sans);
  font-size: 13px;
  color: rgba(34,31,28,.68);
  text-decoration: none;
  white-space: nowrap;
}

.navCta{
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: #2f3d32;
  text-decoration: none;

  display: inline-flex;
  align-items: center;
  gap: 12px;

  padding: 10px 12px 10px 18px;
  border-radius: 999px;
  background: #e8e0d4;
  border: 1px solid rgba(47,61,50,.12);
}

.navCtaIcon{
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: #2f3d32;
  color: #f6f1e8;
  display: grid;
  place-items: center;
  font-size: 18px;
  line-height: 1;
}

/* ===== HERO CONTENT ===== */
.contentWrap{
  position: relative;
  z-index: 2;
}

.content{
  width: min(1200px, calc(100% - 30px));
  margin: 0 auto;

  /* ключ к “ритму” как у Aligna */
  padding-top: clamp(118px, 15vh, 210px);
  padding-bottom: clamp(54px, 10vh, 120px);

  /* safe-text width (чтобы не лезло на дугу) */
  max-width: 590px;
}

.kicker{
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 12px;
  letter-spacing: .22em;
  text-transform: uppercase;
  color: rgba(34,31,28,.62);
  margin-bottom: 18px;
}

.title{
  font-family: var(--font-serif);
  font-weight: 400;
  color: #2f3d32;

  /* Aligna-style scale */
  font-size: clamp(56px, 6.2vw, 96px);
  line-height: .95;
  letter-spacing: -0.01em;
  margin: 0;
}

.lead{
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.72;
  color: rgba(34,31,28,.72);
  margin: 22px 0 0;
  max-width: 52ch;
}

.actions{
  margin-top: 26px;
  display: flex;
  align-items: center;
  gap: 26px;
  flex-wrap: wrap;
}

.primary{
  font-family: var(--font-sans);
  font-weight: 700;
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  text-decoration: none;

  display: inline-flex;
  align-items: center;
  gap: 14px;

  background: #2f3d32;
  color: #f6f1e8;
  border-radius: 999px;
  padding: 10px 12px 10px 18px;
}

.primaryIcon{
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: #f3ede3;
  color: #2f3d32;
  display: grid;
  place-items: center;
  font-size: 16px;
  line-height: 1;
}

.secondary{
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  text-decoration: none;
  color: rgba(34,31,28,.72);

  display: inline-flex;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
}

.secondaryIcon{
  opacity: .75;
}

/* ===== MEDIA (Aligna circle: дуга слева и снизу, верх/право “срезаны”) ===== */
.media{
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}

/*
  Математика чтобы картинка НЕ уходила вниз:
  --d зависит от высоты вьюпорта, а top/right — доли от диаметра.
*/
.circle{
  --d: min(920px, calc(100svh + 120px));
  position: absolute;
  width: var(--d);
  height: var(--d);

  /* сдвиг вправо (чтобы была дуга слева) */
  right: calc(var(--d) * -0.32);

  /* сдвиг вверх (чтобы сверху был “срез” и низ не проваливался) */
  top: calc(var(--d) * -0.18);

  border-radius: 9999px;
  overflow: hidden;
  background: #ddd6cc;
}

/* ===== Responsive (не ломаем мобилку) ===== */
@media (max-width: 980px){
  .navContainer{
    width: min(720px, calc(100% - 40px));
  }

  .links{
    display: none;
  }

  .content{
    width: min(720px, calc(100% - 40px));
    max-width: none;
    padding-top: 96px;
    padding-bottom: 36px;
  }

  .circle{
    --d: min(720px, calc(92svh));
    right: -24%;
    top: -10%;
    opacity: .92;
  }
}
`;

  writeFile("src/components/HeroAlignaExact.tsx", TSX);
  writeFile("src/components/HeroAlignaExact.module.css", CSS);
  console.log("\nDONE: v7 applied. If dev server is running, restart it (npm run dev).");
})();
