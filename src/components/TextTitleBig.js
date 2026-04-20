import styles from "./TextTitleBig.module.css"

export default function TextTitleBig({children}) {
    return(
        <h2 className={`${styles.TextTitleBig}`}>{children}</h2>
    );
}