import Image from "next/image";
import Reveal from "@/components/Reveal";
import styles from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <Reveal as="section" className={styles.hero} delay={0}>
      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.headerInner}>
            <a className={styles.logo} href="/">
              CherryBody
            </a>

            <nav className={styles.nav} aria-label="Primary">
              <a className={styles.navLink} href="#demos">
                DEMOS
              </a>
              <a className={styles.navLink} href="#about">
                ABOUT US
              </a>
              <a className={styles.navLink} href="#classes">
                CLASSES
              </a>
              <a className={styles.navLink} href="#events">
                EVENTS
              </a>
              <a className={styles.navLink} href="#pages">
                ALL PAGES
              </a>
            </nav>

            <div className={styles.actions}>
              <a className={styles.phone} href="tel:+18004567890">
                +1 (800) 456-7890
              </a>

              <a className={styles.book} href="#lead">
                BOOK CLASS
                <span className={styles.bookPlus} aria-hidden="true">
                  +
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <div className={styles.main}>
        <div className={styles.container}>
          <div className={styles.banner}>
            <div className={styles.left}>
              <div className={styles.titleWrap}>
                <div className={styles.kicker}>CRAFTED FOR WOMEN</div>

                <h1 className={styles.title}>
                  Graceful Body
                  <br />
                  Movement
                </h1>
              </div>

              <div className={styles.textWrap}>
                <p className={styles.lead}>
                  At Aligna, we believe in the art of mindful movement. Our studio offers a serene space where body and
                  mind come into harmony through graceful, intentional practice.
                </p>

                <div className={styles.ctaRow}>
                  <a className={styles.primaryCta} href="#classes">
                    OUR CLASSES
                    <span className={styles.primaryPlus} aria-hidden="true">
                      +
                    </span>
                  </a>

                  <a className={styles.secondaryCta} href="#about">
                    MEET ALIGNA STUDIO <span className={styles.arrow} aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>

            {/* (правая часть намеренно пустая — картинка отдельным absolute-слоем как в Aligna) */}
            <div className={styles.rightSpacer} aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE MASK (Aligna exact layout) */}
      <div className={styles.media} aria-hidden="true">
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
    </Reveal>
  );
}
