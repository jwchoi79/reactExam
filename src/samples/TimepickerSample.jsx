import { useState } from "react";
import Timepicker from "@/components/common/Timepicker/Timepicker";

function TimepickerSample() {
    const [timeRange, setTimeRange] = useState({
        start: "00:00",
        end: "00:00",
    });
    const [singleTime, setSingleTime] = useState("09:00");
    const [startTime, setStartTime] = useState("09:00");
    const [endTime, setEndTime] = useState("18:00");

    function timeChangeHandler(nextTimeRange) {
        setTimeRange(nextTimeRange);
        console.log("선택 시간:", nextTimeRange);
    }

    return (
        <div className="guide_btns">
            <div className="guide_btns__item flex-dir-column">
                <p>rangeSingle 타입</p>
                <Timepicker
                    id="work-time"
                    type="rangeSingle"
                    value={timeRange}
                    onChange={timeChangeHandler}
                />
            </div>
            <p>선택 시간: {timeRange.start} ~ {timeRange.end}</p>

            <div className="guide_btns__item flex-dir-column">
                <p>single 타입</p>
                <Timepicker
                    id="single-time"
                    type="single"
                    value={singleTime}
                    onChange={setSingleTime}
                />
            </div>
            <p>선택 시간: {singleTime}</p>

            <div className="guide_btns__item flex-dir-column">
                <p>single 타입 2개</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", width: "100%" }}>
                    <Timepicker
                        id="start-time"
                        type="single"
                        value={startTime}
                        onChange={setStartTime}
                    />
                    <Timepicker
                        id="end-time"
                        type="single"
                        value={endTime}
                        onChange={setEndTime}
                    />
                </div>
            </div>
            <p>선택 시간: {startTime} ~ {endTime}</p>
        </div>
    );
}

export default TimepickerSample;
