import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function HeroAligna() {
  return (
    <Reveal as="section" className="heroA" delay={0}>
      <div className="container heroA__grid">
        <div className="heroA__left">
          <div className="heroA__eyebrow">ГРУДЬ БЕЗ ПЛАСТИКИ • МЯГКИЙ ПОДХОД • 8 НЕДЕЛЬ</div>

          <h1 className="heroA__title">
            Естественная работа
            <br />
            с формой и состоянием груди — <em>без операций</em>
          </h1>

          <p className="heroA__lead">
            Комплексный бережный подход к телу и привычкам: осанка, телесные практики и поддержка в вашем темпе.
          </p>

          <div className="heroA__actions">
            <a className="btn btnPrimary" href="#tariff">Купить курс</a>
            <a className="btn btnGhost" href="#how">Как это работает</a>
          </div>
        </div>

        <div className="heroA__media">
          <div className="heroA__circle">
            <Image
              src="/media/hero.png"
              alt="CherryBody"
              fill
              priority
              sizes="(max-width: 980px) 92vw, 55vw"
              className="heroA__img"
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
