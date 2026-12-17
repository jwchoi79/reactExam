import { useState } from "react";
import CommonCheckbox from "@/components/common/Selection/CommonCheckbox";
import CommonRadio from "@/components/common/Selection/CommonRadio";
import CommonSwitch from "@/components/common/Selection/CommonSwitch";
import CommonToggle from "@/components/common/Selection/CommonToggle";
import { CheckIcon } from "@radix-ui/react-icons";

function SelectionSample() {

    const [checkItems, setCheckItems] = useState([
        { id: "chk01", hidden: "사과", value: "apple", checked: true },
        { id: "chk02", label: "오렌지", value: "orange", checked: false },
        { id: "chk03", label: "수박", value: "watermelon", checked: false },
    ]);

    const [checkItems2, setCheckItems2] = useState([
        { id: "chk1", label: "디자이너", value: "desn", checked: false },
        { id: "chk2", label: "퍼블리셔", value: "pub", checked: false },
        { id: "chk3", label: "개발자", value: "dev", checked: true },
    ]);

    const [checkItems3, setCheckItems3] = useState([
        { id: "a1", label: "부장", value: "a", checked: true },
        { id: "a2", label: "차장", value: "b", checked: true },
        { id: "a3", label: "과장", value: "c", checked: true },
        { id: "a4", label: "대리", value: "d", checked: true },
        { id: "a5", label: "주임", value: "e", checked: true },
        { id: "a6", label: "사원", value: "f", checked: true },
    ]);

    // const handleChange = (setItems) => {
    //     return (nextChecked, targetItem, targetIndex) => {
    //         console.log("선택 항목:", targetItem, "/ checked 값:", nextChecked, "/ index 값:", targetIndex);
    //         setItems((prevItems) => {
    //             return prevItems.map((item) => {
    //                 if (item.id === targetItem.id) {
    //                     return {
    //                         ...item,
    //                         checked: nextChecked,
    //                     };
    //                 }
    //                 return item;
    //             });
    //         });
    //     };
    // };

    // 특정 배열(setItems)에서 클릭한 항목 하나만 checked를 바꾸는 역할
    const toggleItemChecked = (setItems, nextChecked, targetItem, targetIndex) => {
        console.log("선택 항목:", targetItem, "/ checked 값:", nextChecked, "/ index 값:", targetIndex);

        setItems((prevItems) =>
            prevItems.map((item) =>
                item.id === targetItem.id ? { ...item, checked: nextChecked } : item
            )
        );
    };

    // 각 체크박스 그룹이 직접 쓰는 이벤트 핸들러
    const handleCheck1 = (nextChecked, targetItem, targetIndex) => {
        toggleItemChecked(setCheckItems, nextChecked, targetItem, targetIndex);
    };

    const handleCheck2 = (nextChecked, targetItem, targetIndex) => {
        toggleItemChecked(setCheckItems2, nextChecked, targetItem, targetIndex);
    };

    const handleCheck3 = (nextChecked, targetItem, targetIndex) => {
        toggleItemChecked(setCheckItems3, nextChecked, targetItem, targetIndex);
    };

    const radioItems = [
        { id: "ra01", label: "어머니", value: "mama" },
        { id: "ra02", label: "아버지", value: "fafa" },
        { id: "ra03", label: "삼촌", value: "uncle" },
    ];

    const radioItems2 = [
        { id: "rdo1", label: "수학", value: "math" },
        { id: "rdo2", label: "과학", value: "science" },
        { id: "rdo3", label: "영어", value: "eng" },
    ];

    const radioItems3 = [
        { hidden: "가결", value: "1" },
        { hidden: "부결", value: "2" },
        { label: "조건부가결", value: "3" },
        { label: "기타", value: "4" },
    ];

    const radioItems4 = [
        { label: "1" },
        { label: "2" },
        { label: "3" },
        { label: "4" },
        { label: "5" }, //index: 4
    ];

    const radioItems5 = [
        { id: "t1", label: "07:00 - 16:00", value: "time1" },
        { id: "t2", label: "07:30 - 16:30", value: "time2" },
        { id: "t3", label: "08:00 - 17:00", value: "time3" },
    ];

    const [rdo, setRdo] = useState("mama");
    const [rdo2, setRdo2] = useState("science");
    const [rdo3, setRdo3] = useState("2");
    const [rdo4, setRdo4] = useState("4");
    const [rdo5, setRdo5] = useState(null);

    const rdoChange = (nextRdo) => {
        setRdo(nextRdo);
        console.log(nextRdo);
    }
    const rdoChange2 = (nextRdo2) => {
        setRdo2(nextRdo2);
        console.log(nextRdo2);
    }

    const rdoChange3 = (nextRdo3) => {
        setRdo3(nextRdo3);
        console.log(nextRdo3);
    }

    const rdoChange4 = (nextRdo4) => {
        setRdo4(nextRdo4);
        console.log(nextRdo4);
    }

    const rdoChange5 = (nextRdo5) => {
        setRdo5(nextRdo5);
        console.log(nextRdo5);
    }

    const [isSwitched, setIsSwitched] = useState(false);
    const [switchValue, setSwitchValue] = useState(true);

    const switchHandler = (nextSwitch) => {
        setIsSwitched(nextSwitch);
        console.log(nextSwitch);
    }

    const onSwitchValue = (nextValue) => {
        setSwitchValue(nextValue);
        console.log(nextValue);
    }

    const [isToggle, setIsToggle] = useState(false);
    const isToggleHandler = (e) => {
        const nextChecked = e.target.checked;
        setIsToggle(nextChecked);
        console.log(nextChecked);
    }

    return (
        <div className="guide_btns">
            <div className="guide_btns__item">
                <h3>체크박스</h3>
            </div>
            <div className="guide_btns__item">
                <CommonCheckbox items={checkItems} onCheckedChange={handleCheck1} />
            </div>
            <div className="guide_btns__item">
                <CommonCheckbox items={checkItems2} vertical={true} onCheckedChange={handleCheck2} />
            </div>
            <div className="guide_btns__item">
                <CommonCheckbox items={checkItems3} noCircle onCheckedChange={handleCheck3} />
            </div>

            <div className="guide_btns__item">
                <h3>라디오버튼</h3>
            </div>
            <div className="guide_btns__item">
                <CommonRadio items={radioItems} value={rdo} onChange={rdoChange} />
            </div>
            <div className="guide_btns__item">
                <CommonRadio items={radioItems2} vertical={true} value={rdo2} onChange={rdoChange2} />
            </div>
            <div className="guide_btns__item">
                <CommonRadio items={radioItems3} value={rdo3} onChange={rdoChange3} />
            </div>
            <div className="guide_btns__item">
                <CommonRadio items={radioItems4} value={rdo4} onChange={rdoChange4} groupBox />
            </div>
            <div className="guide_btns__item">
                <CommonRadio
                    items={radioItems5}
                    selectedBadge="설정됨"
                    value={rdo5}
                    onChange={rdoChange5}
                    groupBox
                    vertical
                    varient="timeList"
                />
            </div>

            <div className="guide_btns__item">
                <h3>스위치</h3>
            </div>
            <div className="guide_btns__item">
                <CommonSwitch checked={isSwitched} defaultChecked={isSwitched} onChecked={switchHandler} label="임시라벨" />
            </div>
            <div className="guide_btns__item">
                <CommonSwitch checked={switchValue} onChecked={onSwitchValue} hidden="임시라벨" />
            </div>

            <div className="guide_btns__item">
                <h3>토글버튼</h3>
            </div>
            <div className="guide_btns__item">
                <CommonToggle
                    checked={isToggle}
                    onChange={isToggleHandler}
                    icon={<CheckIcon width={16} height={16} />}
                    text={"내게 쓰기"}
                />
            </div>
        </div>
    )
}

export default SelectionSample;
