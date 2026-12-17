import styles from './DetailToggle.module.css';
import { useId, useState } from 'react';
import FormLayout from "@/components/common/Layout/FormLayout";
import FormRow from "@/components/common/Layout/FormRow";
import FormItem from "@/components/common/Input/FormItem";
import SearchInput from "@/components/common/Input/SearchInput";
import IconButton from "@/components/common/Button/IconButton";
import CommonDropDown from "@/components/common/CommonDropDown/CommonDropDown";
import { MagnifyingGlassIcon, MixerHorizontalIcon } from "@radix-ui/react-icons";

function DetailToggle({
    open,
    openHandler,
    defaultOpen = false,
    onSearch,
    onChange,
}) {

    const id = useId();
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const expanded = open ?? internalOpen;
    const [keyword, setKeyword] = useState('');
    const [filters, setFilters] = useState({
        unit: '1',
        sort: 'premium-desc',
        category: 'all',
        status: 'all',
    });
    const toggleFilters = () => {
        if (open === undefined) setInternalOpen((previous) => !previous);
        openHandler?.(!expanded);
    };
    // 드롭다운별 옵션을 객체로 관리합니다.
    const options = {
        unit: [
            { value: "1", label: "백만원단위" },
            { value: "2", label: "십만단위" },
            { value: "3", label: "만단위" },
        ],
        sort: [
            { value: "premium-desc", label: "당사 보험료 높은순" },
            { value: "premium-asc", label: "당사 보험료 낮은순" },
        ],
        category: [
            { value: "all", label: "전체(분류)" },
            { value: "holding", label: "금융지주" },
            { value: "fire", label: "화재" },
            { value: "securities", label: "증권" },
            { value: "capital", label: "캐피탈" },
            { value: "investment", label: "대체투자" },
        ],
        status: [
            { value: "all", label: "전체(상태)" },
            { value: "active", label: "진행중" },
            { value: "completed", label: "완료" },
        ],
    };

    const onChangeHandler = (field, value) => {
        const nextFilters = { ...filters, [field]: value };
        setFilters(nextFilters);
        onChange?.(nextFilters);
    };

    const search = () => onSearch?.({ keyword: keyword.trim(), ...filters });

    return (
        <>
            <FormLayout>
                <FormItem
                    htmlFor={`${id}-search`}
                    bodyAction={
                        <IconButton
                            type="button"
                            icon={<MixerHorizontalIcon width={24} height={24} />}
                            size="md"
                            style={{ width: "48px", height: "48px" }}
                            onClick={toggleFilters}
                            className={expanded ? styles.active : ''}
                            aria-expanded={expanded}
                        >
                            {expanded ? '상세 필터 접기' : '상세 필터 펼치기'}
                        </IconButton>
                    }
                >
                    <SearchInput
                        id={`${id}-search`}
                        value={keyword}
                        onChange={(event) => setKeyword(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
                                event.preventDefault();
                                search();
                            }
                        }}
                        autoComplete="off"
                        placeholder="거래처명을 검색해 주세요."
                        endAction={
                            <IconButton
                                type="button"
                                icon={<MagnifyingGlassIcon width={24} height={24} />}
                                variant="borderless"
                                onClick={search}
                            >
                                검색
                            </IconButton>
                        }
                    />
                </FormItem>

                <div id={`${id}-filters`} hidden={!expanded}>
                    {expanded &&
                        <FormLayout>
                            <FormItem>
                                <CommonDropDown
                                    items={options.unit}
                                    value={filters.unit}
                                    placeholder="단위 선택"
                                    onChange={(value) => onChangeHandler("unit", value)}
                                />
                            </FormItem>
                            <FormItem>
                                <CommonDropDown
                                    items={options.sort}
                                    value={filters.sort}
                                    placeholder="정렬 선택"
                                    onChange={(value) => onChangeHandler("sort", value)}
                                />
                            </FormItem>
                            <FormRow>
                                <FormItem>
                                    <CommonDropDown
                                        items={options.category}
                                        value={filters.category}
                                        placeholder="전체(분류)"
                                        onChange={(value) => onChangeHandler("category", value)}
                                    />
                                </FormItem>
                                <FormItem>
                                    <CommonDropDown
                                        items={options.status}
                                        value={filters.status}
                                        placeholder="전체(상태)"
                                        onChange={(value) => onChangeHandler("status", value)}
                                    />
                                </FormItem>
                            </FormRow>
                        </FormLayout>
                    }
                </div>
            </FormLayout>
        </>
    )
}

export default DetailToggle;
