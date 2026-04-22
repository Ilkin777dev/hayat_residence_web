"use client";
import styles from './HamburgerMenu.module.css';

// Принимаем isOpen и toggle из родителя
export default function HamburgerMenu({ isOpen, toggle }) {
  return (
    <div 
      className={`${styles.navIcon2} ${isOpen ? styles.open : ''}`} 
      onClick={toggle} // Вызываем функцию родителя при клике
    >
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
}