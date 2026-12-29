import TrackedLink from "./TrackedLink";
import ContactLinks from "./ContactLinks";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-sand/80 py-14">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="font-display text-2xl text-sand mb-2 tracking-wider">ИСТОВА</div>
            <p className="text-sm italic text-sand/60 mb-3">
              Спа для головы и уход на Васильевском
            </p>
            <p className="text-sm text-sand/70">
              Санкт-Петербург, Васильевский остров
              <br />
              ул. Беринга, 23 к. 2
            </p>
            <p className="text-sm text-sand/70 mt-3">
              <TrackedLink goal="PHONE_CLICK" goalParams={{from:"footer"}} href="tel:+79013201050" className="hover:text-sand">+7 (901) 320-10-50</TrackedLink>
            </p>
            <div className="mt-4"><ContactLinks from="footer" tone="sand" /></div>
          </div>

          <div>
            {/* Подвал по смыслу (Денис 17.11.2026): услуги отдельно, всё про Истову отдельно.
                Ссылки и подписи прежние — они работают на поиск, менялись только порядок и группы. */}
            <h4 className="text-sand mb-3 text-sm tracking-wide uppercase">Услуги</h4>
            <ul className="space-y-1.5 text-sm mb-7">
              <li><a href="/programs/" className="hover:text-sand">Все программы</a></li>
              <li><a href="/massazh-golovy/" className="hover:text-sand">Массаж головы</a></li>
              <li><a href="/yaponskoe-spa-dlya-golovy/" className="hover:text-sand">Японский массаж головы</a></li>
              <li><a href="/spa-dlya-volos/" className="hover:text-sand">Спа для волос</a></li>
              <li><a href="/rasslablyayushchiy-massazh/" className="hover:text-sand">Расслабляющий массаж</a></li>
              <li><a href="/antistress/" className="hover:text-sand">Антистресс</a></li>
              <li><a href="/spa-dlya-dvoih/" className="hover:text-sand">Спа для двоих</a></li>
              <li><a href="/praktiki/" className="hover:text-sand">Отдельные практики</a></li>
              <li><a href="/podarochnyy-sertifikat/" className="hover:text-sand">Подарочный сертификат</a></li>
              <li><a href="/ceny/" className="hover:text-sand">Цены</a></li>
            </ul>

            <h4 className="text-sand mb-3 text-sm tracking-wide uppercase">Истова</h4>
            <ul className="space-y-1.5 text-sm mb-7">
              <li><a href="/o-nas/" className="hover:text-sand">О нас</a></li>
              <li><a href="/kak-prohodit/" className="hover:text-sand">Как проходит визит</a></li>
              <li><a href="/spa-vasileostrovskiy/" className="hover:text-sand">Спа на Васильевском острове</a></li>
              <li><a href="/blog/" className="hover:text-sand">Блог</a></li>
            </ul>

            <h4 className="text-sand mb-3 text-sm tracking-wide uppercase">Документы</h4>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a href="/politika-obrabotki-personalnyh-dannyh/" className="hover:text-sand">
                  Политика обработки ПДн
                </a>
              </li>
              <li>
                <a href="/oferta/" className="hover:text-sand">
                  Публичная оферта
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sand mb-3 text-sm tracking-wide uppercase">Реквизиты</h4>
            <p className="text-xs text-sand/70 leading-relaxed">
              ИП Карасёв Денис Игоревич
              <br />
              ИНН 280118121214
              <br />
              ОГРНИП 326237500185610
              <br />
              ОКВЭД 96.02
            </p>
            <p className="text-xs text-sand/70 leading-relaxed mt-3">
              Адрес регистрации:
              <br />
              353451, Краснодарский край, г. Анапа, ул. Парковая, 60 к. 2, кв. 39
            </p>
          </div>
        </div>

        <div className="border-t border-sand/10 pt-6 text-center text-xs text-sand/60">
          © 2026 ИП Карасёв Д.И. · Все права защищены
        </div>
      </div>
    </footer>
  );
}
