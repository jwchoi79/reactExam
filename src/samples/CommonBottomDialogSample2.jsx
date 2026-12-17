import { useState } from "react";
import CommonBottomDialog from "@/components/common/CommonBottomDialog/CommonBottomDialog";
import Button from "@/components/common/Button/Button";
import SheetList from "@/components/content/SheetList/SheetList";

function CommonBottomDialogSample2() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [selectedText, setSelectedText] = useState("선택목록을 가진 바텀 다이얼로그 열기");

    const sheetListItems = [
        { id: "t1", text: "최신글" },
        { id: "t2", text: "내가 쓴 게시물" },
        { id: "t3", text: "그룹 공지사항" },
        { id: "t4", text: "금융지주 공지사항" },
        { id: "t5", text: "그룹 경조사" },
        { id: "t6", text: "금융지주 경조사" },
    ];

    function onSelect(item) {
        setSelectedId(item.id);
        setIsOpen(false);
        console.log(item.text);
        setSelectedText(item.text)
    }

    return (
        <CommonBottomDialog
            open={isOpen}
            onOpenChange={setIsOpen}
            title={
                <>
                    게시판을<br /><em>선택</em>해 주세요
                </>
            }
            trigger={
                <Button className="dropdown-button">{selectedText}</Button>
            }
        >
            {/* 선택 목록 */}
            <SheetList
                listItems={sheetListItems}
                selectedId={selectedId}
                selectHandler={onSelect}
            />

        </CommonBottomDialog>
    );
}

export default CommonBottomDialogSample2;
