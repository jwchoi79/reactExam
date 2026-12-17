import Input from "@/components/common/Input/Input";
import FormItem from "@/components/common/Input/FormItem";
import AutoComplete from "@/components/common/Input/AutoComplete";
import Button from "@/components/common/Button/Button";
import IconButton from "@/components/common/Button/IconButton";
import SearchInput from "@/components/common/Input/SearchInput";
import { Cross2Icon, MagnifyingGlassIcon, MixerHorizontalIcon } from "@radix-ui/react-icons";
import { useState, useRef } from "react";
import TagifyInput from "@/components/common/Input/TagifyInput";
import ResidentNumberInput from "@/components/common/Input/ResidentNumberInput";

function InputSample() {
    const [varifyText, setVarifyText] = useState("");
    const [pwdText, setPwdText] = useState("");
    const [price, setPrice] = useState("");
    const [address, setAddress] = useState("서울특별시 종로구 숭인동1가길 205동 1001호 주소가 길어질경우에는 말줄임처리가 됩니다 주소가 길어질경우에는 말줄임처리가 됩니다 주소가 길어질경우에는 말줄임처리가 됩니다 ");
    const [keyword, setKeyword] = useState("");
    // 입력 중인 문자열과 자동검색에서 선택한 항목을 구분합니다.
    const [selectedKeywordItem, setSelectedKeywordItem] = useState(null);
    const keywordData = [
        "서울특별시 종로구 숭인동",
        "서울특별시 종로구 숭인1동",
        "서울특별시 종로구 숭인2동",
        "숭인동 주민센터",
        "숭인1동 주민센터",
        "숭인2동 주민센터",
        "동묘앞역 (1호선·6호선) 숭인동 방면",
        "신설동역 (1호선·2호선·우이신설선) 숭인동 출구",
        "창신숭인 채석장전망대",
        "숭인근린공원",
        "숭인동 우체국",
        "숭인동 도깨비시장",
        "숭인동 청계천 벽산아파트",
        "숭인동 종로센트레빌",
        "숭인동 롯데캐슬천지인",
        "서울숭신초등학교 (숭인동)",
        "숭인동 지봉로",
        "숭인동 난계로",
        "숭인동 종로",
        "숭인동 숭인길"
    ];

    const [detailAddress, setDetailAddress] = useState("");

    const detailAddressRef = useRef(null);

    const [members, setMembers] = useState([
        '김메리', '홍길동', '박에코', '김타타', '최인디', '홍쓸', '정라라라', '최코코',
    ]);

    /*
    AutoComplete에 전달할 때 아래 map이 실행됩니다.

    keywordData.map((label, index) => ({
        value: `address-${index + 1}`,
        label,
    }))

    map의 첫 번째 인자 label에는 현재 배열의 문자열이 하나씩 들어오고,
    두 번째 인자 index에는 0부터 시작하는 순번이 들어옵니다.

    [
        {
            value: "address-1",
            label: "서울특별시 종로구 숭인동"
        },
        {
            value: "address-2",
            label: "서울특별시 종로구 숭인1동"
        },
        ...
        {
            value: "address-20",
            label: "숭인동 숭인길"
        }
    ]

    value는 React key와 항목 식별값으로 사용하고,
    label은 검색 필터링과 화면 표시 문구로 사용합니다.
    */



    function checkPwdHandler(e) {
        const nextValue = e.target.value;
        setPwdText(nextValue);
        console.log(nextValue);
    }

    function clearPwdHandler() {
        setPwdText("");
    }

    function varifyHandler() {
        console.log(varifyText);
    }

    //세자리수마다 쉼표처리 포맷함수
    function formatPrice(value) {
        const numericValue = String(value).replace(/\D/g, "");
        return numericValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    function priceFormatHandler(e) {
        const formattedValue = formatPrice(e.target.value);
        setPrice(formattedValue);
    }

    function addressHandler(e) {
        setAddress(e.target.value);
    }

    function searchAddressHandler() {
        console.log(address);
    }

    function keywordHandler(e) {
        const typingKeyword = e.target.value;
        setKeyword(typingKeyword);
        // 사용자가 다시 입력하면 기존 선택 상태를 해제합니다.
        setSelectedKeywordItem(null);
    }

    // 자동검색 항목 선택 시 해당 문구를 검색 input에 반영합니다.
    function keywordSelectHandler(item, label) {
        setKeyword(label);
        // 목록에서 항목을 선택한 경우에만 clearAction을 표시합니다.
        setSelectedKeywordItem(item);
        console.log("선택한 자동검색 항목:", item);
        detailAddressRef.current?.focus();
    }

    function clearSearchHandler() {
        setKeyword("");
        // 선택 문구를 지울 때 선택 상태도 함께 초기화합니다.
        setSelectedKeywordItem(null);
    }

    return (
        <>
            <div className="guide_btns">
                <div className="guide_btns__item">
                    <FormItem label="이름" htmlFor="user-name">
                        <Input id="user-name" placeholder="이름을 입력하세요" />
                    </FormItem>
                </div>
                <div className="guide_btns__item">
                    <FormItem
                        label="인증번호"
                        htmlFor="verification-number"
                        isError={true}
                        errorMessage="인증번호를 다시 입력해주세요."
                        labelAction={<Button varient="line" size="xxs" onClick={varifyHandler}>버튼명</Button>}
                    >
                        <Input
                            id="verification-number"
                            placeholder="인증번호를 입력하세요"
                            type="number"
                            inputMode="numeric"
                            value={varifyText}
                            onChange={(e) => setVarifyText(e.target.value)}
                            isError={true}
                        />
                    </FormItem>
                </div>
                <div className="guide_btns__item">
                    <FormItem label="비밀번호" htmlFor="password">
                        <Input
                            id="password"
                            type="password"
                            placeholder="비밀번호를 입력하세요"
                            value={pwdText}
                            onChange={checkPwdHandler}
                            clearAction={pwdText ? (
                                <IconButton
                                    type="button"
                                    icon={<Cross2Icon />}
                                    size="borderless"
                                    iconSize={20}
                                    onClick={clearPwdHandler}
                                >
                                    비밀번호 지우기
                                </IconButton>
                            ) : null}
                        />
                    </FormItem>
                </div>
                <div className="guide_btns__item">
                    <FormItem label="출장비 합계" htmlFor="travel-price">
                        <Input
                            id="travel-price"
                            placeholder="출장비 합계를 입력해 주세요."
                            prefix="출장비 합계"
                            suffix="원"
                            value={price}
                            onChange={priceFormatHandler}
                        />
                    </FormItem>
                </div>
                <div className="guide_btns__item">
                    <FormItem label="주소 검색" htmlFor="accommodation-address">
                        <Input
                            id="accommodation-address"
                            readOnly
                            placeholder="숙박시설 주소를 입력해 주세요."
                            endAction={<Button varient="ghost" size="xxs" onClick={searchAddressHandler}>검색</Button>}
                            value={address}
                            onChange={addressHandler}
                        />
                    </FormItem>
                </div>
                <div className="guide_btns__item flex-dir-column">
                    <FormItem label="숭인동으로 입력해보세요" htmlFor="autocomplete-search">
                        <AutoComplete
                            id="autocomplete-search"
                            value={keyword}
                            onChange={keywordHandler}
                            onSelect={keywordSelectHandler}
                            autoComplete="off"
                            placeholder="도로명 또는 지번 주소를 입력해 주세요."
                            items={keywordData.map((label, index) => ({
                                value: `address-${index + 1}`,
                                label,
                            }))}
                            clearAction={selectedKeywordItem ? (
                                <IconButton
                                    type="button"
                                    icon={<Cross2Icon />}
                                    size="borderless"
                                    iconSize={20}
                                    onClick={clearSearchHandler}
                                >
                                    선택한 검색어 지우기
                                </IconButton>
                            ) : null}
                            endAction={!selectedKeywordItem ? (
                                <IconButton
                                    type="button"
                                    icon={<MagnifyingGlassIcon width={24} height={24} />}
                                    size="borderless"
                                >
                                    검색
                                </IconButton>

                            ) : null}
                        />
                        <Input
                            placeholder="상세 주소를 입력해 주세요."
                            value={detailAddress}
                            onChange={(e) => setDetailAddress(e.target.value)}
                            ref={detailAddressRef}
                        />
                    </FormItem>
                </div>
                <div className="guide_btns__item flex-dir-column">
                    <FormItem
                        htmlFor="search"
                        bodyAction={
                            <IconButton
                                type="button"
                                icon={<MixerHorizontalIcon width={24} height={24} />}
                                size="md"
                                style={{ width: "48px", height: "48px" }}
                            >
                                토글버튼
                            </IconButton>
                        }
                    >
                        <SearchInput
                            id="search"
                            autoComplete="off"
                            defaultValue="탄력"
                            endAction={
                                <IconButton
                                    type="button"
                                    icon={<MagnifyingGlassIcon width={24} height={24} />}
                                    variant="borderless"
                                >
                                    검색
                                </IconButton>
                            }
                        />
                    </FormItem>
                </div>

                <div className="guide_btns__item flex-dir-column">
                    <FormItem>
                        <TagifyInput
                            title="참조자 (선택)"
                            name="references"
                            value={members}
                            onChange={setMembers}
                            placeholder="이름을 입력해 주세요"
                            buttonProps={{
                                children: '검색',
                                onClick: () => alert('검색버튼 클릭!!!'),
                            }}
                        />
                    </FormItem>
                </div>

                <div className="guide_btns__item flex-dir-column">
                    <FormItem>
                        <ResidentNumberInput
                            frontPlaceholder="YYMMDD"
                            backPlaceholder="0"
                        />
                    </FormItem>
                </div>


            </div>
        </>
    )
}

export default InputSample;
