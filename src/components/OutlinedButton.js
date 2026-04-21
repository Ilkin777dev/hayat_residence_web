import styles from "./OutlinedButton.module.css"
import Link from "next/link";

export default function OutlinedButton({children, link}) {
    return(
        <Link 
        href={link} 
        className={styles.OutlinedButton}
        // Если ссылка начинается с http, открываем в новом окне
          target={link.startsWith('http') ? "_blank" : "_self"}
          rel="noopener noreferrer"
        >
            {children}
        </Link>
    );
}