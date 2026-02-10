import Image from "next/image";
import styles from "./HeroAlignaExact.module.css";
import { Inter, Prata } from "next/font/google";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const prata = Prata({
  subsets: ["latin", "cyrillic"],
  weight: ["400"],
  display: "swap",
});

export default function HeroAlignaExact() {
  return (
    <section className={`${styles.hero} ${inter.className}`} id="top">
      {/* Fixed top nav (Aligna-like) */}
      <header className={styles.navbar}>
        <div className={styles.navContainer}>
          <a className={`${styles.brand} ${prata.className}`} href="#top" aria-label="CherryBody">
            CherryBody
          </a>

          <nav className={styles.navMenu} aria-label="Основная навигация">
            <a className={styles.navLink} href="#how">
              Как это работает
            </a>
            <a className={styles.navLink} href="#benefits">
              Что вы получите
            </a>
            <a className={styles.navLink} href="#tariff">
              Тариф
            </a>
            <a className={styles.navLink} href="#faq">
              FAQ
            </a>
          </nav>

          <div className={styles.navButtons}>
            <a className={styles.phoneLink} href="#form">
              Оставить заявку
            </a>

            <a className={`${styles.primaryButton} ${styles.primaryButtonYellow}`} href="#tariff">
              Купить
              <span className={styles.buttonCircle} aria-hidden="true">
                <span className={styles.star}>★</span>
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* Banner */}
      <div className={styles.banner}>
        <div className={styles.container}>
          <div className={styles.bannerRow}>
            <div className={styles.left}>
              <div className={styles.titleWrap}>
                <div className={styles.label}>ГРУДЬ БЕЗ ПЛАСТИКИ</div>

                <h1 className={`${styles.h1} ${prata.className}`}>
                  Естественная работа
                  <br />
                  с формой и состоянием груди — <em>без операций</em>
                </h1>
              </div>

              <div className={styles.textWrap}>
                <p className={styles.paragraph}>
                  Комплексный бережный подход к телу и привычкам: осанка, телесные практики и поддержка в вашем темпе.
                </p>

                <div className={styles.buttons}>
                  <a className={styles.primaryButton} href="#tariff">
                    Купить курс
                    <span className={styles.buttonCircle} aria-hidden="true">
                      <span className={styles.star}>★</span>
                    </span>
                  </a>

                  <a className={styles.iconButton} href="#how">
                    Как это работает <span className={styles.iconArrow} aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right image (flush to viewport right) */}
        <div className={styles.imageWrap} aria-hidden="true">
          <Image
            src="/media/hero.png"
            alt=""
            fill
            priority
            sizes="(min-width: 992px) 35vw, 100vw"
            className={styles.bannerImage}
          />
        </div>
      </div>
    </section>
  );
}
