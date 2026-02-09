from pathlib import Path
import re
import shutil
from datetime import datetime

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "src" / "app" / "page.tsx"
GLOBAL = ROOT / "src" / "app" / "globals.css"
REVEAL = ROOT / "src" / "components" / "Reveal.tsx"

STAMP = datetime.now().strftime("%Y%m%d-%H%M%S")

def backup(p: Path):
    if p.exists():
        b = p.with_suffix(p.suffix + f".bak_{STAMP}")
        shutil.copyfile(p, b)

def write_reveal():
    REVEAL.parent.mkdir(parents=True, exist_ok=True)
    backup(REVEAL)

    code = r'''"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

type Props<T extends keyof JSX.IntrinsicElements> = {
  as?: T;
  className?: string;
  delay?: number; // ms
  once?: boolean;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export default function Reveal<T extends keyof JSX.IntrinsicElements = "div">({
  as,
  className = "",
  delay = 0,
  once = true,
  children,
  ...rest
}: Props<T>) {
  const Tag = (as ?? "div") as any;
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  const { style, ...restProps } = rest as any;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If already revealed and we only do once — keep it.
    if (inView and once):
        return

  }, [])  # placeholder'''
    # We'll avoid tricky Python parsing by writing final TS below without python keywords:
    code = '''"use client";

import React, { useEffect, useRef, useState } from "react";

type Props<T extends keyof JSX.IntrinsicElements> = {
  as?: T;
  className?: string;
  delay?: number; // ms
  once?: boolean;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export default function Reveal<T extends keyof JSX.IntrinsicElements = "div">({
  as,
  className = "",
  delay = 0,
  once = true,
  children,
  ...rest
}: Props<T>) {
  const Tag = (as ?? "div") as any;
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  const { style, ...restProps } = rest as any;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (inView && once) return;

    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [inView, once]);

  const mergedStyle = { ...(style ?? {}), ["--reveal-delay" as any]: `${delay}ms` };

  return (
    <Tag
      ref={ref as any}
      className={`reveal ${inView ? "is-in" : ""} ${className}`.trim()}
      style={mergedStyle}
      {...restProps}
    >
      {children}
    </Tag>
  );
}
'''
    REVEAL.write_text(code, encoding="utf-8")

def patch_globals():
    backup(GLOBAL)
    css = GLOBAL.read_text(encoding="utf-8") if GLOBAL.exists() else ""

    start = "/* === ALIGNA VISUAL TUNING (auto) === */"
    end = "/* === /ALIGNA VISUAL TUNING (auto) === */"

    block = f"""{start}
:root {{
  --container: 1200px;
}}

/* container шире (как у Aligna nav-container max-width: 1200px) */
.container {{
  max-width: var(--container) !important;
  padding-left: 15px !important;
  padding-right: 15px !important;
}}

/* NAV — чуть левее, бренд+меню слева, CTA справа */
.nav {{
  position: fixed;
  inset: 0% 0% auto;
  z-index: 999;
  padding: 16px 0;
  background: rgba(0,0,0,.06);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255,255,255,.08);
}}
.navInner {{
  justify-content: flex-start !important;
  gap: 28px;
}}
@media (min-width: 992px) {{
  .brand {{ margin-right: 110px; }}
}}
.navLinks a {{
  letter-spacing: .7px;
  text-transform: uppercase;
  font-size: 14px;
  font-weight: 500;
  padding: 10px 14px;
  border-radius: 50px;
}}
.navCtas {{ margin-left: auto; }}

/* Reveal — как у Aligna: translateY(40px) + opacity, БЕЗ blur */
.reveal {{
  opacity: 0;
  transform: translate3d(0, 40px, 0);
  transition:
    transform .9s cubic-bezier(.2,.8,.2,1),
    opacity .9s cubic-bezier(.2,.8,.2,1);
  transition-delay: var(--reveal-delay, 0ms);
  will-change: transform, opacity;
}}
.reveal.is-in {{
  opacity: 1;
  transform: translate3d(0,0,0);
}}
@media (prefers-reduced-motion: reduce) {{
  .reveal, .reveal.is-in {{
    transition: none !important;
    transform: none !important;
    opacity: 1 !important;
  }}
}}

/* HERO (Aligna-like geometry) */
.heroA {{
  position: relative;
  overflow: hidden;
}}
.heroA_bg {{
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(900px 500px at 12% 18%, rgba(255, 235, 200, .20), transparent 60%),
    radial-gradient(700px 500px at 72% 22%, rgba(255, 200, 215, .14), transparent 65%),
    linear-gradient(to bottom, rgba(0,0,0,.05), rgba(0,0,0,.18));
}}
.heroA_container {{
  position: relative;
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 15px;
}}
.heroA_grid {{
  display: flex;
  position: relative;
  min-height: clamp(560px, 78vh, 760px);
}}
.heroA_text {{
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
  max-width: 580px;
  padding-top: 200px;
  padding-bottom: 80px;
}}
.heroA_kicker {{
  letter-spacing: .48px;
  text-transform: uppercase;
  font-weight: 600;
  font-size: 12px;
  opacity: .9;
}}
.heroA_title {{
  font-size: clamp(46px, 5vw, 78px);
  line-height: 1.02;
  letter-spacing: -0.02em;
}}
.heroA_lead {{
  font-size: 20px;
  line-height: 1.6;
  opacity: .86;
  max-width: 810px;
}}
.heroA_actions {{
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 6px;
}}

/* Самое важное: фото уходит вправо, НЕ круг */
.heroA_imageWrap {{
  z-index: 1;
  border-bottom-left-radius: 600px;
  width: clamp(380px, 42vw, 850px);
  height: 100%;
  position: absolute;
  inset: 0% 0% 0% auto;
  overflow: hidden;
}}
.heroA_image {{
  object-fit: cover;
  object-position: 70% 50%;
  width: 100%;
  max-width: none;
  height: 110%;
}}

/* Mobile — как у Aligna: картинка становится блоком ниже, с border-top-left-radius */
@media (max-width: 991px) {{
  .heroA_grid {{
    flex-direction: column;
    min-height: auto;
  }}
  .heroA_text {{
    max-width: none;
    padding-top: 130px;
    padding-bottom: 60px;
  }}
  .heroA_imageWrap {{
    border-top-left-radius: 600px;
    border-bottom-left-radius: 0;
    width: 100%;
    max-width: none;
    height: 550px;
    position: relative;
    left: auto;
    right: -15px;
    inset: auto;
  }}
  .heroA_image {{
    height: 120%;
  }}
}}
@media (min-width: 1200px) {{
  .heroA_image {{ object-position: 100% 50%; }}
}}
{end}
"""

    # remove old block if exists
    if start in css and end in css:
        css = re.sub(re.escape(start) + r"[\\s\\S]*?" + re.escape(end), block, css)
    else:
        css = css.rstrip() + "\n\n" + block + "\n"

    GLOBAL.write_text(css, encoding="utf-8")

def patch_page_hero():
    backup(PAGE)
    s = PAGE.read_text(encoding="utf-8")

    # remove unused HeroAligna import if exists
    s = re.sub(r'\\nimport\\s+HeroAligna\\s+from\\s+"@/components/HeroAligna";\\s*\\n', "\\n", s)

    # find hero section
    idx = s.find('<section className="heroA"')
    if idx == -1:
        raise SystemExit('Не нашёл <section className="heroA" ...> в src/app/page.tsx')

    end = s.find("</section>", idx)
    if end == -1:
        raise SystemExit("Не нашёл закрывающий </section> для heroA")

    hero = '''<section className="heroA" id="top">
  <div className="heroA_bg" aria-hidden="true" />
  <div className="heroA_container">
    <div className="heroA_grid">
      <div className="heroA_text">
        <Reveal as="div" className="heroA_kicker" delay={0}>
          Грудь без пластики
        </Reveal>

        <Reveal as="h1" className="heroA_title" delay={80}>
          Естественная работа
          <br />
          с формой и состоянием груди — <em>без операций</em>
        </Reveal>

        <Reveal as="p" className="heroA_lead" delay={140}>
          Комплексный бережный подход к телу и привычкам: осанка, телесные практики и поддержка в вашем темпе.
        </Reveal>

        <Reveal as="div" className="heroA_actions" delay={200}>
          <a className="btn btnPrimary" href="#tariff">Купить курс</a>
          <a className="btn btnGhost" href="#how">Как это работает</a>
        </Reveal>
      </div>
    </div>
  </div>

  <div className="heroA_imageWrap" aria-hidden="true">
    <Image
      src="/media/hero.png"
      alt="CherryBody"
      fill
      priority
      sizes="(max-width: 991px) 100vw, (max-width: 1400px) 45vw, 850px"
      className="heroA_image"
    />
  </div>
</section>'''

    s = s[:idx] + hero + s[end + len("</section>"):]
    PAGE.write_text(s, encoding="utf-8")

def main():
    for p in [PAGE, GLOBAL]:
        if not p.exists():
            raise SystemExit(f"Не найден файл: {p}")
    write_reveal()
    patch_globals()
    patch_page_hero()
    print("OK: Phase1 applied (Reveal + HeroA geometry + container/nav tuning).")

if __name__ == "__main__":
    main()
