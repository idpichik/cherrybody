import re
from pathlib import Path
import shutil

PAGE = Path("src/app/page.tsx")
CSS  = Path("src/app/globals.css")

if not PAGE.exists():
    raise SystemExit("Не найден src/app/page.tsx")
if not CSS.exists():
    raise SystemExit("Не найден src/app/globals.css")

# backups
shutil.copy2(PAGE, PAGE.with_suffix(PAGE.suffix + ".bak_heroRect"))
shutil.copy2(CSS,  CSS.with_suffix(CSS.suffix  + ".bak_heroRect"))

page = PAGE.read_text(encoding="utf-8-sig")
css  = CSS.read_text(encoding="utf-8-sig")

# 1) убрать мусорный импорт HeroAligna если есть (он сейчас у тебя импортирован)
page = re.sub(r'^\s*import\s+HeroAligna\s+from\s+["\']@/components/HeroAligna["\']\s*;\s*\n', '', page, flags=re.M)

# 2) фикс :global(...) в globals.css (он ломает сборку)
css = re.sub(r":global\(\s*img\s*\)", "img", css)

# 3) заменить секцию heroA целиком (любой <section className="heroA" ...> ... </section>)
hero_pat = re.compile(r'<section\b[^>]*\bclassName\s*=\s*["\']heroA["\'][^>]*>[\s\S]*?</section>', re.S)

m = hero_pat.search(page)
if not m:
    raise SystemExit('Не нашёл <section className="heroA">...</section> в page.tsx')

hero_new = r'''<section className="heroA" id="top">
  <div className="container heroA_container">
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
        <a className="btn btnPrimary" href="#tariff">Купить курс</a>
        <a className="btn btnGhost" href="#how">Как это работает</a>
      </div>
    </div>
  </div>

  {/* IMAGE (Aligna-like): right side, big left radius, bleeds to edge */}
  <div className="heroA_imageWrap" aria-hidden="true">
    <Image
      src="/media/hero.png"
      alt="CherryBody"
      fill
      priority
      sizes="(max-width: 980px) 100vw, 915px"
      className="heroA_image"
    />
  </div>
</section>'''

page = hero_pat.sub(hero_new, page, count=1)

# 4) CSS блок с маркерами — чтобы можно было безопасно перезаписывать
START = "/* HEROA-ALIGNA-RECT START */"
END   = "/* HEROA-ALIGNA-RECT END */"

block = r'''
/* HEROA-ALIGNA-RECT START */
/* чуть шире, чтобы меньше “воздуха” сбоку как у Aligna */
.nav .container,
.heroA .container{
  max-width: 1340px;
}

/* hero как у Aligna: текст слева в контейнере, картинка справа absolute */
.heroA{
  position: relative;
  overflow: hidden;
}

.heroA_container{
  position: relative;
  z-index: 2;
  padding-top: clamp(140px, 16vh, 220px);
  padding-bottom: clamp(70px, 10vh, 130px);
}

.heroA_left{
  max-width: 580px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.heroA_kicker{
  letter-spacing: .14em;
  text-transform: uppercase;
  font-size: 12px;
  font-weight: 600;
  opacity: .7;
}

.heroA_title{
  margin: 0;
  line-height: .95;
  letter-spacing: -0.02em;
  font-size: clamp(44px, 5.2vw, 86px);
}
.heroA_title em{ font-style: italic; font-weight: inherit; }

.heroA_lead{
  margin: 0;
  max-width: 52ch;
  font-size: 16px;
  line-height: 1.65;
  opacity: .78;
}

.heroA_actions{
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 6px;
}

/* главное: НЕ круг, а “уходящий вправо” прямоугольник со скруглением слева */
.heroA_imageWrap{
  z-index: 1;
  position: absolute;
  inset: 0 0 0 auto;              /* top right bottom left(auto) */
  width: min(52vw, 850px);
  height: 100%;
  overflow: hidden;
  border-top-left-radius: 600px;
  border-bottom-left-radius: 600px;
}

/* мягкая подкладка для читабельности (как у Aligna ощущение) */
.heroA_imageWrap::after{
  content:"";
  position:absolute;
  inset:0;
  pointer-events:none;
  background: linear-gradient(90deg,
    rgba(245,243,234,.95) 0%,
    rgba(245,243,234,.65) 22%,
    rgba(245,243,234,0) 52%
  );
}

/* next/image fill -> img внутри */
.heroA_imageWrap img{
  object-fit: cover;
  object-position: 70% 50%;
  transform: scale(1.06);
}

/* mobile: картинка становится блоком ниже, как у Aligna (right:-15px) */
@media (max-width: 980px){
  .heroA_container{
    padding-top: 110px;
    padding-bottom: 40px;
  }
  .heroA_imageWrap{
    position: relative;
    inset: auto;
    width: calc(100% + 15px);
    height: 550px;
    right: -15px;
    margin-top: 26px;
    border-top-left-radius: 600px;
    border-bottom-left-radius: 0;
  }
  .heroA_imageWrap::after{
    background: linear-gradient(180deg,
      rgba(245,243,234,.0) 0%,
      rgba(245,243,234,.0) 60%,
      rgba(245,243,234,.0) 100%
    );
  }
}
/* HEROA-ALIGNA-RECT END */
'''.strip("\n")

if START in css and END in css:
    css = re.sub(re.escape(START) + r'[\s\S]*?' + re.escape(END), block, css)
else:
    css = css.rstrip() + "\n\n" + block + "\n"

PAGE.write_text(page, encoding="utf-8")
CSS.write_text(css, encoding="utf-8")
print("OK: heroA -> Aligna rectangle (right image), CSS updated, backups created")
