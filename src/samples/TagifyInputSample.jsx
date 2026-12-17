import { useState } from 'react';
import TagifyInput from '@/components/common/Input/TagifyInput';

export default function TagifyInputSample() {
    const [members, setMembers] = useState([
        '김메리', '홍길동', '박에코', '김타타', '최인디', '홍쓸', '정라라라', '최코코',
    ]);

    return (
        <div className="guide_btns">
            <div className="guide_btns__item flex-dir-column">
                <p>기본 / 값 제어</p>
                <TagifyInput
                    title="참조자 (선택)"
                    name="references"
                    value={members}
                    onChange={setMembers}
                    placeholder="이름을 입력해 주세요"
                    buttonProps={{
                        children: '검색',
                        onClick: () => console.log('검색버튼 클릭!!!'),
                    }}
                />
                <p>선택한 참조자: {members.map((member) => typeof member === 'string' ? member : member.value).join(', ') || '없음'}</p>
            </div>
            <div className="guide_btns__item flex-dir-column">
                <p>버튼 없이 사용 / 초기값</p>
                <TagifyInput
                    title="참석자"
                    defaultValue={['김메리', '홍길동']}
                    placeholder="이름을 입력해 주세요"
                />
            </div>
        </div>
    );
}
