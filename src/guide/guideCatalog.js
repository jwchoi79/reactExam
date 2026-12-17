import { guideDocs } from "./guideDocs";

// samples 메뉴 표시 이름: 오른쪽 문자열을 수정하세요.
const sampleLabels = {
  MailToggleSample: 'MailToggle',
  AttachToggleSample: 'AttachToggle',
  ButtonSample: '버튼',
  IconButtonSample: '아이콘버튼',
  CommonAlertDialogSample: '얼럿 팝업',
  CommonBottomDialogSample: '바텀 팝업',
  CommonBottomDialogSample2: '바텀 팝업(선택목록)',
  CommonTopDialogSample: '탑 팝업',
  CommonFullDialogSample: '풀팝업',
  CommonDropDownSample: '드롭다운',
  CommonPopOverSample: '팝오버',
  InputSample: '입력박스',
  SelectionSample: '선택 요소',
  DatepickerSample: '데이트피커',
  TimepickerSample: '타임피커',
  CommonTabsSample: '탭',
  HeaderSample: '헤더',
  NoticeSample: '공지사항',
  ScheduleCardSample: '스케줄카드',
};

export const components = import.meta.glob('../components/{common,content}/**/*.jsx', { eager: true });
const samples = import.meta.glob('../samples/*.jsx', { eager: true });
const pages = import.meta.glob('../pages/**/*.jsx', { eager: true });
const pageLabels = { MailLayout: '메일' };
const sourceFiles = import.meta.glob(['../components/{common,content}/**/*.jsx', '../samples/*.jsx', '../pages/**/*.jsx'], { eager: true, query: '?raw', import: 'default' });
const sampleFor = {
  Button: 'ButtonSample', IconButton: 'IconButtonSample', CommonAlertDialog: 'CommonAlertDialogSample',
  CommonBottomDialog: 'CommonBottomDialogSample', CommonFullDialog: 'CommonFullDialogSample',
  CommonTopDialog: 'CommonTopDialogSample', CommonDropDown: 'CommonDropDownSample',
  CommonPopOver: 'CommonPopOverSample', CommonTabs: 'CommonTabsSample',
  Datepicker: 'DatepickerSample', Timepicker: 'TimepickerSample', Notice: 'NoticeSample', ScheduleCard: 'ScheduleCardSample',
};
const docFor = {
  MainHeader: 'Header', SubHeader: 'Header', ScheduleCard: 'scheduleCard',
  CommonCheckbox: 'Selection', CommonRadio: 'Selection', CommonSwitch: 'Selection', CommonToggle: 'Selection',
  FormGroup: 'Input', FormItem: 'Input', SearchInput: 'Input', SheetList: 'MailLayout', MailList: 'MailLayout',
};
function makeEntries(modules, group) {
  return Object.entries(modules).sort(([a], [b]) => a.localeCompare(b)).map(([path, module]) => {
    const name = path.split('/').at(-1).replace('.jsx', '');
    // 20261215 Automatically connect Foo.jsx to FooSample.jsx.
    const sampleName = sampleFor[name] ?? `${name}Sample`;
    const baseDoc = guideDocs[docFor[name] ?? name] ?? Object.values(guideDocs).find((doc) => doc.sources.includes(name));
    const source = sourceFiles[path] ?? '';
    const pending = !source.trim() || ['CardNumberInput', 'ResidentNumberInput'].includes(name);
    return {
      id: `${group}/${name}`, name, path, group, module, pending,
      label: group === 'samples' ? sampleLabels[name] ?? name : group === 'pages' ? pageLabels[name] ?? name : name,
      sample: sampleName ? samples[`../samples/${sampleName}.jsx`]?.default : null,
      doc: {
        summary: pending ? '현재 구현이 비어 있는 파일입니다.' : baseDoc?.summary ?? '아래 원본 코드에서 컴포넌트의 구현과 사용 가능한 props를 확인하세요.',
        props: baseDoc?.props ?? [],
        example: baseDoc?.example,
        sources: [...new Set([...(baseDoc?.sources ?? []), path])],
      },
    };
  });
}
export const catalog = [
  ...makeEntries(Object.fromEntries(Object.entries(components).filter(([path]) => path.includes('/common/'))), 'common'),
  ...makeEntries(Object.fromEntries(Object.entries(components).filter(([path]) => path.includes('/content/'))), 'content'),
  ...makeEntries(pages, 'pages'),
  ...makeEntries(Object.fromEntries(Object.entries(components).filter(([path]) => path === '../components/common/Layout/MailLayout.jsx')), 'pages'),
  ...makeEntries(samples, 'samples'),
];

