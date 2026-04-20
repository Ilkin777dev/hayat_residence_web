import styles from "../components/ContentText.module.css"

export default function ContentText({children}) {
    return(
        <p className={`${styles.contentText}`}>
            {children}
        </p>
    );
}