/* tools/hero_aligna_overwrite_v9.cjs */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = process.cwd();

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function writeFile(rel, content) {
  const abs = path.join(ROOT, rel);
  ensureDir(path.dirname(abs));
  fs.writeFileSync(abs, content, { encoding: "utf8" });
  console.log("WROTE:", rel);
}

function main() {
  const tsx = `import Image from "next/image";
import styles from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <section className={styles.hero} id="top">
      <header className={styles.nav} aria-label="Top navigation">
        <div className={styles.navInner}>
          <div className={styles.navLeft}>
            <a href="#top" className={styles.brand} aria-label="Aligna">
              Aligna
            </a>

            <nav className={styles.links} aria-label="Primary">
              <a className={styles.link} href="#demos">Demos</a>
              <a className={styles.link} href="#about">About us</a>
              <a className={styles.link} href="#classes">Classes</a>
              <a className={styles.link} href="#events">Events</a>
              <a className={styles.link} href="#pages">All pages</a>
            </nav>
          </div>

          <div className={styles.navRight}>
            <a className={styles.phone} href="tel:+18004567890">
              +1 (800) 456-7890
            </a>

            <a className={styles.cta} href="#tariff">
              Book class
              <span className={styles.ctaCircle} aria-hidden="true">+</span>
            </a>
          </div>
        </div>
      </header>

      <div className={styles.inner}>
        <div className={styles.content}>
          <div className={styles.kicker}>Crafted for women</div>

          <h1 className={styles.title}>
            Graceful Body
            <br />
            Movement
          </h1>

          <p className={styles.lead}>
            At Aligna, we believe in the art of mindful movement. Our studio offers a serene space
            where body and mind come into harmony through graceful, intentional practice.
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="#tariff">
              Our classes
              <span className={styles.primaryCircle} aria-hidden="true">+</span>
            </a>

            <a className={styles.secondary} href="#how">
              Meet Aligna Studio <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>

      <div className={styles.media} aria-hidden="true">
        <div className={styles.mediaClip}>
          <Image
            src="/media/hero.png"
            alt=""
            fill
            priority
            sizes="(max-width: 980px) 100vw, 44vw"
            className={styles.img}
          />
        </div>
      </div>
    </section>
  );
}
`;

  const css = `.hero{
  --bg: #f3ede3;
  --ink: #2f3d32;
  --mediaW: clamp(520px, 44vw, 720px);

  position: relative;
  min-height: 100svh;
  background: var(--bg);
  overflow: hidden;
}

/* ===== NAV (Aligna-like) ===== */
.nav{
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 5;
  padding: 22px 0;
}

.navInner{
  width: min(1200px, calc(100% - 30px));
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.navLeft{
  display: flex;
  align-items: center;
  gap: 46px;
  min-width: 0;
}

.brand{
  font-family: var(--font-serif, ui-serif, Georgia, serif);
  font-weight: 400;
  font-size: 26px;
  line-height: 1;
  color: var(--ink);
  text-decoration: none;
  white-space: nowrap;
}

.links{
  display: flex;
  align-items: center;
  gap: 26px;

  font-size: 12px;
  letter-spacing: .16em;
  text-transform: uppercase;
  white-space: nowrap;
}

.link{
  color: rgba(25,19,17,.70);
  text-decoration: none;
}
.link:hover{ color: rgba(25,19,17,.92); }

.navRight{
  display: flex;
  align-items: center;
  gap: 22px;
}

.phone{
  color: rgba(25,19,17,.70);
  text-decoration: none;
  font-size: 14px;
  white-space: nowrap;
}

.cta{
  display: inline-flex;
  align-items: center;
  gap: 12px;

  padding: 8px 10px 8px 18px;
  border-radius: 999px;
  background: #f6f2b2;
  border: 1px solid rgba(47,61,50,.16);

  color: var(--ink);
  text-decoration: none;

  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  white-space: nowrap;
}

.ctaCircle{
  width: 36px;
  height: 36px;
  border-radius: 999px;

  background: var(--ink);
  color: #f6f2b2;

  display: grid;
  place-items: center;

  font-size: 18px;
  line-height: 1;
}

/* ===== HERO CONTENT ===== */
.inner{
  width: min(1200px, calc(100% - 30px));
  margin: 0 auto;

  position: relative;
  z-index: 2;

  padding-top: clamp(160px, 18vh, 220px);
  padding-bottom: clamp(64px, 10vh, 120px);

  /* IMPORTANT: text block stays left; right side reserved for media */
  padding-right: calc(var(--mediaW) + 44px);
  box-sizing: border-box;
}

.content{ max-width: 640px; }

.kicker{
  font-size: 12px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: rgba(25,19,17,.72);
  margin: 0 0 18px;
}

.title{
  font-family: var(--font-serif, ui-serif, Georgia, serif);
  font-weight: 400;

  /* less "bold" feel + closer to Aligna rhythm */
  font-size: clamp(62px, 6.6vw, 104px);
  line-height: 0.95;
  letter-spacing: -0.02em;

  color: var(--ink);
  margin: 0 0 18px;

  -webkit-font-smoothing: antialiased;
  text-rendering: geometricPrecision;
}

.lead{
  max-width: 520px;
  margin: 0 0 30px;

  font-size: 18px;
  line-height: 1.7;
  color: rgba(25,19,17,.70);
}

.actions{
  display: flex;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
}

.primary{
  display: inline-flex;
  align-items: center;
  gap: 12px;

  padding: 10px 10px 10px 18px;
  border-radius: 999px;

  background: var(--ink);
  color: rgba(255,255,255,.96);
  text-decoration: none;

  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  white-space: nowrap;
}

.primaryCircle{
  width: 38px;
  height: 38px;
  border-radius: 999px;

  background: rgba(255,255,255,.12);

  display: grid;
  place-items: center;

  font-size: 18px;
  line-height: 1;
}

.secondary{
  display: inline-flex;
  align-items: center;
  gap: 10px;

  color: rgba(25,19,17,.72);
  text-decoration: none;

  font-size: 12px;
  letter-spacing: .16em;
  text-transform: uppercase;
  white-space: nowrap;
}
.secondary:hover{ color: rgba(25,19,17,.92); }

/* ===== RIGHT MEDIA (Aligna-like arc: top/right straight, left/bottom curved) ===== */
.media{
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;

  width: var(--mediaW);
  z-index: 1;
}

.mediaClip{
  position: absolute;
  inset: 0;

  /* key trick: circle centered at top-right => top and right stay straight, left+bottom get arc */
  clip-path: circle(calc(var(--mediaW) + 160px) at 100% 0%);
  overflow: hidden;
}

.img{
  object-fit: cover;
  object-position: 58% 25%;
  transform: translateY(-1.5%); /* prevents going down out of viewport */
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1100px){
  .inner{
    width: min(960px, calc(100% - 40px));
    padding-right: calc(var(--mediaW) + 28px);
    padding-top: 150px;
  }
  .title{ font-size: clamp(54px, 7vw, 86px); }
}

@media (max-width: 980px){
  .hero{ --mediaW: min(720px, calc(100vw - 30px)); }

  .nav{
    position: relative;
  }
  .phone{ display: none; }

  .inner{
    width: min(720px, calc(100% - 30px));
    padding-right: 0;
    padding-top: 34px;
    padding-bottom: 34px;
  }

  .media{
    position: relative;
    width: 100%;
    height: min(62svh, 520px);
    bottom: auto;
  }

  .mediaClip{
    clip-path: circle(120% at 100% 0%);
  }

  .img{
    transform: none;
    object-position: 58% 20%;
  }
}
`;

  writeFile("src/components/HeroAlignaExact.tsx", tsx);
  writeFile("src/components/HeroAlignaExact.module.css", css);

  console.log("\nDONE. Restart dev-server (npm run dev).");
}

main();
