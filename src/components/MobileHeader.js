"use client";

import { useState } from "react";
import HamburgerMenu from "../components/HamburgerMenu";
import styles from "./MobileHeader.module.css";
import OutlinedButton from "./OutlinedButton";

export default function MobileHeader() {
  const [menuActive, setMenuActive] = useState(false);

  const handleToggle = () => {
    setMenuActive(!menuActive);
  };

  const handlePhoneClick = () => {
    if (window.ym) {
      window.ym(109300193, "reachGoal", "PHONE_CLICK");
    }
  };

  return (
    <div className={styles.MobileHeaderWrapper}>
      <div className={styles.mobileHeader}>
        <div className={styles.mobileHeaderLeft}>
          <img src="/images/header_logo.png" alt="" />
        </div>

        <div className={styles.mobileHeaderRight}>
          <HamburgerMenu isOpen={menuActive} toggle={handleToggle} />
        </div>
      </div>

      <div
        className={`${styles.MobileMenuWrapper} ${
          menuActive ? styles.active : ""
        }`}
      >
        <ul className={styles.navLinks}>
          <li><a href="#raspol" onClick={handleToggle}>Расположение</a></li>
          <li><a href="#preim" onClick={handleToggle}>Преимущества</a></li>
          <li><a href="#nedvij" onClick={handleToggle}>Недвижимость</a></li>
          <li><a href="#partner" onClick={handleToggle}>Партнёры</a></li>

          <li>
            <a
              href="tel:+79674003388"
              className={styles.boldText}
              onClick={handlePhoneClick}
            >
              +7 (967) 400-33-88
            </a>
          </li>

          <br />

          <OutlinedButton link="#conForm">
            Онлайн консультация
          </OutlinedButton>
        </ul>
      </div>
    </div>
  );
}