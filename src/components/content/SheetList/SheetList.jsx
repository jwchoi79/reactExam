import styles from "./SheetList.module.css";
import { useState } from "react";

function SheetList({
    listItems = [],
    selectedId,
    defaultValue, // 20261203: 최초 선택할 항목의 id
    selectHandler,
}) {
    // 20261203: defaultValue로 초기화하고, selectedId가 전달되면 해당 값을 우선 사용
    const [internalSelectedId, setInternalSelectedId] = useState(defaultValue);
    const currentSelectedId = selectedId !== undefined ? selectedId : internalSelectedId;

    return (
        <div className={styles["sheet-list"]}>
            <ul>
                {listItems.length > 0 &&
                    listItems.map((item) => {
                        // 20261203: 현재 선택값으로 on 클래스와 aria-pressed 적용 여부 결정
                        const isSelected = item.id === currentSelectedId;

                        return (
                            <li key={item.id} className={isSelected ? styles.selected : undefined}>
                                <button
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => {
                                        // 20261203: 클릭한 항목으로 내부 선택 상태 변경
                                        setInternalSelectedId(item.id);
                                        selectHandler?.(item);
                                    }}
                                >
                                    {item.text}
                                </button>
                            </li>
                        )
                    })
                }
            </ul>
        </div>
    )
}

export default SheetList;
