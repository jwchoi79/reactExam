import { Dialog } from "radix-ui";
import styles from "./CommonFullDialog.module.css";

function CommonFullDialog({
    open,
    onOpenChange,
    title,
    description,
    trigger,
    children,
    footer,
}) {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}

            <Dialog.Portal>
                <Dialog.Overlay className={styles.overlay} />
                <Dialog.Content className={styles.content}>
                    <header className={styles.header}>
                        <Dialog.Title className={styles.headerTitle}>
                            {title}
                        </Dialog.Title>

                        <Dialog.Close asChild>
                            <button
                                type="button"
                                className={styles.closeButton}
                                aria-label="Close dialog"
                            >
                                <span aria-hidden="true" />
                            </button>
                        </Dialog.Close>
                    </header>

                    {description && (
                        <Dialog.Description className={styles.description}>
                            {description}
                        </Dialog.Description>
                    )}

                    <div className={styles.body}>{children}</div>
                    {footer && <footer className={styles.footer}>{footer}</footer>}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export default CommonFullDialog;

/*
사용 방법

import { useState } from "react";
import CommonFullDialog from "@/components/common/CommonFullDialog/CommonFullDialog";

function SamplePage() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <CommonFullDialog
            open={isOpen}
            onOpenChange={setIsOpen}
            title="일정내용 상세"
            trigger={
                <button type="button">
                    상세보기
                </button>
            }
            footer={
                <>
                    <button type="button">삭제</button>
                    <button type="button">변경</button>
                </>
            }
        >
            <h2>메리츠원 디자인 리뷰</h2>
            <p>상세 내용을 작성합니다.</p>
        </CommonFullDialog>
    );
}

export default SamplePage;

props
- open: 팝업 열림 여부
- onOpenChange: 열림 상태를 변경하는 callback 함수
- title: 상단 제목
- description: 접근성 설명 문구이며 필요할 때만 사용
- trigger: 팝업을 여는 버튼 또는 요소
- children: 팝업 본문 내용
- footer: 하단 고정 버튼 영역
*/
