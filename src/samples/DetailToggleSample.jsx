import { useState } from 'react';
import DetailToggle from '../components/content/FormToggle/DetailToggle';

export default function DetailToggleSample() {
    // 필터 펼침 상태를 부모 샘플에서 제어합니다.
    const [open, setOpen] = useState(false);
    const [filters, setFilters] = useState({
        unit: '1',
        sort: 'premium-desc',
        category: 'all',
        status: 'all',
    });
    const [searchConditions, setSearchConditions] = useState(null);

    // 다음 펼침 상태(boolean)를 받습니다.
    const openHandler = (nextOpen) => {
        setOpen(nextOpen);
    };

    // 필터 변경 시 전체 선택값 객체를 받습니다.
    const changeHandler = (nextFilters) => {
        setFilters(nextFilters);
    };

    // 검색 버튼 또는 Enter 입력 시 검색어와 전체 필터값을 받습니다.
    const searchHandler = (conditions) => {
        setSearchConditions(conditions);
        // 실제 화면에서는 이곳에서 조건에 맞는 조회 API를 호출합니다.
    };

    return (
        <>
            <DetailToggle
                open={open}
                openHandler={openHandler}
                defaultOpen={false}
                onChange={changeHandler}
                onSearch={searchHandler}
            />

            <div className="guide-doc" style={{ marginTop: 24 }}>
                <p>상세 필터: {open ? '펼침' : '접힘'}</p>
                <h3 className="guide-label">현재 필터 선택값</h3>
                <pre>{JSON.stringify(filters, null, 2)}</pre>

                <h3 className="guide-label" style={{ marginTop: 16 }}>마지막 검색 조건</h3>
                {searchConditions ? (
                    <pre>{JSON.stringify(searchConditions, null, 2)}</pre>
                ) : (
                    <p className="guide-doc__summary">검색어와 필터를 설정한 뒤 검색 버튼 또는 Enter를 눌러 주세요.</p>
                )}
            </div>
        </>
    );
}
