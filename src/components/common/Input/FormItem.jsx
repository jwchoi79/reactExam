// label, labelAction, form-body, 오류 문구를 Input에서 분리한 공통 폼 레이아웃입니다.
import styles from "./Input.module.css";

function FormItem({
    htmlFor,
    label,
    labelAction,
    bodyAction,
    isError = false,
    errorMessage = "입력 내용을 확인해주세요.",
    errorId,
    isGroup = false,
    className = "",
    children,
}) {
    const hasError = isError === true;
    // htmlFor를 기준으로 오류 id를 만듭니다.
    const resolvedErrorId = errorId ?? (htmlFor ? `${htmlFor}-error` : undefined);
    const labelId = htmlFor ? `${htmlFor}-label` : undefined;

    return (
        <div
            className={`${styles["form-item"]} ${hasError ? styles.error : ""} ${className}`}
            role={isGroup ? "group" : undefined}
        >
            {(label || labelAction) && (
                <div className={styles["form-header"]}>
                    {label && (
                        isGroup ? (
                            <span id={labelId} className={styles.label}>{label}</span>
                        ) : (
                            <label htmlFor={htmlFor} className={styles.label}>{label}</label>
                        )
                    )}
                    {labelAction && (
                        <div className={styles["label-action"]}>{labelAction}</div>
                    )}
                </div>
            )}

            <div className={styles["form-body"]}>
                {bodyAction ? (
                    <div className={styles["form-control-row"]}>
                        <div className={styles["form-control"]}>
                            {children}
                        </div>
                        <div className={styles["body-action"]}>
                            {bodyAction}
                        </div>
                    </div>
                ) : children}


                {hasError && errorMessage && (
                    <p id={resolvedErrorId} className={styles["error-message"]} role="alert">
                        {errorMessage}
                    </p>
                )}
            </div>
        </div>
    );
}

export default FormItem;
