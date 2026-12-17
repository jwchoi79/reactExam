import Tags from '@yaireo/tagify/react';
import '@yaireo/tagify/dist/tagify.css';
import styles from './Input.module.css';
import Button from '../Button/Button';

export default function TagifyInput({
    title = '참조자 (선택)',
    buttonProps,
    value,
    defaultValue = [],
    onChange,
    name,
    placeholder = '',
    className = '',
}) {

    return (
        <div className={`${styles['tagify-field']} ${className}`}>
            <div className={styles["tagify-header"]}>
                {title &&
                    <span className={styles["tagify-header-tit"]}>{title}</span>
                }
                {buttonProps &&
                    <Button varient='soft' size="xxs" {...buttonProps}>
                        {buttonProps.children ?? '검색'}
                    </Button>
                }
            </div>
            <div className={styles["tagify-input"]}>
                <Tags
                    name={name}
                    value={value}
                    defaultValue={value === undefined ? defaultValue : undefined}
                    placeholder={placeholder}
                    onChange={(event) => onChange?.(event.detail.tagify.getCleanValue(), event)}
                />
            </div>
        </div>
    )
}
