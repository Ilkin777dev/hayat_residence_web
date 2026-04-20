import styles from "./OutlinedButton.module.css"

export default function OutlinedButton() {
    return(
        <a href="#">
            <button className={`${styles.buttonWrapper}`}>
                Онлайн консультация
            </button>
        </a>
    );
}