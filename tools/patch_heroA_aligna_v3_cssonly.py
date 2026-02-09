# tools/patch_heroA_aligna_v3.py
from __future__ import annotations

import re
import shutil
from datetime import datetime
from pathlib import Path


HERO_MARKUP = r'''<section className="heroA" id="top">
  <div className="heroA_container">
    <div className="heroA_banner">
      <div className="heroA_left">
        <div className="heroA_titleWrap">
          <Reveal as="div" className="heroA_label" delay={0}>
            Грудь без пластики
          </Reveal>

          <Reveal as="h1" className="heroA_title" delay={90}>
            Естественная работа
            <br />
            с формой и состоянием груди — <em>без операций</em>
          </Reveal>
        </div>

        <Reveal as="p" className="heroA_lead" delay={120}>
          Комплексный бережный подход к телу и привычкам: осанка, телесные практики и поддержка в вашем темпе.
        </Reveal>

        <Reveal as="div" className="heroA_actions" delay={150}>
          <a className="btn btnPrimary" href="#tariff">
            Купить курс
          </a>
          <a className="btn btnGhost" href="#how">
            Как это работает
          </a>
        </Reveal>
      </div>

      <div className="heroA_media" aria-hidden="true">
        <Image
          src="/media/hero.png"
          alt="CherryBody"
          fill
          priority
          sizes="(max-width: 980px) 92vw, 46vw"
          className="heroA_img"
        />
      </div>
    </div>
  </div>
</section>'''


CSS_BLOCK = r'''/* === HERO A (Aligna-like) === */
/* Первый экран: текст в контейнере, картинка «кровит» вправо до края экрана */
.heroA{
  position: relative;
  overflow: hidden;
}

.heroA_container{
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 40px;
}

.heroA_banner{
  /* ширина медиа-колонки (как в Aligna по ощущению) */
  --heroA_media_w: clamp(380px, 44vw, 560px);

  position: relative;
  min-height: calc(100vh - 86px);
  display: flex;
  align-items: center;

  /* резервируем место под картинку справа, чтобы текст не «залезал» */
  padding-right: calc(var(--heroA_media_w) + 40px);
}

.heroA_left{
  max-width: 580px;
  padding-top: clamp(90px, 10vh, 150px);
  padding-bottom: 70px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  text-align: left;
  z-index: 2;
}

.heroA_titleWrap{
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.heroA_label{
  font-size: 12px;
  letter-spacing: .18em;
  text-transform: uppercase;
  color: rgba(25,19,17,.55);
}

.heroA_title{
  margin: 0;
  font-weight: 500;
  letter-spacing: -.02em;
  font-size: clamp(52px, 5.4vw, 92px);
  line-height: .94;
  color: rgba(20,16,14,.92);
}
.heroA_title em{ font-style: italic; font-weight: 500; }

.heroA_lead{
  margin: 0;
  max-width: 460px;
  font-size: 16px;
  line-height: 1.75;
  color: rgba(25,19,17,.62);
}

.heroA_actions{
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 6px;
}

/* Медиа справа: прижимаем к правому краю viewport, скругляем ТОЛЬКО левый нижний */
.heroA_media{
  position: absolute;
  top: 0;
  bottom: 0;

  /* прижать к правому краю экрана, даже если контейнер центрирован */
  right: calc(50% - 50vw);

  width: var(--heroA_media_w);
  overflow: hidden;

  /* убираем любое старое скругление (круги/овалы) */
  border-radius: 0 !important;
  border-bottom-left-radius: clamp(260px, 36vw, 600px) !important;

  box-shadow: 0 20px 70px rgba(0,0,0,.08);
  z-index: 1;
}

/* лёгкая «вуаль», чтобы край мягче уходил в фон */
.heroA_media::after{
  content:"";
  position:absolute;
  inset:0;
  pointer-events:none;
  background:
    radial-gradient(900px 420px at 20% 30%, rgba(255,255,255,.52), rgba(255,255,255,0) 55%),
    linear-gradient(90deg, rgba(247,244,239,.65), rgba(247,244,239,0) 38%);
}

/* next/image */
.heroA_img{
  object-fit: cover !important;
  object-position: 62% 22% !important;
  transform: scale(1.03);
  filter: saturate(.98);
}

/* адаптив: на мобиле картинка становится блоком и тоже «кровит» вправо */
@media (max-width: 980px){
  .heroA_container{ padding: 0 20px; }
  .heroA_banner{
    min-height: auto;
    display: block;
    padding-right: 0;
    padding-top: 86px;
    padding-bottom: 22px;
  }
  .heroA_left{
    max-width: 100%;
    padding-top: 0;
    padding-bottom: 22px;
  }
  .heroA_media{
    position: relative;
    right: auto;
    top: auto;
    bottom: auto;
    width: calc(100vw - 20px);
    height: min(54vh, 520px);
    margin-right: calc(50% - 50vw);
    margin-left: auto;

    border-bottom-left-radius: 220px !important;
  }
}
/* === /HERO A (Aligna-like) === */
'''


def backup(p: Path) -> None:
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    shutil.copy2(p, p.with_suffix(p.suffix + f".bak_{ts}"))


def main() -> None:
    root = Path(__file__).resolve().parents[1]
    page_path = root / "src" / "app" / "page.tsx"
    css_path = root / "src" / "app" / "globals.css"

    if not page_path.exists():
        raise SystemExit(f"Не найден файл: {page_path}")
    if not css_path.exists():
        raise SystemExit(f"Не найден файл: {css_path}")

    page = page_path.read_text("utf-8")
    css = css_path.read_text("utf-8")

    backup(page_path)
    backup(css_path)

    # 1) TSX: заменить первый блок <section ... heroA ...>...</section>
    hero_re = re.compile(r'<section[^>]*className="[^"]*heroA[^"]*"[^>]*>.*?</section>', re.S)
    m = hero_re.search(page)
    if not m:
        raise SystemExit('Не нашёл heroA-секцию в page.tsx (ищу <section ... className="...heroA...">)')

    page = page[: m.start()] + HERO_MARKUP + page[m.end() :]

    # 2) CSS: убрать старые ошибки вида :global(img) (в globals.css это невалидно)
    css = css.replace(":global(img)", "img")

    # 3) CSS: вставить/заменить блок между маркерами
    start = "/* === HERO A (Aligna-like) === */"
    end = "/* === /HERO A (Aligna-like) === */"

    if start in css and end in css:
        css = re.sub(re.escape(start) + r".*?" + re.escape(end), CSS_BLOCK.strip(), css, flags=re.S)
    else:
        css = css.rstrip() + "\n\n" + CSS_BLOCK.strip() + "\n"

    page_path.write_text(page, "utf-8")
    css_path.write_text(css, "utf-8")

    print("OK: heroA v3 applied (bleed to right edge, only bottom-left radius, text reserved).")


if __name__ == "__main__":
    main()
