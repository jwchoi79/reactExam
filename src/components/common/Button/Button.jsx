import styles from "./Button.module.css";

function Button({
    children,
    type = 'button',
    href,
    varient = "primary", //primary, secondary, ghost
    size = "md", //sm, md, lg
    chip,
    icon,
    iconPosition = 'start', //start, end
    className = "",
    ...props
}) {
    const hasChip = chip !== undefined && chip !== null && chip !== '';

    const content = (
        <>
            {icon && iconPosition === 'start' && (
                <span className={styles.icon} aria-hidden="true">
                    {icon}
                </span>
            )}
            {children && <span className={styles.label}>{children}</span>}
            {icon && iconPosition === 'end' && (
                <span className={styles.icon} aria-hidden="true">
                    {icon}
                </span>
            )}
            {hasChip && (
                <span className={styles.chip}>
                    {chip}
                </span>
            )}
        </>
    );

    if (href) {
        return (
            <a href={href} className={`${styles.button} ${styles[varient]} ${styles[size]} ${className}`} {...props}>
                {content}
            </a>
        );
    }

    return (
        <button type={type} className={`${styles.button} ${styles[varient]} ${styles[size]} ${className}`} {...props}>
            {content}
        </button>
    )
}

export default Button;