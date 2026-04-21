import styles from "../components/AdvCardPurp.module.css"

export default function AdvCard({title, description}) {
    return(
        <div className={`${styles.advCardWrapper}`}>
            <div className={`${styles.advCard}`}>
                <h2>{title}</h2>
                <p>{description}</p>
            </div>
        </div>
    );
}