import { useId } from "react";
import styles from "./Input.module.css";

function Input({
    value,
    id,
    type = "text", //text, password, number, tel, textarea ...
    clearAction, //input 우측 x버튼
    endAction, //input 우측 버튼
    isError = false,
    prefix, //input 앞쪽 텍스트 ex.출장비 합계
    suffix, //단위 원, km,
    className = "",
    ...props
}) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hasError = isError === true;

    return (
        <div
            className={`${styles.inner} ${hasError ? styles["input-error"] : ""}`}
            data-has-prefix={Boolean(prefix)}
            data-has-suffix={Boolean(suffix)}
        >
            {prefix && <span className={styles.prefix}>{prefix}</span>}
            <input
                type={type}
                id={inputId}
                value={value}
                className={`${styles.input} ${className}`}
                {...props}
            />
            {clearAction && <div className={styles["del-action"]}>{clearAction}</div>}
            {suffix && <span className={styles.suffix}>{suffix}</span>}
            {endAction && <div className={styles["end-action"]}>{endAction}</div>}
        </div>
    );
}

export default Input;
