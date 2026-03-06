import Image from "next/image";
import Reveal from "@/components/Reveal";
import SplitCta from "@/components/SplitCta";

import HeroAlignaExact from "@/components/HeroAlignaExact";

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
      <main>

        {/* HERO (Aligna-like) */}
        <HeroAlignaExact />

        <Reveal as="section" className="featuresStrip" delay={60}>
          <div className="featuresStripInner">
            {[
              {
                icon: "🫶",
                title: "CORE TRAINING",
                text: "With certified instructors and a passion for holistic wellness.",
              },
              {
                icon: "🥗",
                title: "NUTRITION GUIDANCE",
                text: "Receive personalized dietary advice tailored to your unique health goals.",
              },
              {
                icon: "🎯",
                title: "WEIGHT BALANCE",
                text: "Achieve optimal weight balance through personalized fitness plans.",
              },
              {
                icon: "🏋️",
                title: "POSTURE CORRECTION",
                text: "Enhance your well-being with exercises designed to improve your posture.",
              },
            ].map((item) => (
              <article key={item.title} className="featureCard">
                <div className="featureIcon" aria-hidden="true">
                  {item.icon}
                </div>
                <h3 className="featureTitle">{item.title}</h3>
                <p className="featureText">{item.text}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="philosophyBlock" delay={70}>
          <div className="philosophyInner">
            <div className="philosophyVisual" aria-hidden="true">
              <Image
                src="/media/about.png"
                alt=""
                fill
                sizes="(max-width: 980px) 100vw, 420px"
                className="philosophyImage"
              />
            </div>

            <div className="philosophyContent">
              <p className="philosophyKicker">НАША ФИЛОСОФИЯ</p>

              <h2 className="philosophyTitle">
                «Нам доверяют более
                <span className="philosophyInlineGroup">
                  <span className="miniAvatars" aria-hidden="true">
                    <span className="miniAvatar miniAvatarA" />
                    <span className="miniAvatar miniAvatarB" />
                    <span className="miniAvatar miniAvatarC" />
                  </span>
                  <span className="philosophyAccent">30 000</span>
                </span>
                женщин». <span className="miniPill" aria-hidden="true" /> Алинья дарит осознанные движения и силу каждому.
              </h2>

              <a className="philosophyLink" href="#trainers">
                НАЙДИТЕ СВОЕГО ТРЕНЕРА <span aria-hidden="true">⟶</span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="marqueeCta" delay={75}>
          <div className="marqueeCtaInner">
            <div className="marqueeCtaTrack" aria-hidden="true">
              <div className="marqueeCtaRow">
                <span>СВОЕ ТЕЛО</span>
                <span className="marqueeCtaStar">✦</span>
                <span>ВЫРОВНЯЙТЕ СПИНУ</span>
                <span className="marqueeCtaStar">✦</span>
                <span>СВОЕ ТЕЛО</span>
                <span className="marqueeCtaStar">✦</span>
                <span>ВЫРОВНЯЙТЕ СПИНУ</span>
                <span className="marqueeCtaStar">✦</span>
              </div>
              <div className="marqueeCtaRow">
                <span>СВОЕ ТЕЛО</span>
                <span className="marqueeCtaStar">✦</span>
                <span>ВЫРОВНЯЙТЕ СПИНУ</span>
                <span className="marqueeCtaStar">✦</span>
                <span>СВОЕ ТЕЛО</span>
                <span className="marqueeCtaStar">✦</span>
                <span>ВЫРОВНЯЙТЕ СПИНУ</span>
                <span className="marqueeCtaStar">✦</span>
              </div>
            </div>

            <p className="marqueeCtaText">
              В Aligna мы верим в искусство осознанного движения. Наша студия предлагает спокойное пространство, где
              тело и разум приходят в гармонию благодаря изящной, целенаправленной практике.
            </p>

            <a className="marqueeCtaButton" href="#classes">
              ПРОСМОТРЕТЬ ВСЕ ЗАНЯТИЯ
              <span className="marqueeCtaButtonIcon" aria-hidden="true">
                ✦
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal as="section" className="classesShowcase" delay={78}>
          <div className="classesShowcaseInner">
            {[
              {
                meta: "Partner Pilates / Mobility",
                title: "STRENGTH & TONING",
                img: "/media/about.png",
                pos: "45% 38%",
              },
              {
                meta: "Group Classes / Relaxation",
                title: "RELAXATION & RECOVERY",
                img: "/media/hero.png",
                pos: "50% 60%",
              },
              {
                meta: "Group Classes / Mobility",
                title: "STRETCHING & MOBILITY",
                img: "/media/hero.png",
                pos: "62% 40%",
              },
            ].map((item) => (
              <article key={item.title} className="classCard">
                <div className="classCardMedia">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="(max-width: 980px) 100vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: item.pos }}
                  />
                </div>

                <div className="classCardMeta">{item.meta}</div>

                <div className="classCardFooter">
                  <h3 className="classCardTitle">{item.title}</h3>
                  <a className="classCardArrow" href="#classes" aria-label={`Open ${item.title}`}>
                    <span aria-hidden="true">⟶</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="promoLead" delay={79}>
          <div className="promoLeadInner">
            <div className="promoLeadMedia" aria-hidden="true">
              <Image
                src="/media/about.png"
                alt=""
                fill
                sizes="(max-width: 980px) 100vw, 40vw"
                className="promoLeadImg"
              />
            </div>

            <div className="promoLeadFormWrap">
              <p className="promoLeadKicker">READY TO MOVE AND FEEL BETTER?</p>

              <h2 className="promoLeadTitle">
                Discover the Joy of Movement and Get <span>20% Off</span> to Begin
              </h2>

              <p className="promoLeadText">
                At Aligna, we believe in the art of mindful movement. Our studio offers a serene space where body and
                mind come into harmony through graceful, intentional practice.
              </p>

              <form className="promoLeadForm" action="#" method="post">
                <label className="srOnly" htmlFor="leadName">Your name</label>
                <input id="leadName" name="name" type="text" placeholder="YOUR NAME" className="promoInput" />

                <label className="srOnly" htmlFor="leadEmail">Your email</label>
                <input id="leadEmail" name="email" type="email" placeholder="YOUR EMAIL" className="promoInput" />

                <label className="srOnly" htmlFor="leadClass">Choose your class</label>
                <select id="leadClass" name="class" className="promoSelect" defaultValue="">
                  <option value="" disabled>
                    CHOOSE YOUR CLASS
                  </option>
                  <option value="toning">Strength & Toning</option>
                  <option value="recovery">Relaxation & Recovery</option>
                  <option value="mobility">Stretching & Mobility</option>
                </select>

                <button type="submit" className="promoSubmit">BOOK FIRST CLASS</button>
              </form>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="pricingShowcase" delay={79}>
          <div className="pricingWrap">
            <div className="pricingLeft">
              <p className="pricingKicker">SIMPLE PLANS FOR EVERY LIFESTYLE</p>
              <h2 className="pricingTitle">Choose a Plan That Supports Your Journey to Strength and Wellness</h2>

              <div className="pricingGrid">
                {[
                  { name: "STARTER PLAN", desc: "(Perfect for beginners exploring Pilates basics)", inc: "Includes: 4 classes", price: "$49" },
                  { name: "CORE PLAN", desc: "(Ideal for weekly sessions with flexibility)", inc: "Includes: 8 classes", price: "$99", popular: true },
                  { name: "UNLIMITED PLAN", desc: "(Best for committed clients who train often)", inc: "Includes: 20+ classes", price: "$129" },
                  { name: "PRIVATE PLAN", desc: "(One-on-one coaching tailored to your needs)", inc: "Includes: 4 private sessions", price: "$199" },
                ].map((plan) => (
                  <article key={plan.name} className="pricingCard">
                    {plan.popular ? <div className="pricingPopular">MOST POPULAR</div> : null}
                    <h3 className="pricingCardTitle">{plan.name}</h3>
                    <p className="pricingDesc">{plan.desc}</p>
                    <p className="pricingInc">{plan.inc}</p>
                    <p className="pricingPrice">{plan.price}</p>
                    <a className="pricingBuy" href="#lead">
                      PURCHASE NOW <span aria-hidden="true">⟶</span>
                    </a>
                  </article>
                ))}
              </div>
            </div>

            <aside className="pricingRight">
              <a className="pricingPackagesBtn" href="#tariff">
                VIEW ALL PACKAGES
                <span aria-hidden="true">✦</span>
              </a>

              <div className="pricingVisualMain">
                <Image
                  src="/media/about.png"
                  alt="Instructor"
                  fill
                  sizes="(max-width: 980px) 100vw, 28vw"
                  style={{ objectFit: "cover", objectPosition: "50% 35%" }}
                />
              </div>

              <div className="pricingVisualSmall">
                <Image
                  src="/media/hero.png"
                  alt="Class"
                  fill
                  sizes="(max-width: 980px) 60vw, 14vw"
                  style={{ objectFit: "cover", objectPosition: "52% 62%" }}
                />
              </div>
            </aside>
          </div>
        </Reveal>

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
