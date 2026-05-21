import styles from "./HeroScreen.module.css";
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

                {/* <div className={styles.heroMediaScreen}>
                    <ul>
                        <li>
                            <a href="https://api.whatsapp.com/send?phone=79674003388">
                                <Image 
                                    src="/images/WhatsApp.png"
                                    alt="Hayat Residence logo"
                                    width={80}
                                    height={80}
                                />
                            </a>
                            </li>
                        <li>
                            <a href="https://max.ru/u/f9LHodD0cOIw3tSOjGZY476iDqGw1Lg1mr35TQh0X7f1c46p14pHtgoSDDQ">
                                <Image 
                                    src="/images/maks.webp"
                                    alt="Hayat Residence logo"
                                    width={70}
                                    height={70}
                                />
                            </a>
                        </li>
                    </ul>
                </div> */}
            </div>
        </div>
    );
}