import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css"
import OutlinedButton from "./OutlinedButton";

export default function Header() {
    return(
        <div className={styles.headerWrapper}>
            <div className={styles.innerHeader}>
                <div className={styles.headerLeftSide}>
                    <Link href="/">
                        <Image
                            src="/images/header_logo.png"
                            alt="Hayat Residence logo"
                            width={30}
                            height={56}
                        />
                    </Link>
                </div>
                <div className={styles.headerRightSide}>
                    <ul className={`${styles.navLinks}`}>
                        <li><a href="#">Расположение</a></li>
                        <li><a href="#">Преимущества</a></li>
                        <li><a href="#">Недвиживость</a></li>
                        <li><a href="#">Партнёры</a></li>
                        <li><a href="#" className={`${styles.boldText}`}>+7 (928) 210-00-00</a></li>
                        <li>
                            <OutlinedButton />
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}