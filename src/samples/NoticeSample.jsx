import Notice from "@/components/content/Notice/Notice";

function NoticeSample() {
    const dummyItems = [
        "점심시간(12:00 - 13:00)의 경우 근무시간에서 제외됩니다.",
        "근무시작시간은 당일 변경할 수 없습니다.",
        "월간 총 근무 가능시간 내에서만 조정 가능합니다.\n(1개월 기간 : 매월 21일 - 익월 20일)",
        "근무시간 변경 후에는 아래의 주간/야간 근무시간 변경 버튼을 필히 클릭해야 반영됩니다.",
        "주간 금누시간(- 18시까지 근무시간), 야간 근무시간(18시 - 22시까지 근무시간), 심야근무는 신청불가합니다.",
        "주간 근무 변경 후 8h을 초과하거나 6시, 6시30분 근무시간 설정 시 부서장 결재를 받아야하며, 주간 근무시간 변경 후 8h 이하인 경우는 자동반영됩니다.",
    ];

    return (
        <Notice noticeItems={dummyItems} title={"주의사항"} />
    )
}

export default NoticeSample;