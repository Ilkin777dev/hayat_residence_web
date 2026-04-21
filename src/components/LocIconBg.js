import styles from "../components/LocIconBg.module.css"

export default function LocIconBg() {
    return(
        <div className={`${styles.locIconwrapper}`}>
            <img className={`${styles.locIcon}`} src="images/loc_icon.png" alt="" />
        </div>
    );
}