import styles from "./HeroScreen.module.css"
import Image from "next/image";

export default function HeroScreen() {
    return(
        <div className={styles.heroWrapper}>
            <div className={styles.heroScreen}>
                <div className={styles.heroGreeting}>
                    <Image 
                        src="/images/logo.png"
                        alt="Hayat Residence logo"
                        width={180}
                        height={139}
                    />
                    <h1>
                        ИДЕАЛЬНОЕ МЕСТО ДЛЯ ПРОЖИВАНИЯ В КАСПИЙСКЕ
                    </h1>
                </div>
            </div>
        </div>
    );
}