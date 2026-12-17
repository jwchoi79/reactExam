import { useState } from "react";
import CommonAlertDialog from "@/components/common/CommonAlertDialog/CommonAlertDialog";

function CommonAlertDialogSample() {
    // 팝업 상태를 부모에서 변경하는 트리거 없는 사용 예시입니다.
    const [isExternalDialogOpen, setIsExternalDialogOpen] = useState(false);

    function openExternalDialog() {
        setIsExternalDialogOpen(true);
    }

    function closeExternalDialog() {
        setIsExternalDialogOpen(false);
    }

    function confirmExternalDialog() {
        alert("외부에서 연 팝업을 확인했습니다.");
        setIsExternalDialogOpen(false);
    }

    return (
        <>
            <div style={{ display: "flex", gap: "10px" }}>
                <CommonAlertDialog
                    triggerText="알림 열기"
                    title={<>접속을<br /><em>종료</em>하시겠습니까?</>}
                    description={<>접속을 종료하면<br />작성한 텍스트로 자동 변환됩니다.</>}
                    showCancel={true}
                    onCancel={() => alert("팝업 취소!")}
                    onConfirm={() => alert("팝업 확인!")}
                />

                <CommonAlertDialog
                    triggerText="접속 종료 버튼"
                    title={<>접속을<br /><em>종료</em>하시겠습니까?</>}
                >
                    <div className="box-type1">
                        <dl>
                            <dt>상세 내용</dt>
                            <dd>00.00.00 - 00.00.00<br />1일마다 이용 가능</dd>
                        </dl>
                    </div>
                </CommonAlertDialog>

                <CommonAlertDialog
                    trigger={
                        <button
                            type="button"
                            style={{
                                border: "1px solid #666",
                                borderRadius: "16px",
                                padding: "8px",
                                display: "inline-flex",
                                alignItems: "center",
                            }}
                        >
                            외부 디자인 버튼
                        </button>
                    }
                    title="외부 디자인 버튼으로 연 팝업"
                >
                    내용
                </CommonAlertDialog>

                {/* 팝업 내부 트리거 없이 바깥 버튼과 state로 제어하는 예시입니다. */}
                <button type="button" onClick={openExternalDialog} style={{ border: "2px dashed green", padding: "5px", borderRadius: "20px" }}>
                    외부에서 팝업 열기
                </button>

                <CommonAlertDialog
                    open={isExternalDialogOpen}
                    onOpenChange={setIsExternalDialogOpen}
                    title={<>외부 버튼으로 <em>팝업</em>을 열었습니다.</>}
                    description="이 팝업에는 내부 트리거 버튼이 없습니다."
                    showCancel={true}
                    onCancel={closeExternalDialog}
                    onConfirm={confirmExternalDialog}
                />
            </div>
        </>
    );
}

export default CommonAlertDialogSample;
