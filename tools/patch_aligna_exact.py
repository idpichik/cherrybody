from pathlib import Path
import re
from datetime import datetime
import shutil

ROOT = Path(__file__).resolve().parents[1]
CSS = ROOT / "src" / "app" / "globals.css"

if not CSS.exists():
    raise SystemExit("Не найден src/app/globals.css")

ts = datetime.now().strftime("%Y%m%d-%H%M%S")
bak = CSS.with_suffix(CSS.suffix + f".bak_exact_{ts}")
shutil.copy2(CSS, bak)

css = CSS.read_text(encoding="utf-8", errors="ignore")

START = "/* === ALIGNA EXACT HERO/NAV/BTNS START === */"
END   = "/* === ALIGNA EXACT HERO/NAV/BTNS END === */"

block = r'''
/* === ALIGNA EXACT HERO/NAV/BTNS START === */
/* берем метрики/брейкпоинты из Aligna (Webflow) и подгоняем наш hero 1:1 */

:root{
  --a-primary: #3e4939;
  --a-hover: #547f69;
}

/* контейнер как у .nav-container (max-width:1200, padding:15) */
.container{
  max-width: 1200px !important;
  padding-left: 15px !important;
  padding-right: 15px !important;
}

/* NAV: проще и ближе к Aligna */
.nav{
  background: transparent !important;
  border-bottom: none !important;
  backdrop-filter: none !important;
  padding: 16px 0 !important;
}
.navInner{
  justify-content: flex-start !important;
  gap: 0 !important;
}
.brand{
  margin-right: 18px !important;
}
.navLinks{
  display: flex;
  align-items: center;
}
.navLinks a{
  color: var(--a-primary);
  letter-spacing: .7px;
  text-transform: uppercase;
  padding: 10px 14px;
  font-size: 14px;
  font-weight: 500;
  border-radius: 50px;
  position: relative;
}
/* линия как у nav-link-line (0% -> 100%) */
.navLinks a::after{
  content:"";
  position:absolute;
  left:14px;
  right:14px;
  bottom:6px;
  height:1px;
  background: var(--a-primary);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform .3s ease;
  opacity: .9;
}
.navLinks a:hover::after{ transform: scaleX(1); }

.navCtas{
  margin-left: auto !important;
  display: flex;
  gap: 20px;
  align-items: center;
}

/* BUTTONS: как primary-button / icon-button */
.btn{
  box-shadow: none !important;
  transform: none !important;
  height: auto !important;
  min-height: 45px;
  border-radius: 50px;
  font-weight: 500 !important;
  font-size: 14px;
  letter-spacing: .7px;
  text-transform: uppercase;
  transition: background-color .2s ease, color .2s ease, opacity .2s ease;
}
.btn:hover{
  transform: none !important;
  box-shadow: none !important;
}

/* primary-button: padding 2/2/2/24 + круг 41x41 справа */
.btnPrimary{
  background: var(--a-primary) !important;
  color: #fff !important;
  border: none !important;
  padding: 2px 2px 2px 24px !important;
  gap: 12px !important;
}
.btnPrimary:hover{
  background: var(--a-hover) !important;
}
.btnPrimary::after{
  content:"";
  width: 41px;
  height: 41px;
  border-radius: 41px;
  background: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  background-repeat: no-repeat;
  background-position: center;
  background-size: 16px 16px;
  /* простая “звезда” как у Aligna */
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24'%3E%3Cpath fill='%233e4939' d='M12 2l2.9 6.6L22 9.3l-5 4.7L18.3 21 12 17.6 5.7 21 7 14 2 9.3l7.1-0.7L12 2z'/%3E%3C/svg%3E");
}

/* icon-button: текст + стрелка */
.btnGhost{
  background: transparent !important;
  border: none !important;
  padding: 0 !important;
  min-height: auto !important;
  color: var(--a-primary) !important;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.btnGhost::after{
  content:"";
  width: 18px;
  height: 18px;
  display: inline-block;
  background-repeat:no-repeat;
  background-position:center;
  background-size: 18px 18px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24'%3E%3Cpath fill='%233e4939' d='M12 16.5 5.5 10l1.4-1.4L12 13.7l5.1-5.1L18.5 10z'/%3E%3C/svg%3E");
}

/* HERO LEFT: как .home-1-banner-left-wrapper */
.heroA_left{
  max-width: 580px !important;
  padding-top: 200px !important;
  padding-bottom: 80px !important;
}
@media (min-width: 1280px){
  .heroA_left{
    max-width: 620px !important;
    padding-top: 180px !important;
    padding-bottom: 130px !important;
  }
}
@media (min-width: 1440px){
  .heroA_left{ max-width: 700px !important; }
}
@media (min-width: 1920px){
  .heroA_left{
    max-width: 865px !important;
    padding-top: 256px !important;
  }
}

/* HERO TITLE: как .home-1-h1 */
.heroA_title{
  font-size: 72px !important;
  line-height: 1.02 !important;
  letter-spacing: -0.03em !important;
}
@media (min-width: 1280px){ .heroA_title{ font-size: 80px !important; } }
@media (min-width: 1440px){ .heroA_title{ font-size: 96px !important; } }
@media (min-width: 1920px){ .heroA_title{ font-size: 120px !important; } }
@media (max-width: 991px){ .heroA_title{ font-size: 56px !important; } }
@media (max-width: 479px){ .heroA_title{ font-size: 46px !important; } }

/* HERO LEAD: как .home-1-banner-paragraph (20px) */
.heroA_lead{
  font-size: 20px !important;
  line-height: 1.6 !important;
}

/* HERO IMAGE WRAP: как .home-1-banner-image-wrap */
.heroA_imageWrap{
  z-index: 1;
  border-bottom-left-radius: 600px !important;
  width: 380px !important;
  height: 100% !important;
  position: absolute !important;
  inset: 0% 0% 0% auto !important;
  overflow: hidden !important;
  right: 0 !important;
}
/* брейкпоинты ширины/радиуса как в Aligna */
@media (min-width: 1280px){
  .heroA_imageWrap{
    border-bottom-left-radius: 500px !important;
    width: 450px !important;
  }
}
@media (min-width: 1440px){
  .heroA_imageWrap{ width: 600px !important; }
}
@media (min-width: 1920px){
  .heroA_imageWrap{
    width: 850px !important;
    border-bottom-left-radius: 600px !important;
  }
}

/* картинка: как .banner-image (object-position меняется по брейкпоинтам) */
.heroA_img{
  object-fit: cover;
  object-position: 70% 50%;
  width: 100%;
  height: 100%;
  display:block;
}
@media (min-width: 1280px){ .heroA_img{ object-position: 50% 50%; } }
@media (min-width: 1440px){ .heroA_img{ object-position: 85% 50%; } }
@media (min-width: 1920px){ .heroA_img{ object-position: 100% 50%; } }

/* mobile/tablet wrap: как max-width 991 в Aligna */
@media (max-width: 991px){
  .heroA_banner{ flex-flow: column; max-width: 100%; }
  .heroA_imageWrap{
    border-top-left-radius: 600px !important;
    border-bottom-left-radius: 0 !important;
    width: 100% !important;
    max-width: none !important;
    height: 550px !important;
    position: relative !important;
    left: auto !important;
    right: -15px !important;
    inset: auto !important;
  }
}

/* === ALIGNA EXACT HERO/NAV/BTNS END === */
'''.strip("\n")

if START in css and END in css:
    css = re.sub(re.escape(START) + r'[\s\S]*?' + re.escape(END), block, css)
else:
    css = css.rstrip() + "\n\n" + block + "\n"

CSS.write_text(css, encoding="utf-8")
print("OK: Applied exact Aligna metrics for hero/nav/buttons. Backup:", bak.name)
