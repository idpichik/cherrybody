import re
from pathlib import Path

PAGE = Path("src/app/page.tsx")
CSS  = Path("src/app/globals.css")

hero_new = r"""
{/* HERO (Aligna-like) */}
<section className="heroA" id="top">
  <div className="container heroA_grid">
    <div className="heroA_text">
      <div className="heroA_kicker">CRAFTED FOR WOMEN</div>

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
""".strip("\n")

css_block = r"""
/* ============ HERO (Aligna-like) ============ */
.heroA{
  position: relative;
  overflow: hidden;
  padding-top: calc(var(--navH, 74px) + clamp(18px, 3vh, 42px));
  padding-bottom: clamp(18px, 4vh, 44px);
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

/* КЛЮЧ: круг уезжает вправо => видна дуга, как в Aligna */
.heroA_circle{
  position:absolute;
  top: 50%;
  right: -42%;
  transform: translateY(-50%);
  width: clamp(640px, 86svh, 980px);
  aspect-ratio: 1 / 1;
  border-radius: 9999px;
  overflow: hidden;
  background: rgba(255,255,255,.25);
  box-shadow: 0 26px 80px rgba(0,0,0,.12);
}

.heroA_img{
  object-fit: cover;
  object-position: 54% 20%;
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
""".strip("\n") + "\n"

def read_text(p: Path) -> str:
  return p.read_text(encoding="utf-8-sig")

def write_text(p: Path, s: str):
  p.write_text(s, encoding="utf-8")

def ensure_image_import(s: str) -> str:
  if re.search(r'from\s+"next/image"\s*;', s):
    return s
  # вставим Image после первых import
  lines = s.splitlines()
  insert_at = 0
  for i, line in enumerate(lines):
    if line.startswith("import "):
      insert_at = i + 1
  lines.insert(insert_at, 'import Image from "next/image";')
  return "\n".join(lines) + ("\n" if not s.endswith("\n") else "")

def patch_page():
  s = read_text(PAGE)

  # фикс странного `nimport если вдруг есть
  s = s.replace('";`nimport ', '";\nimport ')
  s = s.replace('";`nimport', '";\nimport')
  s = s.replace('";`n import ', '";\nimport ')

  # Найдём <main ...>
  m_main = re.search(r'<main\b[^>]*>', s)
  if not m_main:
    raise SystemExit("Не нашёл <main ...> в page.tsx")

  main_open_end = m_main.end()

  # Найдём первую секцию how (id="how")
  m_how = re.search(r'\bid\s*=\s*["\']how["\']', s[main_open_end:])
  if not m_how:
    raise SystemExit('Не нашёл id="how" после <main>. Проверь что секция "Как это работает" действительно имеет id="how".')

  how_abs = main_open_end + m_how.start()
  # отматываем к началу тега (<Reveal или <section ...)
  how_tag_start = s.rfind("<", main_open_end, how_abs)
  if how_tag_start == -1:
    raise SystemExit("Не смог определить начало тега секции how")

  # если heroA уже есть — заменим всё равно, чтобы гарантировать правильную дугу
  s = s[:main_open_end] + "\n\n" + hero_new + "\n\n" + s[how_tag_start:]
  s = ensure_image_import(s)
  write_text(PAGE, s)
  return "page patched (inserted hero before #how)"

def patch_css():
  if not CSS.exists():
    return "globals.css not found (skip)"
  s = read_text(CSS)
  # Если блок уже есть — просто обновим right/width на “дугу”
  if "HERO (Aligna-like)" in s:
    s = re.sub(r'(\.heroA_circle\{[^}]*?\bright:\s*)(-?\d+%);', r'\g<1>-42%;', s, flags=re.S)
    s = re.sub(r'(\.heroA_circle\{[^}]*?\bwidth:\s*)clamp\([^;]+\);', r'\g<1>clamp(640px, 86svh, 980px);', s, flags=re.S)
    write_text(CSS, s)
    return "css updated (heroA_circle tuned)"
  s = s.rstrip() + "\n\n" + css_block
  write_text(CSS, s)
  return "css appended"

def main():
  msg1 = patch_page()
  msg2 = patch_css()
  print("OK:", msg1, "|", msg2)

if __name__ == "__main__":
  main()
