import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import Header from "../components/Header";
import HeroScreen from "../components/HeroScreen";
import SectionTitle from "../components/SectionTitle";
import TextTitleBig from "../components/TextTitleBig";
import ContentText from "../components/ContentText";
import BgSignH from "../components/BgSignH";
import PropertyCarousel from "../components/PropertyCarousel";
import LocIconBg from "../components/LocIconBg";
import AdvCard from "../components/AdvCard";
import AdvCardPurp from "../components/AdvCardPurp";
import OutlinedButton from "../components/OutlinedButton";
import ContactForm from "../components/ContactForm";
import MobileHeader from "../components/MobileHeader";
import PlanirovkaSection from "../components/PlanirovkaSection";

export default function Home() {
  return (
    <>
      <div className="mainPageWrapper">
        <Header />
        <MobileHeader />
        <HeroScreen />
        {/* About Section */}
        <div className={`${styles.aboutSectionWrapper}`}>
          <div className={`${styles.aboutSection}`}>
            <div className={`${styles.aboutSectionLeft}`}>
              <SectionTitle>О ПРОЕКТЕ</SectionTitle>
              <TextTitleBig>Добро пожаловать в HAYAT RESIDENCE</TextTitleBig>
              <ContentText>
                HAYAT RESIDENCE - это комплекс комфорт-класса+ с элементами
                бизнес-класса, расположенный в живописном Каспийске, всего в
                нескольких минутах от побережья Каспийского моря. Этот проект
                создан для тех, кто ценит гармонию с природой, высокие стандарты
                и продуманный комфорт.
              </ContentText>
              <OutlinedButton link="#conForm">
                Узнать цены
              </OutlinedButton>
              <BgSignH />
            </div>
            <div className={`${styles.aboutSectionRight}`}>
              <img src="/images/about_us.png" alt="" />
            </div>
          </div>
        </div>

        {/* Carousel Section */}
        <div className="mainCarouseWrapper">
          <div className={`${styles.mainCarousel}`}>
            <PropertyCarousel></PropertyCarousel>
            <BgSignH />
          </div>
        </div>

        {/* Map Section */}
        <div className={`${styles.mapSelectionWrapper}`} id="raspol">
          <div className={`${styles.mapSelection}`}>
            <div className={`${styles.mapLeftSide}`}>
              <LocIconBg></LocIconBg>
              <SectionTitle>РАСПОЛОЖЕНИЕ</SectionTitle>
              <TextTitleBig>Каспийск, Республика Дагестан</TextTitleBig>
              <ContentText>
                - это молодой, динамично развивающийся город, расположенный на
                побережье Каспийского моря, который стал одним из ключевых
                центров для жизни и бизнеса в Дагестане. С каждым годом Каспийск
                становится все более современным и комфортным для жителей,
                сочетая в себе уникальное расположение у моря и горных пейзажей
                с высокоразвитыми инфраструктурными возможностями. Этот город -
                идеальное место для тех, кто ценит сочетание природных красот и
                удобств городской жизни. Прекрасные пляжи, новые жилые районы,
                развлекательные и культурные объекты.
              </ContentText>
              <OutlinedButton link="#conForm">
                Узнать цены
              </OutlinedButton>
            </div>
            <div className={`${styles.mapRightSide}`}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d34838.94716707801!2d47.61354531308236!3d42.88628485800988!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x404ea8f6a565969f%3A0x31a4d718c8a2f67e!2z0JrQsNGB0L_QuNC50YHQuiwg0KDQtdGB0L8uINCU0LDQs9C10YHRgtCw0L0sINCg0L7RgdGB0LjRjw!5e0!3m2!1sru!2saz!4v1776763875062!5m2!1sru!2saz"
                style={{ border: 0 }}
                width="100%"
                height="100%"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Advantages Section */}

        <div className={`${styles.advantagesSectionWrapper}`} id="preim">
          <BgSignH></BgSignH>
          <div className={`${styles.advantagesUpperSection}`}>
            <div className={`${styles.advUpperLeft}`}>
              <img src="/images/adv_images.png" alt="" />
            </div>
            <div className={`${styles.advUpperRight}`}>
              <SectionTitle>ПРЕИМУЩЕСТВА</SectionTitle>
              <AdvCard
                title="КОМФОРТНОЕ И БЕЗОПАСНОЕ ОКРУЖЕНИЕ"
                description="Закрытая территория с доступом по ключу и системой видеонаблюдения обеспечивает высокий уровень безопасности и конфиденциальности для всех жильцов, создавая атмосферу уюта и защищенности."
              />
              <AdvCard
                title="ДВОР БЕЗ МАШИН"
                description="Дворовая территория комплекса спроектирована так, чтобы полностью исключить движение автомобилей. Это создает пространство для спокойного отдыха и безопасных прогулок, где дети могут играть, а взрослые наслаждаться временем на свежем воздухе, не переживая о движении машин."
              />
            </div>
          </div>
          {/* Advantages Lower Section */}
          <div className={`${styles.advLowerSection}`}>
            <div className={`${styles.advLower}`}>
              <AdvCardPurp
                title="ЭНЕРГОНЕЗАВИСИМОСТЬ"
                description="Комплекс оснащен генератором, способным обеспечивать до 12 часов автономного питания, что гарантирует бесперебойное электроснабжение в случае непредвиденных отключений, что создает комфортные условий в любое время."
              />
              <AdvCardPurp
                title="АВТОНОМИЯ ВОДОСНАБЖЕНИЯ"
                description="Для бесперебойного водоснабжения предусмотрен резервуар с водой, который гарантирует стабильное снабжение в любое время. Крышная котельня, обеспечивающая отопление, эффективна и экономична, позволяя поддерживать комфортную температуру в холодный сезон."
              />
            </div>
          </div>
        </div>

        {/* InfoSec */}
        <div className="infoSectionWrapper">
          <div className="infoSection">
            <div className="infoLeft">
              <div className="infoText">
                <img src="/images/InfoSection/kolyaskaIcon.png" alt="" />
                <TextTitleBig>КОЛЯСОЧНЫЕ</TextTitleBig>
                <ContentText>
                  Для удобства семей с маленькими детьми в комплексе
                  предусмотрены отдельные колясочные, удобно расположенные на
                  первых этажах.
                </ContentText>
                <OutlinedButton link="#conForm">
                Узнать цены
              </OutlinedButton>
              </div>
            </div>
            <div className="infoRight">
              <img src="/images/InfoSection/kolyaska.png" alt="" />
            </div>
          </div>
        </div>

        <div className="sep"></div>

        <div className="infoTransparentSectionWrapper">
          <div className="infoSection">
            <div className="infoRight">
              <img src="/images/InfoSection/dog.png" alt="" />
            </div>
            <div className="infoLeft">
              <div className="infoText">
                <img src="/images/InfoSection/dogIcon.png" alt="" />
                <TextTitleBig>ЗОНА ДЛЯ ВЫГУЛА СОБАК</TextTitleBig>
                <ContentText>
                  В комплексе предусмотрена специальная зона для выгула собак,
                  где ваши любимцы могут проводить время на свежем воздухе.
                </ContentText>
                <OutlinedButton link="#conForm">
                Узнать цены
              </OutlinedButton>
              </div>
            </div>
          </div>
        </div>

        <div className="sep"></div>

        <div className="infoSectionWrapper">
          <div className="infoSection">
            <div className="infoLeft">
              <div className="infoText">
                <img src="/images/InfoSection/kladIcon.png" alt="" />
                <TextTitleBig>КЛАДОВЫЕ</TextTitleBig>
                <ContentText>
                  Индивидуальные кладовые помещения позволяют максимально
                  эффективно использовать пространство в квартире.
                </ContentText>
                <OutlinedButton link="#conForm">
                Узнать цены
              </OutlinedButton>
              </div>
            </div>
            <div className="infoRight">
              <img src="/images/InfoSection/klad.png" alt="" />
            </div>
          </div>
        </div>

        <div className="sep"></div>

        <div className="infoTransparentSectionWrapper">
          <div className="infoSection">
            <div className="infoRight">
              <img src="/images/InfoSection/sport.png" alt="" />
            </div>
            <div className="infoLeft">
              <div className="infoText">
                <img src="/images/InfoSection/sportIcon.png" alt="" />
                <TextTitleBig>СПОРТ И ОТДЫХ</TextTitleBig>
                <ContentText>
                  В Hayat Residence спорт и традиции гармонично сочетаются.
                  Фитнес-залы и бассейны разделены на мужские и женские секции.
                </ContentText>
                <OutlinedButton link="#conForm">
                Узнать цены
              </OutlinedButton>
              </div>
            </div>
          </div>
        </div>

        <div className="sep"></div>

        <div className="infoSectionWrapper">
          <div className="infoSection">
            <div className="infoLeft">
              <div className="infoText">
                <img src="/images/InfoSection/prayIcon.png" alt="" />
                <TextTitleBig>КОМНАТЫ ДЛЯ МОЛИТВ</TextTitleBig>
                <ContentText>
                  На территории комплекса предусмотрены комнаты для молитв -
                  отдельно для мужчин и женщин.
                </ContentText>
                <OutlinedButton link="#conForm">
                Узнать цены
              </OutlinedButton>
              </div>
            </div>
            <div className="infoRight">
              <img src="/images/InfoSection/pray.png" alt="" />
            </div>
          </div>
        </div>
        <div className="sep"></div>

        {/* Planing Section */}

        <div className="planSectionWrapper" id="nedvij">
          <div className="planSection">
            <SectionTitle>ПЛАНИРОВКА</SectionTitle>
            <img src="/images/plan.png" alt="" />
          </div>
        </div>

        {/* Planirovka */}

        <PlanirovkaSection></PlanirovkaSection>

        <div className="planDescSectionWrapper">
          <div className="planDescSection">
            <TextTitleBig>ЖИЛОЙ КОМПЛЕКС ДЛЯ СОВРЕМЕННОЙ ЖИЗНИ</TextTitleBig>
            <div className="planDescTextWrapper">
              <BgSignH />
              <div className="planDescText">
                <ContentText>
                  HAYAT RESIDENCE — это комплекс комфорт-класса+ с элементами
                  бизнес-класса, расположенный в живописном Каспийске, всего в
                  нескольких минутах от побережья Каспийского моря. Этот проект
                  создан для тех, кто ценит гармонию с природой, высокие
                  стандарты и продуманный комфорт.
                </ContentText>
              </div>
            </div>
            <OutlinedButton link="https://drive.google.com/drive/folders/17RNwQCWOxf2RKMbWnLJuR7VEjR-F33Mt?usp=sharing">
              ПЛАНИРОВКИ В <b>HAYAT RESIDENCE</b>
            </OutlinedButton>
          </div>
        </div>

        <div className="partnerSectionWrapper" id="partner">
          <div className="partnerSection">
            <SectionTitle>ПАРТНЁРЫ</SectionTitle>
            <div className="partnerContentWrapper">
              <div className="partnerContent">
                <div className="partnerContentLeft">
                  <img src="/images/absolut_logo.png" alt="" />
                </div>
                <div className="partnerContentRight">
                  <TextTitleBig>НАДЁЖНЫЙ ЗАСТРОЙЩИК</TextTitleBig>
                </div>
              </div>
              <div className="partnerContent">
                <div className="partnerContentLeft">
                  <p>
                    <b>ВАШ БУДУЩИЙ ДОМ СТРОИТ ПЖСК</b>-Прогресс 07 - структура
                    девелоперской компании Абсолют. Компания присутствует на
                    рынке с 2009 года и за это время реализовала свыше 250 тыс.
                    м2 недвижимости.
                  </p>
                </div>
                <div className="partnerContentRight">
                  <p>
                    Наша репутация основана на качестве, соблюдении сроков, норм
                    стронтельства и индивидуальном подходе к каждому покупателю.
                    Этим и достигается высокий уровень лояльности наших
                    клиентов.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* contact form */}

        <div className="contactFormWrapper">
          <div className="contactForm">
            <div className="contactLeftWrapper">
              <div className="contentLeft">
                <TextTitleBig>
                  Запишитесь на онлайн консультацию в HAYAT RESIDENCE
                </TextTitleBig>
                <ContentText>
                  Наша репутация основана на качестве, соблюдении сроков, норм
                  стронтельства и индивидуальном подходе к каждому покупателю.
                  Этим и достигается высокий уровень лояльности наших клиентов.
                </ContentText>
              </div>
            </div>
            <div className="contactRight" id="conForm">
              <ContactForm></ContactForm>
              
            </div>
          </div>
        </div>

        {/* Footer */}

        <div className="footerSectionWrapper">
          <div className="footerSection">
            <div className="footerLeft">
              <img src="/images/logo.png" alt="" />
            </div>
            <div className="footerRight">
              <ul>
                <li>
                  <p>
                    Каспийское шоссе 13 а, <b>Республика Дагестан</b>
                  </p>
                </li>
                <li>
                  <Link href="mailto:support@hayatresidence.ru">
                    support@hayatresidence.ru
                  </Link>
                </li>
                <li>
                  <Link href="tel:+7 (967) 400-33-88">+7 (967) 400-33-88</Link>
                </li>
                <li>
                  <a href="https://api.whatsapp.com/send?phone=79674003388">
                    <Image
                      src="/images/WhatsApp.png"
                      alt="Hayat Residence logo"
                      width={40}
                      height={40}
                    />
                  </a>
                </li>
                <li>
                  <a href="https://max.ru/u/f9LHodD0cOIw3tSOjGZY476iDqGw1Lg1mr35TQh0X7f1c46p14pHtgoSDDQ">
                    <Image
                      src="/images/maks.webp"
                      alt="Hayat Residence logo"
                      width={35}
                      height={35}
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="lowerFooter">
            <p>
              ©Все права защищены, <b>HAYAT RESIDENCE</b>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
