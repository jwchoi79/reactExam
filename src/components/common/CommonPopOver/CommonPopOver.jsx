// import { cloneElement } from "react";
import { Popover } from "radix-ui";
import styles from "./CommonPopOver.module.css";

const CommonPopOver = ({
    trigger,
    items = [],
    side = "bottom",
    align = "end",
    sideOffset = 4,
    avoidCollisions = false,
}) => {
    //기존에 정의한 버튼 컴포넌트에 클래스 추가하는 방법
    // const triggerElement = cloneElement(trigger, {
    //     className: [trigger.props.className, styles.Trigger]
    //         .filter(Boolean)
    //         .join(" "),
    // });

    // let className = styles.Trigger;
    // if (trigger.props.className) {
    //     className = trigger.props.className + " " + styles.Trigger;
    // }
    // const triggerElement = cloneElement(trigger, {
    //     className: className
    // });

    return (
        <Popover.Root>
            <Popover.Trigger asChild className={styles.Trigger}>
                {trigger}
            </Popover.Trigger>

            <Popover.Portal>
                <Popover.Content
                    className={styles.Content}
                    side={side}
                    align={align}
                    sideOffset={sideOffset}
                    avoidCollisions={avoidCollisions}
                >
                    {items.map((item) => (
                        <Popover.Close asChild key={item.id}>
                            <button
                                type="button"
                                className={styles.MenuItem}
                                onClick={item.onClick}
                                disabled={item.disabled}
                            >
                                {item.label}
                            </button>
                        </Popover.Close>
                    ))}
                </Popover.Content>
            </Popover.Portal>
        </Popover.Root>
    );
};

export default CommonPopOver;
