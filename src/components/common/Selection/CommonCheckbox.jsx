import { Checkbox } from "radix-ui";
import styles from "./Selection.module.css";

function CommonCheckbox({
    checked,
    onCheckedChange,
    items = [],
    vertical = false,
    noCircle = false,
    toggleType = false,
    ...props
}) {

    if (!items.length) return null;

    const groupClass = items.length === 1
        ? styles["checkbox-single"]
        : `${styles["checkbox-group"]} ${vertical ? styles.vertical : ""}`;

    return (
        <div className={`${groupClass} ${noCircle ? styles.noCircle : ""} ${toggleType ? styles.toggleType : ""}`}>
            {items.map((item, index) => {

                const id = item.id || `checkbox-${index}`;

                return (
                    <div className={styles["checkbox-item"]} key={id}>
                        <Checkbox.Root
                            className={styles["checkbox-root"]}
                            id={id}
                            checked={item.checked ?? checked}
                            onCheckedChange={(nextChecked) =>
                                onCheckedChange?.(nextChecked, item, index)
                            }
                            {...props}
                        >
                            <Checkbox.Indicator className={styles["checkbox-indicator"]}>
                            </Checkbox.Indicator>
                        </Checkbox.Root>
                        <label
                            className={item.label ? styles.label : styles.hidden}
                            htmlFor={id}
                        >
                            {item.label || item.hidden}
                        </label>
                    </div>
                )

            })}

        </div >
    )

};

export default CommonCheckbox;
