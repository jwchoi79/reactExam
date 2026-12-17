import { useState } from "react";
import CommonFullDialog from "@/components/common/CommonFullDialog/CommonFullDialog";
import Button from "@/components/common/Button/Button";
import Notice from "@/components/content/Notice/Notice";
import CommonRadio from "@/components/common/Selection/CommonRadio";

function CommonFullDialogSample() {
    const [isOpen, setIsOpen] = useState(false);

    function saveDialog() {
        alert("저장되었습니다.");
        setIsOpen(false);
    }

    const radioItems5 = [
        { id: "t1", label: "07:00 - 16:00", value: "time1" },
        { id: "t2", label: "07:30 - 16:30", value: "time2" },
        { id: "t3", label: "08:00 - 17:00", value: "time3" },
        { id: "t4", label: "08:30 - 17:30", value: "time4" },
        { id: "t5", label: "09:00 - 18:00", value: "time5" },
        { id: "t6", label: "09:30 - 18:30", value: "time6" },
        { id: "t7", label: "10:00 - 19:00", value: "time7" },
    ];

    const [rdo5, setRdo5] = useState("time1");

    const rdoChange5 = (nextRdo5) => {
        setRdo5(nextRdo5);
        console.log(nextRdo5);
    }

    const dummyItems = [
        "기본값은 09:00 - 18:00로 설정되며, 탄력근무제 유형 변경 시에는 익일부터 적용됩니다.",
    ];

    return (
        <CommonFullDialog
            open={isOpen}
            onOpenChange={setIsOpen}
            title="탄력근무 변경"
            trigger={
                <Button varient="soft" size="md">탄력근무 변경 팝업호출</Button>
            }
            footer={
                <>
                    <button type="button" className="btn-primary" onClick={saveDialog}>저장</button>
                </>
            }
        >
            <CommonRadio
                items={radioItems5}
                selectedBadge="설정됨"
                value={rdo5}
                onChange={rdoChange5}
                vertical={true}
                groupBox
                varient="timeList"
            />
            <Notice noticeItems={dummyItems} title={"주의사항"} className="mgt40" />
        </CommonFullDialog>
    );
}

export default CommonFullDialogSample;
