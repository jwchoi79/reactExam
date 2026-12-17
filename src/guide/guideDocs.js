// props 항목 순서: [prop 이름, 타입, 기본값, 사용법]

const dialogProps = [
  [
    'open',
    'boolean',
    '미지정',
    '부모에서 관리하는 열림 상태',
  ],
  [
    'onOpenChange',
    '(open: boolean) => void',
    '미지정',
    '열기·닫기 시 새 상태를 전달합니다. setOpen을 연결하세요.',
  ],
  [
    'title',
    'ReactNode',
    '미지정',
    '팝업 제목',
  ],
  [
    'trigger',
    'ReactElement',
    '미지정',
    '팝업을 여는 버튼. asChild로 이벤트가 전달됩니다.',
  ],
  [
    'footer',
    'ReactNode',
    '미지정',
    '하단 버튼 영역',
  ],
];

export const guideDocs = {
  // 20261215 토글 컴포넌트와 자동 등록되는 샘플에서 공유합니다.
  MailToggle: {
    summary: '메일 상세 정보를 펼치고 접습니다.',
    sources: ['MailToggleSample'],
    props: [
      ['open', 'boolean', '미지정', '상세 정보 펼침 상태입니다. useState(false)의 상태를 전달하세요.'],
      ['openHandler', '() => void', '미지정', '버튼 클릭 시 실행합니다. () => setOpen((prev) => !prev)를 전달하세요.'],
    ],
  },
  AttachToggle: {
    summary: '첨부파일 목록을 펼치고 접습니다.',
    sources: ['AttachToggleSample'],
    props: [
      ['open', 'boolean', '미지정', '전체 첨부 목록 펼침 상태입니다. useState(false)의 상태를 전달하세요.'],
      ['openHandler', '() => void', '미지정', '버튼 클릭 시 실행합니다. () => setOpen((prev) => !prev)를 전달하세요.'],
    ],
  },
  MailLayout: {
    summary: '메일 화면을 조합한 예시입니다. 실제 업무 연결 시 내부 샘플 데이터를 API 데이터와 교체하세요.',
    sources: ['../components/common/Layout/MailLayout.jsx'],
    props: [
      [
        'MailLayout',
        'props 없음',
        '—',
        '상태와 더미 데이터를 내부에서 관리하는 조합 예제',
      ],
      [
        'items',
        'Array<{id, subject, date, member?, hasAttachment?, starred?}>',
        '[]',
        '메일 목록',
      ],
      [
        'selectedIds / onSelectionChange',
        'ID[] / (ids) => void',
        '[] / 미지정',
        '선택 ID 배열과 setSelectedIds를 함께 연결',
      ],
      [
        'listItems',
        'Array<{id, text}>',
        '[]',
        '바텀시트 선택 목록',
      ],
      [
        'selectedId / selectHandler',
        'ID / (item) => void',
        '미지정',
        '선택 ID 제어. 콜백에서 item.id를 저장',
      ],
      [
        'defaultValue',
        'ID',
        '미지정',
        '비제어 방식의 최초 선택 ID',
      ],
    ],
  },

  Header: {
    summary: 'MainHeader와 SubHeader의 제목은 ReactNode를 받습니다. 현재 헤더 아이콘에는 업무 이벤트용 props가 없습니다.',
    sources: [],
    example: `import MainHeader from "@/components/common/Header/MainHeader";
import SubHeader from "@/components/common/Header/SubHeader";

export default function HeaderUsage() {
  return (
    <>
      <MainHeader title={<><em>메리츠</em> ONE</>} isNew />
      <SubHeader title="메일" />
    </>
  );
}`,
    props: [
      [
        'title',
        'ReactNode',
        '미지정',
        '헤더 제목',
      ],
      [
        'isNew',
        'boolean',
        'false',
        '새 알림 표시',
      ],
    ],
  },

  Notice: {
    summary: '문자열 또는 ReactNode 배열로 안내 문구를 전달합니다.',
    sources: ['NoticeSample'],
    props: [
      [
        'title',
        'ReactNode',
        '미지정',
        '선택적 안내 제목',
      ],
      [
        'noticeItems',
        'ReactNode[]',
        '[]',
        '안내 목록',
      ],
      [
        'className',
        'string',
        '""',
        '외부 스타일 클래스',
      ],
    ],
  },

  scheduleCard: {
    summary: '일정 표시용 컴포넌트입니다. 현재 내부 버튼의 업무 이벤트는 연결되어 있지 않습니다.',
    sources: ['ScheduleCardSample'],
    props: [
      [
        'schItems',
        'Array<{id, subject, lists, isModifier?, isLink?}>',
        '[]',
        'lists는 {id, tit, txt} 배열. 빈 배열이면 빈 상태 표시',
      ],
      [
        'isMember',
        'string',
        '미지정',
        '선택한 부서원 이름',
      ],
    ],
  },

  CommonAlertDialog: {
    summary: 'open과 onOpenChange를 함께 전달하면 외부 버튼이나 업무 처리 결과로 팝업 상태를 제어할 수 있습니다.',
    sources: ['CommonAlertDialogSample'],
    props: [
      ...dialogProps.filter(([name]) => name !== 'footer'),
      [
        'description / children',
        'ReactNode',
        '미지정',
        '설명과 상세 본문',
      ],
      [
        'triggerText',
        'string',
        '미지정',
        'trigger 대신 기본 호출 버튼 문구 지정',
      ],
      [
        'type',
        'string',
        '"warning"',
        '아이콘 스타일',
      ],
      [
        'showCancel',
        'boolean',
        'false',
        '취소 버튼 표시',
      ],
      [
        'cancelText / confirmText',
        'string',
        '"취소" / "확인"',
        '버튼 문구',
      ],
      [
        'onCancel / onConfirm',
        '(event) => void',
        '미지정',
        '취소·확인 클릭 처리. 버튼 동작으로 팝업이 닫힙니다.',
      ],
    ],
  },

  CommonFullDialog: {
    summary: '전체 화면 팝업. children으로 본문을 구성하고 footer로 하단 버튼을 전달합니다.',
    sources: ['CommonFullDialogSample'],
    props: [
      ...dialogProps,
      [
        'description / children',
        'ReactNode',
        '미지정',
        '설명과 본문',
      ],
    ],
  },

  CommonBottomDialog: {
    summary: '하단 팝업과 SheetList 선택 예시를 함께 제공합니다. 선택 콜백의 item을 이용해 부모 상태를 변경하세요.',
    sources: ['CommonBottomDialogSample', 'CommonBottomDialogSample2'],
    props: [
      ...dialogProps,
      [
        'description / children',
        'ReactNode',
        '미지정',
        '설명과 본문',
      ],
      [
        'ratio',
        '"1-1" | "1-2"',
        '"1-1"',
        'footer 버튼 너비 비율',
      ],
      [
        'listItems / selectedId',
        '{id, text}[] / ID',
        '[] / 미지정',
        '선택 목록과 현재 선택 ID',
      ],
      [
        'selectHandler',
        '(item) => void',
        '미지정',
        '클릭한 항목 객체 전달',
      ],
    ],
  },

  CommonTopDialog: {
    summary: '상단 메뉴용 팝업입니다. 메뉴 내용은 footer로 전달하며 현재 children은 렌더링하지 않습니다.',
    sources: ['CommonTopDialogSample'],
    props: [
      ...dialogProps,
      [
        'ratio',
        '"1-1" | "1-2" | "1-1-1"',
        '"1-1-1"',
        'footer 버튼 너비 비율',
      ],
    ],
  },

  Button: {
    summary: '현재 컴포넌트의 스타일 prop 이름은 varient입니다. variant로 전달하면 버튼 스타일이 바뀌지 않습니다.',
    sources: ['ButtonSample'],
    props: [
      [
        'varient',
        'string',
        '"primary"',
        'primary, line, ghost 등 실제 스타일은 아래 샘플 참고',
      ],
      [
        'size',
        'string',
        '"md"',
        '버튼 크기. 지원 크기는 샘플 참고',
      ],
      [
        'onClick / disabled',
        '(event) => void / boolean',
        '미지정',
        'HTML 버튼 속성 전달',
      ],
      [
        'type',
        '"button" | "submit" | "reset"',
        '"button"',
        '폼 제출 시 submit 지정',
      ],
      [
        'href',
        'string',
        '미지정',
        '지정하면 a 요소로 렌더링',
      ],
      [
        'icon / iconPosition / chip',
        'ReactNode / "start" | "end" / ReactNode',
        '미지정 / "start" / 미지정',
        '아이콘 위치와 배지',
      ],
      [
        'children / className',
        'ReactNode / string',
        '미지정 / ""',
        '버튼 문구와 추가 클래스',
      ],
    ],
  },

  IconButton: {
    summary: '아이콘 버튼은 children 또는 aria-label로 접근 가능한 이름을 제공하세요. Button과 달리 variant를 사용합니다.',
    sources: ['IconButtonSample'],
    props: [
      [
        'icon / children',
        'ReactNode / string',
        '미지정',
        '아이콘과 화면 낭독기용 버튼 이름',
      ],
      [
        'variant',
        '"basic" | "gradi" | "borderless"',
        '"basic"',
        '버튼 스타일',
      ],
      [
        'size / iconSize',
        '"md" | "lg" | "xl" / number',
        '"md" / "24"',
        '버튼 및 아이콘 크기',
      ],
      [
        'onClick / disabled / type / href',
        'HTML 속성',
        'type: "button"',
        '이벤트·비활성·버튼 유형·링크',
      ],
    ],
  },

  CommonDropDown: {
    summary: '선택값은 컴포넌트 내부에서 관리하고 onChange로 부모에 전달합니다. 현재 외부 value/defaultValue 제어는 지원하지 않으며 placeholder는 실제 선택값이 아닙니다.',
    sources: ['CommonDropDownSample'],
    props: [
      [
        'items',
        'Array<{value: string, label: ReactNode}>',
        '[]',
        '선택 항목',
      ],
      [
        'placeholder',
        'string',
        '"전체"',
        '선택 전 문구',
      ],
      [
        'onChange',
        '(value: string) => void',
        '미지정',
        '이벤트 객체가 아닌 선택값 전달',
      ],
    ],
  },

  CommonPopOver: {
    summary: '항목을 누르면 item.onClick이 호출되고 팝오버가 닫힙니다.',
    sources: ['CommonPopOverSample'],
    props: [
      [
        'trigger',
        'ReactElement',
        '미지정',
        '호출 버튼',
      ],
      [
        'items',
        '{id, label, onClick?, disabled?}[]',
        '[]',
        '메뉴 항목과 실행 함수',
      ],
      [
        'side / align',
        'Radix 위치 값',
        '"bottom" / "end"',
        '표시 방향과 정렬',
      ],
      [
        'sideOffset / avoidCollisions',
        'number / boolean',
        '4 / false',
        '버튼과 간격 및 화면 경계 충돌 회피',
      ],
    ],
  },

  CommonTabs: {
    summary: '제어 방식은 value + onValueChange, 최초 선택만 지정하려면 defaultValue를 사용하세요.',
    sources: ['CommonTabsSample'],
    props: [
      [
        'tabs',
        '{value, label, content, disabled?, isNew?}[]',
        '내장 예제 배열',
        '탭과 본문',
      ],
      [
        'value / defaultValue',
        'string',
        '미지정 / 첫 탭 값',
        '현재 값 / 비제어 초기값',
      ],
      [
        'onValueChange',
        '(value: string) => void',
        '미지정',
        '변경된 탭 값 전달',
      ],
      [
        'scrollable',
        'boolean',
        'false',
        '가로 스크롤 표시',
      ],
    ],
  },

  Input: {
    summary: 'Input의 onChange는 DOM 이벤트를 전달합니다. FormGroup은 배치, FormItem은 라벨·오류, Input은 입력을 담당합니다.',
    sources: ['InputSample'],
    example: `import { useState } from "react";
import FormGroup from "@/components/common/Input/FormGroup";
import FormItem from "@/components/common/Input/FormItem";
import Input from "@/components/common/Input/Input";

export default function FormUsage() {
  const [name, setName] = useState("");
  const isError = name.length > 20;
  return (
    <FormGroup>
      <FormItem label="이름" htmlFor="guide-name"
        isError={isError} errorMessage="20자 이내로 입력해 주세요.">
        <Input id="guide-name" value={name}
          onChange={(event) => setName(event.target.value)}
          isError={isError} aria-invalid={isError}
          aria-describedby={isError ? "guide-name-error" : undefined} />
      </FormItem>
    </FormGroup>
  );
}`,
    props: [
      [
        'value / onChange',
        'string / (event) => void',
        '미지정',
        'onChange={(e) => setValue(e.target.value)}',
      ],
      [
        'id / type / placeholder / disabled',
        'HTML input 속성',
        '자동 ID / "text" / 미지정 / 미지정',
        '입력 기본 속성. type="textarea"는 지원하지 않음',
      ],
      [
        'isError',
        'boolean',
        'false',
        '오류 스타일',
      ],
      [
        'prefix / suffix',
        'ReactNode',
        '미지정',
        '앞 문구 / 뒤 단위',
      ],
      [
        'clearAction / endAction',
        'ReactNode',
        '미지정',
        '삭제 버튼 / 우측 버튼',
      ],
      [
        'label / htmlFor',
        'ReactNode / string',
        '미지정',
        '라벨과 input id 연결',
      ],
      [
        'isError / errorMessage / errorId',
        'boolean / string / string',
        'false / 기본 오류 문구 / 자동 생성',
        '오류 표시. input에 aria-describedby와 aria-invalid를 별도로 연결',
      ],
      [
        'labelAction / isGroup',
        'ReactNode / boolean',
        '미지정 / false',
        '라벨 우측 버튼 / 여러 입력용 그룹 라벨',
      ],
      [
        'children / className',
        'ReactNode / string',
        '미지정 / ""',
        'FormItem을 자식으로 배치. 기본 세로 간격 12px',
      ],
      [
        'items / onSelect',
        '{label, ...}[] / (item) => void',
        '[] / 미지정',
        'onSelect(item, label)로 선택 객체와 표시 문구 전달. 실제 사용은 샘플 참고',
      ],
    ],
  },

  Timepicker: {
    summary: '확인 버튼을 누르면 onChange가 호출됩니다. single은 문자열, rangeSingle은 시작·종료 객체를 사용합니다.',
    sources: ['TimepickerSample'],
    props: [
      [
        'type',
        '"single" | "rangeSingle"',
        '"rangeSingle"',
        '단일 / 범위 선택',
      ],
      [
        'value / onChange',
        'string 또는 {start, end} / (value) => void',
        '"00:00" 또는 기본 범위',
        '시간은 HH:mm 문자열',
      ],
      [
        'id / placeholder / disabled / className',
        'string / string / boolean / string',
        '미지정 / 유형별 문구 / false / ""',
        '입력 식별자·문구·비활성·클래스',
      ],
    ],
  },

  Datepicker: {
    summary: '날짜 값은 문자열이 아닌 Date 객체를 전달합니다. range는 {start, end} 객체이며 선택 도중 end가 null일 수 있습니다.',
    sources: ['DatepickerSample'],
    props: [
      [
        'type',
        '"single" | "range" | "inline"',
        '"single"',
        '단일 / 범위 / 달력 직접 표시',
      ],
      [
        'value / onChange',
        'Date | null 또는 {start, end} / (value) => void',
        '미지정',
        '부모에서 날짜 상태 관리',
      ],
      [
        'minDate / maxDate',
        'Date',
        '미지정',
        '선택 가능한 날짜 범위',
      ],
      [
        'id / placeholder / disabled / className',
        'string / string / boolean / string',
        '미지정 / 유형별 문구 / false / ""',
        '입력 옵션',
      ],
    ],
  },

  Selection: {
    summary: 'Radix 이벤트는 DOM 이벤트 대신 새 값을 전달합니다. 단, CommonToggle은 HTML input이므로 event.target.checked를 사용합니다. 체크박스의 item.checked가 공통 checked보다 우선합니다.',
    sources: ['SelectionSample'],
    props: [
      [
        'items',
        '{id, label?, hidden?, checked?}[]',
        '[]',
        '고유 id와 라벨 제공. label이 없으면 hidden으로 접근 가능한 이름 지정',
      ],
      [
        'checked',
        'boolean | "indeterminate"',
        '미지정',
        'item.checked가 없을 때 적용되는 공통 상태',
      ],
      [
        'onCheckedChange',
        '(checked, item, index) => void',
        '미지정',
        'checked는 boolean 또는 "indeterminate". 부모에서 items를 갱신',
      ],
      [
        'vertical / noCircle / toggleType',
        'boolean',
        'false',
        '세로 배치 / 원 제거 / 토글 스타일',
      ],
      [
        'value / defaultValue',
        'string',
        '미지정',
        '현재 값 / 최초 선택값',
      ],
      [
        'onChange',
        '(value: string) => void',
        '미지정',
        'Radix onValueChange를 감싼 프로젝트 prop',
      ],
      [
        'items',
        '{id?, value?, label?, hidden?}[]',
        '[]',
        '선택 항목. value는 문자열로 정규화',
      ],
      [
        'vertical / groupBox / selectedBadge / varient',
        'boolean / boolean / ReactNode / string',
        'false / false / 미지정 / 미지정',
        '배치·박스·선택 배지·스타일',
      ],
      [
        'checked / defaultChecked',
        'boolean',
        '미지정',
        '현재 상태 / 최초 상태. 제어 방식은 checked와 콜백을 함께 연결',
      ],
      [
        'onChecked',
        '(checked: boolean) => void',
        '미지정',
        '프로젝트의 스위치 변경 콜백 이름',
      ],
      [
        'label / hidden',
        'string',
        '미지정',
        '표시 라벨 / 접근성 라벨',
      ],
      [
        'checked / onChange',
        'boolean / (event) => void',
        '미지정',
        'setChecked(event.target.checked)로 갱신',
      ],
      [
        'icon / text / value',
        'ReactNode / string / string',
        '미지정',
        '아이콘·문구·input 값',
      ],
      [
        '공통 disabled / name / required',
        'HTML 또는 Radix Root 속성',
        '미지정',
        '각 Selection 컴포넌트의 Root/input으로 전달',
      ],
    ],
    example: `import { useState } from "react";
import CommonCheckbox from "@/components/common/Selection/CommonCheckbox";
import CommonRadio from "@/components/common/Selection/CommonRadio";
import CommonSwitch from "@/components/common/Selection/CommonSwitch";
import CommonToggle from "@/components/common/Selection/CommonToggle";

export default function SelectionUsage() {
  const [items, setItems] = useState([
    { id: "guide-consent", label: "동의합니다", checked: false },
  ]);
  const [role, setRole] = useState("member");
  const [enabled, setEnabled] = useState(false);
  const [mine, setMine] = useState(false);

  return (
    <>
      <CommonCheckbox
        items={items}
        onCheckedChange={(nextChecked, targetItem) => {
          setItems((prev) => prev.map((item) =>
            item.id === targetItem.id
              ? { ...item, checked: nextChecked === true }
              : item
          ));
        }}
      />
      <CommonRadio
        items={[
          { id: "guide-member", value: "member", label: "회원" },
          { id: "guide-admin", value: "admin", label: "관리자" },
        ]}
        value={role}
        onChange={setRole}
      />
      <CommonSwitch label="알림" checked={enabled} onChecked={setEnabled} />
      <CommonToggle text="내게 쓰기" checked={mine}
        onChange={(event) => setMine(event.target.checked)} />
    </>
  );
}`,
  },
};
