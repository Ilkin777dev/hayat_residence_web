"use client";

import { useEffect, useRef } from "react";
import styles from "../components/ContactForm.module.css";

export default function ContactForm() {
  const formRef = useRef(null);

  useEffect(() => {
    if (!formRef.current) return;

    // Чтобы при повторном рендере не плодить скрипты
    formRef.current.innerHTML = "";

    const script = document.createElement("script");
    script.setAttribute("data-b24-form", "inline/39/ob44va");
    script.setAttribute("data-skip-moving", "true");

    script.innerHTML = `
      (function(w,d,u){
        var s=d.createElement('script');
        s.async=true;
        s.src=u+'?'+(Date.now()/180000|0);
        var h=d.getElementsByTagName('script')[0];
        h.parentNode.insertBefore(s,h);
      })(window,document,'https://cdn-ru.bitrix24.ru/b36285344/crm/form/loader_39.js');
    `;

    formRef.current.appendChild(script);
  }, []);

  return (
    <div className={styles.formContainer}>
      <div ref={formRef}></div>
    </div>
  );
}