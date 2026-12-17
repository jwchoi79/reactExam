import { RadioGroup } from "radix-ui";
import { useState } from "react";
import styles from "./Selection.module.css";

function CommonRadio({
    value,
    defaultValue,
    selectedBadge,
    onChange,
    items = [],
    varient,
    vertical = false,
    groupBox = false,
    ...props
}) {
    const [internalValue, setInternalValue] = useState(defaultValue);
    const selectedValue = value === undefined ? internalValue : value;

    function handleValueChange(nextValue) {
        if (value === undefined) {
            setInternalValue(nextValue);
        }
        onChange?.(nextValue);
    }

    if (!items.length) return null;

    const groupClass = items.length === 1
        ? styles["radio-single"]
        : `${styles["radio-group"]} ${vertical ? styles.vertical : ""} ${styles[varient]}`;

    return (
        <RadioGroup.Root
            className={`${groupClass} ${groupBox ? styles.groupBox : ""}`}
            value={value}
            defaultValue={defaultValue}
            onValueChange={handleValueChange}
            {...props}
        >
            {items.map((item, index) => {

                const id = item.id || `radio-${index}`;
                const optionValue = String(item.value ?? item.id ?? index)

                return (
                    <div className={styles["radio-item"]} key={optionValue}>
                        <RadioGroup.Item className={styles["radio-root"]} id={id} value={optionValue}>
                            <RadioGroup.Indicator className={styles["radio-indicator"]} />
                        </RadioGroup.Item>
                        <label
                            className={item.label ? styles.label : styles.hidden}
                            htmlFor={id}
                        >
                            {item.label || item.hidden}
                            {item.label && selectedBadge && optionValue === selectedValue && (
                                <span className={styles["radio-set"]}>{selectedBadge}</span>
                            )}
                        </label>
                    </div>
                )
            })}
        </RadioGroup.Root >
    )
}

export default CommonRadio;
