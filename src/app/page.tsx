import Image from "next/image";
import Reveal from "@/components/Reveal";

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

  return (
    <div>
      <main>

{/* HERO (Aligna-like) */}
{/* HERO (Aligna-like) */}
<HeroAlignaExact />
<Reveal as="section" className="featuresStrip" delay={60}>
          <div className="featuresStripInner">
            {[
              {
                icon: "🫶",
                title: "БЕЗ ХИРУРГИИ",
                text: "Бережный подход к восстановлению формы груди без операций и жёсткого вмешательства.",
              },
              {
                icon: "🥗",
                title: "РАБОТА С ОСАНКОЙ",
                text: "Через осанку, положение корпуса и телесные привычки улучшаем силуэт и подачу тела.",
              },
              {
                icon: "🎯",
                title: "МЯГКИЕ ПРАКТИКИ",
                text: "Простые и понятные упражнения, которые можно встроить в обычный ритм жизни.",
              },
              {
                icon: "🏋️",
                title: "ЕСТЕСТВЕННЫЙ РЕЗУЛЬТАТ",
                text: "Больше уверенности, женственности и красивой формы естественным путём.",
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
                src="/media/philosophy-soft.png"
                alt=""
                fill
                sizes="(max-width: 980px) 100vw, 420px"
                className="philosophyImage"
              />
            </div>

                        <div className="philosophyContent">
              <p className="philosophyKicker">НАША ФИЛОСОФИЯ</p>

              <h2 className="philosophyTitle">
                «Красота и форма груди начинаются с бережной работы с телом».
              </h2>

              <p className="sectionSub" style={{ marginTop: "20px", maxWidth: "52ch" }}>
                CherryBody помогает мягко восстановить силуэт, осанку и женственность естественным путём — без
                хирургического вмешательства.
              </p>

              <a className="philosophyLink" href="#how">
                УЗНАТЬ О МЕТОДЕ <span aria-hidden="true">⟶</span>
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
              Мягкая телесная работа, осанка и регулярные практики помогают восстановить форму груди естественным путём — бережно, спокойно и без хирургического вмешательства.
            </p>

            <a className="marqueeCtaButton" href="#how">
              УЗНАТЬ О ПРОГРАММЕ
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
                meta: "Бережная практика / осанка",
                title: "ОСАНКА И СИЛУЭТ",
                img: "/media/class-posture-silhouette.png",
                pos: "50% 42%",
              },
              {
                meta: "Мягкое восстановление / тело",
                title: "ФОРМА И ЖЕНСТВЕННОСТЬ",
                img: "/media/class-form-femininity.png",
                pos: "50% 38%",
              },
              {
                meta: "Регулярные занятия / результат",
                title: "ТОНУС И УВЕРЕННОСТЬ",
                img: "/media/class-tone-confidence.png",
                pos: "50% 35%",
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
              <p className="promoLeadKicker">ГОТОВЫ НАЧАТЬ ПУТЬ К ЕСТЕСТВЕННОЙ ФОРМЕ?</p>

              <h2 className="promoLeadTitle">
                Оставьте заявку и узнайте, <span>с чего начать</span> восстановление формы груди
              </h2>

              <p className="promoLeadText">
                Мы расскажем, как проходит программа, кому она подходит и какой путь даст лучший результат именно для вас.
              </p>

              <form className="promoLeadForm" action="#" method="post">
                <label className="srOnly" htmlFor="leadName">Your name</label>
                <input id="leadName" name="name" type="text" placeholder="ВАШЕ ИМЯ" className="promoInput" />

                <label className="srOnly" htmlFor="leadEmail">Your email</label>
                <input id="leadEmail" name="email" type="email" placeholder="ВАШ TELEGRAM ИЛИ EMAIL" className="promoInput" />

                <label className="srOnly" htmlFor="leadClass">Choose your class</label>
                <select id="leadClass" name="class" className="promoSelect" defaultValue="">
                  <option value="" disabled>
                    ЧТО ВАС ИНТЕРЕСУЕТ
                  </option>
                  <option value="toning">Восстановление формы груди</option>
                  <option value="recovery">Осанка и силуэт</option>
                  <option value="mobility">Хочу узнать о программе</option>
                </select>

                <button type="submit" className="promoSubmit">ОСТАВИТЬ ЗАЯВКУ</button>
              </form>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="pricingShowcase" delay={79}>
          <div className="pricingWrap">
            <div className="pricingLeft">
              <p className="pricingKicker">ТАРИФЫ И ФОРМАТЫ СОПРОВОЖДЕНИЯ</p>
              <h2 className="pricingTitle">Выберите формат работы, который подходит под вашу цель, темп и уровень поддержки</h2>

              <div className="pricingGrid">
                {[
                  { name: "СТАРТОВЫЙ ТАРИФ", desc: "(Интенсив «От цели к результату» на 21 день для быстрого старта)", inc: "Включает: 21 день практики", price: "10 000 ₽" },
                  { name: "CHERRYSYSTEM PRO", desc: "(Программа сопровождения на 2 месяца: всё включено)", inc: "Включает: 2 месяца сопровождения", price: "120 000 ₽", popular: true },
                  { name: "CHERRYSYSTEM", desc: "(Самостоятельная работа: полный курс без сопровождения)", inc: "Включает: полный курс без сопровождения", price: "45 000 ₽" },
                  { name: "СОПРОВОЖДЕНИЕ 6 МЕСЯЦЕВ", desc: "(Глубокая персональная работа для устойчивого результата)", inc: "Включает: 6 месяцев сопровождения", price: "250 000 ₽" },
                ].map((plan) => (
                  <article key={plan.name} className="pricingCard">
                    {plan.popular ? <div className="pricingPopular">ОСНОВНОЙ ТАРИФ</div> : null}
                    <h3 className="pricingCardTitle">{plan.name}</h3>
                    <p className="pricingDesc">{plan.desc}</p>
                    <p className="pricingInc">{plan.inc}</p>
                    <p className="pricingPrice">{plan.price}</p>
                    <a className="pricingBuy" href="#lead">
                      ВЫБРАТЬ ТАРИФ <span aria-hidden="true">⟶</span>
                    </a>
                  </article>
                ))}
              </div>
            </div>

            <aside className="pricingRight">
              <a className="pricingPackagesBtn" href="#tariff">
                ПОДРОБНЕЕ О ТАРИФАХ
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

            </aside>
          </div>
        </Reveal>

      {/* FOOTER */}
        <Reveal as="footer" className="brandFooter" delay={90}>
          <div className="brandFooterInner">
            <div className="brandFooterVisual">
              <Image
                src="/media/footer.jpg"
                alt="CherryBody"
                fill
                sizes="100vw"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </div>

            <div className="brandFooterPanel">
              <div className="brandFooterTop">
                <div className="brandFooterNewsletter">
                  <p className="brandFooterLabel">ЗАЯВКА / НОВОСТИ</p>

                  <div className="brandFooterInputRow">
                    <input
                      type="text"
                      placeholder="Ваш e-mail или Telegram"
                      className="brandFooterInput"
                    />
                    <span className="brandFooterArrow" aria-hidden="true">→</span>
                  </div>
                </div>

                <div className="brandFooterCols">
                  <div className="brandFooterCol">
                    <p className="brandFooterColTitle">ПРОГРАММА</p>
                    <a href="#">О методе</a>
                    <a href="#">Форматы работы</a>
                    <a href="#">Тарифы</a>
                    <a href="#">Оставить заявку</a>
                  </div>

                  <div className="brandFooterCol">
                    <p className="brandFooterColTitle">СВЯЗЬ</p>
                    <a href="#">Telegram</a>
                    <a href="#">Instagram</a>
                    <a href="#">WhatsApp</a>
                  </div>

                  <div className="brandFooterCol">
                    <p className="brandFooterColTitle">КОНТАКТ</p>
                    <span>Поддержка — через заявку</span>
                    <span>Ответим лично</span>
                    <span>CherryBody</span>
                  </div>
                </div>
              </div>

              <div className="brandFooterBottom">
                <div className="brandFooterWord">CherryBody</div>
                <div className="brandFooterMeta">
                  <span>© CherryBody. Все права защищены.</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

      </main>
    </div>
  );
}
