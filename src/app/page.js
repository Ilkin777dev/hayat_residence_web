import Image from "next/image";
import styles from "./page.module.css";
import Header from "../components/Header"
import HeroScreen from "../components/HeroScreen"
import SectionTitle from "../components/SectionTitle"
import TextTitleBig from "../components/TextTitleBig"
import ContentText from "../components/ContentText"
import BgSignH from "../components/BgSignH"

export default function Home() {
  return (
    <>
      <div className="mainPageWrapper">
        <Header />
        <HeroScreen />
        <div className={`${styles.aboutSectionWrapper}`}>
          <div className={`${styles.aboutSection}`}>
            <div className={`${styles.aboutSectionLeft}`}>
              <SectionTitle>О ПРОЕКТЕ</SectionTitle>
              <TextTitleBig>Добро пожаловать в HAYAT RESIDENCE</TextTitleBig>
              <ContentText>HAYAT RESIDENCE - это комплекс комфорт-класса+ с элементами бизнес-класса, расположенный в живописном Каспийске, всего в нескольких минутах от побережья Каспийского моря. Этот проект создан для тех, кто ценит гармонию с природой, высокие стандарты и продуманный комфорт.</ContentText>
              <BgSignH />
            </div>
            <div className={`${styles.aboutSectionRight}`}>
              <img src="/images/about_us.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
