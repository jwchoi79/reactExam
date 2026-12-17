import styles from "./Selection.module.css";
import { useId } from "react";

function CommonToggle({
    value,
    checked,
    onChange,
    icon,
    text,
    ...props
}) {
    const generatedId = useId();

    return (
        <div className={styles["check-toggle"]}>
            <input type="checkbox"
                id={generatedId}
                value={value}
                checked={checked}
                onChange={onChange}
                {...props}
            />
            <label htmlFor={generatedId}>
                {icon} <span className={styles.text}>{text}</span>
            </label>
        </div>
    )
}

export default CommonToggle;