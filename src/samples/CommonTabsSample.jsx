import CommonTabs from "@/components/common/CommonTabs/CommonTabs";
import { useState } from "react";

function CommonTabsSample() {
    const [selectedTab, setSelectedTab] = useState("itfs");

    function handleTabChange(nextValue) {
        console.log(nextValue);
        setSelectedTab(nextValue);
    }

    return (
        <>
            <div className="guide_btns">
                <div className="guide_btns__item">
                    <CommonTabs scrollable
                        tabs={[
                            { value: "tab1", label: "전체", content: "콘텐츠 내용 1 본문입니다.", isNew: true },
                            { value: "tab2", label: "메일", content: "콘텐츠 내용 2 본문입니다.", isNew: true },
                            { value: "tab3", label: "결재", content: "콘텐츠 내용 3 본문입니다." },
                            { value: "tab4", label: "회의", content: "콘텐츠 내용 4 본문입니다." },
                            { value: "tab5", label: "일정", content: "콘텐츠 내용 5 본문입니다." },
                            { value: "tab6", label: "DM", content: "콘텐츠 내용 6 본문입니다." },
                        ]}
                    />
                </div>
                <div className="guide_btns__item">
                    <CommonTabs
                        tabs={[
                            { value: "mine", label: "내 결재함", content: "내 결재함 콘텐츠 내용입니다." },
                            { value: "itfs", label: "ITSM/FMS", content: "ITSM/FMS 콘텐츠 내용입니다." },
                            { value: "etc", label: "부서/기타함", content: "부서/기타함 콘텐츠 내용입니다." },
                        ]}
                        defaultValue="itfs"
                        onValueChange={handleTabChange}
                    />
                </div>
                <p>현재 선택: {selectedTab}</p>
            </div>
        </>
    )
}

export default CommonTabsSample;

// tabs = defaultTabs,
// 	defaultValue,
// 	value,
// 	onValueChange,
// 	scrollable = false,
