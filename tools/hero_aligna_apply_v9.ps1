$ErrorActionPreference = "Stop"
Set-Location (Resolve-Path "$PSScriptRoot\..")

$tsx = @'
import Image from "next/image";
import s from "./HeroAlignaExact.module.css";

export default function HeroAlignaExact() {
  return (
    <section className={s.hero}>
      <header className={s.nav}>
        <div className={s.wrap}>
          <a className={s.brand} href="#">
            CherryBody
          </a>

          <nav className={s.menu} aria-label="Primary">
            <a href="#demos">DEMOS</a>
            <a href="#about">ABOUT US</a>
            <a href="#classes">CLASSES</a>
            <a href="#events">EVENTS</a>
            <a href="#pages">ALL PAGES</a>
          </nav>

          <div className={s.navRight}>
            <a className={s.phone} href="tel:+18004567890">
              +1 (800) 456-7890
            </a>

            <a className={s.book} href="#lead">
              BOOK CLASS <span className={s.bookIcon}>+</span>
            </a>
          </div>
        </div>
      </header>

      <div className={s.main}>
        <div className={s.wrap + " " + s.mainWrap}>
          <div className={s.content}>
            <div className={s.kicker}>CRAFTED FOR WOMEN</div>

            <h1 className={s.title}>
              Graceful
              <br />
              Body
              <br />
              Movement
            </h1>

            <p className={s.lead}>
              At Aligna, we believe in the art of mindful movement. Our studio
              offers a serene space where body and mind come into harmony through
              graceful, intentional practice.
            </p>

            <div className={s.actions}>
              <a className={s.btnPrimary} href="#tariff">
                OUR CLASSES <span className={s.btnIcon}>+</span>
              </a>

              <a className={s.btnLink} href="#how">
                MEET ALIGNA STUDIO <span className={s.arrow}>→</span>
              </a>
            </div>
          </div>
        </div>

        <div className={s.media} aria-hidden="true">
          <div className={s.mediaMask}>
            <Image
              src="/media/hero.png"
              alt=""
              fill
              priority
              sizes="(max-width: 980px) 100vw, 39vw"
              className={s.mediaImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
'@

$css = @'
.hero{
  /* 1в1 логика как у Aligna: широкий wrap + медиа справа ~39vw */
  --wrapMax: 1760px;
  --edge: max(24px, (100vw - var(--wrapMax)) / 2);
  --mediaW: clamp(660px, 39vw, 820px);

  position: relative;
  min-height: 100vh;
  overflow: hidden;

  background: #f3ece1;
  -webkit-font-smoothing: antialiased;
  text-rendering: geometricPrecision;
}

.wrap{
  padding-left: var(--edge);
  padding-right: var(--edge);
}

.nav{
  position: absolute;
  inset: 0 0 auto 0;
  z-index: 10;
}

.nav .wrap{
  height: 92px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.brand{
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 28px;
  letter-spacing: -0.02em;
  color: #1f2a22;
  text-decoration: none;
}

.menu{
  display: flex;
  align-items: center;
  gap: 34px;

  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .22em;
  text-transform: uppercase;
  color: rgba(31,42,34,.68);
}

.menu a{
  color: inherit;
  text-decoration: none;
  white-space: nowrap;
}

.navRight{
  display: flex;
  align-items: center;
  gap: 18px;
}

.phone{
  font-family: var(--font-sans);
  font-size: 14px;
  color: rgba(31,42,34,.68);
  text-decoration: none;
  white-space: nowrap;
}

.book{
  display: inline-flex;
  align-items: center;
  gap: 14px;

  padding: 12px 14px 12px 18px;
  border-radius: 999px;

  background: #f2e5b6;
  color: #1f2a22;
  text-decoration: none;

  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .18em;
  text-transform: uppercase;
  white-space: nowrap;
}

.bookIcon{
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;

  background: #223024;
  color: #ffffff;
  font-size: 18px;
  line-height: 1;
}

.main{
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 92px; /* место под nav */
}

.mainWrap{
  /* ключевой момент: контент НЕ уезжает к центру — мы резервируем место под правую картинку,
     которая прижата к краю экрана */
  padding-right: calc(max(var(--edge), var(--mediaW)) + 56px);
}

.content{
  max-width: 640px;
  padding-top: 10px;
  padding-bottom: 90px;
}

.kicker{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .22em;
  text-transform: uppercase;
  color: rgba(31,42,34,.62);
  margin-bottom: 18px;
}

.title{
  font-family: var(--font-serif);
  font-weight: 400; /* важно: НЕ жирный */
  font-size: clamp(74px, 6.1vw, 120px);
  line-height: .92;
  letter-spacing: -0.02em;
  color: #223024;
  margin: 0;
}

.lead{
  font-family: var(--font-sans);
  font-size: 15px;
  line-height: 1.85;
  color: rgba(31,42,34,.62);
  max-width: 520px;
  margin: 26px 0 0 0;
}

.actions{
  margin-top: 30px;
  display: flex;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
}

.btnPrimary{
  display: inline-flex;
  align-items: center;
  gap: 14px;

  padding: 12px 14px 12px 18px;
  border-radius: 999px;

  background: #223024;
  color: #ffffff;
  text-decoration: none;

  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .18em;
  text-transform: uppercase;
  white-space: nowrap;
}

.btnIcon{
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;

  background: rgba(255,255,255,.12);
  border: 1px solid rgba(255,255,255,.22);

  color: #ffffff;
  font-size: 18px;
  line-height: 1;
}

.btnLink{
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .22em;
  text-transform: uppercase;
  color: rgba(31,42,34,.62);
  text-decoration: none;
  white-space: nowrap;
}

.arrow{
  display: inline-block;
  margin-left: 10px;
  transform: translateY(-1px);
}

.media{
  position: absolute;
  top: 0;
  right: 0;
  width: var(--mediaW);
  height: 100%;
  z-index: 1;
}

.mediaMask{
  position: absolute;
  inset: 0;

  /* важно: скругление ТОЛЬКО нижнего-левого угла */
  border-bottom-left-radius: min(56vw, 980px);
  overflow: hidden;
}

.mediaImg{
  object-fit: cover;
  object-position: 60% 35%;
  transform: scale(1.02);
}

/* адаптив (чтобы не ломало на узких) */
@media (max-width: 980px){
  .nav .wrap{
    height: 76px;
  }
  .menu{ display:none; }
  .main{ padding-top: 76px; align-items: flex-start; }
  .mainWrap{ padding-right: var(--edge); }
  .content{ padding-top: 38px; padding-bottom: 40px; }
  .media{
    position: relative;
    width: 100%;
    height: 56vh;
    margin-top: 18px;
  }
  .mediaMask{
    border-bottom-left-radius: 44vw;
  }
}
'@

New-Item -ItemType Directory -Force -Path "src/components" | Out-Null
Set-Content -Path "src/components/HeroAlignaExact.tsx" -Value $tsx -Encoding utf8
Set-Content -Path "src/components/HeroAlignaExact.module.css" -Value $css -Encoding utf8

Write-Host "WROTE: src/components/HeroAlignaExact.tsx"
Write-Host "WROTE: src/components/HeroAlignaExact.module.css"
Write-Host "DONE. Restart dev-server if needed."
