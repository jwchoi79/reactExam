import ScheduleCard from "@/components/content/ScheduleCard/ScheduleCard";

function DailyScheduleCardSample() {
    const dummyItems = [
        {
            id: "s1",
            subject: "탄력근무 유형",
            isModifier: true,
            isLink: false,
            lists: [
                { id: "l1", tit: "근무시간", txt: "09:00 - 18:00" },
            ]
        },
        {
            id: "s2",
            subject: "휴가",
            isModifier: true,
            isLink: false,
            lists: [
                { id: "l1", tit: "유형", txt: "연차(4h)" },
                { id: "l2", tit: "사용시간", txt: "14:00 - 18:00" },
            ]
        },
        {
            id: "s3",
            subject: "메리츠원 기획/디자인 리뷰 회의",
            isModifier: false,
            isLink: true,
            lists: [
                { id: "l1", tit: "시간", txt: "00.00.00 00:00 - 00:00" },
                { id: "l2", tit: "장소", txt: "화재/강북사옥/8F (회의실3)" },
                { id: "l3", tit: "작성자", txt: "김메리님/일반보험FLOW심사파트" },
                { id: "l4", tit: "참석자", txt: "이에코, 박라라, 최인디, 정타타" },
            ]
        },
        {
            id: "s4",
            subject: "메리츠원 개발지원 일정",
            isModifier: false,
            isLink: true,
            lists: [
                { id: "l1", tit: "시간", txt: "00.00.00 00:00 - 00.00.00 00:00" },
                { id: "l2", tit: "장소", txt: "서울특별시 중구 칠패로 28 00층" },
                { id: "l3", tit: "작성자", txt: "김메리님/일반보험FLOW심사파트" },
            ]
        },
        {
            id: "s5",
            subject: "비공개 회의",
            isModifier: false,
            isLink: true,
            lists: [
                { id: "l1", tit: "시간", txt: "00.00.00 00:00 - 00.00.00 00:00" },
                { id: "l2", tit: "장소", txt: "비공개" },
                { id: "l3", tit: "작성자", txt: "비공개" },
                { id: "l4", tit: "참석자", txt: "비공개" },
            ]
        },
    ];

    const selectedMember = "김메리";

    return (
        <ScheduleCard
            schItems={dummyItems}
            isMember={selectedMember}
        />
    )
}

export default DailyScheduleCardSample;