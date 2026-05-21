"use client";

import styles from "../components/ContactForm.module.css";

export default function ContactForm() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    try {
      const response = await fetch(
        "https://formspree.io/f/xvzdwqgw",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.ok) {
        // Яндекс Метрика
        window.ym(
          109300193,
          "reachGoal",
          "FORM_SENT"
        );

        alert("Заявка отправлена!");

        e.target.reset();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="formContainer"
    >
      <div className={styles.inputWrapper}>
        <input
          className={styles.inputBlock}
          type="text"
          name="full_name"
          placeholder="Ф.И.О . . ."
          required
        />
      </div>

      <div className={styles.inputWrapper}>
        <input
          className={styles.inputBlock}
          type="tel"
          name="phone"
          placeholder="Телефон . . ."
          required
        />
      </div>

      <div className={styles.submitButtonWrapper}>
        <button
          type="submit"
          className={styles.submitButton}
        >
          Отправить
        </button>
      </div>
    </form>
  );
}