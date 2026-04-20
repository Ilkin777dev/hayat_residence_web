import styles from "./HeroScreen.module.css"
import Image from "next/image";

export default function HeroScreen() {
    return(
        <div className={styles.heroWrapper}>
            <div className={styles.heroScreen}>
                <div className={styles.heroGreeting}>
                    <Image 
                        src="/images/header_logo.png"
                        alt="Hayat Residence logo"
                        width={30}
                        height={56}
                    />
                </div>
            </div>
        </div>
    );
}