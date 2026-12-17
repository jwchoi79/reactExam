import styles from "./IconButton.module.css";

function IconButton({
    children,
    type = "button",
    icon,
    variant = "basic", //basic, gradi, borderless
    size = "md", //md, lg, xl
    iconSize = "24",
    href,
    className,
    ...props
}) {
    const content = (
        <>
            {icon && iconSize && (
                <span
                    className={styles.icon}
                    style={{ width: iconSize, height: iconSize }}
                    aria-hidden="true">
                    {icon}
                </span>
            )}
            {children && <span className={styles.srOnly}>{children}</span>}
        </>
    );

    if (href) {
        return (
            <a href={href} className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`} {...props}>
                {content}
            </a>
        );
    }

    return (
        <button type={type} className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`} {...props}>
            {content}
        </button>
    )
}

export default IconButton;