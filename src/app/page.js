import Image from "next/image";
import styles from "./page.module.css";
import Header from "../components/Header"
import HeroScreen from "../components/HeroScreen"

export default function Home() {
  return (
    <>
      <div className="mainPageWrapper">
        <Header />
        <HeroScreen />
        <div className="testSec">
          test
        </div>
      </div>
    </>
  );
}
