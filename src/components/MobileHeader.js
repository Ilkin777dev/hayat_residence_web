"use client"; 
import { useState } from "react";
import HamburgerMenu from "../components/HamburgerMenu";
import styles from "./MobileHeader.module.css";
import OutlinedButton from "./OutlinedButton";

export default function MobileHeader() {
    // 1. Создаем общее состояние
    const [menuActive, setMenuActive] = useState(false);

    // 2. Функция-переключатель
    const handleToggle = () => {
        setMenuActive(!menuActive);
    };

    return (
        <div className={styles.MobileHeaderWrapper}>
            <div className={styles.mobileHeader}>
                <div className={styles.mobileHeaderLeft}>
                    <img src="/images/header_logo.png" alt="" />
                </div>
                <div className={styles.mobileHeaderRight}>
                    {/* 3. Передаем состояние и функцию в кнопку */}
                    <HamburgerMenu isOpen={menuActive} toggle={handleToggle} />
                </div>
            </div>

            {/* 4. Показываем меню на основе того же состояния */}
            <div className={`${styles.MobileMenuWrapper} ${menuActive ? styles.active : ""}`}>
                <ul className={styles.navLinks}>
                    <li><a href="#raspol" onClick={handleToggle}>Расположение</a></li>
                    <li><a href="#preim" onClick={handleToggle}>Преимущества</a></li>
                    <li><a href="#nedvij" onClick={handleToggle}>Недвижимость</a></li>
                    <li><a href="#partner" onClick={handleToggle}>Партнёры</a></li>
                    <li>
                        <a href="tel:+79282100000" className={styles.boldText}>
                            +7 (928) 210-00-00
                        </a>
                    </li>
                    <br />
                    <OutlinedButton link="#conForm">Онлайн консультация</OutlinedButton>
                </ul>
            </div>
        </div>
    );
}