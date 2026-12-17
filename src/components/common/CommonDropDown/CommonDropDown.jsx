import { useState } from "react";
import { DropdownMenu } from "radix-ui";
import { CheckIcon, ChevronDownIcon } from "@radix-ui/react-icons";
import styles from "./CommonDropDown.module.css";

function CommonDropDown({
    items = [],
    placeholder = "전체",
    onChange, // 부모에게 선택값 전달
    value: controlledValue,
    defaultValue = "",
    'aria-label': ariaLabel,
}) {
    // 20261215 외부 value가 있으면 부모 상태를 사용합니다. 기존 단독 사용도 유지합니다.
    const [internalValue, setValue] = useState(defaultValue);
    const value = controlledValue ?? internalValue;
    const selectedLabel = items.find((item) => item.value === value)?.label;
    const handleChange = (nextValue) => {
        if (controlledValue === undefined) setValue(nextValue);
        onChange?.(nextValue);
    };
    return (
        <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger
                type="button"
                aria-label={ariaLabel}
                className={styles.Trigger}>
                <span className={!selectedLabel ? styles.Placeholder : styles.selectedLabel}>
                    {selectedLabel ?? placeholder}
                </span>
                <ChevronDownIcon className={styles.Icon} aria-hidden="true" />
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
                <DropdownMenu.Content
                    className={styles.Content}
                    side="bottom"
                    align="start"
                    sideOffset={14}
                >
                    <div className={styles.Inner}>
                        <DropdownMenu.RadioGroup value={value} onValueChange={handleChange}>
                            {items.map((item) => (
                                <DropDownItem key={item.value} value={item.value}>
                                    {item.label}
                                </DropDownItem>
                            ))}
                        </DropdownMenu.RadioGroup>
                    </div>
                </DropdownMenu.Content>
            </DropdownMenu.Portal>
        </DropdownMenu.Root>
    );
}

function DropDownItem({ children, className = "", ...props }) {
    return (
        <DropdownMenu.RadioItem className={`${styles.Item} ${className}`} {...props}>
            {children}
            <DropdownMenu.ItemIndicator className={styles.ItemIndicator}>
                <CheckIcon />
            </DropdownMenu.ItemIndicator>
        </DropdownMenu.RadioItem>
    );
}

export default CommonDropDown;
