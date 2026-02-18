/* tools/hero_aligna_exact_v5.cjs */
const fs = require("fs");
const path = require("path");

const root = process.cwd();

function write(rel, content) {
  const abs = path.join(root, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, content.replace(/\r?\n/g, "\n"), "utf8");
  console.log("Wrote:", rel);
}

write(
  "src/components/HeroAlignaExact.tsx",
  `import Image from "next/image";
import styles from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <section className={styles.hero} id="top">
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <div className={styles.navLeft}>
            <a className={styles.brand} href="#top" aria-label="CherryBody">
              CherryBody
            </a>

            <nav className={styles.menu} aria-label="Primary">
              <a href="#how">Как это работает</a>
              <a href="#result">Что вы получите</a>
              <a href="#tariff">Тариф</a>
              <a href="#faq">FAQ</a>
            </nav>
          </div>

          <div className={styles.navRight}>
            <a className={styles.navNote} href="#lead">
              Оставить заявку
            </a>

            <a className={styles.navCta} href="#tariff">
              Купить
              <span className={styles.navCtaCircle} aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* SAFE content container (как base-container 1200 + 15) */}
      <div className={styles.container}>
        <div className={styles.banner}>
          <div className={styles.left}>
            <div className={styles.titleWrap}>
              <div className={styles.kicker}>ГРУДЬ БЕЗ ПЛАСТИКИ</div>

              <h1 className={styles.h1}>
                Естественная
                <br />
                работа
                <br />
                с формой и
                <br />
                состоянием
                <br />
                груди — <em>без</em>
                <br />
                <em>операций</em>
              </h1>
            </div>

            <p className={styles.lead}>
              Комплексный бережный подход к телу и привычкам: осанка, телесные
              практики и поддержка в вашем темпе.
            </p>

            <div className={styles.actions}>
              <a className={styles.primary} href="#tariff">
                Купить курс
                <span className={styles.primaryCircle} aria-hidden="true">
                  →
                </span>
              </a>

              <a className={styles.secondary} href="#how">
                Как это работает <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* MEDIA pinned to viewport right (как в Aligna: absolute inside hero) */}
      <div className={styles.media} aria-hidden="true">
        <div className={styles.mediaInner}>
          <Image
            src="/media/hero.png"
            alt=""
            fill
            priority
            sizes="(max-width: 991px) 100vw, 450px"
            className={styles.mediaImg}
          />
        </div>
      </div>
    </section>
  );
}
`
);

write(
  "src/components/HeroAlignaExact.module.css",
  `/* src/components/HeroAlignaExact.module.css
   Goal: desktop ~1365px "Aligna-like" geometry
   - nav container: 1200 + 15
   - hero banner padding-right: 424 (and 494 at >=1280)
   - left max: 580 (620 at >=1280)
   - media width: 380 (450 at >=1280), absolute pinned to hero right edge
*/

.hero{
  --a-text: #2f3d32;
  --a-muted: rgba(47,61,50,.72);
  --a-muted2: rgba(47,61,50,.60);
  --a-bg: #f6f2ec;

  --a-container: 1200px;
  --a-pad: 15px;

  --a-mediaW: 380px;
  --a-mediaGap: 44px;            /* Aligna: 424 - 380 = 44 */
  --a-mediaRadius: 600px;

  --a-navTopPad: 16px;
  --a-navZ: 50;

  position: relative;
  min-height: 100svh;
  background: var(--a-bg);
  overflow: hidden;
  isolation: isolate;
}

/* Aligna wide desktop tweak */
@media (min-width: 1280px){
  .hero{
    --a-mediaW: 450px;
    --a-mediaRadius: 500px;
  }
}
@media (min-width: 1440px){
  .hero{ --a-mediaW: 600px; --a-mediaRadius: 600px; }
}
@media (min-width: 1920px){
  .hero{ --a-mediaW: 850px; --a-mediaRadius: 800px; }
}

/* ================= NAV (fixed like Aligna .navbar) ================= */
.nav{
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: var(--a-navZ);
  padding: var(--a-navTopPad) 0;
  background: transparent;
}

.navInner{
  max-width: var(--a-container);
  margin: 0 auto;
  padding: 0 var(--a-pad);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navLeft{
  display: flex;
  align-items: center;
  gap: 34px; /* Aligna nav spacing feel */
  min-width: 0;
}

.brand{
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 32px;
  line-height: 1;
  letter-spacing: -0.02em;
  color: var(--a-text);
  text-decoration: none;
  white-space: nowrap;
}

.menu{
  display: flex;
  align-items: center;
  gap: 32px;
  min-width: 0;
}

.menu a{
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(47,61,50,.86);
  text-decoration: none;
  white-space: nowrap;
}
.menu a:hover{ opacity: .78; }

.navRight{
  display: flex;
  align-items: center;
  gap: 26px;
}

.navNote{
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(47,61,50,.70);
  text-decoration: none;
  white-space: nowrap;
}
.navNote:hover{ opacity: .82; }

.navCta{
  height: 46px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 2px 2px 2px 22px; /* Aligna pill padding feel */
  border-radius: 999px;
  background: rgba(255,255,255,.62);
  border: 1px solid rgba(20,16,14,.12);
  color: var(--a-text);
  text-decoration: none;

  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
}

.navCtaCircle{
  width: 41px;
  height: 41px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #2f3d32;
  color: rgba(255,255,255,.92);
  font-size: 16px;
  line-height: 1;
}

/* ================= HERO LAYOUT ================= */
.container{
  max-width: var(--a-container);
  margin: 0 auto;
  padding: 0 var(--a-pad);
  position: relative;
  z-index: 2;
}

.banner{
  position: relative;
  display: flex;
  align-items: flex-start;
  /* key: reserve room for absolute media so text doesn't overlap */
  padding-right: calc(var(--a-mediaW) + var(--a-mediaGap));
}

.left{
  flex: 1;
  max-width: 580px;             /* Aligna desktop */
  padding-top: 200px;           /* Aligna desktop */
  padding-bottom: 80px;         /* Aligna desktop */
  display: flex;
  flex-direction: column;
  gap: 20px;
}

@media (min-width: 1280px){
  .left{
    max-width: 620px;           /* Aligna >=1280 */
    padding-top: 180px;         /* Aligna >=1280 */
    padding-bottom: 130px;      /* Aligna >=1280 */
  }
}

.titleWrap{
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.kicker{
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.48px;       /* Aligna label letter-spacing */
  text-transform: uppercase;
  color: rgba(47,61,50,.82);
}

.h1{
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 400;
  color: var(--a-text);
  letter-spacing: -0.04em;
  line-height: 1.02;

  font-size: 72px;              /* Aligna base */
}
.h1 em{ font-style: italic; }

@media (min-width: 1280px){
  .h1{ font-size: 80px; }       /* Aligna >=1280 */
}

.lead{
  margin: 0;
  max-width: 460px;             /* Aligna paragraph wrap */
  font-family: var(--font-sans);
  font-size: 20px;              /* Aligna home-1-banner-paragraph */
  line-height: 1.8;
  color: var(--a-muted);
}

.actions{
  display: flex;
  align-items: center;
  gap: 28px;
  padding-top: 6px;
}

.primary{
  height: 54px;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 2px 2px 2px 24px;
  border-radius: 999px;
  background: #2f3d32;
  color: rgba(255,255,255,.92);
  text-decoration: none;

  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  white-space: nowrap;
}

.primaryCircle{
  width: 44px;
  height: 44px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: rgba(255,255,255,.92);
  color: #2f3d32;
  font-size: 16px;
}

.secondary{
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0 10px;
  height: 54px;

  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;

  color: rgba(47,61,50,.78);
  text-decoration: none;
  white-space: nowrap;
}
.secondary:hover{ opacity: .84; }

/* ================= MEDIA (absolute pinned to hero right edge) ================= */
.media{
  position: absolute;
  top: 0; right: 0; bottom: 0;
  width: var(--a-mediaW);
  z-index: 1;
  pointer-events: none;
}

.mediaInner{
  position: absolute;
  inset: 0 0 0 auto;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-bottom-left-radius: var(--a-mediaRadius);
}

.mediaImg{
  object-fit: cover;
  object-position: 50% 18%;
  transform: translateY(-4%) scale(1.08);
}

/* ================= MOBILE/TABLET (close enough, not the focus) ================= */
@media (max-width: 991px){
  .nav{ position: sticky; }
  .menu{ display: none; }

  .banner{ padding-right: 0; }
  .left{
    max-width: none;
    padding-top: 110px;
    padding-bottom: 32px;
  }

  .media{
    position: relative;
    width: 100%;
    height: 550px;
  }
  .mediaInner{
    inset: 0;
    border-bottom-left-radius: 600px;
    border-top-left-radius: 600px;
  }
  .h1{ font-size: 56px; }
}
@media (max-width: 479px){
  .h1{ font-size: 46px; }
}
`
);

console.log("\nOK. HeroAlignaExact replaced with v5 geometry.");
console.log("Next: run `npm run dev` and compare at ~1365px width.");
`
);

console.log("Done.");
`
);

