import { createElement, useState } from "react";
import { components } from "./guideCatalog";

export function CatalogPreview({ entry }) {
  const [text, setText] = useState('');
  const [checked, setChecked] = useState(false);
  const [choice, setChoice] = useState('first');
  const [ids, setIds] = useState([]);
  if (entry.pending || !entry.module.default) return <p className="guide-empty">구현 준비 중입니다.</p>;
  if (entry.sample) return createElement(entry.sample);
  const Component = entry.module.default;
  const options = [{ id: 'guide-first', value: 'first', label: '첫 번째' }, { id: 'guide-second', value: 'second', label: '두 번째' }];
  const previewProps = {
    MainHeader: { title: '메리츠 ONE', isNew: true }, SubHeader: { title: '메일' },
    EnvelopeIcon: { width: 32, height: 32, 'aria-label': '메일' },
    Input: { value: text, onChange: (event) => setText(event.target.value), placeholder: '내용을 입력하세요', 'aria-label': '입력 예시' },
    SearchInput: { value: text, onChange: (event) => setText(event.target.value), items: [{ label: '메리츠' }, { label: '메일' }], onSelect: (item) => setText(item.label), placeholder: '메리츠 또는 메일 검색', 'aria-label': '검색 예시' },
    CommonCheckbox: { items: [{ id: 'guide-checkbox', label: '동의합니다', checked }], onCheckedChange: (value) => setChecked(value === true) },
    CommonRadio: { items: options, value: choice, onChange: setChoice },
    CommonSwitch: { label: '알림 받기', checked, onChecked: setChecked },
    CommonToggle: { text: '내게 쓰기', checked, onChange: (event) => setChecked(event.target.checked) },
    SheetList: { listItems: [{ id: 'first', text: '받은 편지함' }, { id: 'second', text: '보낸 편지함' }], selectedId: choice, selectHandler: (item) => setChoice(item.id) },
    MailList: { member: '홍길동', items: [{ id: 'mail-demo', subject: '메일 제목 예시', date: '26.12.08', hasAttachment: true }], selectedIds: ids, onSelectionChange: setIds },
    AiResult: { resultItems: [{ title: '검색 결과', lists: ['전자결재 및 메일 검색 결과 예시입니다.'] }] },
  };
  if (entry.name === 'FormGroup' || entry.name === 'FormItem') {
    const Input = components['../components/common/Input/Input.jsx'].default;
    const FormItem = components['../components/common/Input/FormItem.jsx'].default;
    const input = <Input id="guide-form-demo" value={text} onChange={(event) => setText(event.target.value)} placeholder="이름을 입력하세요" />;
    return entry.name === 'FormGroup'
      ? <Component><FormItem label="이름" htmlFor="guide-form-demo">{input}</FormItem><FormItem><Input aria-label="부서" placeholder="부서를 입력하세요" /></FormItem></Component>
      : <Component label="이름" htmlFor="guide-form-demo">{input}</Component>;
  }
  return createElement(Component, previewProps[entry.name] ?? {});
}
