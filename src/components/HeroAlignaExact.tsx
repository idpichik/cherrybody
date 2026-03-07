import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import styles from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <Reveal as="section" className={styles.hero} delay={0}>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.headerInner}>
            <Link className={styles.logo} href="/">
              CherryBody
            </Link>

            <nav className={styles.nav} aria-label="Primary">
              <a className={styles.navLink} href="#how">
                О МЕТОДЕ
              </a>
              <a className={styles.navLink} href="#how">
                КАК ЭТО РАБОТАЕТ
              </a>
              <a className={styles.navLink} href="#tariff">
                ПРОГРАММА
              </a>
              <a className={styles.navLink} href="#result">
                РЕЗУЛЬТАТЫ
              </a>
              <a className={styles.navLink} href="#tariff">
                ТАРИФЫ
              </a>
            </nav>

            <div className={styles.actions}>
              <a className={styles.phone} href="#lead">
                НАПИСАТЬ НАМ
              </a>

              <a className={styles.book} href="#lead">
                ОСТАВИТЬ ЗАЯВКУ
                <span className={styles.bookPlus} aria-hidden="true">
                  +
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className={styles.main}>
        <div className={styles.container}>
          <div className={styles.banner}>
            <div className={styles.left}>
              <div className={styles.kicker}>СОЗДАНО ДЛЯ ЖЕНЩИН</div>

              <h1 className={styles.title}>
                Грудь
                <br />
                без
                <br />
                пластики
              </h1>

              <p className={styles.lead}>
                Программа сопровождения по естественному восстановлению красоты и формы женской груди без хирургического вмешательства. Для женщин, которые хотят иметь роскошные формы естественным путём.
              </p>

              <div className={styles.ctaRow}>
                <a className={styles.primaryCta} href="#tariff">
                  СМОТРЕТЬ ТАРИФЫ
                  <span className={styles.primaryPlus} aria-hidden="true">
                    +
                  </span>
                </a>

                <a className={styles.secondaryCta} href="#how">
                  КАК ЭТО РАБОТАЕТ <span className={styles.arrow} aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <div className={styles.rightSpacer} aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className={styles.media} aria-hidden="true">
        <div className={styles.mediaMask}>
          <div className={styles.circle}>
            <Image
              src="/media/hero.png"
              alt=""
              fill
              priority
              sizes="(max-width: 980px) 100vw, 915px"
              className={styles.mediaImg}
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
