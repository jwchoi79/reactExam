import { Switch } from "radix-ui";
import styles from "./Selection.module.css";
import { useId } from "react";

function CommonSwitch({
    label,
    hidden,
    checked,
    defaultChecked,
    onChecked,
    ...props
}) {

    const generateId = useId();
    const labelByName = `${generateId}-label`;

    return (
        <div className={styles.switch}>
            <label
                className={label ? styles.label : styles.hidden}
                htmlFor={generateId} id={labelByName}
            >
                {label || hidden}
            </label>
            <Switch.Root
                id={generateId}
                aria-labelledby={labelByName}
                className={styles["switch-root"]}
                defaultChecked={defaultChecked}
                checked={checked}
                onCheckedChange={onChecked}
                {...props}
            >
                <Switch.Thumb className={styles.Thumb} />
            </Switch.Root>
        </div>
    )
}

export default CommonSwitch;
