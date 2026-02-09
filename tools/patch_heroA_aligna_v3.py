from __future__ import annotations
from pathlib import Path
import re
import shutil
from datetime import datetime

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "src" / "app" / "page.tsx"
CSS  = ROOT / "src" / "app" / "globals.css"

STAMP = datetime.now().strftime("%Y%m%d_%H%M%S")

HERO_NEW = r'''<section className="heroA heroA--aligna" id="top">
  <div className="container containerWide heroA_container">
    <div className="heroA_banner">
      <div className="heroA_left">
        <div className="heroA_kicker">ГРУДЬ БЕЗ ПЛАСТИКИ</div>

        <h1 className="heroA_title">
          Естественная работа
          <br />
          с формой и состоянием груди — <em>без операций</em>
        </h1>

        <p className="heroA_lead">
          Комплексный бережный подход к телу и привычкам: осанка, телесные практики и поддержка в вашем темпе.
        </p>

        <div className="heroA_actions">
          <a className="heroA_primary" href="#tariff">
            Купить курс
            <span className="heroA_primaryCircle" aria-hidden="true">→</span>
          </a>

          <a className="heroA_secondary" href="#how">
            Как это работает
            <span className="heroA_secondaryCircle" aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="heroA_media" aria-hidden="true">
        <div className="heroA_blick" />
        <div className="heroA_mediaInner">
          {/* next/image fill требует position:relative у родителя */}
          {/* картинка уходит вправо “в фон”, а слева большой радиус */}
          <Image
            src="/media/hero.png"
            alt=""
            fill
            priority
            sizes="(max-width: 980px) 92vw, 44vw"
            className="heroA_img"
          />
        </div>
      </div>
    </div>
  </div>
</section>'''

CSS_APPEND = r'''

/* ===========================
   HeroA (Aligna-like) v3
   =========================== */

.containerWide{
  max-width: 1240px;
}

/* Hero wrapper */
.heroA--aligna{
  --hero-media-w: clamp(380px, 38vw, 560px);
  --hero-radius: 680px;
  position: relative;
  padding: 96px 0 48px;
}

/* Layout: left text + right absolute media */
.heroA--aligna .heroA_banner{
  position: relative;
  min-height: min(680px, calc(100vh - 96px));
  padding-right: calc(var(--hero-media-w) + 24px);
  display: flex;
  align-items: flex-start;
}

/* Left column */
.heroA--aligna .heroA_left{
  padding-top: 64px;
  max-width: 640px;
  z-index: 2;
}

.heroA--aligna .heroA_kicker{
  font-size: 12px;
  letter-spacing: .16em;
  text-transform: uppercase;
  color: rgba(25,19,17,.55);
  margin-bottom: 18px;
}

.heroA--aligna .heroA_title{
  font-family: var(--serif, ui-serif, Georgia, "Times New Roman", serif);
  font-weight: 500;
  font-size: clamp(56px, 6vw, 86px);
  line-height: .92;
  letter-spacing: -.02em;
  margin: 0 0 18px;
  color: rgba(25,19,17,.92);
}

.heroA--aligna .heroA_title em{
  font-style: italic;
  font-weight: 500;
}

.heroA--aligna .heroA_lead{
  max-width: 460px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(25,19,17,.62);
  margin: 0 0 26px;
}

.heroA--aligna .heroA_actions{
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
}

/* Buttons like Aligna */
.heroA--aligna .heroA_primary{
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 52px;
  padding: 0 18px 0 20px;
  border-radius: 999px;
  background: #2f3d32;
  color: #fff;
  text-decoration: none;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: .08em;
  text-transform: uppercase;
  box-shadow: 0 18px 40px rgba(0,0,0,.14);
}

.heroA--aligna .heroA_primaryCircle{
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: rgba(255,255,255,.92);
  color: #2f3d32;
  font-weight: 800;
  line-height: 1;
}

.heroA--aligna .heroA_secondary{
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 52px;
  padding: 0 10px;
  color: rgba(25,19,17,.78);
  text-decoration: none;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.heroA--aligna .heroA_secondaryCircle{
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid rgba(25,19,17,.18);
  background: rgba(255,255,255,.65);
  color: rgba(25,19,17,.70);
  font-weight: 800;
  line-height: 1;
}

.heroA--aligna .heroA_primary:hover{ transform: translateY(-1px); }
.heroA--aligna .heroA_secondary:hover{ transform: translateY(-1px); }

/* Right media: “rect that goes into the background” with huge left radius */
.heroA--aligna .heroA_media{
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  width: var(--hero-media-w);
  background: #fff;
  border-top-left-radius: var(--hero-radius);
  border-bottom-left-radius: var(--hero-radius);
  overflow: hidden;
  z-index: 1;
  box-shadow: 0 40px 90px rgba(0,0,0,.18);
}

/* gradient like Aligna (bottom fade) */
.heroA--aligna .heroA_blick{
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 62%;
  background-image: linear-gradient(to top, rgba(255,255,255,0), rgba(255,255,255,.92) 92%);
  z-index: 2;
  pointer-events: none;
}

.heroA--aligna .heroA_mediaInner{
  position: absolute;
  inset: 0;
}

.heroA--aligna .heroA_img{
  object-fit: cover;
  object-position: 60% 20%;
  filter: saturate(1.02) contrast(1.02);
}

/* Responsive: stack */
@media (max-width: 980px){
  .containerWide{ max-width: 940px; }
  .heroA--aligna{
    padding: 72px 0 34px;
  }
  .heroA--aligna .heroA_banner{
    padding-right: 0;
    min-height: auto;
    display: block;
  }
  .heroA--aligna .heroA_left{
    padding-top: 22px;
    max-width: 680px;
  }
  .heroA--aligna .heroA_media{
    position: relative;
    width: 100%;
    height: 440px;
    margin-top: 26px;
    border-radius: 44px;
  }
}

/* =========================== */
'''

def backup(path: Path):
  bak = path.with_suffix(path.suffix + f".bak_{STAMP}")
  shutil.copy2(path, bak)
  return bak

def replace_hero_section(tsx: str) -> str:
  start = tsx.find('<section className="heroA')
  if start == -1:
    raise SystemExit('Не нашёл <section className="heroA ...> в src/app/page.tsx')

  # find matching </section> with nesting counter
  tag_re = re.compile(r'</?section\b', re.IGNORECASE)
  close_re = re.compile(r'</section\s*>', re.IGNORECASE)

  i = start
  depth = 0

  # first <section
  m0 = tag_re.search(tsx, i)
  if not m0 or tsx[m0.start():m0.start()+2] == "</":
    raise SystemExit("Старт heroA не похож на <section ...>")
  depth = 1
  i = m0.end()

  while True:
    m = tag_re.search(tsx, i)
    if not m:
      raise SystemExit("Не смог найти закрывающий </section> для heroA")

    is_close = tsx[m.start():m.start()+2] == "</"
    if is_close:
      depth -= 1
      mclose = close_re.search(tsx, m.start())
      if not mclose:
        raise SystemExit("Нашёл </section но не смог корректно закрыть тег")
      i = mclose.end()
      if depth == 0:
        end = i
        break
    else:
      depth += 1
      i = m.end()

  return tsx[:start] + HERO_NEW + tsx[end:]

def main():
  if not PAGE.exists():
    raise SystemExit(f"Нет файла: {PAGE}")
  if not CSS.exists():
    raise SystemExit(f"Нет файла: {CSS}")

  # --- patch page.tsx
  tsx = PAGE.read_text(encoding="utf-8")
  backup(PAGE)

  # nav container a bit wider (aligna-like)
  tsx = tsx.replace('className="container navInner"', 'className="container containerWide navInner"')

  tsx2 = replace_hero_section(tsx)
  PAGE.write_text(tsx2, encoding="utf-8")

  # --- patch globals.css
  css = CSS.read_text(encoding="utf-8")
  backup(CSS)

  # fix invalid :global(img) in globals.css (only valid in css-modules)
  css = css.replace(":global(img)", "img")

  if "HeroA (Aligna-like) v3" not in css:
    css = css.rstrip() + "\n" + CSS_APPEND

  CSS.write_text(css, encoding="utf-8")

  print("OK: heroA patched to Aligna-like (v3). Backups created.")

if __name__ == "__main__":
  main()
