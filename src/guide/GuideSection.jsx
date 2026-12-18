import { useId } from "react";
import SourceWindow from './SourceWindow';

// 20261215 Render only the props table below the preview.
// 20261215 제목, 컴포넌트, props 행을 사용하는 곳에서 직접 작성합니다.
export default function GuideSection({ title, children, propRows = [], id: sectionId, sourceFile, designFile }) {
  const id = useId();
  return (
    <section id={sectionId} className="guide__section" aria-labelledby={id}>
      <div className="guide__section-header">
        <h2 id={id}>{title}</h2>
        {sourceFile && <SourceWindow title={title} sourceFile={sourceFile} designFile={designFile} />}
      </div>
        <div className="guide-preview">
          <div className="guide-preview__header">
          <h3 className="guide-label">미리보기</h3>
          </div>
          {children}
        </div>
        <UsageDocs name={title} rows={propRows} />
    </section>
  );
}

function UsageDocs({ name, rows }) {
  return (
        <div className="guide-doc">
          <h3 className="guide-label">주요 props</h3>
          {rows.length === 0 && <p className="guide-doc__summary">등록된 주요 props가 없습니다.</p>}
          <div className="guide-table-wrap" tabIndex={0} role="region" aria-label={`${name} 주요 props 표`}>
            <table className="guide-table">
              <caption className="guide-sr-only">{name}의 prop 이름, 타입, 기본값 및 사용법</caption>
              <thead><tr><th scope="col">Prop / 타입</th><th scope="col">기본값</th><th scope="col">사용법</th></tr></thead>
              <tbody>{rows.map(([prop, type, initial, description], index) => (
                <tr key={`${prop}-${index}`}><th scope="row"><code>{prop}</code><small>{type}</small></th><td><code>{initial}</code></td><td>{description}</td></tr>
              ))}</tbody>
            </table>
          </div>

        </div>
  );
}
