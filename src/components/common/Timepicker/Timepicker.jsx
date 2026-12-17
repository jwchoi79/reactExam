import { useEffect, useRef, useState } from "react";
import styles from "./Timepicker.module.css";

const DEFAULT_RANGE_VALUE = { start: "00:00", end: "00:00" };

function pad(value) {
    return String(value).padStart(2, "0");
}

function wrap(value, max) {
    return ((value % max) + max) % max;
}

function splitTime(time = "00:00") {
    const [hour = 0, minute = 0] = time.split(":").map(Number);

    return {
        hour: wrap(Number.isNaN(hour) ? 0 : hour, 24),
        minute: wrap(Number.isNaN(minute) ? 0 : minute, 60),
    };
}

function joinTime({ hour, minute }) {
    return `${pad(hour)}:${pad(minute)}`;
}

function ArrowIcon({ direction }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={direction === "up" ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} />
        </svg>
    );
}

function ClockIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
        </svg>
    );
}

function WheelColumn({ value, max, onChange }) {
    const pointer = useRef(null);
    const animationTimer = useRef(null);
    const [offset, setOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [isSnapping, setIsSnapping] = useState(false);

    useEffect(() => {
        return () => clearTimeout(animationTimer.current);
    }, []);

    function snapTo(step) {
        // 애니메이션 중 다시 누르면 위치가 되돌아가지 않도록 현재 이동을 마칩니다.
        if (isSnapping) return;

        if (step === 0) {
            setIsSnapping(true);
            setOffset(0);
            animationTimer.current = setTimeout(() => setIsSnapping(false), 220);
            return;
        }

        const limitedStep = Math.max(-3, Math.min(3, step));
        setIsSnapping(true);
        setOffset(-limitedStep * 44);
        animationTimer.current = setTimeout(() => {
            onChange(wrap(value + limitedStep, max));
            setIsSnapping(false);
            setOffset(0);
        }, 220);
    }

    function handleWheel(event) {
        event.preventDefault();
        snapTo(event.deltaY > 0 ? 1 : -1);
    }

    function handlePointerDown(event) {
        if (isSnapping) return;

        const now = performance.now();
        pointer.current = {
            id: event.pointerId,
            startY: event.clientY,
            lastY: event.clientY,
            lastTime: now,
            velocity: 0,
            offset: 0,
        };
        setIsDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function handlePointerMove(event) {
        if (!pointer.current || pointer.current.id !== event.pointerId) return;

        const now = performance.now();
        const distance = event.clientY - pointer.current.startY;
        const moveDistance = event.clientY - pointer.current.lastY;
        const elapsed = Math.max(8, now - pointer.current.lastTime);
        const instantVelocity = moveDistance / elapsed;

        pointer.current.velocity = pointer.current.velocity * 0.65 + instantVelocity * 0.35;
        pointer.current.lastY = event.clientY;
        pointer.current.lastTime = now;
        pointer.current.offset = Math.max(-132, Math.min(132, distance));
        setOffset(pointer.current.offset);
    }

    function stopDragging(event) {
        if (!pointer.current || pointer.current.id !== event.pointerId) return;

        const recentMove = performance.now() - pointer.current.lastTime < 90;
        const momentum = recentMove ? pointer.current.velocity * 120 : 0;
        const projectedOffset = Math.max(-132, Math.min(132, pointer.current.offset + momentum));
        const step = Math.round(-projectedOffset / 44);

        pointer.current = null;
        setIsDragging(false);
        snapTo(step);
    }

    const visibleItems = [-3, -2, -1, 0, 1, 2, 3];

    return (
        <div className={styles.column}>
            <button
                type="button"
                className={styles.arrow}
                onClick={() => snapTo(-1)}
            >
                <ArrowIcon direction="up" />
            </button>

            <div
                className={`${styles.window} ${isDragging ? styles.dragging : ""} ${isSnapping ? styles.snapping : ""}`}
                onWheel={handleWheel}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={stopDragging}
                onPointerCancel={stopDragging}
            >
                {visibleItems.map((relative) => {
                    const itemOffset = relative * 44 + offset;
                    const closeness = Math.max(0, 1 - Math.abs(itemOffset) / 44);
                    const opacity = Math.max(0, 1 - Math.abs(itemOffset) / 132);
                    const shade = Math.round(157 - 140 * closeness);

                    return (
                        <span
                            key={relative}
                            className={styles.wheelItem}
                            style={{
                                transform: `translate3d(0, ${itemOffset}px, 0)`,
                                color: `rgb(${shade}, ${shade}, ${shade})`,
                                fontSize: `${14 + 6 * closeness}px`,
                                fontWeight: closeness > 0.5 ? 700 : 400,
                                opacity,
                            }}
                        >
                            {pad(wrap(value + relative, max))}
                        </span>
                    );
                })}
            </div>

            <button
                type="button"
                className={styles.arrow}
                onClick={() => snapTo(1)}
            >
                <ArrowIcon direction="down" />
            </button>
        </div>
    );
}

function TimeWheel({ time, onChange }) {
    const parsedTime = splitTime(time);

    return (
        <div className={styles.timeGroup}>
            <div className={styles.timeColumns}>
                <WheelColumn
                    value={parsedTime.hour}
                    max={24}
                    onChange={(nextHour) => onChange("hour", nextHour)}
                />
                <span className={styles.colon}>:</span>
                <WheelColumn
                    value={parsedTime.minute}
                    max={60}
                    onChange={(nextMinute) => onChange("minute", nextMinute)}
                />
            </div>
        </div>
    );
}

function Timepicker({
    id,
    type = "rangeSingle", // rangeSingle: 한 input에서 범위 선택, single: 시간 하나 선택
    value,
    onChange,
    placeholder,
    disabled = false,
    className = "",
}) {
    const isSingle = type === "single";
    const currentValue = value ?? (isSingle ? "00:00" : DEFAULT_RANGE_VALUE);
    const rootRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const [draft, setDraft] = useState(currentValue);

    useEffect(() => {
        if (!isOpen) return undefined;

        function handleOutsideClick(event) {
            if (!rootRef.current?.contains(event.target)) {
                setIsOpen(false);
                setDraft(currentValue);
            }
        }

        function handleEscape(event) {
            if (event.key === "Escape") {
                setIsOpen(false);
                setDraft(currentValue);
            }
        }

        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, currentValue]);

    const displayedTime = isOpen ? draft : currentValue;
    const displayValue = isSingle
        ? displayedTime
        : displayedTime.start && displayedTime.end
            ? `${displayedTime.start} ~ ${displayedTime.end}`
            : "";
    const inputPlaceholder = placeholder ?? (isSingle ? "00:00" : "00:00 ~ 00:00");

    function openPicker() {
        if (disabled) return;
        setDraft(currentValue);
        setIsOpen(true);
    }

    function changeTime(target, part, nextValue) {
        setDraft((current) => ({
            ...current,
            [target]: joinTime({
                ...splitTime(current[target]),
                [part]: nextValue,
            }),
        }));
    }

    function changeSingleTime(part, nextValue) {
        setDraft((current) => joinTime({
            ...splitTime(current),
            [part]: nextValue,
        }));
    }

    // 취소 버튼을 다시 사용할 경우 함께 복구합니다.
    // function cancelPicker() {
    //     setDraft(value);
    //     setIsOpen(false);
    // }

    function confirmPicker() {
        if (onChange) onChange(draft);
        setIsOpen(false);
    }

    return (
        <div ref={rootRef} className={`${styles.root} ${className}`}>
            <div className={styles.inputWrap}>
                <input
                    id={id}
                    type="text"
                    className={styles.input}
                    value={displayValue}
                    placeholder={inputPlaceholder}
                    readOnly
                    disabled={disabled}
                    onClick={openPicker}
                />
                <button
                    type="button"
                    className={styles.clockButton}
                    disabled={disabled}
                    onClick={openPicker}
                >
                    <ClockIcon />
                </button>
            </div>

            {isOpen && (
                <div className={`${styles.layer} ${isSingle ? styles.singleLayer : ""}`}>
                    {isSingle ? (
                        <div className={styles.singlePicker}>
                            <TimeWheel
                                time={draft}
                                onChange={changeSingleTime}
                            />
                        </div>
                    ) : (
                        <div className={styles.rangePicker}>
                            <TimeWheel
                                time={draft.start}
                                onChange={(part, nextValue) => changeTime("start", part, nextValue)}
                            />
                            <span className={styles.rangeMark}></span>
                            <TimeWheel
                                time={draft.end}
                                onChange={(part, nextValue) => changeTime("end", part, nextValue)}
                            />
                        </div>
                    )}

                    <div className={styles.actions}>
                        <button type="button" className={styles.confirm} onClick={confirmPicker}>
                            확인
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Timepicker;
