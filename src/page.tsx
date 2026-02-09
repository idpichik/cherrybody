import Image from "next/image";
import Reveal from "@/components/Reveal";
import SplitCta from "@/components/SplitCta";

export default function Page() {
  const how = [
    { t: "Запрос", d: "Уточняем вашу цель и текущую ситуацию — без давления и «магических обещаний»." },
    { t: "Практики", d: "Телесная работа, осанка, мягкие упражнения — в комфортном темпе." },
    { t: "Привычки", d: "Закрепляем результат в ритме вашей жизни: простые шаги и поддержка." },
  ];

  const results = [
    { t: "Внешний вид", d: "Больше «собранности» и гармонии пропорций, мягкая эстетика тела." },
    { t: "Осанка", d: "Тело держится иначе: раскрываются плечи, меняется силуэт." },
    { t: "Самочувствие", d: "Больше уверенности, спокойствия и связи с телом — без насилия над собой." },
  ];

  const faq = [
    { q: "Это точно без операций и «жёстких» методов?", a: "Да. Подход бережный: осанка, практика, привычки. Система вместо обещаний." },
    { q: "Сколько длится курс?", a: "База — 8 недель. Дальше подставим точные детали из ваших материалов." },
    { q: "Если мне не всё понятно — можно сначала оставить заявку?", a: "Да. Можно купить сразу или оставить заявку — поможем разобраться." },
  ];

  return (
    <div>
      <header className="nav">
        <div className="container containerWide navInner">
          <a className="brand" href="#top">
            <span className="brandMark" aria-hidden="true" />
            CherryBody
          </a>

          <nav className="navLinks" aria-label="Навигация">
            <a href="#how">Как это работает</a>
            <a href="#result">Что вы получите</a>
            <a href="#tariff">Тариф</a>
            <a href="#faq">FAQ</a>
          </nav>

          <div className="navCtas">
            <a className="btn btnGhost" href="#lead">Оставить заявку</a>
            <a className="btn btnPrimary" href="#tariff">Купить</a>
          </div>
        </div>
      </header>

      <main id="top">

{/* HERO (Aligna-like) */}
{/* HERO (Aligna-like) */}
<section className="heroA heroA--aligna" id="top">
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
</section>

<Reveal as="section" id="how" className="section" delay={80}>
          <div className="container">
            <div className="sectionHead">
              <h2 className="h2">Как это работает</h2>
              <div className="sectionSub">Выясняем цель → даём практики → закрепляем привычками. Понятно, спокойно, структурно.</div>
            </div>

            <div className="panel">
              <div className="grid3">
                {how.map((x) => (
                  <div key={x.t} className="card">
                    <div className="iconDot" aria-hidden="true" />
                    <h3 className="cardTitle">{x.t}</h3>
                    <p className="cardText">{x.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* RESULTS */}
        <Reveal as="section" id="result" className="section" delay={110}>
          <div className="container">
            <div className="sectionHead">
              <h2 className="h2">Что вы получите</h2>
              <div className="sectionSub">Лёгкость, доверие, эстетика и конкретика — без «перегруза».</div>
            </div>

            <div className="grid3">
              {results.map((x) => (
                <div key={x.t} className="card">
                  <div className="iconDot" aria-hidden="true" />
                  <h3 className="cardTitle">{x.t}</h3>
                  <p className="cardText">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* QUOTE + PRICE */}
        <Reveal as="section" className="section" delay={140}>
          <div className="container">
            <div className="quoteGrid panel">
              <div>
                <p className="quote">
                  “Премиальность — это когда всё ощущается спокойно и дорого: шрифт, воздух, логика и один понятный следующий шаг.”
                </p>
                <div className="quoteHint">
                  Следующий шаг у нас — либо покупка, либо заявка. Это и есть правильная продающая логика.
                </div>
              </div>

              <div className="priceBox">
                <p className="priceBig">35&nbsp;000&nbsp;₽</p>
                <p className="priceMeta">Тариф: <b>«Путь к роскошной груди»</b></p>
                <p className="priceMeta">Один тариф. Можно купить сразу или сначала оставить заявку.</p>
                <div className="priceActions">
                  <a className="btn btnPrimary" href="#tariff">Купить</a>
                  <a className="btn btnGhost" href="#lead">Оставить заявку</a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* MARQUEE */}
        <Reveal as="div" className="marquee" aria-hidden="true" delay={120}>
          <div className="marqueeInner">
            <span className="marqueeItem">Естественная форма</span><span className="star" />
            <span className="marqueeItem">Осанка и телесность</span><span className="star" />
            <span className="marqueeItem">Мягкий подход</span><span className="star" />
            <span className="marqueeItem">Естественная форма</span><span className="star" />
            <span className="marqueeItem">Осанка и телесность</span><span className="star" />
            <span className="marqueeItem">Мягкий подход</span><span className="star" />
          </div>
        </Reveal>

        {/* ATMOSPHERE */}
        <Reveal as="section" className="section" delay={140}>
          <div className="container">
            <div className="sectionHead">
              <h2 className="h2">Атмосфера</h2>
              <div className="sectionSub">Пока используем одну фотографию, позже подставим реальные кадры/видео.</div>
            </div>
          </div>

          <div className="bleed">
            <div className="galleryWide">
              <div className="galleryGrid">
                {[
                  { pos: "50% 20%" },
                  { pos: "60% 35%" },
                  { pos: "45% 55%" },
                ].map((x, i) => (
                  <Reveal key={i} as="div" className="frame" delay={i * 90}>
                    <Image
                      src="/media/hero.png"
                      alt="Фото"
                      fill
                      sizes="(max-width: 980px) 92vw, 30vw"
                      style={{ objectFit: "cover", objectPosition: x.pos }}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* NEW: Aligna-style split dark block */}
        <Reveal as="section" className="section" delay={160}>
          <SplitCta />
        </Reveal>

        {/* REVIEWS */}
        <Reveal as="section" id="reviews" className="section" delay={170}>
          <div className="container">
            <div className="sectionHead">
              <h2 className="h2">Отзывы</h2>
              <div className="sectionSub">Здесь позже подставим реальные отзывы. Сейчас — форма и ритм секции.</div>
            </div>

            <div className="noteGrid">
              {[
                { t: "Стало легче держать осанку, и ощущение тела — совсем другое.", n: "Алина", r: "28 лет" },
                { t: "Очень мягко. Без надрыва — но эффект заметный.", n: "Мария", r: "31 год" },
                { t: "Появилось больше уверенности и «собранности» в силуэте.", n: "Екатерина", r: "26 лет" },
              ].map((x, i) => (
                <Reveal key={x.n} as="div" className="note" delay={i * 90}>
                  <p className="noteText">“{x.t}”</p>
                  <div className="noteMeta">{x.n}</div>
                  <div className="noteRole">{x.r}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        {/* TARIFF */}
        <Reveal as="section" id="tariff" className="section" delay={160}>
          <div className="container">
            <div className="sectionHead">
              <h2 className="h2">Тариф</h2>
              <div className="sectionSub">Дальше сюда просто подставим твои готовые тексты/описания/что входит.</div>
            </div>

            <div className="panel">
              <div className="grid3">
                <div className="card">
                  <div className="iconDot" aria-hidden="true" />
                  <h3 className="cardTitle">Путь к роскошной груди</h3>
                  <p className="cardText">8 недель. Доступ к материалам на сайте. Практики + привычки + структура.</p>
                </div>

                <div className="card">
                  <div className="iconDot" aria-hidden="true" />
                  <h3 className="cardTitle">Стоимость</h3>
                  <p className="cardText">
                    <b style={{ fontSize: 20 }}>35&nbsp;000&nbsp;₽</b><br />
                    Можно оплатить сразу. Если есть вопросы — оставь заявку.
                  </p>
                </div>

                <div className="card">
                  <div className="iconDot" aria-hidden="true" />
                  <h3 className="cardTitle">Следующий шаг</h3>
                  <div style={{ display: "grid", gap: 10, marginTop: 10 }}>
                    <a className="btn btnPrimary" href="#lead" style={{ width: "100%" }}>Оставить заявку</a>
                    <a className="btn btnGhost" href="#lead" style={{ width: "100%" }}>Купить (пока заглушка)</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* FAQ */}
        <Reveal as="section" id="faq" className="section" delay={130}>
          <div className="container">
            <div className="sectionHead">
              <h2 className="h2">FAQ</h2>
              <div className="sectionSub">Коротко и по делу — как у “дорогих” лендингов.</div>
            </div>

            <div className="faq">
              {faq.map((x) => (
                <details key={x.q}>
                  <summary>{x.q}</summary>
                  <p>{x.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Reveal>

        {/* LEAD */}
        <Reveal as="section" id="lead" className="section" delay={120}>
          <div className="container">
            <div className="panel">
              <div className="sectionHead">
                <h2 className="h2">Оставить заявку</h2>
                <div className="sectionSub">Пока визуальная форма (без отправки). Подключим позже Telegram/почту/CRM.</div>
              </div>

              <div className="grid3">
                <div className="card">
                  <h3 className="fieldTitle">Имя</h3>
                  <input className="input" placeholder="Ваше имя" />
                </div>

                <div className="card">
                  <h3 className="fieldTitle">Контакт</h3>
                  <input className="input" placeholder="Telegram / WhatsApp / Email" />
                </div>

                <div className="card">
                  <h3 className="fieldTitle">Отправить</h3>
                  <button className="btn btnPrimary" style={{ width: "100%" }}>Отправить заявку (заглушка)</button>
                  <div style={{ color: "rgba(25,19,17,.55)", fontSize: 12, marginTop: 10, lineHeight: 1.5 }}>
                    Реальную отправку добавим на следующем шаге.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </main>

      <footer className="footerDark">
        <div className="container">
          <div className="footerDarkTop">
            <div className="footerDarkLogo">CherryBody</div>
            <nav className="footerDarkNav" aria-label="Footer">
              <a href="#how">Как это работает</a>
              <a href="#result">Что вы получите</a>
              <a href="#tariff">Тариф</a>
              <a href="#faq">FAQ</a>
              <a href="#lead">Заявка</a>
            </nav>
          </div>

          <div className="footerDarkMeta">
            <div>© CherryBody</div>
            <div>Грудь без пластики • мягкий подход</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
