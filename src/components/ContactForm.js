"use client";

import { useEffect } from "react";
import styles from "../components/ContactForm.module.css";

export default function ContactForm() {
  useEffect(() => {
    // защита от повторной загрузки
    if (document.getElementById("bitrix-loader")) return;

    const script = document.createElement("script");
    script.id = "bitrix-loader";
    script.async = true;
    script.src =
      "https://cdn-ru.bitrix24.ru/b36285344/crm/form/loader_39.js";
    script.setAttribute("data-b24-form", "click/39/ob44va");
    script.setAttribute("data-skip-moving", "true");

    document.body.appendChild(script);
  }, []);

  return (
    <div className={styles.formContainer}>
      {/* ВАЖНО: Bitrix сам сюда вставляет форму */}
      <div data-b24-form="click/39/ob44va"></div>
    </div>
  );
}