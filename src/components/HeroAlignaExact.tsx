import styles from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <section className={styles.hero} aria-label="Hero">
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
            <a className={styles.navTextLink} href="#lead">ОСТАВИТЬ ЗАЯВКУ</a>

            <a className={styles.primaryButton} href="#tariff">
              КУПИТЬ
              <span className={styles.buttonArrowWrap} aria-hidden="true">
                <span className={styles.buttonArrow}>→</span>
              </span>
            </a>
          </div>
        </div>
      </header>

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

          <div className={styles.imageWrap} aria-hidden="true">
            <img className={styles.image} src="/media/hero.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
