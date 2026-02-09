import Image from "next/image";

export default function SplitCta() {
  return (
    <section className="splitBand" aria-label="Форма заявки">
      <div className="splitBandInner">
        <div className="splitBandMedia" aria-hidden="true">
          <Image
            src="/media/hero.png"
            alt=""
            fill
            sizes="(max-width: 980px) 100vw, 55vw"
            className="splitBandImg"
            priority={false}
          />
        </div>

        <div className="splitBandPanel">
          <div className="splitBandPanelInner">
            <div className="splitBandKicker">готовы начать спокойно?</div>
            <div className="splitBandTitle">Один шаг — и вы уже в процессе</div>
            <div className="splitBandText">
              Блок во всю ширину как у Aligna: фон до краёв, а текст и форма — в “безопасной” зоне.
            </div>

            <div className="splitBandForm">
              <input className="input inputDark" placeholder="Ваше имя" />
              <input className="input inputDark" placeholder="Telegram / WhatsApp / Email" />
              <input className="input inputDark" placeholder="Выберите путь (пока заглушка)" />
              <button className="btn btnLime" type="button">Оставить заявку (заглушка)</button>
            </div>

            <div className="splitBandNote">
              Можно купить сразу или сначала оставить заявку — поможем разобраться.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
