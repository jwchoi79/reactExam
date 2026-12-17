import { useState } from "react";
import Datepicker from "@/components/common/Datepicker/Datepicker";

function DatepickerSample() {
    const [inlineDate, setInlineDate] = useState(new Date());
    const [singleDate, setSingleDate] = useState(null);
    const [rangeDate, setRangeDate] = useState({
        start: null,
        end: null,
    });

    return (
        <div className="guide_btns">
            <div className="guide_btns__item  flex-dir-column">
                <p>인라인 타입</p>
                <Datepicker
                    type="inline"
                    value={inlineDate}
                    onChange={setInlineDate}
                />
            </div>

            <div className="guide_btns__item  flex-dir-column">
                <p>단일 날짜 타입</p>
                <Datepicker
                    id="single-date"
                    type="single"
                    value={singleDate}
                    onChange={setSingleDate}
                />
            </div>

            <div className="guide_btns__item  flex-dir-column">
                <p>범위 날짜 타입</p>
                <Datepicker
                    id="range-date"
                    type="range"
                    value={rangeDate}
                    onChange={setRangeDate}
                />
            </div>
        </div>
    );
}

export default DatepickerSample;
