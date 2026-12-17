import { useState } from "react";
import CommonTopDialog from "@/components/common/CommonTopDialog/CommonTopDialog";
import Button from "@/components/common/Button/Button";

function CommonTopDialogSample() {
    const [isOpen, setIsOpen] = useState(false);

    const selectAllHandler = () => {
        console.log("전체선택");
        setIsOpen(false);
    }

    const deleteHandler = () => {
        alert("삭제");
        setIsOpen(false);
    }

    const resendHandler = () => {
        console.log("다시보내기");
        setIsOpen(false);
    }

    return (
        <CommonTopDialog
            open={isOpen}
            onOpenChange={setIsOpen}
            title={
                <>
                    보낸 편지함 관리
                </>
            }
            ratio="1-1-1"
            trigger={
                <Button varient="secondary" size="md">TOP 보낸 편지함 열기</Button>
            }
            footer={
                <>
                    <Button varient="line" size="xs" onClick={selectAllHandler}>전체선택</Button>
                    <Button varient="line" size="xs" onClick={deleteHandler}>삭제</Button>
                    <Button varient="line" size="xs" onClick={resendHandler}>다시보내기</Button>
                </>
            }
        >
        </CommonTopDialog>
    );
}

export default CommonTopDialogSample;
