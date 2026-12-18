import GuideSection from "./guide/GuideSection";
import GuideNavigation from "./guide/GuideNavigation";
import AttachToggleSample from "./samples/AttachToggleSample";
import ButtonSample from "./samples/ButtonSample";
import CommonAlertDialogSample from "./samples/CommonAlertDialogSample";
import CommonBottomDialogSample from "./samples/CommonBottomDialogSample";
import CommonBottomDialogSample2 from "./samples/CommonBottomDialogSample2";
import CommonDropDownSample from "./samples/CommonDropDownSample";
import CommonFullDialogSample from "./samples/CommonFullDialogSample";
import CommonPopOverSample from "./samples/CommonPopOverSample";
import CommonTabsSample from "./samples/CommonTabsSample";
import CommonTopDialogSample from "./samples/CommonTopDialogSample";
import DatepickerSample from "./samples/DatepickerSample";
import IconButtonSample from "./samples/IconButtonSample";
import InputSample from "./samples/InputSample";
import MailToggleSample from "./samples/MailToggleSample";
import NoticeSample from "./samples/NoticeSample";
import ScheduleCardSample from "./samples/ScheduleCardSample";
import SelectionSample from "./samples/SelectionSample";
import TimepickerSample from "./samples/TimepickerSample";
import DetailToggleSample from "./samples/DetailToggleSample";
import TagifyInputSample from "./samples/TagifyInputSample";
import DataTableSample from "./samples/DataTableSample";
import HeaderSample from "./samples/HeaderSample";
import TypographySample from "./samples/TypographySample";
import MailLayout from "./components/common/Layout/MailLayout";
import MailLayout2 from "./components/common/Layout/MailLayout2";

function App() {

  return (
    <GuideNavigation>
      <header className="guide__header">
        <span className="guide__eyebrow">Meritz Component Guide</span>
        <h1>컴포넌트 가이드</h1>
      </header>

      <GuideSection
        sourceFile="TypographySample.jsx"
        title="타이포그라피"
        propRows={[
          ["as", "string", "\"p\"", "렌더링할 HTML 태그. p, em, h1, h2, span 등 지정"],
          ["fontSize", "number / string", "16", "글자 크기. 숫자는 px 단위, 문자열은 CSS 값 사용"],
          ["fontWeight", "number / string", "400", "글자 굵기"],
          ["lineHeight", "number / string", "20", "줄 높이. 숫자는 px 단위, 문자열은 CSS 값 사용"],
          ["children / className / style", "ReactNode / string / object", "미지정 / \"\" / 미지정", "문구와 추가 클래스 및 스타일"],
        ]}
      >
        <TypographySample />
      </GuideSection>

      <GuideSection
        sourceFile="ButtonSample.jsx"
        title="버튼"
        propRows={[
          ["varient", "string", "\"primary\"", "primary, line, ghost 등 실제 스타일은 아래 샘플 참고"],
          ["size", "string", "\"md\"", "버튼 크기. 지원 크기는 샘플 참고"],
          ["onClick / disabled", "(event) => void / boolean", "미지정", "HTML 버튼 속성 전달"],
          ["type", "\"button\" | \"submit\" | \"reset\"", "\"button\"", "폼 제출 시 submit 지정"],
          ["href", "string", "미지정", "지정하면 a 요소로 렌더링"],
          ["icon / iconPosition / chip", "ReactNode / \"start\" | \"end\" / ReactNode", "미지정 / \"start\" / 미지정", "아이콘 위치와 배지"],
          ["children / className", "ReactNode / string", "미지정 / \"\"", "버튼 문구와 추가 클래스"],
        ]}
      >
        <ButtonSample />
      </GuideSection>

      <GuideSection
        sourceFile="IconButtonSample.jsx"
        title="아이콘버튼"
        propRows={[
          ["icon / children", "ReactNode / string", "미지정", "아이콘과 화면 낭독기용 버튼 이름"],
          ["variant", "\"basic\" | \"gradi\" | \"borderless\"", "\"basic\"", "버튼 스타일"],
          ["size / iconSize", "\"md\" | \"lg\" | \"xl\" / number", "\"md\" / \"24\"", "버튼 및 아이콘 크기"],
          ["onClick / disabled / type / href", "HTML 속성", "type: \"button\"", "이벤트·비활성·버튼 유형·링크"],
        ]}
      >
        <IconButtonSample />
      </GuideSection>

      <GuideSection
        sourceFile="CommonAlertDialogSample.jsx"
        title="얼럿 팝업"
        propRows={[
          ["open", "boolean", "미지정", "부모에서 관리하는 열림 상태"],
          ["onOpenChange", "(open: boolean) => void", "미지정", "열기·닫기 시 새 상태를 전달합니다. setOpen을 연결하세요."],
          ["title", "ReactNode", "미지정", "팝업 제목"],
          ["trigger", "ReactElement", "미지정", "팝업을 여는 버튼. asChild로 이벤트가 전달됩니다."],
          ["description / children", "ReactNode", "미지정", "설명과 상세 본문"],
          ["triggerText", "string", "미지정", "trigger 대신 기본 호출 버튼 문구 지정"],
          ["type", "string", "\"warning\"", "아이콘 스타일"],
          ["showCancel", "boolean", "false", "취소 버튼 표시"],
          ["cancelText / confirmText", "string", "\"취소\" / \"확인\"", "버튼 문구"],
          ["onCancel / onConfirm", "(event) => void", "미지정", "취소·확인 클릭 처리. 버튼 동작으로 팝업이 닫힙니다."],
        ]}
      >
        <CommonAlertDialogSample />
      </GuideSection>

      <GuideSection
        sourceFile="CommonBottomDialogSample.jsx"
        designFile="BottomDialog.png"
        title="바텀 팝업"
        propRows={[
          ["open", "boolean", "미지정", "부모에서 관리하는 열림 상태"],
          ["onOpenChange", "(open: boolean) => void", "미지정", "열기·닫기 시 새 상태를 전달합니다. setOpen을 연결하세요."],
          ["title", "ReactNode", "미지정", "팝업 제목"],
          ["trigger", "ReactElement", "미지정", "팝업을 여는 버튼. asChild로 이벤트가 전달됩니다."],
          ["footer", "ReactNode", "미지정", "하단 버튼 영역"],
          ["description / children", "ReactNode", "미지정", "설명과 본문"],
          ["ratio", "\"1-1\" | \"1-2\"", "\"1-1\"", "footer 버튼 너비 비율"],
          ["listItems / selectedId", "{id, text}[] / ID", "[] / 미지정", "선택 목록과 현재 선택 ID"],
          ["selectHandler", "(item) => void", "미지정", "클릭한 항목 객체 전달"],
        ]}
      >
        <CommonBottomDialogSample />
      </GuideSection>

      <GuideSection
        sourceFile="CommonBottomDialogSample2.jsx"
        title="바텀 팝업(선택목록)"
        propRows={[
          ["open", "boolean", "미지정", "부모에서 관리하는 열림 상태"],
          ["onOpenChange", "(open: boolean) => void", "미지정", "열기·닫기 시 새 상태를 전달합니다. setOpen을 연결하세요."],
          ["title", "ReactNode", "미지정", "팝업 제목"],
          ["trigger", "ReactElement", "미지정", "팝업을 여는 버튼. asChild로 이벤트가 전달됩니다."],
          ["footer", "ReactNode", "미지정", "하단 버튼 영역"],
          ["description / children", "ReactNode", "미지정", "설명과 본문"],
          ["ratio", "\"1-1\" | \"1-2\"", "\"1-1\"", "footer 버튼 너비 비율"],
          ["listItems / selectedId", "{id, text}[] / ID", "[] / 미지정", "선택 목록과 현재 선택 ID"],
          ["selectHandler", "(item) => void", "미지정", "클릭한 항목 객체 전달"],
        ]}
      >
        <CommonBottomDialogSample2 />
      </GuideSection>

      <GuideSection
        sourceFile="CommonDropDownSample.jsx"
        title="드롭다운"
        propRows={[
          ["items", "Array<{value: string, label: ReactNode}>", "[]", "선택 항목"],
          ["placeholder", "string", "\"전체\"", "선택 전 문구"],
          ["onChange", "(value: string) => void", "미지정", "이벤트 객체가 아닌 선택값 전달"],
        ]}
      >
        <CommonDropDownSample />
      </GuideSection>

      <GuideSection
        sourceFile="CommonFullDialogSample.jsx"
        title="풀팝업"
        propRows={[
          ["open", "boolean", "미지정", "부모에서 관리하는 열림 상태"],
          ["onOpenChange", "(open: boolean) => void", "미지정", "열기·닫기 시 새 상태를 전달합니다. setOpen을 연결하세요."],
          ["title", "ReactNode", "미지정", "팝업 제목"],
          ["trigger", "ReactElement", "미지정", "팝업을 여는 버튼. asChild로 이벤트가 전달됩니다."],
          ["footer", "ReactNode", "미지정", "하단 버튼 영역"],
          ["description / children", "ReactNode", "미지정", "설명과 본문"],
        ]}
      >
        <CommonFullDialogSample />
      </GuideSection>

      <GuideSection
        sourceFile="CommonPopOverSample.jsx"
        title="팝오버"
        propRows={[
          ["trigger", "ReactElement", "미지정", "호출 버튼"],
          ["items", "{id, label, onClick?, disabled?}[]", "[]", "메뉴 항목과 실행 함수"],
          ["side / align", "Radix 위치 값", "\"bottom\" / \"end\"", "표시 방향과 정렬"],
          ["sideOffset / avoidCollisions", "number / boolean", "4 / false", "버튼과 간격 및 화면 경계 충돌 회피"],
        ]}
      >
        <CommonPopOverSample />
      </GuideSection>

      <GuideSection
        sourceFile="CommonTabsSample.jsx"
        title="탭"
        propRows={[
          ["tabs", "{value, label, content, disabled?, isNew?}[]", "내장 예제 배열", "탭과 본문"],
          ["value / defaultValue", "string", "미지정 / 첫 탭 값", "현재 값 / 비제어 초기값"],
          ["onValueChange", "(value: string) => void", "미지정", "변경된 탭 값 전달"],
          ["scrollable", "boolean", "false", "가로 스크롤 표시"],
        ]}
      >
        <CommonTabsSample />
      </GuideSection>

      <GuideSection
        sourceFile="CommonTopDialogSample.jsx"
        title="탑 팝업"
        propRows={[
          ["open", "boolean", "미지정", "부모에서 관리하는 열림 상태"],
          ["onOpenChange", "(open: boolean) => void", "미지정", "열기·닫기 시 새 상태를 전달합니다. setOpen을 연결하세요."],
          ["title", "ReactNode", "미지정", "팝업 제목"],
          ["trigger", "ReactElement", "미지정", "팝업을 여는 버튼. asChild로 이벤트가 전달됩니다."],
          ["footer", "ReactNode", "미지정", "하단 버튼 영역"],
          ["ratio", "\"1-1\" | \"1-2\" | \"1-1-1\"", "\"1-1-1\"", "footer 버튼 너비 비율"],
        ]}
      >
        <CommonTopDialogSample />
      </GuideSection>

      <GuideSection
        sourceFile="DatepickerSample.jsx"
        title="데이트피커"
        propRows={[
          ["type", "\"single\" | \"range\" | \"inline\"", "\"single\"", "단일 / 범위 / 달력 직접 표시"],
          ["value / onChange", "Date | null 또는 {start, end} / (value) => void", "미지정", "부모에서 날짜 상태 관리"],
          ["minDate / maxDate", "Date", "미지정", "선택 가능한 날짜 범위"],
          ["id / placeholder / disabled / className", "string / string / boolean / string", "미지정 / 유형별 문구 / false / \"\"", "입력 옵션"],
        ]}
      >
        <DatepickerSample />
      </GuideSection>

      <GuideSection
        sourceFile="HeaderSample.jsx"
        title="헤더"
        propRows={[
          ["title", "ReactNode", "미지정", "MainHeader / SubHeader의 제목. em 요소로 제목 일부 강조 가능"],
          ["isNew", "boolean", "false", "MainHeader의 새 알림 표시 여부. true이면 알림 아이콘에 빨간 점 표시"],
        ]}
      >
        <HeaderSample />
      </GuideSection>



      <GuideSection
        sourceFile="InputSample.jsx"
        title="입력박스"
        propRows={[
          ["value / onChange", "string / (event) => void", "미지정", "onChange={(e) => setValue(e.target.value)}"],
          ["id / type / placeholder / disabled", "HTML input 속성", "자동 ID / \"text\" / 미지정 / 미지정", "입력 기본 속성. type=\"textarea\"는 지원하지 않음"],
          ["isError", "boolean", "false", "오류 스타일"],
          ["prefix / suffix", "ReactNode", "미지정", "앞 문구 / 뒤 단위"],
          ["clearAction / endAction", "ReactNode", "미지정", "삭제 버튼 / 우측 버튼"],
          ["label / htmlFor", "ReactNode / string", "미지정", "라벨과 input id 연결"],
          ["isError / errorMessage / errorId", "boolean / string / string", "false / 기본 오류 문구 / 자동 생성", "오류 표시. input에 aria-describedby와 aria-invalid를 별도로 연결"],
          ["labelAction / isGroup", "ReactNode / boolean", "미지정 / false", "라벨 우측 버튼 / 여러 입력용 그룹 라벨"],
          ["children / className", "ReactNode / string", "미지정 / \"\"", "FormItem을 자식으로 배치. 기본 세로 간격 12px"],
          ["items / onSelect", "{label, ...}[] / (item) => void", "[] / 미지정", "onSelect(item, label)로 선택 객체와 표시 문구 전달. 실제 사용은 샘플 참고"],
        ]}
      >
        <InputSample />
      </GuideSection>

      <GuideSection
        sourceFile="TagifyInputSample.jsx"
        title="태그 입력"
        propRows={[
          ["title", "ReactNode", "\"참조자 (선택)\"", "헤더 문구. 빈 값을 지정하면 숨김"],
          ["buttonProps", "object", "미지정", "지정하면 검색 버튼 표시. children, onClick 등 Button props 전달"],
          ["value / onChange", "Array / (tags, event) => void", "미지정", "태그 값 제어. onChange는 {value, ...} 객체 배열 전달"],
          ["defaultValue", "Array", "[]", "자체 동작 시 초기 태그. 문자열 또는 {value, ...} 객체 배열"],
          ["name / placeholder", "string", "미지정 / \"\"", "폼 필드 이름과 입력 안내 문구"],
          ["className", "string", "\"\"", "외부 스타일 클래스"],
        ]}
      >
        <TagifyInputSample />
      </GuideSection>

      <GuideSection
        sourceFile="MailToggleSample.jsx"
        title="MailToggle"
        propRows={[
          ["open", "boolean", "미지정", "상세 정보 펼침 상태입니다. useState(false)의 상태를 전달하세요."],
          ["openHandler", "() => void", "미지정", "버튼 클릭 시 실행합니다. () => setOpen((prev) => !prev)를 전달하세요."],
        ]}
      >
        <MailToggleSample />
      </GuideSection>

      <GuideSection
        sourceFile="AttachToggleSample.jsx"
        title="AttachToggle"
        propRows={[
          ["open", "boolean", "미지정", "전체 첨부 목록 펼침 상태입니다. useState(false)의 상태를 전달하세요."],
          ["openHandler", "() => void", "미지정", "버튼 클릭 시 실행합니다. () => setOpen((prev) => !prev)를 전달하세요."],
        ]}
      >
        <AttachToggleSample />
      </GuideSection>

      <GuideSection
        sourceFile="DetailToggleSample.jsx"
        title="DetailToggle"
        propRows={[
          ["open", "boolean", "미지정", "외부에서 필터 펼침 상태를 제어할 때 지정합니다. 생략하면 자체 동작합니다."],
          ["defaultOpen", "boolean", "false", "자체 동작 시 필터의 초기 펼침 상태입니다."],
          ["openHandler", "(nextOpen) => void", "미지정", "필터 토글 시 다음 펼침 상태를 전달합니다. open과 함께 사용할 때 setOpen을 연결하세요."],
          ["onChange", "(filters) => void", "미지정", "선택 변경 시 unit, sort, category, status 객체를 전달합니다."],
          ["onSearch", "(conditions) => void", "미지정", "검색 버튼 또는 Enter 입력 시 keyword와 전체 필터값을 전달합니다."],
        ]}
      >
        <DetailToggleSample />
      </GuideSection>

      <GuideSection
        sourceFile="NoticeSample.jsx"
        title="공지사항"
        propRows={[
          ["title", "ReactNode", "미지정", "선택적 안내 제목"],
          ["noticeItems", "ReactNode[]", "[]", "안내 목록"],
          ["className", "string", "\"\"", "외부 스타일 클래스"],
        ]}
      >
        <NoticeSample />
      </GuideSection>

      <GuideSection
        sourceFile="ScheduleCardSample.jsx"
        title="스케줄카드"
        propRows={[
          ["schItems", "Array<{id, subject, lists, isModifier?, isLink?}>", "[]", "lists는 {id, tit, txt} 배열. 빈 배열이면 빈 상태 표시"],
          ["isMember", "string", "미지정", "선택한 부서원 이름"],
        ]}
      >
        <ScheduleCardSample />
      </GuideSection>

      <GuideSection
        sourceFile="SelectionSample.jsx"
        title="선택 요소"
        propRows={[
          ["items", "{id, label?, hidden?, checked?}[]", "[]", "고유 id와 라벨 제공. label이 없으면 hidden으로 접근 가능한 이름 지정"],
          ["checked", "boolean | \"indeterminate\"", "미지정", "item.checked가 없을 때 적용되는 공통 상태"],
          ["onCheckedChange", "(checked, item, index) => void", "미지정", "checked는 boolean 또는 \"indeterminate\". 부모에서 items를 갱신"],
          ["vertical / noCircle / toggleType", "boolean", "false", "세로 배치 / 원 제거 / 토글 스타일"],
          ["value / defaultValue", "string", "미지정", "현재 값 / 최초 선택값"],
          ["onChange", "(value: string) => void", "미지정", "Radix onValueChange를 감싼 프로젝트 prop"],
          ["items", "{id?, value?, label?, hidden?}[]", "[]", "선택 항목. value는 문자열로 정규화"],
          ["vertical / groupBox / selectedBadge / varient", "boolean / boolean / ReactNode / string", "false / false / 미지정 / 미지정", "배치·박스·선택 배지·스타일"],
          ["checked / defaultChecked", "boolean", "미지정", "현재 상태 / 최초 상태. 제어 방식은 checked와 콜백을 함께 연결"],
          ["onChecked", "(checked: boolean) => void", "미지정", "프로젝트의 스위치 변경 콜백 이름"],
          ["label / hidden", "string", "미지정", "표시 라벨 / 접근성 라벨"],
          ["checked / onChange", "boolean / (event) => void", "미지정", "setChecked(event.target.checked)로 갱신"],
          ["icon / text / value", "ReactNode / string / string", "미지정", "아이콘·문구·input 값"],
          ["공통 disabled / name / required", "HTML 또는 Radix Root 속성", "미지정", "각 Selection 컴포넌트의 Root/input으로 전달"],
        ]}
      >
        <SelectionSample />
      </GuideSection>

      <GuideSection
        sourceFile="TimepickerSample.jsx"
        title="타임피커"
        propRows={[
          ["type", "\"single\" | \"rangeSingle\"", "\"rangeSingle\"", "단일 / 범위 선택"],
          ["value / onChange", "string 또는 {start, end} / (value) => void", "\"00:00\" 또는 기본 범위", "시간은 HH:mm 문자열"],
          ["id / placeholder / disabled / className", "string / string / boolean / string", "미지정 / 유형별 문구 / false / \"\"", "입력 식별자·문구·비활성·클래스"],
        ]}
      >
        <TimepickerSample />
      </GuideSection>

      <GuideSection
        sourceFile="DataTableSample.jsx"
        title="데이터 테이블"
        propRows={[
          ["caption", "string", "미지정", "표의 내용을 설명하는 제목"],
          ["colPercents", "number[]", "[]", "각 열의 너비 비중. 각 값 ÷ 전체 합 × 100으로 계산"],
          ["thTitles", "string[]", "미지정", "차수, 결재자, 상태, 일시 순서의 열 제목"],
          ["tdItems", "Array<{payer, status, date, read?}>", "미지정", "행 데이터. status는 줄바꿈 문자 또는 <br> 문자열 지원. read가 true이면 흐린 글자색 적용"],
        ]}
      >
        <DataTableSample />
      </GuideSection>

      <GuideSection title="메일페이지" sourceFile="components/common/Layout/MailLayout.jsx">
        <MailLayout />
      </GuideSection>

      <GuideSection title="메일페이지2" sourceFile="components/common/Layout/MailLayout2.jsx" designFile="MailLayout2.png">
        <MailLayout2 />
      </GuideSection>

    </GuideNavigation>
  );
}
export default App;
