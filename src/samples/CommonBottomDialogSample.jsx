import { useState } from "react";
import CommonBottomDialog from "@/components/common/CommonBottomDialog/CommonBottomDialog";
import Button from "@/components/common/Button/Button";
import EnvelopeIcon from "@/components/common/icons/EnvelopeIcon";
import AiResult from "@/components/content/AiResult/AiResult";

function CommonBottomDialogSample() {
    const [isOpen, setIsOpen] = useState(false);


    function closeDialog() {
        setIsOpen(false);
    }

    function confirmDialog() {
        alert("확인되었습니다.");
        setIsOpen(false);
    }

    const itemsArray = [
        {
            title: "전자결재",
            lists: [
                "실행품의 디자인 플그램 피그마 계약 연장",
                "00년 3분기 개인 정보 수탁 업체 관리 및 주의사항 건",
                "배우자 출산휴가 신청 관련 건",
                "실행품의 디자인 프로그램 피그마 계약 연장"
            ],
        },
        {
            title: "메일",
            lists: [
                "Edge 브라우저 업그레이드 진행 작업",
                "네이버 파이낸셜 펫보험 개발 관련",
                "접수 안내 컨텐츠",
                "메리츠원 미팅 문서 업데이트 추가 및 수정된 내용 공유 건",
                "PC 화면구성 팝업 추가"
            ]
        }
    ];

    return (
        <CommonBottomDialog
            open={isOpen}
            onOpenChange={setIsOpen}
            title={
                <>
                    요청하신 내용에 대한<br /><em>답변</em>입니다.
                </>
            }
            description="AI가 생성한 내용은 오류가 있을 수 있습니다."
            ratio="1-2"
            trigger={
                <Button varient="special" size="xs" icon={<EnvelopeIcon width={24} height={24} />} iconPosition="start">바텀 다이얼로그 열기</Button>
            }
            footer={
                <>
                    <Button varient="line" size="lg" onClick={closeDialog}>취소</Button>
                    <Button varient="primary" size="lg" onClick={confirmDialog}>확인</Button>
                </>
            }
        >
            {/* AI 결과내용 */}
            <AiResult
                resultItems={itemsArray}
            />
        </CommonBottomDialog>
    );
}

export default CommonBottomDialogSample;
