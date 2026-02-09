from pathlib import Path
import re, sys

root = Path(__file__).resolve().parents[1]
page = root / "src" / "app" / "page.tsx"
css  = root / "src" / "app" / "globals.css"

def read(p: Path) -> str:
    # utf-8-sig: съедает BOM, который иногда появляется в tsx/css
    return p.read_text(encoding="utf-8-sig")

def write(p: Path, s: str):
    p.write_text(s, encoding="utf-8")

ts = read(page)

# убираем возможный неиспользуемый импорт (чтобы не ловить ошибки сборки)
ts = re.sub(r'^\s*import\s+HeroAligna\s+from\s+["\']@/components/HeroAligna["\'];\s*\r?\n', "", ts, flags=re.M)

# находим первый heroA-блок и заменяем целиком
m = re.search(r'(?s)<section\s+className="heroA"[^>]*>.*?</section>', ts)
if not m:
    print('Не нашёл <section className="heroA"> ... </section> в src/app/page.tsx')
    sys.exit(1)

hero = r'''<section className="heroA" id="top">
  <div className="heroA_blick" aria-hidden="true" />
  <div className="heroA_container">
    <div className="heroA_banner">
      <div className="heroA_left">
        <div className="heroA_label">Грудь без пластики</div>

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

      {/* Aligna-like: image is ABSOLUTE on the right, “melts” into the background */}
      <div className="heroA_imageWrap" aria-hidden="true">
        <Image
          src="/media/hero.png"
          alt="CherryBody"
          fill
          priority
          sizes="(max-width: 991px) 100vw, 40vw"
          className="heroA_image"
        />
      </div>
    </div>
  </div>
</section>'''

ts = ts[:m.start()] + hero + ts[m.end():]
write(page, ts)

# CSS патч: добавляем/обновляем блок по маркерам
marker_a = "/* HEROA_ALIGNA_START */"
marker_b = "/* HEROA_ALIGNA_END */"

patch = r'''
/* HEROA_ALIGNA_START */
/* Container: меньше “воздуха” по бокам, как у Aligna */
:root{
  --cb-container: 1320px;
  --cb-pad: 40px;
}
@media (max-width: 768px){
  :root{ --cb-pad: 18px; }
}
.container{
  width: 100%;
  max-width: var(--cb-container);
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--cb-pad);
  padding-right: var(--cb-pad);
}

/* HERO (Aligna-like layout) */
.heroA{
  position: relative;
  overflow: hidden;
  /* лёгкий “дорогой” фон вместо webflow background-image */
  background:
    radial-gradient(900px 500px at 20% 15%, rgba(255,255,255,.65), rgba(255,255,255,0) 60%),
    radial-gradient(700px 420px at 80% 25%, rgba(235,214,200,.45), rgba(235,214,200,0) 65%),
    linear-gradient(180deg, rgba(250,245,240,1), rgba(246,239,233,1));
}

.heroA_blick{
  position: absolute;
  right: -160px;
  bottom: -220px;
  width: 520px;
  height: 520px;
  border-radius: 999px;
  background: rgba(240,210,190,.55);
  filter: blur(140px);
  pointer-events: none;
}

.heroA_container{
  width: 100%;
  max-width: var(--cb-container);
  margin: 0 auto;
  padding: 0 var(--cb-pad);
}

.heroA_banner{
  position: relative;
  display: flex;
}

.heroA_left{
  flex: 1;
  max-width: 620px;
  padding-top: 200px;
  padding-bottom: 80px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.heroA_label{
  letter-spacing: .48px;
  text-transform: uppercase;
  font-weight: 650;
  font-size: 12px;
  opacity: .8;
}

.heroA_title{
  margin: 0;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.02;
  font-size: clamp(42px, 4.3vw, 72px);
}
.heroA_title em{
  font-style: italic;
  font-weight: 600;
  opacity: .9;
}

.heroA_lead{
  margin: 0;
  font-size: 18px;
  line-height: 1.6;
  max-width: 560px;
  opacity: .85;
}

.heroA_actions{
  display: flex;
  gap: 18px;
  margin-top: 8px;
}

/* Вот оно: “вплавленный” блок справа (НЕ круг) */
.heroA_imageWrap{
  z-index: 1;
  position: absolute;
  inset: 0% 0% 0% auto;         /* top right bottom auto-left */
  width: clamp(380px, 38vw, 760px);
  height: 100%;
  overflow: hidden;
  border-bottom-left-radius: 600px; /* как у Aligna */
  /* важное: сверху слева НЕ скругляем на desktop, чтобы не превращалось в “овал/круг” */
  border-top-left-radius: 0;
}

.heroA_image{
  object-fit: cover;
  object-position: 70% 50%;
  transform: scale(1.06);
}

/* Адаптив как в Aligna: на планшете/мобиле картинка становится блоком ниже */
@media (max-width: 991px){
  .heroA_banner{
    flex-direction: column;
  }
  .heroA_left{
    max-width: none;
    padding-top: 130px;
    padding-bottom: 60px;
  }
  .heroA_imageWrap{
    position: relative;
    inset: auto;
    width: 100%;
    height: 550px;
    right: -15px;
    border-top-left-radius: 600px;   /* как у Aligna на мобиле */
    border-bottom-left-radius: 0;
  }
}
/* HEROA_ALIGNA_END */
'''.strip() + "\n"

css_txt = read(css)
if marker_a in css_txt and marker_b in css_txt:
    css_txt = re.sub(re.escape(marker_a) + r"(?s).*?" + re.escape(marker_b),
                     patch.strip().split("\n",1)[0] + "\n" + patch.split("\n",1)[1].rsplit("\n",1)[0] + "\n" + marker_b,
                     css_txt, flags=re.S)
else:
    css_txt = css_txt.rstrip() + "\n\n" + patch

write(css, css_txt)

print("OK: heroA patched to Aligna-like layout (no circle).")
