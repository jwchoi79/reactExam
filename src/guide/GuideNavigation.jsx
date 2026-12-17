import { Children, cloneElement, isValidElement, useId, useState } from 'react';
import GuideSection from './GuideSection';

// 20261215 App.jsx의 GuideSection 제목과 순서로 메뉴를 자동 생성합니다.
export default function GuideNavigation({ children }) {
  const prefix = useId();
  const [activeKey, setActiveKey] = useState(null);
  const items = Children.toArray(children);
  const sections = items.filter((child) => isValidElement(child) && child.type === GuideSection);
  const anchors = new Map(sections.map((section, index) => [section.key, `${prefix}-sample-${index}`]));

  return (
    <main className="guide guide--with-nav">
      <nav className="guide-topnav" aria-label="샘플 바로가기">
        <div className="guide-topnav__items" tabIndex={0} aria-label="가로로 스크롤하여 전체 메뉴 보기">
          {sections.map((section) => (
            <a
              key={section.key}
              href={`#${anchors.get(section.key)}`}
              className={activeKey === section.key ? 'active' : undefined}
              aria-current={activeKey === section.key ? 'location' : undefined}
              onClick={(event) => {
                setActiveKey(section.key);
                const link = event.currentTarget;
                const container = link.parentElement;
                const linkRect = link.getBoundingClientRect();
                const containerRect = container.getBoundingClientRect();
                container.scrollTo({
                  left: container.scrollLeft + linkRect.left - containerRect.left
                    - container.clientLeft - (container.clientWidth - linkRect.width) / 2,
                  behavior: 'instant',
                });
              }}
            >{section.props.title}</a>
          ))}
        </div>
      </nav>
      {items.map((child) => anchors.has(child.key)
        ? cloneElement(child, { id: anchors.get(child.key) })
        : child)}
      {/* 20261215 애니메이션 없이 페이지 맨 위로 이동 */}
      <button
        type="button"
        className="guide-top-button"
        aria-label="페이지 맨 위로 이동"
        onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
      >
        TOP ↑
      </button>
    </main>
  );
}
