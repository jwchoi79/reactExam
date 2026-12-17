import styles from './Input.module.css';

function ResidentNumberInput({
    className,
    frontPlaceholder,
    backPlaceholder,
}) {
    return (
        <div className={styles["resident-number"]}>
            <input type="tel" maxLength="6" className={`${styles.input} ${className}`} placeholder={frontPlaceholder} />
            <span className={styles.dash}>-</span>
            <div className={styles["masking-num"]}>
                <input type="tel" maxLength="1" className={`${styles.input} ${className}`} placeholder={backPlaceholder} />
            </div>
        </div>
    )
}

export default ResidentNumberInput;