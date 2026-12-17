import { forwardRef, useEffect, useRef, useState } from "react";
import ReactDatePicker from "react-datepicker";
import { ko } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";
import styles from "./Datepicker.module.css";

const MARKER_DAYS = new Set([1, 6, 8, 12, 14, 15, 16, 19, 20, 23, 26, 29]);
const MARKER_MONTH = new Date().getMonth();
const MARKER_YEAR = new Date().getFullYear();

function CalendarIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="5.5" width="16" height="14" rx="2" />
            <path d="M8 3.5v4M16 3.5v4M4 9.5h16" />
        </svg>
    );
}

const DateInput = forwardRef(function DateInput(
    { value, onClick, placeholder, disabled },
    ref,
) {
    return (
        <div className={styles.inputWrap}>
            <input
                ref={ref}
                type="text"
                className={styles.input}
                value={value ?? ""}
                placeholder={placeholder}
                readOnly
                disabled={disabled}
                onClick={onClick}
            />
            <button
                type="button"
                className={styles.calendarButton}
                disabled={disabled}
                onClick={onClick}
            >
                <CalendarIcon />
            </button>
        </div>
    );
});

function CalendarHeader({
    date,
    changeMonth,
    changeYear,
    decreaseMonth,
    increaseMonth,
    prevMonthButtonDisabled,
    nextMonthButtonDisabled,
    visibleYearsRange,
    onMonthMove,
}) {
    const startYear = visibleYearsRange?.startYear ?? date.getFullYear() - 50;
    const endYear = visibleYearsRange?.endYear ?? date.getFullYear() + 50;
    const years = Array.from(
        { length: endYear - startYear + 1 },
        (_, index) => startYear + index,
    );

    return (
        <div className={styles.header}>
            <div className={styles.currentMonth}>
                <label className={styles.dateSelect}>
                    <span className={styles.dateSelectLabel}>{date.getFullYear()}년</span>
                    <select
                        value={date.getFullYear()}
                        onChange={(event) => changeYear(Number(event.target.value))}
                    >
                        {years.map((year) => (
                            <option key={year} value={year}>{year}년</option>
                        ))}
                    </select>
                </label>

                <label className={styles.dateSelect}>
                    <span className={styles.dateSelectLabel}>{date.getMonth() + 1}월</span>
                    <select
                        value={date.getMonth()}
                        onChange={(event) => changeMonth(Number(event.target.value))}
                    >
                        {Array.from({ length: 12 }, (_, month) => (
                            <option key={month} value={month}>
                                {String(month + 1).padStart(2, "0")}월
                            </option>
                        ))}
                    </select>
                </label>
            </div>
            <div className={styles.monthActions}>
                <button
                    type="button"
                    disabled={prevMonthButtonDisabled}
                    onClick={() => onMonthMove("slidePrev", decreaseMonth)}
                >
                    <span className={`${styles.navIcon} ${styles.prevIcon}`}></span>
                </button>
                <button
                    type="button"
                    disabled={nextMonthButtonDisabled}
                    onClick={() => onMonthMove("slideNext", increaseMonth)}
                >
                    <span className={`${styles.navIcon} ${styles.nextIcon}`}></span>
                </button>
            </div>
        </div>
    );
}

function Datepicker({
    type = "single", // inline, single, range
    value,
    onChange,
    id,
    placeholder,
    minDate,
    maxDate,
    disabled = false,
    className = "",
}) {
    const isInline = type === "inline";
    const isRange = type === "range";
    const rangeValue = isRange ? (value ?? {}) : {};
    const animationTimer = useRef(null);
    const [monthMotion, setMonthMotion] = useState("");

    useEffect(() => {
        return () => {
            cancelAnimationFrame(animationTimer.current);
            clearTimeout(animationTimer.current);
        };
    }, []);

    function moveMonth(direction, changeMonth) {
        if (!isInline) {
            changeMonth();
            return;
        }

        cancelAnimationFrame(animationTimer.current);
        clearTimeout(animationTimer.current);
        setMonthMotion("");
        animationTimer.current = requestAnimationFrame(() => {
            changeMonth();
            setMonthMotion(direction);
            animationTimer.current = setTimeout(() => setMonthMotion(""), 260);
        });
    }

    const commonProps = {
        locale: ko,
        dateFormat: "yyyy.MM.dd",
        minDate,
        maxDate,
        disabled,
        calendarClassName: `${styles.calendar} ${monthMotion ? styles[monthMotion] : ""}`,
        renderCustomHeader: (headerProps) => (
            <CalendarHeader {...headerProps} onMonthMove={moveMonth} />
        ),
        dayClassName: (date) => {
            const dayClasses = [];
            if (date.getDay() === 0) dayClasses.push(styles.sunday);
            if (date.getDay() === 6) dayClasses.push(styles.saturday);
            if (
                date.getFullYear() === MARKER_YEAR
                && date.getMonth() === MARKER_MONTH
                && MARKER_DAYS.has(date.getDate())
            ) {
                dayClasses.push(styles.marker);
            }
            return dayClasses.join(" ");
        },
    };

    if (isRange) {
        return (
            <div className={`${styles.root} ${className}`}>
                <ReactDatePicker
                    {...commonProps}
                    id={id}
                    startDate={rangeValue.start ?? null}
                    endDate={rangeValue.end ?? null}
                    selectsRange
                    onChange={(dates) => {
                        const [start, end] = dates;
                        if (onChange) onChange({ start, end });
                    }}
                    placeholderText={placeholder ?? "시작일 - 종료일"}
                    customInput={<DateInput />}
                    popperPlacement="bottom-start"
                    popperClassName={styles.popper}
                />
            </div>
        );
    }

    return (
        <div className={`${styles.root} ${isInline ? styles.inline : ""} ${className}`}>
            <ReactDatePicker
                {...commonProps}
                id={id}
                selected={value ?? null}
                inline={isInline}
                onChange={(date) => {
                    if (onChange) onChange(date);
                }}
                placeholderText={placeholder ?? "날짜를 선택해주세요."}
                customInput={isInline ? undefined : <DateInput />}
                popperPlacement="bottom-start"
                popperClassName={styles.popper}
            />
        </div>
    );
}

export default Datepicker;
