"use client";
import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.css";
import OutlinedButton from "./OutlinedButton";

export default function Header() {
  const handlePhoneClick = () => {
    if (window.ym) {
      window.ym(109300193, "reachGoal", "PHONE_CLICK");
    }
  };

  return (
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
          <ul className={styles.navLinks}>
            <li><a href="#raspol">Расположение</a></li>
            <li><a href="#preim">Преимущества</a></li>
            <li><a href="#nedvij">Недвиживость</a></li>
            <li><a href="#partner">Партнёры</a></li>

            <li>
              <a
                href="tel:+79674003388"
                className={styles.boldText}
                onClick={handlePhoneClick}
              >
                +7 (967) 400-33-88
              </a>
            </li>

            <OutlinedButton link="#conForm">
              Онлайн консультация
            </OutlinedButton>
          </ul>
        </div>
      </div>
    </div>
  );
}