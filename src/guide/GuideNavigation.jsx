import { Children, cloneElement, isValidElement, useEffect, useId, useRef, useState } from 'react';
import GuideSection from './GuideSection';

// 20261215 App.jsx의 GuideSection 제목과 순서로 메뉴를 자동 생성합니다.
export default function GuideNavigation({ children }) {
  const prefix = useId();
  const [activeKey, setActiveKey] = useState(null);
  const guideRef = useRef(null);
  const items = Children.toArray(children);
  const sections = items.filter((child) => isValidElement(child) && child.type === GuideSection);
  const anchors = new Map(sections.map((section, index) => [section.key, `${prefix}-sample-${index}`]));

  // 고정 메뉴 아래를 지나간 섹션에 맞춰 활성 메뉴를 갱신합니다.
  useEffect(() => {
    const guide = guideRef.current;
    const nav = guide.querySelector('.guide-topnav');
    const container = guide.querySelector('.guide-topnav__items');
    const links = Array.from(container.querySelectorAll('a'));
    const sectionElements = links.map((link) => document.getElementById(link.hash.slice(1)));
    let currentIndex = -1;
    let frameId = null;

    function updateActiveSection() {
      frameId = null;
      if (links.length === 0) return;

      let nextIndex = 0;
      sectionElements.forEach((section, index) => {
        if (!section) return;
        const margin = parseFloat(window.getComputedStyle(section).scrollMarginTop) || 0;
        const boundary = Math.max(nav.getBoundingClientRect().bottom, margin) + 1;
        if (section.getBoundingClientRect().top <= boundary) nextIndex = index;
      });

      // 마지막 섹션이 짧아도 페이지 끝에서는 마지막 메뉴를 활성화합니다.
      const page = document.documentElement;
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 1) {
        nextIndex = links.length - 1;
      }
      if (nextIndex === currentIndex) return;
      currentIndex = nextIndex;

      const link = links[nextIndex];
      setActiveKey(link.dataset.sectionKey);
      const linkRect = link.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      container.scrollTo({
        left: container.scrollLeft + linkRect.left - containerRect.left
          - container.clientLeft - (container.clientWidth - linkRect.width) / 2,
        behavior: 'instant',
      });
    }

    // 연속 스크롤 이벤트는 화면 갱신 주기에 맞춰 한 번씩 처리합니다.
    function scheduleUpdate() {
      if (frameId === null) frameId = window.requestAnimationFrame(updateActiveSection);
    }

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [children]);

  return (
    <main ref={guideRef} className="guide guide--with-nav">
      <nav className="guide-topnav" aria-label="샘플 바로가기">
        <div className="guide-topnav__items" tabIndex={0} aria-label="가로로 스크롤하여 전체 메뉴 보기">
          {sections.map((section) => (
            <a
              key={section.key}
              data-section-key={section.key}
              href={`#${anchors.get(section.key)}`}
              className={activeKey === section.key ? 'active' : undefined}
              aria-current={activeKey === section.key ? 'location' : undefined}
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
