// tools/reset_hero_aligna_exact_v4.cjs
const fs = require("fs");
const path = require("path");

const root = process.cwd();

function write(rel, content) {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content.replace(/\r\n/g, "\n"), "utf8");
  console.log("WROTE", rel);
}

write(
  "src/components/HeroAlignaExact.tsx",
  `import styles from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <section className={styles.hero} aria-label="Hero">
      {/* Top nav (rendered ONCE here) */}
      <header className={styles.navbar}>
        <div className={styles.navContainer}>
          <div className={styles.navLeft}>
            <a className={styles.brand} href="#top" aria-label="CherryBody">
              CherryBody
            </a>

            <nav className={styles.navLinks} aria-label="Навигация">
              <a className={styles.navLink} href="#how">КАК ЭТО РАБОТАЕТ</a>
              <a className={styles.navLink} href="#result">ЧТО ВЫ ПОЛУЧИТЕ</a>
              <a className={styles.navLink} href="#tariff">ТАРИФ</a>
              <a className={styles.navLink} href="#faq">FAQ</a>
            </nav>
          </div>

          <div className={styles.navRight}>
            <a className={styles.navTextLink} href="#lead">Оставить заявку</a>

            <a className={styles.primaryButton} href="#tariff">
              КУПИТЬ
              <span className={styles.buttonArrowWrap} aria-hidden="true">
                <span className={styles.buttonArrow}>→</span>
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div id="top" className={styles.baseContainer}>
        <div className={styles.banner}>
          <div className={styles.left}>
            <div className={styles.kicker}>ГРУДЬ БЕЗ ПЛАСТИКИ</div>

            <h1 className={styles.title}>
              Естественная работа
              <br />
              с формой и состоянием
              <br />
              груди — <em>без операций</em>
            </h1>

            <p className={styles.lead}>
              Комплексный бережный подход к телу и привычкам: осанка, телесные практики
              и поддержка в вашем темпе.
            </p>

            <div className={styles.actions}>
              <a className={styles.primaryButton} href="#tariff">
                КУПИТЬ КУРС
                <span className={styles.buttonArrowWrap} aria-hidden="true">
                  <span className={styles.buttonArrow}>→</span>
                </span>
              </a>

              <a className={styles.secondaryLink} href="#how">
                КАК ЭТО РАБОТАЕТ <span className={styles.secondaryArrow} aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Media (absolute, pinned to the right like Aligna) */}
          <div className={styles.imageWrap} aria-hidden="true">
            <img className={styles.image} src="/media/hero.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
`
);

write(
  "src/components/HeroAlignaExact.module.css",
  `/* Aligna-derived geometry:
   - container: max-width 1200, padding 15
   - image wrap: absolute right, width 380 (>=1280: 450), overflow hidden,
     border-bottom-left-radius: 600 (>=1280: 500)
   - image: object-position 70% 50%, height 110%
*/

.hero{
  --primary:#2f3d32;
  --primaryLight:#f3ede3;
  --bg:#f7f4ef;
  --text:#1f2a22;

  position:relative;
  background:var(--bg);
  overflow:hidden;
  min-height:100svh;
}

/* ===== NAV (like Aligna navbar) ===== */
.navbar{
  position:fixed;
  top:0;
  left:0;
  right:0;
  z-index:50;
  padding:16px 0;
  background:transparent;
}

.navContainer{
  max-width:1200px;
  margin:0 auto;
  padding:0 15px;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:24px;
}

.navLeft{
  display:flex;
  align-items:center;
  gap:34px;
  min-width:0;
}

.brand{
  font-family:var(--font-serif, serif);
  font-size:28px;
  line-height:1;
  letter-spacing:-0.02em;
  color:var(--primary);
  text-decoration:none;
  white-space:nowrap;
}

.navLinks{
  display:flex;
  align-items:center;
  gap:34px;
}

.navLink{
  font-family:var(--font-sans, system-ui, -apple-system, Segoe UI, Roboto, Arial);
  font-size:12px;
  line-height:18px;
  font-weight:600;
  text-transform:uppercase;
  letter-spacing:1.12px;
  color:var(--primary);
  text-decoration:none;
  opacity:.92;
}

.navRight{
  display:flex;
  align-items:center;
  gap:22px;
}

.navTextLink{
  font-family:var(--font-sans, system-ui, -apple-system, Segoe UI, Roboto, Arial);
  font-size:12px;
  line-height:18px;
  font-weight:600;
  text-transform:uppercase;
  letter-spacing:1.12px;
  color:var(--primary);
  text-decoration:none;
  opacity:.75;
}

/* Primary button (Aligna primary-button + arrow wrapper) */
.primaryButton{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:12px;
  padding:2px 2px 2px 24px;
  border-radius:50px;
  background:var(--primary);
  color:var(--primaryLight);
  text-decoration:none;
  text-transform:uppercase;
  letter-spacing:.7px;
  font-size:14px;
  line-height:20px;
  font-weight:500;
  white-space:nowrap;
}

.buttonArrowWrap{
  width:41px;
  height:41px;
  border-radius:999px;
  background:var(--primaryLight);
  display:grid;
  place-items:center;
  flex:0 0 auto;
}

.buttonArrow{
  font-size:18px;
  line-height:1;
  color:var(--primary);
}

/* ===== HERO CONTAINER (like base-container) ===== */
.baseContainer{
  max-width:1200px;
  margin:0 auto;
  padding:0 15px;
}

/* Banner block */
.banner{
  position:relative;
  display:flex;
  align-items:flex-start;

  /* key: reserve right side for media so text NEVER overlaps */
  --mediaW: 380px;
  padding-right: var(--mediaW);

  /* Aligna-ish height rhythm */
  min-height:min(750px, 100svh);
}

/* Left content */
.left{
  max-width:580px;
  padding-top:clamp(130px, 16svh, 200px);
  padding-bottom:clamp(46px, 9svh, 80px);
  display:flex;
  flex-direction:column;
  color:var(--text);
  z-index:2;
}

.kicker{
  font-family:var(--font-sans, system-ui, -apple-system, Segoe UI, Roboto, Arial);
  font-size:14px;
  line-height:20px;
  font-weight:600;
  text-transform:uppercase;
  letter-spacing:.48px;
  color:rgba(47,61,50,.82);
  margin:0 0 18px;
}

.title{
  font-family:var(--font-serif, serif);
  font-weight:400;
  letter-spacing:-0.01em;
  color:var(--primary);
  margin:0;
  font-size:clamp(54px, 5.2vw, 72px);
  line-height:1;
}

.title em{ font-style:italic; }

.lead{
  margin:22px 0 0;
  max-width:460px;
  font-family:var(--font-sans, system-ui, -apple-system, Segoe UI, Roboto, Arial);
  font-size:20px;
  line-height:1.6;
  color:rgba(31,42,34,.72);
}

.actions{
  display:flex;
  align-items:center;
  gap:30px;
  margin-top:34px;
}

.secondaryLink{
  font-family:var(--font-sans, system-ui, -apple-system, Segoe UI, Roboto, Arial);
  font-size:14px;
  line-height:20px;
  font-weight:500;
  text-transform:uppercase;
  letter-spacing:.7px;
  color:var(--primary);
  text-decoration:none;
  white-space:nowrap;
  opacity:.9;
}

.secondaryArrow{ margin-left:6px; }

/* Media */
.imageWrap{
  position:absolute;
  top:0;
  bottom:0;
  right:0;
  width:var(--mediaW);
  height:100%;
  overflow:hidden;

  border-top-left-radius:0;
  border-top-right-radius:0;
  border-bottom-right-radius:0;
  border-bottom-left-radius:600px;
}

.image{
  width:100%;
  height:110%;
  max-width:none;
  object-fit:cover;
  object-position:70% 50%;
  display:block;
}

/* Slightly wider media on wide desktop (Aligna) */
@media (min-width: 1280px){
  .banner{ --mediaW: 450px; }
  .imageWrap{ border-bottom-left-radius:500px; }
  .left{ max-width:620px; }
}

/* Responsive: stack on tablet/mobile */
@media (max-width: 991px){
  .navbar{ position:sticky; backdrop-filter: blur(10px); background: rgba(247,244,239,.7); }
  .navLinks{ display:none; }

  .banner{
    padding-right:0;
    min-height:auto;
    display:block;
  }

  .left{
    max-width:none;
    padding-top:110px;
    padding-bottom:26px;
  }

  .imageWrap{
    position:relative;
    width:100%;
    height:550px;
    border-bottom-left-radius:600px;
  }
}
`
);

console.log("OK: HeroAlignaExact overwritten with Aligna-like geometry (v4).");
`
);

console.log("Done.");
