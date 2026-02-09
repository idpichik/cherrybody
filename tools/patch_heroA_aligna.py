import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "src" / "app" / "page.tsx"
CSS  = ROOT / "src" / "app" / "globals.css"

def die(msg: str):
    raise SystemExit(msg)

page = PAGE.read_text(encoding="utf-8")
css  = CSS.read_text(encoding="utf-8")

# 1) чинит :global(img) в глобальном css
css = css.replace(":global(img)", "img")

# 2) заменяем heroA секцию целиком
hero_pat = re.compile(r'<section\s+className="heroA"\s+id="top">.*?</section>', re.S)

if not hero_pat.search(page):
    die('Не нашёл <section className="heroA" id="top"> ... </section> в src/app/page.tsx')

hero_new = r'''<section className="heroA" id="top">
  <div className="container heroA_inner">
    <div className="heroA_left">
      <div className="heroA_kicker">ГРУДЬ БЕЗ ПЛАСТИКИ</div>

      <h1 className="heroA_title">
        Естественная
        <br />
        работа
        <br />
        с формой и
        <br />
        состоянием
        <br />
        груди — <em>без операций</em>
      </h1>

      <p className="heroA_lead">
        Комплексный бережный подход к телу и привычкам: осанка, телесные практики и поддержка в вашем темпе.
      </p>

      <div className="heroA_actions">
        <a className="heroA_btnPrimary" href="#tariff">Купить курс</a>
        <a className="heroA_btnLink" href="#how">Как это работает →</a>
      </div>
    </div>
  </div>

  <div className="heroA_media" aria-hidden="true">
    <div className="heroA_mediaInner">
      <Image
        src="/media/hero.png"
        alt="CherryBody"
        fill
        priority
        sizes="(max-width: 980px) 100vw, 52vw"
        className="heroA_img"
      />
    </div>
  </div>
</section>'''

page = hero_pat.sub(hero_new, page, count=1)

# 3) добавим CSS в конец (перебьёт старое)
if "/* HERO A — Aligna-like */" not in css:
    css += r"""

/* HERO A — Aligna-like */
.heroA{
  position: relative;
  overflow: hidden;
  /* можно оставить твой фон, но добавим чуть глубины как у Aligna */
  background:
    radial-gradient(900px 500px at 70% 0%, rgba(0,0,0,.06), rgba(0,0,0,0) 60%);
}

.heroA .container{
  /* у Aligna шире сетка, из-за этого меню/контент визуально “левее” */
  max-width: 1620px;
}

.heroA_inner{
  position: relative;
  z-index: 2;
  padding-top: clamp(140px, 16vh, 220px);
  padding-bottom: clamp(70px, 10vh, 130px);
}

.heroA_left{
  max-width: 580px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.heroA_kicker{
  letter-spacing: .48px;
  text-transform: uppercase;
  font-weight: 600;
  font-size: 12px;
  opacity: .7;
}

.heroA_title{
  line-height: .92;
  letter-spacing: -.02em;
  font-size: clamp(48px, 5.2vw, 92px);
  margin: 0;
}

.heroA_lead{
  max-width: 520px;
  font-size: 18px;
  line-height: 1.55;
  opacity: .78;
  margin: 0;
}

.heroA_actions{
  display: flex;
  align-items: center;
  gap: 26px;
  margin-top: 10px;
  flex-wrap: wrap;
}

.heroA_btnPrimary{
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  background: #2c3a33; /* как у Aligna */
  color: #f5f3ea;
  border: 1px solid rgba(0,0,0,.08);
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
}

.heroA_btnPrimary:hover{ filter: brightness(0.95); }

.heroA_btnLink{
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  font-weight: 600;
  font-size: 13px;
  opacity: .85;
  color: inherit;
}

.heroA_btnLink:hover{ opacity: 1; }

/* ВАЖНО: это не круг. Это “уходящий вправо” контейнер с большим радиусом слева */
.heroA_media{
  z-index: 1;
  position: absolute;
  inset: 0 0 0 auto;            /* top right bottom left(auto) */
  width: min(52vw, 850px);      /* как у Aligna на больших экранах */
  border-top-left-radius: 600px;
  border-bottom-left-radius: 600px;
  overflow: hidden;
}

.heroA_mediaInner{
  position: relative; /* для next/image fill */
  width: 100%;
  height: 100%;
}

.heroA_img{
  object-fit: cover;
  object-position: 100% 50%;
  transform: scale(1.06);
}

/* Мобилка: картинка становится блоком ниже текста, с закруглением слева сверху */
@media (max-width: 980px){
  .heroA_inner{
    padding-top: 110px;
    padding-bottom: 40px;
  }

  .heroA_media{
    position: relative;
    inset: auto;
    width: calc(100% + 15px);
    height: 520px;
    margin-top: 26px;
    right: -15px;
    border-top-left-radius: 600px;
    border-bottom-left-radius: 0;
  }
}
"""
else:
    # если уже добавляли — просто оставим как есть
    pass

PAGE.write_text(page, encoding="utf-8")
CSS.write_text(css, encoding="utf-8")
print("OK: heroA updated, CSS appended, :global(img) fixed")
