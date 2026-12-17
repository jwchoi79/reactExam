const fs = require('fs');
const path = require('path');
const { parse } = require('@babel/parser');
const root = process.cwd();
const escape = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const docsText = fs.readFileSync('src/guide/guideDocs.js', 'utf8');
const docs = new Function(docsText.replace('export const guideDocs', 'const guideDocs') + ';return guideDocs;')();
// 설명은 현재 샘플의 상태·이벤트 흐름을 기준으로 작성합니다.
const content = {
 ButtonSample: ['버튼', '기본 요소',
  ['텍스트 버튼의 색상과 크기를 한 화면에서 비교하는 예제입니다. primary, secondary, soft, line, ghost, special, accent를 각각 lg·md·sm·xs·xxs 크기로 배치합니다.', 'children이 버튼 문구이며 chip은 문구 옆의 숫자 배지입니다. icon에는 JSX를 전달하고 iconPosition으로 앞·뒤 위치를 선택합니다. href가 있으면 버튼 대신 링크를 렌더링합니다.'],
  ['원하는 색상 varient와 크기 size를 선택합니다.', 'onClick에 업무 함수를 연결하거나 href에 이동 주소를 넣습니다.'],
  ['이 프로젝트 Button의 속성명은 variant가 아니라 varient입니다. 현재 구현의 철자를 그대로 사용하세요.', '샘플에는 실제 저장·조회 처리가 없습니다. 폼 제출 목적이면 type="submit"을 지정합니다.']],
 IconButtonSample: ['아이콘 버튼', '기본 요소',
  ['아이콘만 보이는 버튼의 기본·그라데이션·테두리 없는 형태와 md·lg·xl 크기를 비교합니다. BellIcon, EnvelopeIcon과 이전·닫기·다음 아이콘 조합이 있습니다.', 'variant는 배경·테두리 형태, size는 버튼 영역, iconSize는 내부 아이콘 크기입니다. children은 화면에서는 숨겨지는 버튼 이름으로 사용됩니다.'],
  ['icon에 아이콘 JSX를 전달합니다.', 'variant와 size를 각각 지정하고 onClick으로 동작을 연결합니다.'],
  ['IconButton은 variant, Button은 varient를 사용합니다.', 'borderless는 variant에 전달하세요. size="borderless"는 크기용 속성에 스타일 이름을 넣은 형태입니다.', 'prev·next 클래스는 연결된 버튼의 모서리를 조정합니다.']],
 CommonAlertDialogSample: ['얼럿 팝업', '팝업',
  ['확인·취소가 필요한 짧은 메시지용 팝업입니다. 기본 triggerText, 직접 만든 trigger, 상세 children, 외부 버튼으로 제어하는 네 가지 형태를 보여줍니다.', '외부 제어 예제는 isExternalDialogOpen을 open으로 전달하고 onOpenChange에 setter를 연결합니다. 확인·취소 함수에서는 필요한 작업 후 상태를 false로 바꿉니다. title과 description에는 줄바꿈·강조를 포함한 JSX도 전달할 수 있습니다.'],
  ['triggerText 또는 trigger를 지정하거나 외부 버튼에서 open을 true로 설정합니다.', 'onConfirm·onCancel에 각각 필요한 동작을 연결합니다.', '외부 제어에서는 open과 onOpenChange를 함께 전달합니다.'],
  ['alert()는 동작을 보여주기 위한 예시입니다. 실제 업무 요청 함수로 교체하세요.', '외부에서 열 때 내부 trigger를 반드시 만들 필요는 없습니다.']],
 CommonBottomDialogSample: ['바텀 팝업 · AI 결과', '팝업',
  ['화면 하단에서 열리는 팝업에 AI 결과 목록을 넣은 조합 예제입니다. CommonBottomDialog가 제목·설명·본문·하단 버튼을 담당하고 AiResult는 결과 묶음을 표시합니다.', 'itemsArray는 { title, lists: string[] } 구조입니다. isOpen으로 팝업 상태를 관리하며 취소와 확인 모두 상태를 false로 바꿉니다. footer에는 두 개의 Button을 전달하고 ratio="1-2"로 버튼 비율을 지정합니다.'],
  ['itemsArray를 결과 데이터로 구성합니다.', '본문에 AiResult의 resultItems로 전달합니다.', '확인 시 업무 처리 후 setIsOpen(false)를 호출합니다.'],
  ['샘플의 AI 문구와 결과는 고정 데이터입니다. AI 요청 기능이 연결된 예제가 아닙니다.', 'footer는 JSX이므로 버튼 개수와 ratio를 함께 확인합니다.']],
 CommonBottomDialogSample2: ['바텀 팝업 · 선택 목록', '팝업',
  ['바텀 팝업을 선택창처럼 사용하는 예제입니다. SheetList에 게시판 항목을 전달하고 선택한 항목을 트리거 버튼 문구에 반영합니다.', '상태는 isOpen(팝업), selectedId(선택 표시), selectedText(버튼 문구) 세 개입니다. onSelect(item)은 선택 ID 저장 → 팝업 닫기 → item.text를 버튼 문구로 저장하는 순서로 동작합니다.'],
  ['listItems를 { id, text } 배열로 준비합니다.', 'selectedId와 selectHandler를 SheetList에 전달합니다.', '선택 후 selectedText를 갱신하고 팝업을 닫습니다.'],
  ['드롭다운처럼 보여도 실제 구조는 바텀 팝업과 목록의 조합입니다.', '항목의 id는 중복되지 않게 관리합니다.']],
 CommonFullDialogSample: ['전체 화면 팝업', '팝업',
  ['탄력근무 시간을 선택하는 전체 화면 팝업입니다. CommonFullDialog 안에 CommonRadio와 Notice를 넣어 선택 영역과 안내 문구를 구성합니다.', 'isOpen은 팝업 상태, rdo5는 선택한 시간의 식별값입니다. onChange에서 선택값을 저장하고 저장 버튼에서는 alert 후 팝업을 닫습니다. selectedBadge="설정됨", groupBox, vertical, varient="timeList"로 시간 목록을 표현합니다.'],
  ['시간 목록을 id·label·value 객체 배열로 준비합니다.', '라디오 value에 rdo5를 전달하고 onChange로 갱신합니다.', '저장 함수에서 현재 rdo5를 업무 요청에 사용합니다.'],
  ['안내 문구의 기본 시간과 useState("time1")이 가리키는 실제 선택값은 서로 다릅니다. 실제 기본값은 상태 초기값을 기준으로 확인하세요.', '현재 저장은 alert 예시이며 서버에 저장하지 않습니다.']],
 CommonTopDialogSample: ['상단 액션 팝업', '팝업',
  ['보낸 편지함에서 전체선택·삭제·다시보내기 동작을 제공하는 상단 팝업 예제입니다. 본문은 비어 있고 제목과 footer 액션이 중심입니다.', 'ratio="1-1-1"과 버튼 세 개를 전달합니다. 각 핸들러는 console.log 또는 alert를 실행한 뒤 isOpen을 false로 설정합니다.'],
  ['트리거로 팝업을 엽니다.', 'footer에 필요한 액션 버튼을 전달합니다.', '각 액션에서 업무 처리와 닫기 시점을 결정합니다.'],
  ['샘플의 삭제는 실제 데이터를 지우지 않습니다. 선택된 메일 목록을 별도 상태로 연결해야 합니다.']],
 CommonDropDownSample: ['드롭다운', '선택·입력',
  ['{ value, label } 배열에서 하나의 항목을 선택합니다. label은 화면에 표시할 문구이고 value는 업무 로직에서 사용하는 식별값입니다.', '샘플의 selectedCategory는 onChange로 전달받은 값을 화면 아래에 표시합니다. 샘플에서는 드롭다운에 value를 전달하지 않아 내부 상태로 선택 표시를 관리합니다. 현재 공통 컴포넌트는 value를 전달하는 외부 제어 방식도 지원합니다.'],
  ['items와 placeholder를 전달합니다.', 'onChange(value)로 선택값을 받습니다.', '외부 제어가 필요하면 value={state}와 onChange={setState}를 함께 사용합니다.'],
  ['onChange 인자는 DOM 이벤트가 아니라 선택값입니다. event.target.value로 읽지 않습니다.', 'value는 옵션 목록에 존재하는 값으로 맞추세요.']],
 CommonPopOverSample: ['팝오버 액션 메뉴', '선택·입력',
  ['공유 버튼 옆에 메일 내게 쓰기·복사 같은 액션 메뉴를 표시합니다. items는 id, label, onClick을 가진 객체 배열입니다.', 'trigger에는 원하는 버튼 JSX를 넣습니다. 각 항목에 별도 onClick을 전달해 메뉴별 작업을 연결합니다. disabled 항목의 작성 방법은 원본 코드 주석에 있습니다.'],
  ['trigger에 메뉴를 여는 버튼을 전달합니다.', 'items의 onClick에 해당 항목의 동작을 연결합니다.'],
  ['현재 메일·복사 메뉴는 alert만 실행합니다. 클립보드 복사나 메일 작성 기능이 연결되어 있지 않습니다.']],
 CommonTabsSample: ['탭', '선택·입력',
  ['첫 번째 예제는 scrollable 탭 목록과 isNew 표시를 보여주고, 두 번째 예제는 defaultValue="itfs"로 초기 탭을 지정합니다. 각 항목은 value, label, content로 구성합니다.', '두 번째 예제의 onValueChange는 선택한 문자열을 selectedTab에 저장해 아래에 출력합니다. value를 넘기지 않으므로 이 샘플의 실제 탭 전환은 내부 상태로 동작하며 selectedTab은 결과 표시용입니다.'],
  ['tabs 배열에 표시 문구와 콘텐츠를 작성합니다.', '초기값만 필요하면 defaultValue를 지정합니다.', '외부에서 탭을 바꾸려면 value와 onValueChange를 함께 연결합니다.'],
  ['각 탭의 value는 서로 달라야 합니다. 초기값은 해당 value 중 하나를 사용합니다.']],
 DatepickerSample: ['날짜 선택', '선택·입력',
  ['inline은 달력을 본문에 표시하고, single은 단일 날짜, range는 시작일과 종료일을 선택합니다. 세 예제는 서로 독립적인 상태를 사용합니다.', 'inlineDate는 new Date(), singleDate는 null, rangeDate는 { start: null, end: null }로 시작합니다. onChange에 상태 setter를 직접 연결합니다. 날짜값은 표시 문자열 대신 Date 객체 또는 해당 객체를 포함한 범위 구조를 사용합니다.'],
  ['type에 맞는 상태 모양을 준비합니다.', 'value와 onChange를 연결합니다.', '서버 요청 전에 날짜를 업무에 맞는 형식으로 변환합니다.'],
  ['범위를 고르는 도중에는 종료일이 null일 수 있습니다. 시작일·종료일이 모두 있는지 확인하세요.', '컴포넌트의 달력 표시용 마커는 샘플 데이터이며 실제 일정과 연결되어 있지 않습니다.']],
 TimepickerSample: ['시간 선택', '선택·입력',
  ['rangeSingle은 { start, end } 객체로 시간 범위를 한 번에 관리하고 single은 "09:00" 같은 문자열 하나를 사용합니다. 마지막 예제는 single 두 개를 가로로 배치합니다.', 'timeRange, singleTime, startTime, endTime은 각각 별도 상태입니다. onChange로 받은 다음 값을 그대로 setter에 전달하며 현재 선택 시간을 본문에 출력합니다.'],
  ['single에는 HH:mm 문자열을 전달합니다.', 'rangeSingle에는 start·end 문자열 객체를 전달합니다.', '독립 입력 두 개를 사용하면 각 setter를 별도로 연결합니다.'],
  ['시작·종료 시간을 업무 규칙에 맞게 검증하는 처리는 별도로 연결하세요. 샘플에 업무 검증 결과는 표시하지 않습니다.']],
 InputSample: ['입력·검색·자동완성', '선택·입력',
  ['FormItem은 라벨·보조 버튼·오류 문구를 배치하고 Input은 실제 입력 필드를 렌더링합니다. 이름, 인증번호, 비밀번호, 출장비, 읽기 전용 주소, 자동완성, 검색과 필터 버튼 조합을 보여줍니다.', '인증번호는 FormItem의 isError와 errorMessage로 오류를 표시합니다. 비밀번호는 clearAction으로 값을 지웁니다. 출장비는 숫자 이외 문자를 제거하고 세 자리 쉼표를 넣어 문자열 상태로 저장합니다. prefix·suffix는 입력 앞 문구와 뒤 단위입니다.', '자동완성은 입력 문자열 keyword와 선택 객체 selectedKeywordItem을 나눕니다. 다시 입력하면 선택 객체를 null로 초기화하고, 항목을 선택하면 label을 입력창에 넣고 상세 주소로 포커스를 이동합니다. 선택 상태에서만 지우기 버튼을 보여줍니다.', '검색 예제는 SearchInput의 endAction에 돋보기, FormItem의 bodyAction에 외부 필터 버튼을 넣습니다. 이 샘플의 두 버튼에는 실제 검색·토글 이벤트가 연결되어 있지 않습니다. 동작까지 포함한 예제는 DetailToggle을 참고하세요.'],
  ['FormItem의 htmlFor와 Input의 id를 맞춥니다.', '수정 가능한 입력에는 value와 onChange를 함께 연결합니다.', '자동완성 items는 { value, label }로 만들고 onSelect(item, label)에서 선택 처리를 합니다.'],
  ['readOnly 주소는 직접 편집되지 않습니다. 주소 검색 버튼도 현재 console.log 예시입니다.', 'displayOnly는 지원하지 않습니다. DOM에 그대로 전달하면 React 경고가 발생합니다.', '금액 상태는 쉼표가 포함된 문자열입니다. 계산·요청 전 숫자로 변환하고 음수·소수 등 허용 범위를 별도 정의하세요.', '같은 화면에 예제를 여러 번 복사하면 고정 id가 중복될 수 있으므로 바꿔주세요.']],
 SelectionSample: ['체크박스·라디오·스위치·토글', '선택·입력',
  ['체크박스는 여러 항목의 checked를 각각 관리하고 라디오는 하나의 value를 관리합니다. 스위치와 토글은 boolean 상태를 사용합니다. vertical, noCircle, groupBox, timeList 등 표시 방식도 비교합니다.', '체크박스 콜백은 (nextChecked, targetItem, targetIndex)입니다. 공통 toggleItemChecked가 배열 map으로 대상 id만 갱신합니다. 라디오는 onChange(nextValue), 스위치는 onChecked(nextBoolean), 토글은 DOM onChange(event)에서 event.target.checked를 읽습니다.', '라디오 항목의 value가 없으면 id 또는 index를 문자열로 변환한 값이 사용됩니다. 샘플의 숫자 문구 목록에서는 "4"가 다섯 번째 항목의 index를 가리킵니다. 표시 문구 "4"와 혼동하지 마세요.'],
  ['선택 종류에 맞는 상태 구조를 정합니다: checked 배열 / 선택 문자열 / boolean.', '각 컴포넌트의 콜백 인자 형태에 맞춰 setter를 연결합니다.', '상태 배열은 직접 수정하지 말고 map과 객체 복사로 갱신합니다.'],
  ['라디오에는 명시적인 value를 넣으면 순서가 바뀌어도 선택 의미가 유지됩니다.', '스위치의 checked를 지정했다면 defaultChecked는 초기값 제어에 사용되지 않으므로 중복 전달할 필요가 없습니다.']],
 MailToggleSample: ['메일 상세 토글', '콘텐츠·폼 조합',
  ['메일의 보낸 사람을 기본으로 표시하고 버튼을 누르면 보낸 시간·받는 사람·참조 등의 정보를 펼칩니다. 샘플은 open 상태를 false로 초기화합니다.', 'MailToggle에 open을 전달하고 openHandler에서 setOpen(previous => !previous)를 호출합니다. 상태는 부모 샘플이 관리하며 메일 내용 자체는 현재 컴포넌트에 작성된 고정 데이터입니다.'],
  ['useState(false)로 펼침 상태를 준비합니다.', 'open과 openHandler를 연결합니다.'],
  ['메일 내용을 교체하려면 현재 MailToggle 내부를 수정하거나 데이터 props를 추가해야 합니다. 샘플은 메일 데이터 props를 전달하지 않습니다.']],
 AttachToggleSample: ['첨부파일 토글', '콘텐츠·폼 조합',
  ['첫 첨부파일을 기본 표시하고 펼치면 추가 파일을 표시합니다. MailToggle과 동일하게 부모의 boolean 상태로 펼침 여부를 제어합니다.', '파일명·종류 클래스와 목록은 AttachToggle 내부에 작성되어 있습니다. 샘플의 상태는 메일 토글과 독립적이므로 각각 별도의 state를 사용합니다.'],
  ['open과 openHandler를 연결합니다.', '실제 첨부 목록·파일 개수·다운로드 동작을 데이터에 맞게 연결합니다.'],
  ['현재 파일 버튼은 실제 다운로드 주소가 연결되지 않은 예시입니다. href가 빈 문자열이면 다운로드 링크로 동작하지 않습니다.']],
 DetailToggleSample: ['상세 검색 필터', '콘텐츠·폼 조합',
  ['SearchInput·FormItem·FormLayout·FormRow·CommonDropDown을 조합한 상세 검색 패널입니다. 최신 샘플은 open, openHandler, defaultOpen, onChange, onSearch 다섯 가지 props를 모두 전달하고, 펼침 상태·현재 필터·마지막 검색 조건을 화면에 표시합니다.', '부모 샘플의 open은 false로 시작합니다. openHandler(nextOpen)가 setOpen(nextOpen)을 호출해 필터를 펼치거나 접습니다. defaultOpen={false}도 전달하지만 open이 지정되어 있으므로 실제 펼침 상태는 open이 우선합니다. defaultOpen은 open을 생략하고 내부 상태로 사용할 때만 초기값으로 작동합니다.', 'DetailToggle 내부에서 검색어 keyword와 { unit, sort, category, status } 필터를 관리합니다. 선택이 바뀌면 onChange(nextFilters)를 호출하고, 샘플의 changeHandler가 받은 객체를 filters에 저장합니다. 이 상태는 현재 필터 선택값 영역에 JSON으로 표시하는 용도이며, 필터를 역으로 제어하는 value prop은 아닙니다. 접었다 펼쳐도 내부 필터 상태가 유지됩니다.', '돋보기 또는 Enter 입력 시 onSearch({ keyword: keyword.trim(), ...filters })가 호출됩니다. 한글 조합 중 Enter는 검색하지 않습니다. 샘플의 searchHandler는 조건을 searchConditions에 저장하고 마지막 검색 조건 영역에 JSON으로 표시합니다. 검색 전에는 안내 문구를 보여줍니다. 필터만 변경하면 현재 필터 표시는 갱신되지만 마지막 검색 조건은 다시 검색할 때까지 유지됩니다.', 'FormRow는 마지막 두 필드를 같은 너비로 나누고 FormLayout은 행 사이 12px 간격을 담당합니다. 실제 조회 API는 연결되어 있지 않으며 searchHandler 안에 조회 함수를 추가하면 됩니다.'],
  ['open과 openHandler를 연결해 부모에서 펼침 상태를 제어합니다.', 'onChange={changeHandler}로 전체 필터 객체를 받아 현재 선택값을 표시합니다.', 'onSearch={searchHandler}로 검색어와 필터 조건을 받아 마지막 검색 조건을 표시하거나 조회 API를 호출합니다.', '자체 상태 방식으로 바꾸려면 open을 생략하고 defaultOpen으로 초기 펼침 여부를 지정합니다.'],
  ['options는 현재 내부 고정 데이터입니다. unit 초기값 "1"은 백만원단위이고 sort는 "premium-desc", category와 status는 "all"입니다.', '부모의 filters는 변경 콜백 결과를 보여주는 상태입니다. 초기값은 DetailToggle 내부 초기값과 맞춰 작성되어 있습니다.', '검색 조건 표시는 콜백 동작 확인용이며 서버 조회 결과가 아닙니다.', '필터 활성 버튼은 배경 #222·아이콘 #fff입니다. 검색 아이콘 우측 padding은 공통 Input CSS에서 20px로 지정합니다.']],
 NoticeSample: ['안내 문구', '콘텐츠·폼 조합',
  ['주의사항 같은 문자열 목록을 공통 형식으로 표시합니다. title은 제목, noticeItems는 문구 배열입니다. 샘플에는 근무시간 관련 안내 여섯 개가 있습니다.', '상태나 이벤트 없이 데이터만 렌더링하는 표시용 예제입니다. 샘플 데이터의 줄바꿈 문자가 실제로 어떻게 표시되는지는 Notice 스타일의 공백 처리 규칙을 확인하세요.'],
  ['문구를 문자열 배열로 만듭니다.', 'noticeItems와 선택적인 title을 전달합니다.'],
  ['문구는 실제 업무 정책에 맞게 교체하세요. 샘플의 근무시간 안내 자체가 업무 규칙을 검증하지는 않습니다.']],
 ScheduleCardSample: ['일정 카드', '콘텐츠·폼 조합',
  ['근무 유형·휴가·회의·비공개 일정 등 다섯 개의 카드를 표시합니다. schItems는 일정 배열이고 isMember는 선택한 부서원의 이름 문자열입니다.', '각 일정은 id, subject, isModifier, isLink, lists를 가집니다. lists에는 { id, tit, txt } 상세 항목을 넣습니다. isModifier는 수정 버튼, isLink는 바로가기 표시를 위한 조건입니다. 현재 두 값이 모두 true이면 두 버튼 모두 표시하지 않습니다.', '샘플의 export 대상 함수 이름은 DailyScheduleCardSample이지만 파일명은 ScheduleCardSample.jsx입니다. default import는 원하는 이름으로 가져올 수 있습니다.'],
  ['일정 배열과 상세 lists를 준비합니다.', 'schItems와 isMember를 전달합니다.', '빈 목록·부서원 선택 유무에 따른 표시도 함께 확인합니다.'],
  ['상단 날짜는 현재 컴포넌트 내부의 고정 문구입니다. 날짜 변경 props는 제공되지 않습니다.', '수정·바로가기·상세보기·부서원 선택 버튼에는 업무 이벤트가 연결되어 있지 않습니다.']],
 HeaderSample: ['헤더 · 미구현', '기본 요소',
  ['현재 HeaderSample.jsx는 내용이 없는 0바이트 파일입니다. 실행 가능한 예제나 default export가 없습니다.', '따라서 이 파일을 일반 샘플처럼 default import하여 렌더링할 수 없습니다. 실제 사용할 헤더를 import하고 JSX를 반환하는 샘플부터 작성해야 합니다.'],
  ['필요한 헤더 컴포넌트의 props를 확인합니다.', '샘플 함수와 export default를 작성한 뒤 App.jsx에 연결합니다.'],
  ['현재 구현이 없는 항목이므로 아래에는 사용 가능한 props나 원본 코드가 없습니다.']],
};
const files = fs.readdirSync('src/samples').filter(f => f.endsWith('.jsx'));
if(files.some(f => !content[f.slice(0,-4)])) throw Error('설명이 없는 샘플이 있습니다.');
const order = ['ButtonSample','IconButtonSample','InputSample','SelectionSample','CommonDropDownSample','CommonPopOverSample','CommonTabsSample','DatepickerSample','TimepickerSample','CommonAlertDialogSample','CommonBottomDialogSample','CommonBottomDialogSample2','CommonFullDialogSample','CommonTopDialogSample','MailToggleSample','AttachToggleSample','DetailToggleSample','NoticeSample','ScheduleCardSample','HeaderSample'];
function componentProps(componentPath) {
 const code = fs.readFileSync(componentPath,'utf8');
 const body = parse(code,{sourceType:'module',plugins:['jsx']}).program.body;
 const exp = body.find(n => n.type === 'ExportDefaultDeclaration')?.declaration;
 let fn = exp;
 if(exp?.type === 'Identifier') {
  fn = body.find(n => n.type === 'FunctionDeclaration' && n.id.name === exp.name);
  if(!fn) fn = body.flatMap(n => n.type === 'VariableDeclaration' ? n.declarations : []).find(n => n.id.name === exp.name)?.init;
 }
 const arg = fn?.params?.[0];
 if(arg?.type !== 'ObjectPattern') return [];
 return arg.properties.map(p => {
  if(p.type === 'RestElement') return ['…'+p.argument.name, 'HTML 속성 전달 여부는 구현 확인', '나머지 속성'];
  const key = p.key.name ?? p.key.value;
  const v = p.value;
  const initial = v.type === 'AssignmentPattern' ? code.slice(v.right.start,v.right.end) : '미지정';
  return [key, initial.length > 100 ? '컴포넌트 코드 참조' : initial];
 });
}
const aliases = {ScheduleCard:'scheduleCard', FormItem:'Input', SearchInput:'Input', AutoComplete:'Input', CommonCheckbox:'Selection', CommonRadio:'Selection', CommonSwitch:'Selection', CommonToggle:'Selection'};
const desc = {children:'내부에 넣을 JSX 또는 문구',className:'추가 CSS 클래스',id:'다른 요소와 중복되지 않는 식별자',open:'외부에서 지정하는 펼침 상태',openHandler:'토글 시 실행할 함수',defaultOpen:'내부 상태로 동작할 때 초기 펼침 여부',onSearch:'검색어와 필터 조건을 전달하는 함수',onChange:'변경값을 받는 함수. 인자 형태는 본문 설명 참고',defaultValue:'내부 상태의 초기값',value:'현재 값. 상태와 함께 연결', 'aria-label':'요소의 접근성 이름', readOnly:'읽기 전용 여부',defaultChecked:'내부 체크 상태의 초기값', checked:'현재 체크 상태',onChecked:'다음 체크 상태를 받는 함수', htmlFor:'연결할 입력 요소의 id',bodyAction:'입력 영역 옆에 표시할 버튼 JSX',labelAction:'라벨 옆에 표시할 버튼 JSX',isGroup:'입력 묶음으로 표시할지 여부',errorId:'오류 문구의 별도 id',clearAction:'입력 지우기 버튼 JSX',endAction:'입력 우측 액션 JSX',columns:'가로로 분할할 열 수',selectedBadge:'선택한 라디오에 표시할 배지',isMember:'선택한 부서원 이름',schItems:'일정 목록과 각 상세 lists',onSelect:'자동완성 선택 항목과 표시 문구를 받는 함수'};
function description(name,key) {
 const doc = docs[aliases[name] ?? name];
 const row = doc?.props.find(r => r[0].split(/\s*\/\s*/).includes(key));
 return desc[key] ?? row?.[3] ?? '원본 코드의 전달 위치 및 공통 컴포넌트 구현을 참고하세요.';
}
let allProps = 0;
const sections = order.filter(n=>files.includes(n+'.jsx')).map((name,i)=>{
 const [title,category,paras,steps,notes] = content[name];
 const source = fs.readFileSync('src/samples/'+name+'.jsx','utf8');
 const imports = [...source.matchAll(/import\s+(\w+)\s+from\s+["']([^"']+)["']/g)].map(m=>{
  let p = m[2].startsWith('@/') ? 'src/'+m[2].slice(2) : path.join('src/samples',m[2]);
  if(!p.endsWith('.jsx')) p += '.jsx';
  return {name:m[1],path:p};
 }).filter(x => fs.existsSync(x.path));
 const tables = imports.map(c=>{
  const rows = componentProps(c.path); allProps += rows.length;
  return `<h4>${escape(c.name)} <small>${escape(c.path.replaceAll('\\','/'))}</small></h4>${rows.length ? `<div class="table-wrap"><table><thead><tr><th>Prop</th><th>현재 기본값</th><th>역할·사용법</th></tr></thead><tbody>${rows.map(([k,d])=>`<tr><th><code>${escape(k)}</code></th><td><code>${escape(d)}</code></td><td>${escape(description(c.name,k))}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">직접 선언된 props 표가 없습니다. 원본 구현을 확인하세요.</p>'}`;
 }).join('');
 const importExample = source.trim() ? `import ${name} from "./samples/${name}";\n\n<${name} />` : '';
 return `<section id="${name}" data-search="${escape([name,title,category,...paras].join(' '))}"><div class="section-heading"><span class="number">${String(i+1).padStart(2,'0')}</span><div><span class="tag">${escape(category)}</span><h2>${escape(title)}</h2><p class="file">src/samples/${name}.jsx</p></div></div><h3>무엇을 보여주나요?</h3>${paras.map(p=>`<p>${escape(p)}</p>`).join('')}<h3>사용 순서와 상태 흐름</h3><ol>${steps.map(p=>`<li>${escape(p)}</li>`).join('')}</ol><aside><strong>연결할 때 확인하세요</strong><ul>${notes.map(p=>`<li>${escape(p)}</li>`).join('')}</ul></aside>${importExample?`<h3>화면에 넣기</h3><p>App.jsx 기준 경로입니다. 상태와 옵션은 해당 샘플 파일에서 수정할 수 있습니다.</p><pre><code>${escape(importExample)}</code></pre>`:''}<h3>사용한 컴포넌트의 props</h3><p class="muted">현재 컴포넌트 선언에서 기본값을 추출했습니다. ‘미지정’은 기본값을 선언하지 않았다는 의미이며, 필수 여부를 뜻하지 않습니다. 이벤트 인자는 위 설명과 아래 원본 코드를 함께 확인하세요.</p>${tables || '<p>비어 있는 파일로, props 설명 대상이 없습니다.</p>'}<details><summary>현재 샘플 원본 코드 보기 · ${source.split('\n').length}줄</summary><div class="code-bar"><span>${name}.jsx</span>${source.trim()?'<button class="copy" type="button">코드 복사</button>':''}</div><pre><code>${escape(source.trim() || '// 현재 비어 있는 파일입니다.')}</code></pre></details></section>`;
});
const css = `:root{color-scheme:light;--red:#b5292f;--line:#e1e5e9;--muted:#626b75}*{box-sizing:border-box}html{scroll-behavior:auto;scroll-padding-top:150px}body{margin:0;background:#f4f6f8;color:#202731;font:15px/1.8 "Malgun Gothic",system-ui,sans-serif}a{color:inherit}header,main,footer{max-width:1100px;margin:auto;padding:32px 24px}.eyebrow{color:var(--red);font-size:12px;font-weight:800;letter-spacing:.1em}h1{font-size:clamp(30px,5vw,48px);line-height:1.3;margin:14px 0}h2{font-size:26px;line-height:1.4;margin:4px 0}h3{font-size:18px;margin:28px 0 10px}h4{font-size:15px;margin:24px 0 8px}p{margin:10px 0}.lead{max-width:800px;color:var(--muted)}.stats{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}.stats span,.tag{border:1px solid var(--line);border-radius:30px;padding:4px 12px;background:#fff;font-size:12px}.toolbar{position:sticky;top:0;z-index:5;border-block:1px solid var(--line);background:#fffffffa;box-shadow:0 3px 15px #00000008}.toolbar-inner{max-width:1100px;margin:auto;padding:12px 24px}.tools{display:flex;gap:12px;align-items:center}.tools input{font:inherit;border:1px solid #ccd2d9;border-radius:8px;padding:8px 12px;flex:1;min-width:0}.tools button,.copy{font:inherit;cursor:pointer;border:1px solid var(--line);background:white;border-radius:8px;padding:7px 12px;white-space:nowrap}nav{display:flex;gap:8px;overflow-x:auto;padding-top:10px;scrollbar-width:thin}nav a{flex:none;text-decoration:none;font-size:12px;padding:4px 10px;border-radius:6px;background:#f0f2f5}nav a:hover{background:#fbe9ea;color:var(--red)}section,.intro{background:#fff;padding:32px;border:1px solid var(--line);border-radius:16px;margin:0 0 28px;min-width:0}section{scroll-margin-top:12px}.section-heading{display:flex;gap:18px;align-items:flex-start;border-bottom:1px solid var(--line);padding-bottom:20px;margin-bottom:22px}.number{font-size:24px;font-weight:800;color:var(--red)}.file,.muted,small{color:var(--muted);font-size:12px;overflow-wrap:anywhere}.file{font-family:Consolas,monospace}h4 small{display:block;font-weight:400}li{margin:7px 0}aside{padding:16px 20px;background:#fff8ef;border-left:3px solid #cf9e55;border-radius:4px;margin:22px 0}aside ul{margin:8px 0;padding-left:20px}code{font-family:Consolas,"Malgun Gothic",monospace;font-size:13px}pre{padding:20px;margin:12px 0;background:#202731;color:#edf1f5;border-radius:10px;overflow:auto;line-height:1.7;tab-size:2}details pre{max-height:560px;border-radius:0 0 10px 10px;margin:0}summary{cursor:pointer;font-weight:700;padding:15px;border:1px solid var(--line);border-radius:8px}details{margin-top:24px}.code-bar{display:flex;justify-content:space-between;align-items:center;background:#e9edf1;padding:8px 14px;font-size:12px}.table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:9px}table{border-collapse:collapse;width:100%;font-size:13px;text-align:left}th,td{padding:10px 12px;border-bottom:1px solid var(--line);vertical-align:top;overflow-wrap:anywhere}thead{background:#f4f6f8}tbody th{width:23%}tbody td:nth-child(2){width:25%}tr:last-child>*{border-bottom:0}.top{position:fixed;right:20px;bottom:20px;background:#202731;color:white;border:0;border-radius:12px;padding:15px;cursor:pointer}.status{font-size:12px;color:var(--muted)}[hidden]{display:none!important}:focus-visible{outline:2px solid var(--red);outline-offset:3px}footer{color:var(--muted);font-size:12px}#empty{padding:30px;text-align:center}@media(max-width:600px){header,main,footer{padding:24px 14px}section,.intro{padding:20px 16px}.toolbar-inner{padding:10px 14px}.tools{gap:6px}.tools button{font-size:12px}th,td{min-width:120px}.section-heading{gap:12px}}@media print{body{background:#fff;font-size:11px}.toolbar,.top,.copy{display:none}header,main{max-width:none;padding:12px}section{break-before:page;border:0;padding:0}details{display:block}pre{white-space:pre-wrap;max-height:none!important;background:#f4f4f4;color:#111}aside,.table-wrap{break-inside:avoid}html{scroll-padding:0}}`;
const nav = order.filter(n=>files.includes(n+'.jsx')).map(n=>`<a href="#${n}" data-target="${n}">${escape(content[n][0])}</a>`).join('');
const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="React Meritz samples 폴더 예제의 사용법, 상태 흐름, props 및 원본 코드 설명"><title>MERITZ · 컴포넌트 샘플 사용 가이드</title><style>${css}</style></head><body><header><div class="eyebrow">MERITZ / DEVELOPER REFERENCE</div><h1>컴포넌트 샘플 사용 가이드</h1><p class="lead">어떤 예제를 복사하고, 어디에 데이터를 넣고, 어떤 이벤트를 연결해야 하는지 한 페이지에서 확인하세요. src/samples의 현재 JSX와 공통 컴포넌트를 기준으로 작성한 독립 HTML 문서입니다.</p><div class="stats"><span>샘플 ${files.length}개</span><span>구현된 예제 ${files.filter(f=>fs.readFileSync('src/samples/'+f,'utf8').trim()).length}개</span><span>기준일 2026.12.15</span><span>외부 리소스 없이 열기 가능</span></div></header><div class="toolbar"><div class="toolbar-inner"><div class="tools"><input id="search" type="search" placeholder="샘플 이름·설명 검색" aria-label="샘플 이름과 설명 검색"><button id="expand" type="button">원본 전체 펼치기</button><button id="print" type="button">인쇄 / PDF</button></div><nav aria-label="샘플 목차">${nav}</nav><div id="status" class="status" role="status">전체 ${files.length}개</div></div></div><main><article class="intro"><h2>먼저 알아두면 좋은 공통 규칙</h2><ol><li><strong>샘플과 공통 컴포넌트:</strong> src/samples는 상태·더미 데이터·조합 예제입니다. 화면에서는 샘플을 바로 넣을 수 있고, 실제 업무 화면에서는 내부 공통 컴포넌트를 가져와 데이터와 콜백을 연결하면 됩니다.</li><li><strong>상태 제어:</strong> value + 변경 함수 또는 open + 변경 함수를 함께 연결하면 부모 상태로 제어합니다. defaultValue·defaultOpen은 초기값 용도이며 매번 상태를 바꾸는 용도가 아닙니다.</li><li><strong>폼의 책임:</strong> FormLayout은 세로 간격, FormRow는 같은 너비의 가로 분할, FormItem은 라벨·오류·보조 버튼, Input·SearchInput은 실제 입력 부분을 담당합니다.</li><li><strong>이벤트 인자는 컴포넌트마다 다릅니다:</strong> 일반 Input은 event, 드롭다운·라디오는 선택값, 체크박스는 체크 상태와 항목, DetailToggle 검색은 조건 객체를 전달합니다.</li><li><strong>경로와 스타일:</strong> @/ 별칭은 프로젝트의 src 경로 설정을 사용합니다. JSX는 React 빌드 환경에서 실행해야 하며, 이 HTML은 설명·코드 열람 문서로 React 컴포넌트를 직접 실행하지 않습니다.</li></ol></article>${sections.join('')}<p id="empty" hidden>검색 결과가 없습니다. 다른 단어로 검색해 주세요.</p></main><footer>현재 로컬 소스 기준으로 작성했습니다. 컴포넌트를 변경하면 이 문서도 다시 생성해야 합니다. 예제의 alert·console.log·고정 데이터는 별도 설명이 없는 한 실제 업무 API에 연결되지 않습니다.</footer><button class="top" type="button" id="top" aria-label="맨 위로 이동">TOP ↑</button><script>
const sections=[...document.querySelectorAll('section[data-search]')];
document.querySelector('#search').addEventListener('input',e=>{const q=e.target.value.trim().toLocaleLowerCase();let count=0;sections.forEach(s=>{s.hidden=!s.dataset.search.toLocaleLowerCase().includes(q);if(!s.hidden)count++;const a=document.querySelector('[data-target="'+s.id+'"]');if(a)a.hidden=s.hidden;});document.querySelector('#status').textContent=count+' / '+sections.length+'개';document.querySelector('#empty').hidden=count!==0;});
document.querySelector('#top').onclick=()=>window.scrollTo({top:0,behavior:'instant'});
document.querySelector('#expand').onclick=e=>{const open=e.currentTarget.dataset.open!=='true';document.querySelectorAll('details').forEach(d=>d.open=open);e.currentTarget.dataset.open=String(open);e.currentTarget.textContent=open?'원본 전체 접기':'원본 전체 펼치기';};
document.querySelector('#print').onclick=()=>window.print();
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{const code=b.closest('details').querySelector('code').textContent;try{await navigator.clipboard.writeText(code);b.textContent='복사 완료';}catch{const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(b.closest('details').querySelector('code'));selection.removeAllRanges();selection.addRange(range);b.textContent='선택됨 · Ctrl+C';}});
let printStates;window.addEventListener('beforeprint',()=>{printStates=[...document.querySelectorAll('details')].map(d=>d.open);document.querySelectorAll('details').forEach(d=>d.open=true);});window.addEventListener('afterprint',()=>{document.querySelectorAll('details').forEach((d,i)=>d.open=printStates?.[i]??false);});
</script></body></html>`;
fs.mkdirSync('docs',{recursive:true});
fs.writeFileSync('docs/samples-guide.html',html,'utf8');
console.log(JSON.stringify({file:'docs/samples-guide.html',samples:sections.length,props:allProps,bytes:Buffer.byteLength(html)}));
