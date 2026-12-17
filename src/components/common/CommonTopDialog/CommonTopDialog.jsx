import { Dialog } from "radix-ui";
import { useEffect } from "react";
import styles from "./CommonTopDialog.module.css";

const FOOTER_RATIOS = ["1-1", "1-2", "1-1-1"];

function CommonTopDialog({
    open,
    onOpenChange,
    title,
    trigger,
    footer,
    ratio = "1-1-1",
}) {
    const footerRatio = FOOTER_RATIOS.includes(ratio) ? ratio : "1-1";

    useEffect(() => {
        if (!open) return;

        const bodyOverflow = document.body.style.overflow;
        const rootOverflow = document.documentElement.style.overflow;

        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = bodyOverflow;
            document.documentElement.style.overflow = rootOverflow;
        };
    }, [open]);

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange} modal={false}>
            {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}

            <Dialog.Portal>
                <Dialog.Content
                    className={styles.content}
                    onInteractOutside={(event) => event.preventDefault()}
                    onOpenAutoFocus={(event) => event.preventDefault()}
                    onCloseAutoFocus={(event) => event.preventDefault()}
                >
                    <header className={styles.header}>
                        <div className={styles.heading}>
                            <Dialog.Title className={styles.title}>
                                {title}
                            </Dialog.Title>
                        </div>

                        <Dialog.Close asChild>
                            <button
                                type="button"
                                className={styles.closeButton}
                                aria-label="닫기"
                            >
                                <span aria-hidden="true" />
                            </button>
                        </Dialog.Close>
                    </header>

                    {footer && (
                        <footer
                            className={styles.footer}
                            data-ratio={footerRatio}
                        >
                            {footer}
                        </footer>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export default CommonTopDialog;
