import { useId, useState } from "react";
import { ExclamationTriangleIcon } from "@radix-ui/react-icons";
import Input from "@/components/common/Input/Input";
import styles from "./Input.module.css";

/**
 * AutoComplete의 절차형 버전입니다.
 * 별도 헬퍼 함수를 오가지 않고 아래 순서대로 읽을 수 있게 구성했습니다.
 * 1. items 형태 통일
 * 2. 검색어 필터링
 * 3. input 렌더링
 * 4. 검색 결과와 강조 문구 렌더링
 */
function AutoComplete({
    items = [],
    value = "",
    onChange,
    onSelect,
    noResultsText = (
        <>
            입력하신 키워드의
            <br />
            검색 결과가 없습니다.
        </>
    ),
    ...props
}) {
    const listId = useId();
    const [isOpen, setIsOpen] = useState(false);
    const query = String(value).trim().toLocaleLowerCase();

    // 검색어가 포함된 항목만 목록에 남깁니다.
    const filteredItems = query
        ? items.filter((item) =>
            item.label.toLocaleLowerCase().includes(query)
        )
        : [];

    // 입력 변경 후 검색어가 존재할 때 결과 레이어를 표시합니다.
    const showList = isOpen && query.length > 0;

    return (
        <div className={styles["autocomplete-input"]}>
            <Input
                {...props}
                value={value}
                onChange={(event) => {
                    // 새 입력이 시작되면 결과 목록을 열고 원래 event를 부모에 전달합니다.
                    setIsOpen(true);
                    //onChange?.(event); //옵셔널 체이닝
                    if (onChange) {
                        onChange(event);
                    }
                }}
                role="combobox"
            />

            {showList && (
                filteredItems.length > 0 ? (
                    <div className={styles["filter-wrap"]}>
                        <ul
                            id={listId}
                            className={styles["filter-list"]}
                            role="listbox"
                        >
                            {filteredItems.map((item, index) => {
                                const label = item.label;

                                // 각 결과에서 검색어가 처음 등장하는 위치를 찾습니다.
                                // 같은 검색어가 반복되면 모든 일치 부분을 강조합니다.
                                /* 정규표현식을 사용하는 난해하지만 단순한 코드
                                const escapedQuery = query.replace(
                                    /[.*+?^${}()|[\]\\]/g,
                                    "\\$&"
                                );

                                const parts = label.split(
                                    new RegExp(`(${escapedQuery})`, "gi")
                                ); */

                                // 정규표현식 대신 일반코드로 변경
                                // indexOf로 왼쪽부터 일치 위치를 찾습니다.
                                const parts = [];
                                const lowerLabel = label.toLocaleLowerCase();
                                let readIndex = 0;
                                // lowerLabel 문자열에서 query가 등장하는 위치를 찾되, readIndex 위치부터 검색한다는 의미입니다.
                                let matchIndex = lowerLabel.indexOf(query, readIndex);

                                while (matchIndex !== -1) {
                                    // 검색어 앞에 일반 문구가 있으면 먼저 추가합니다.
                                    if (matchIndex > readIndex) {
                                        // 예컨데, slice(0,3)은 0부터 2까지 잘라서 반환 
                                        parts.push({
                                            text: label.slice(readIndex, matchIndex),
                                            isMatch: false,
                                        });
                                    }

                                    // 검색어와 일치하는 문구를 강조 대상으로 추가합니다.
                                    parts.push({
                                        text: label.slice(
                                            matchIndex,
                                            matchIndex + query.length
                                        ),
                                        isMatch: true,
                                    });

                                    // 방금 찾은 검색어 다음 위치부터 다시 검색합니다.
                                    readIndex = matchIndex + query.length;
                                    matchIndex = lowerLabel.indexOf(query, readIndex);
                                }

                                // 마지막 검색어 뒤에 남은 일반 문구를 추가합니다.
                                if (readIndex < label.length) {
                                    // 예컨데, slice(5)는 5부터 끝까지 잘라서 반환 
                                    parts.push({
                                        text: label.slice(readIndex),
                                        isMatch: false,
                                    });
                                }

                                return (
                                    <li
                                        key={item.value}
                                        className={styles["filter-item"]}
                                    >
                                        <button
                                            id={`${listId}-option-${index}`}
                                            type="button"
                                            className={styles["filter-button"]}

                                            // 클릭 직전에 발생하는 포커스 이동이나 blur 방지
                                            onMouseDown={(event) => {
                                                event.preventDefault();
                                            }}
                                            // 실제 선택, 저장, 메뉴 닫기 등을 처리
                                            onClick={() => {
                                                // 부모에는 원본 item과 화면 표시 문구를 함께 전달합니다.
                                                //onSelect?.(item, label);
                                                if (onSelect) {
                                                    onSelect(item, label);
                                                }
                                                setIsOpen(false);
                                            }}
                                        >
                                            {parts.map((part, partIndex) => {
                                                return part.isMatch ? (
                                                    <mark
                                                        key={partIndex}
                                                        className={styles.highlight}
                                                    >
                                                        {part.text}
                                                    </mark>
                                                ) : (
                                                    part.text
                                                );
                                            })}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ) : (
                    <div className={styles["filter-empty"]}>
                        <ExclamationTriangleIcon
                            width={32}
                            height={32}
                            aria-hidden="true"
                        />
                        <p className={styles["empty-text"]}>{noResultsText}</p>
                    </div>
                )
            )}
        </div>
    );
}

export default AutoComplete;
