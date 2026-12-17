import { AlertDialog } from "radix-ui";
import styles from "./CommonAlertDialog.module.css";

function CommonAlertDialog({
    title,
    description,
    children,
    trigger,
    triggerText,
    open,
    onOpenChange,
    cancelText = "취소",
    confirmText = "확인",
    type = "warning",
    showCancel = false,
    onCancel,
    onConfirm,
}) {
    return (
        <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
            {/* 직접 전달한 버튼이 있으면 해당 요소를 트리거로 사용합니다. */}
            {trigger && (
                <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
            )}

            {/* 문구만 전달해도 기본 트리거 버튼을 만들 수 있습니다. */}
            {!trigger && triggerText && (
                <AlertDialog.Trigger asChild>
                    <button type="button" className={styles.triggerButton}>
                        {triggerText}
                    </button>
                </AlertDialog.Trigger>
            )}

            <AlertDialog.Portal>
                <AlertDialog.Overlay className={styles.overlay} />
                <AlertDialog.Content className={styles.content}>
                    <div
                        className={`${styles.icon} ${styles[type] ?? ""}`}
                        aria-hidden="true"
                    />

                    <AlertDialog.Title className={styles.title}>
                        {title}
                    </AlertDialog.Title>

                    {description && (
                        <AlertDialog.Description className={styles.description}>
                            {description}
                        </AlertDialog.Description>
                    )}

                    {/* 화면마다 달라지는 상세 내용을 받는 영역입니다. */}
                    {children && <div className={styles.contentArea}>{children}</div>}

                    <div className={styles.footer}>
                        {showCancel && (
                            <AlertDialog.Cancel asChild>
                                <button
                                    type="button"
                                    className={styles.cancelButton}
                                    onClick={onCancel}
                                >
                                    {cancelText}
                                </button>
                            </AlertDialog.Cancel>
                        )}

                        <AlertDialog.Action asChild>
                            <button
                                type="button"
                                className={styles.confirmButton}
                                onClick={onConfirm}
                            >
                                {confirmText}
                            </button>
                        </AlertDialog.Action>
                    </div>
                </AlertDialog.Content>
            </AlertDialog.Portal>
        </AlertDialog.Root>
    );
}

export default CommonAlertDialog;
