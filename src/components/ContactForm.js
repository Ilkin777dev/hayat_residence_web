"use client";

import { useEffect, useRef } from "react";
import styles from "../components/ContactForm.module.css";

export default function ContactForm() {
  const containerRef = useRef(null);

  useEffect(() => {
    const script = document.createElement("script");

    script.async = true;
    script.src =
      "https://cdn-ru.bitrix24.ru/b36285344/crm/form/loader_39.js";
    script.setAttribute("data-b24-form", "inline/39/ob44va");
    script.setAttribute("data-skip-moving", "true");

    document.body.appendChild(script);

    const interval = setInterval(() => {
      const bitrixForm = document.querySelector(
        '[data-b24-form="inline/39/ob44va"]'
      );

      if (bitrixForm && containerRef.current) {
        containerRef.current.appendChild(bitrixForm);
        clearInterval(interval);
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.formContainer}>
      <div ref={containerRef}></div>
    </div>
  );
}