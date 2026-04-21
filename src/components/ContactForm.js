import styles from "../components/ContactForm.module.css"

export default function ContactForm() {
  return (
    <form
      action="https://formspree.io/f/xvzdwqgw" // Вставь сюда свою ссылку
      method="POST"
      className="formContainer"
    >
      {/* Очень важно: добавь атрибут name="..." каждому полю! */}
      <div className={styles.inputWrapper}>
        <input
          className={styles.inputBlock}
          type="text"
          name="full_name" // Это имя придет в письме
          placeholder="Ф.И.О . . ."
          required
        />
      </div>

      <div className={styles.inputWrapper}>
        <input
          className={styles.inputBlock}
          type="tel"
          name="phone" // И это тоже
          placeholder="Телефон . . ."
          required
        />
      </div>

      <div className={styles.submitButtonWrapper}>
        <button type="submit" className={styles.submitButton}>
          Отправить
        </button>
      </div>
    </form>
  );
}