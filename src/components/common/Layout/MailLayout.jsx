import styles from './Layout.module.css';
import SubHeader from "@/components/common/Header/SubHeader";
import { useState } from "react";
import CommonBottomDialog from "@/components/common/CommonBottomDialog/CommonBottomDialog";
import Button from "@/components/common/Button/Button";
import SheetList from "@/components/content/SheetList/SheetList";
import CommonTopDialog from "@/components/common/CommonTopDialog/CommonTopDialog";
import MailList from "@/components/content/MailList/MailList";

const MailLayout = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [selectedId, setSelectedId] = useState("t2");
    const [selectedText, setSelectedText] = useState("보낸 편지함");

    const [selectedMailIds, setSelectedMailIds] = useState([]);
    const [mailItems, setMailItems] = useState([
        { id: "mail1", subject: "Edge 브라우저 업그레이드 진행 작업 안내", date: "00.00.00 00:00" },
        { id: "mail2", subject: "모바일 무사고전환배서 기획리뷰", date: "00.00.00 00:00", hasAttachment: true },
        { id: "mail3", subject: "접수 안내 컨텐츠", date: "00.00.00 00:00", starred: true },
        { id: "mail4", subject: "PC 화면구성 팝업 추가", date: "00.00.00 00:00", hasAttachment: true },
        { id: "mail5", subject: "메리츠원 미팅 문서 업데이트 추가 안내", date: "00.00.00 00:00", hasAttachment: true },
        { id: "mail6", subject: "네이버 파이낸셜 펫보험 개발 관련", date: "00.00.00 00:00", starred: true },
        { id: "mail7", subject: "보장분석 PC 구성화면", date: "00.00.00 00:00", hasAttachment: true, starred: true },
        { id: "mail8", subject: "정보를 쉽게 검색하고 업무를 빠르게 처리하세요", date: "00.00.00 00:00" },
    ]);

    const sheetListItems = [
        { id: "t1", text: "받은 편지함" },
        { id: "t2", text: "보낸 편지함" },
        { id: "t3", text: "보낼 편지함" },
        { id: "t4", text: "임시 보관함" },
        { id: "t5", text: "정크 메일" },
        { id: "t6", text: "지운 편지함" },
    ];

    function onSelect(item) {
        setSelectedId(item.id);
        setIsOpen(false);
        console.log(item.text);
        setSelectedText(item.text)
    }


    const [is2Open, setIs2Open] = useState(false);

    function handleTopDialogOpenChange(open) {
        setIs2Open(open);
        if (!open) setSelectedMailIds([]);
    }

    return (
        <>
            <div className={styles["page-wrap"]} style={{ position: "relative" }}>
                <SubHeader title="메일" style={{ position: "fixed" }} />
                <div
                    className={styles["content"]}
                    style={{ marginTop: "0", overflowY: is2Open ? "hidden" : "auto" }}
                >
                    <div className={styles["content-inner"]} style={{ width: "100%" }}>


                        <div style={{ padding: "16px 0" }}>
                            {/* 본문내용 들어가는 영역 */}
                            <CommonBottomDialog
                                open={isOpen}
                                onOpenChange={setIsOpen}
                                title={
                                    <>
                                        확인하실 메일함을<br /><em>선택</em>해 주세요
                                    </>
                                }
                                trigger={
                                    <Button className={styles["dropdown-button"]}>{selectedText}</Button>
                                }
                            >
                                <SheetList
                                    listItems={sheetListItems}
                                    selectedId={selectedId}
                                    selectHandler={onSelect}
                                />

                            </CommonBottomDialog>
                        </div>


                        {/* 체크박스 메일함 목록 */}
                        <MailList
                            member="김메리팀장"
                            items={mailItems}
                            selectedIds={selectedMailIds}
                            onSelectionChange={(ids) => {
                                setIs2Open(ids.length > 0);
                                setSelectedMailIds(ids);
                            }}
                        />

                    </div>
                </div>
                {/* <div className={styles["fixed-bottom"]}>
                    <div className={styles["bottom-group"]}>

                    </div>
                </div> */}
            </div >

            {/* Top 다이얼로그 */}
            < CommonTopDialog
                open={is2Open}
                onOpenChange={handleTopDialogOpenChange}
                title={
                    <>
                        보낸 편지함 관리
                    </>
                }
                ratio="1-1-1"
                footer={
                    <>
                        <Button varient="line" size="xs">전체선택</Button>
                        <Button varient="line" size="xs">삭제</Button>
                        <Button varient="line" size="xs">다시보내기</Button>
                    </>
                }
            >
            </CommonTopDialog >
        </>
    )
}

export default MailLayout;
