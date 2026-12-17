import DataTable from "@/components/common/DataTable/DataTable";

export default function DataTableSample() {

    const colArray = [44, 112, 80, 88];
    const thArray = ["차수", "결재자", "상태", "일시"];
    const itemArray = [
        { payer: "김에코님 장기보상리스크파트", status: "기안", date: "00.00.00 00:00", read: true },
        { payer: "최타타팀장 IT개발파트", status: "결재<br>일반결재", date: "00.00.00 00:00", read: true },
        { payer: "김나나라님 일반보험FLOW파트", status: "결재<br>일반결재", date: "00.00.00 00:00", read: true },
        { payer: "김메리님 정보지원파트", status: "전결", date: "00.00.00 00:00", read: true },
        { payer: "홍길동팀장 장기보상리스크파트", status: "결재안함", date: "-", read: false },
        { payer: "박타타타팀장 일반보험FLOW파트", status: "대기<br>일반결재", date: "-", read: false },
        { payer: "최인디님 일반보험FLOW파트", status: "대기<br>일반결재", date: "-", read: false },
        { payer: "찌리지팀장 일반보험FLOW파트", status: "대기<br>일반결재", date: "-", read: false },
    ];

    return (
        <DataTable
            caption={"결재선 정보 목록"}
            colPercents={colArray}
            thTitles={thArray}
            tdItems={itemArray}
        />
    )
}
