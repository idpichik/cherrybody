import re
from pathlib import Path

PAGE = Path("src/app/page.tsx")
CSS  = Path("src/app/globals.css")

hero_new = r'''
{/* HERO (Aligna-like) */}
<section className="heroA" id="top">
  <div className="container heroA_grid">
    <div className="heroA_text">
      <div className="heroA_kicker">ГРУДЬ БЕЗ ПЛАСТИКИ • МЯГКИЙ ПОДХОД • 8 НЕДЕЛЬ</div>

      <h1 className="heroA_title">
        Естественная работа
        <br />
        с формой и состоянием груди — <em>без операций</em>
      </h1>

      <p className="heroA_lead">
        Комплексный бережный подход к телу и привычкам: осанка, телесные практики и поддержка в вашем темпе.
      </p>

      <div className="heroA_actions">
        <a className="btn btnPrimary heroA_btnPrimary" href="#tariff">Купить курс</a>
        <a className="btn btnGhost heroA_btnGhost" href="#how">Как это работает</a>
      </div>
    </div>

    {/* круг “уезжает” вправо, чтобы был как дуга (Aligna) */}
    <div className="heroA_media" aria-hidden="true">
      <div className="heroA_circle">
        <Image
          src="/media/hero.png"
          alt="CherryBody"
          fill
          priority
          sizes="(max-width: 980px) 92vw, 56vw"
          className="heroA_img"
        />
      </div>
    </div>
  </div>
</section>
'''.strip("\n")

css_block = r'''
/* ============ HERO (Aligna-like) ============ */
.heroA{
  position: relative;
  overflow: hidden;
  padding-top: calc(var(--navH, 74px) + clamp(18px, 3vh, 42px));
  padding-bottom: clamp(18px, 4vh, 44px);
}

.heroA::before{
  content:"";
  position:absolute;
  inset:-30%;
  pointer-events:none;
  background:
    radial-gradient(closest-side at 35% 35%, rgba(40,55,47,.10), transparent 60%),
    radial-gradient(closest-side at 70% 55%, rgba(210,220,160,.18), transparent 55%);
  opacity:.55;
}

.heroA_grid{
  position: relative;
  display:grid;
  grid-template-columns: minmax(420px, 1fr) minmax(420px, 1fr);
  align-items:center;
  gap: clamp(22px, 4vw, 70px);
  min-height: calc(100svh - var(--navH, 74px) - clamp(18px, 3vh, 42px) - clamp(18px, 4vh, 44px));
}

.heroA_text{ max-width: 58ch; }

.heroA_kicker{
  font-size: 12px;
  letter-spacing: .14em;
  text-transform: uppercase;
  color: rgba(25, 28, 26, .55);
  margin-bottom: 18px;
}

.heroA_title{
  margin: 0 0 14px;
  color: #27362f;
  font-weight: 500;
  font-size: clamp(44px, 5.2vw, 88px);
  line-height: .95;
  letter-spacing: -0.02em;
}

.heroA_title em{ font-style: italic; font-weight: 450; }

.heroA_lead{
  margin: 0 0 20px;
  color: rgba(25, 28, 26, .62);
  font-size: 16px;
  line-height: 1.55;
  max-width: 46ch;
}

.heroA_actions{ display:flex; gap: 12px; flex-wrap: wrap; }

.heroA_btnPrimary{
  background: #27362f;
  border-color: #27362f;
  color: #f6f3ea;
}
.heroA_btnPrimary:hover{ filter: brightness(1.05); }
.heroA_btnGhost{ background: transparent; }

.heroA_media{
  position: relative;
  height: clamp(440px, 72svh, 760px);
  justify-self: end;
}

.heroA_circle{
  position:absolute;
  top: 50%;
  right: -28%;
  transform: translateY(-50%);
  width: clamp(520px, 78svh, 880px);
  aspect-ratio: 1 / 1;
  border-radius: 9999px;
  overflow: hidden;
  background: rgba(255,255,255,.25);
  box-shadow: 0 26px 80px rgba(0,0,0,.12);
}

.heroA_img{
  object-fit: cover;
  object-position: 52% 26%;
}

@media (max-width: 980px){
  .heroA_grid{ grid-template-columns: 1fr; min-height: auto; }
  .heroA_media{ height: min(62svh, 520px); }
  .heroA_circle{
    right: 50%;
    transform: translate(50%, -50%);
    width: min(92vw, 520px);
  }
  .heroA_title{ font-size: clamp(38px, 9vw, 64px); }
}
'''.strip("\n") + "\n"

def read_text(p: Path) -> str:
  return p.read_text(encoding="utf-8-sig")

def write_text(p: Path, s: str):
  p.write_text(s, encoding="utf-8")

def patch_page():
  s = read_text(PAGE)

  # фикс " `nimport " если вдруг снова появился
  s = s.replace('";`nimport ', '";\nimport ')
  s = s.replace('";`nimport', '";\nimport')
  s = s.replace('";`n import ', '";\nimport ')

  # если уже есть heroA — не трогаем
  if 'className="heroA"' in s:
    return s, "heroA already exists (skip)"

  # Ищем старый hero (вариант с Reveal)
  pat1 = re.compile(r'<Reveal\s+as="section"\s+className="hero section"[^>]*>.*?</Reveal>', re.S)
  m = pat1.search(s)
  if m:
    s = s[:m.start()] + hero_new + s[m.end():]
    return s, "replaced Reveal hero"

  # Ищем любой <section ...hero...> на всякий
  pat2 = re.compile(r'<section[^>]*className="[^"]*\bhero\b[^"]*"[^>]*>.*?</section>', re.S)
  m = pat2.search(s)
  if m:
    s = s[:m.start()] + hero_new + s[m.end():]
    return s, "replaced <section hero>"

  raise SystemExit("Не смог найти hero-блок в page.tsx (ни Reveal hero, ни section.hero).")

def ensure_image_import(s: str) -> str:
  if re.search(r'from\s+"next/image"\s*;', s):
    return s
  # вставим сверху после первых import
  lines = s.splitlines()
  insert_at = 0
  for i, line in enumerate(lines):
    if line.startswith("import "):
      insert_at = i + 1
  lines.insert(insert_at, 'import Image from "next/image";')
  return "\n".join(lines) + ("\n" if not s.endswith("\n") else "")

def patch_css():
  if not CSS.exists():
    return "globals.css not found (skip)"
  s = read_text(CSS)
  if "HERO (Aligna-like)" in s:
    return "css block already exists (skip)"
  s = s.rstrip() + "\n\n" + css_block
  write_text(CSS, s)
  return "css appended"

def main():
  page, msg = patch_page()
  page = ensure_image_import(page)
  write_text(PAGE, page)
  css_msg = patch_css()
  print("OK:", msg, "|", css_msg)

if __name__ == "__main__":
  main()
