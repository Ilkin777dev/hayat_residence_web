import styles from "./SectionTitle.module.css"

export default function SectionTitle({ children }) {
    return(
        <div className={`${styles.secTitle}`}>
            <p>
                {children}
            </p>
        </div>
    );
};