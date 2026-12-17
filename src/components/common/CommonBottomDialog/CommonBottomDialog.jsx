import { Dialog } from "radix-ui";
import styles from "./CommonBottomDialog.module.css";

const FOOTER_RATIOS = ["1-1", "1-2"];

function CommonBottomDialog({
    open,
    onOpenChange,
    title,
    description,
    trigger,
    children,
    footer,
    ratio = "1-1",
}) {
    const footerRatio = FOOTER_RATIOS.includes(ratio) ? ratio : "1-1";

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}

            <Dialog.Portal>
                <Dialog.Overlay className={styles.overlay} />
                <Dialog.Content className={styles.content}>
                    <header className={styles.header}>
                        <div className={styles.heading}>
                            <Dialog.Title className={styles.title}>
                                {title}
                            </Dialog.Title>

                            {description && (
                                <Dialog.Description className={styles.description}>
                                    {description}
                                </Dialog.Description>
                            )}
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

                    <div className={styles.body}>{children}</div>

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

export default CommonBottomDialog;

/*
사용 방법

import { useState } from "react";
import CommonBottomDialog from "@/components/common/CommonBottomDialog/CommonBottomDialog";

function SamplePage() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <CommonBottomDialog
            open={isOpen}
            onOpenChange={setIsOpen}
            title="요청하신 내용에 대한 답변입니다."
            description="AI가 생성한 내용은 오류가 있을 수 있습니다."
            trigger={
                <button type="button">바텀 다이얼로그 열기</button>
            }
            footer={
                <>
                    <button type="button" onClick={() => setIsOpen(false)}>
                        취소
                    </button>
                    <button type="button" onClick={() => setIsOpen(false)}>
                        확인
                    </button>
                </>
            }
        >
            <p>바텀 다이얼로그의 본문 내용입니다.</p>
        </CommonBottomDialog>
    );
}

export default SamplePage;

props
- open: 팝업 열림 여부
- onOpenChange: 열림 상태를 변경하는 callback 함수
- title: 상단 제목
- description: 제목 아래 설명 문구이며 필요할 때만 사용
- trigger: 팝업을 여는 버튼 또는 요소
- children: 스크롤되는 본문 내용
- footer: 하단 고정 버튼 영역
*/
