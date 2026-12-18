import { useState } from 'react';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import xml from 'highlight.js/lib/languages/xml';
import theme from 'highlight.js/styles/vs2015.css?inline';
import windowStyles from './SourceWindow.css?inline';
import styles from './SourceWindow.module.css';

hljs.registerLanguage('xml', xml);
hljs.registerLanguage('javascript', javascript);

const sources = import.meta.glob(['../samples/*.jsx', '../components/common/Layout/*.jsx'], {
    eager: true, query: '?raw', import: 'default',
});

export default function SourceWindow({ title, sourceFile, designFile }) {
    const [message, setMessage] = useState('');
    const sourcePath = sourceFile.includes('/') ? sourceFile : `samples/${sourceFile}`;

    function openSource() {
        const sourceWindow = window.open('', '_blank', 'popup=yes,width=1100,height=820,resizable=yes,scrollbars=yes');
        if (!sourceWindow) {
            setMessage('팝업이 차단되었습니다. 브라우저에서 팝업을 허용해 주세요.');
            return;
        }
        setMessage('');
        sourceWindow.opener = null;
        const doc = sourceWindow.document;
        doc.documentElement.lang = 'ko';
        doc.title = `${sourceFile} · ${title} 소스보기`;

        const charset = doc.createElement('meta');
        charset.setAttribute('charset', 'utf-8');
        const viewport = doc.createElement('meta');
        viewport.name = 'viewport';
        viewport.content = 'width=device-width, initial-scale=1';
        const style = doc.createElement('style');
        style.textContent = `${theme}\n${windowStyles}`;
        doc.head.append(charset, viewport, style);

        const header = doc.createElement('header');
        const heading = doc.createElement('h1');
        heading.textContent = `${title} 소스보기`;
        const filename = doc.createElement('p');
        filename.textContent = `${sourcePath} · JSX`;
        header.append(heading, filename);

        const main = doc.createElement('main');
        const source = sources[`../${sourcePath}`];
        if (source === undefined) {
            main.textContent = '소스 파일을 찾을 수 없습니다.';
        } else {
            const pre = doc.createElement('pre');
            const code = doc.createElement('code');
            code.className = 'hljs language-javascript';
            // highlight.js가 이스케이프한 소스와 문법 강조 마크업만 삽입합니다.
            code.innerHTML = hljs.highlight(source, { language: 'javascript' }).value;
            pre.append(code);
            main.append(pre);
        }
        doc.body.replaceChildren(header, main);
        sourceWindow.focus();
    }

    return (
        <div className={styles.action}>
            {designFile && (
                <button
                    type="button"
                    className={styles.trigger}
                    style={{ marginRight: 8 }}
                    onClick={() => window.open(`${import.meta.env.BASE_URL}${designFile}`, '_blank', 'noopener,noreferrer')}
                    aria-haspopup="true"
                >
                    디자인보기<span className={styles.srOnly}> (새 창)</span>
                </button>
            )}
            <button type="button" className={styles.trigger} onClick={openSource} aria-haspopup="true">
                소스보기<span className={styles.srOnly}> (새 창)</span>
            </button>
            {message && <p className={styles.message} role="status">{message}</p>}
        </div>
    );
}
