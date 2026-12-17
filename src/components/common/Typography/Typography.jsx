import styles from './Typography.module.css';

/**
 * 숫자 fontSize / lineHeight는 px 단위입니다.
 * 문자열은 '1rem', '150%', 'normal' 등 CSS 값을 그대로 사용합니다.
 * 예: <Typography as="h2" fontSize={24} fontWeight={700} lineHeight={32} />
 */
export default function Typography({
    as: Tag = 'p',
    fontSize = 16,
    fontWeight = 400,
    lineHeight = 20,
    className = '',
    style,
    children,
    ...props
}) {
    return (
        <Tag
            className={`${styles.text} ${className}`.trim()}
            style={{
                ...style,
                fontSize: typeof fontSize === 'number' ? `${fontSize}px` : fontSize,
                fontWeight,
                lineHeight: typeof lineHeight === 'number' ? `${lineHeight}px` : lineHeight,
            }}
            {...props}
        >
            {children}
        </Tag>
    );
}
