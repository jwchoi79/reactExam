import MainHeader from '@/components/common/Header/MainHeader';
import SubHeader from '@/components/common/Header/SubHeader';

export default function HeaderSample() {
    return (
        <div className="guide_btns">
            <div className="guide_btns__item flex-dir-column">
                <p>메인 헤더</p>
                <MainHeader title="메리츠 업무지원" />
            </div>
            <div className="guide_btns__item flex-dir-column">
                <p>메인 헤더 / 새 알림</p>
                <MainHeader title="메리츠 업무지원" isNew />
            </div>
            <div className="guide_btns__item flex-dir-column">
                <p>서브 헤더</p>
                <SubHeader title="결재함" />
            </div>
            <div className="guide_btns__item flex-dir-column">
                <p>서브 헤더 / 제목 강조</p>
                <SubHeader title={<>결재 상세 <em>진행 중</em></>} />
            </div>
        </div>
    );
}
