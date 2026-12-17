import { useState } from "react";
import CommonDropDown from "@/components/common/CommonDropDown/CommonDropDown";

function CommonDropDownSample() {
    const options = [
        { value: "all", label: "전체" },
        { value: "opt1", label: "금융지주" },
        { value: "opt2", label: "화재" },
        { value: "opt3", label: "증권" },
        { value: "opt4", label: "캐피탈" },
        { value: "opt5", label: "대체투자" },
    ];

    const [selectedCategory, setSelectedCategory] = useState("");

    const onChangeHandler = (value) => {
        console.log("선택된 value:", value);
        setSelectedCategory(value);
    }

    return (
        <>
            <CommonDropDown
                items={options}
                placeholder="선택해 주세요."
                onChange={onChangeHandler}
            />
            <p>현재 선택된 값: {selectedCategory || "없음"}</p>
        </>
    )
}

export default CommonDropDownSample;
