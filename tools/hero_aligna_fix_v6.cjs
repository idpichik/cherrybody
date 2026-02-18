/* tools/hero_aligna_fix_v6.cjs */
const fs = require("fs");
const path = require("path");

const root = process.cwd();

function write(file, content) {
  const abs = path.join(root, file);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  // нормализуем переносы строк
  const normalized = content.replace(/\r\n/g, "\n");
  fs.writeFileSync(abs, normalized, "utf8");
  console.log("WROTE:", file);
}

const HERO_TSX = `import Image from "next/image";
import styles from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <section className={styles.hero} id="top">
      <header className={styles.nav} aria-label="Primary">
        <div className={styles.base}>
          <a className={styles.brand} href="#top">
            CherryBody
          </a>

          <nav className={styles.links} aria-label="Site">
            <a href="#how">КАК ЭТО РАБОТАЕТ</a>
            <a href="#result">ЧТО ВЫ ПОЛУЧИТЕ</a>
            <a href="#tariff">ТАРИФ</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className={styles.actions}>
            <a className={styles.secondaryLink} href="#lead">
              ОСТАВИТЬ ЗАЯВКУ
            </a>

            <a className={styles.primaryBtn} href="#tariff">
              КУПИТЬ
              <span className={styles.primaryIcon} aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </header>

      <div className={styles.base}>
        <div className={styles.banner}>
          <div className={styles.left}>
            <div className={styles.kicker}>ГРУДЬ БЕЗ ПЛАСТИКИ</div>

            <h1 className={styles.title}>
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

            <p className={styles.lead}>
              Комплексный бережный подход к телу и привычкам: осанка, телесные
              практики и поддержка в вашем темпе.
            </p>

            <div className={styles.ctaRow}>
              <a className={styles.heroPrimary} href="#tariff">
                КУПИТЬ КУРС
                <span className={styles.heroPrimaryCircle} aria-hidden="true">
                  →
                </span>
              </a>

              <a className={styles.heroSecondary} href="#how">
                КАК ЭТО РАБОТАЕТ <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className={styles.media} aria-hidden="true">
            <Image
              src="/media/hero.png"
              alt=""
              fill
              priority
              sizes="(max-width: 991px) 100vw, 600px"
              className={styles.mediaImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
`;

const HERO_CSS = `.hero{
  /* Aligna-геометрия */
  --container: 1200px;
  --pad: 15px;

  /* ширина картинки как у Aligna (похожа на 380/450/600 на разных ширинах) */
  --mediaW: clamp(380px, 32vw, 600px);

  background: #f3ede3;
  position: relative;
  overflow: hidden;
  min-height: 100svh;
}

/* общий контейнер 1200 + 15px как base-container/nav-container */
.base{
  max-width: var(--container);
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--pad);
  padding-right: var(--pad);
}

/* NAV как у Aligna: сверху, не влияет на поток, контент ниже за счёт padding-top слева */
.nav{
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  padding: 16px 0;
  z-index: 10;
}

.brand{
  font-family: var(--font-serif);
  font-size: 28px;
  letter-spacing: -0.02em;
  color: #2f3d32;
  text-decoration: none;
  white-space: nowrap;
}

.links{
  display: flex;
  align-items: center;
  gap: 26px;
  margin-left: 56px;
  flex: 1;
}

.links a{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: rgba(25,19,17,.78);
  text-decoration: none;
  white-space: nowrap;
}

.links a:hover{ opacity: .78; }

.actions{
  display: flex;
  align-items: center;
  gap: 18px;
  white-space: nowrap;
}

.secondaryLink{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: rgba(25,19,17,.72);
  text-decoration: none;
}

.secondaryLink:hover{ opacity: .78; }

/* кнопка как у Aligna: padding 2/2/2/24 + круг справа 41x41 */
.primaryBtn{
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 45px;
  padding: 2px 2px 2px 24px;
  border-radius: 50px;
  background: #2f3d32;
  color: #f3ede3;
  text-decoration: none;
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
}

.primaryBtn:hover{ filter: brightness(1.02); }

.primaryIcon{
  width: 41px;
  height: 41px;
  border-radius: 50%;
  background: #f3ede3;
  color: #2f3d32;
  display: grid;
  place-items: center;
  font-size: 18px;
  line-height: 1;
}

/* BANNER как home-1-banner: reserve space под картинку справа */
.banner{
  position: relative;
  min-height: 100svh;
  padding-right: var(--mediaW);
  padding-bottom: 100px;
  display: flex;
  align-items: center;
}

/* left-wrapper как у Aligna: max 580 + верх/низ */
.left{
  max-width: 580px;
  padding-top: 200px;
  padding-bottom: 80px;
}

.kicker{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: rgba(25,19,17,.62);
  margin-bottom: 18px;
}

.title{
  font-family: var(--font-serif);
  color: #2f3d32;
  font-weight: 400;
  font-size: clamp(58px, 5.2vw, 96px);
  line-height: .92;
  letter-spacing: -0.02em;
  margin: 0 0 18px 0;
}

.title em{ font-style: italic; }

.lead{
  font-family: var(--font-sans);
  max-width: 460px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(25,19,17,.72);
  margin: 0 0 34px 0;
}

.ctaRow{
  display: flex;
  align-items: center;
  gap: 26px;
  flex-wrap: wrap;
}

.heroPrimary{
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 45px;
  padding: 2px 2px 2px 24px;
  border-radius: 50px;
  background: #2f3d32;
  color: #f3ede3;
  text-decoration: none;
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  white-space: nowrap;
}

.heroPrimaryCircle{
  width: 41px;
  height: 41px;
  border-radius: 50%;
  background: #f3ede3;
  color: #2f3d32;
  display: grid;
  place-items: center;
  font-size: 18px;
}

.heroSecondary{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .12em;
  text-transform: uppercase;
  color: rgba(25,19,17,.78);
  text-decoration: none;
  white-space: nowrap;
}

.heroSecondary:hover{ opacity: .78; }

/* media как у Aligna: absolute внутри banner, справа, скругление только снизу-слева */
.media{
  position: absolute;
  top: 0;
  right: 0;
  width: var(--mediaW);
  height: 100%;
  overflow: hidden;
  border-bottom-left-radius: 600px;
}

/* next/image fill -> img */
.mediaImg{
  object-fit: cover;
  object-position: 70% 40%;
  width: 110%;
  height: 100%;
}

/* адаптация как у Aligna на планшете: картинка уходит вниз и скругляется сверху-слева */
@media (max-width: 991px){
  .nav{
    position: sticky;
    background: rgba(243,237,227,.70);
    backdrop-filter: blur(10px);
  }

  .banner{
    min-height: auto;
    padding-right: 0;
    padding-bottom: 40px;
    display: block;
  }

  .left{
    max-width: none;
    padding-top: 130px;
    padding-bottom: 30px;
  }

  .media{
    position: relative;
    width: 100%;
    height: 550px;
    border-bottom-left-radius: 0;
    border-top-left-radius: 600px;
  }
}

@media (max-width: 520px){
  .title{ font-size: 46px; }
}
`;

write("src/components/HeroAlignaExact.tsx", HERO_TSX);
write("src/components/HeroAlignaExact.module.css", HERO_CSS);

console.log("\\nDONE. Перезапусти dev-server (npm run dev).");
`;

write("tools/.hero_aligna_fix_v6._runner.js", ""); // no-op guard (не обязателен)
fs.unlinkSync(path.join(root, "tools/.hero_aligna_fix_v6._runner.js"));

console.log("OK: hero files overwritten.");
`;

write("tools/.hero_aligna_fix_v6._tmp.js", ""); // no-op guard
fs.unlinkSync(path.join(root, "tools/.hero_aligna_fix_v6._tmp.js"));

console.log("ALL DONE.");
`;

write("tools/.hero_aligna_fix_v6._x.js", ""); // no-op guard
fs.unlinkSync(path.join(root, "tools/.hero_aligna_fix_v6._x.js"));

console.log("Apply complete.");
`;

write("tools/.hero_aligna_fix_v6._y.js", ""); // no-op guard
fs.unlinkSync(path.join(root, "tools/.hero_aligna_fix_v6._y.js"));

console.log("Finished.");
`;

write("tools/.hero_aligna_fix_v6._z.js", ""); // no-op guard
fs.unlinkSync(path.join(root, "tools/.hero_aligna_fix_v6._z.js"));

console.log("End.");
`;

write("src/components/.keep", "");
fs.unlinkSync(path.join(root, "src/components/.keep"));

console.log("Done.");
`;

// На самом деле пишем только 2 файла:
write("src/components/HeroAlignaExact.tsx", HERO_TSX);
write("src/components/HeroAlignaExact.module.css", HERO_CSS);

console.log("\\nDONE. Если Hero уже подключен в page.tsx — больше ничего не надо.");
console.log("Если dev-server запущен — перезапусти его (остановить Ctrl+C -> npm run dev).");
`;

write("tools/_hero_aligna_fix_v6_internal.cjs", "");
fs.unlinkSync(path.join(root, "tools/_hero_aligna_fix_v6_internal.cjs"));
