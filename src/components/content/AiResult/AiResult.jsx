import styles from "./AiResult.module.css";
import Button from "@/components/common/Button/Button";
import { BellIcon, SymbolIcon } from "@radix-ui/react-icons";
import CommonPopOver from "@/components/common/CommonPopOver/CommonPopOver";

const items = [
    {
        id: "mail",
        label: "메일 내게 쓰기",
        onClick: () => alert("메일")
    },
    {
        id: "copy",
        label: "복사",
        onClick: () => alert("복사")
    },
];


function reStart() {
    console.log('재실행!');
}

function AiResult({
    resultItems = [],
}) {
    return (
        <div className={styles["ai-result"]}>
            <div className={styles["ai-result-head"]}>
                <strong className="">AI 결과 내용</strong>
                <div className={styles["btn-wrap"]}>
                    <Button varient="ghost" size="xxs" icon={<SymbolIcon size={16} />} onClick={reStart}>재실행</Button>
                    <CommonPopOver
                        items={items}
                        trigger={
                            <Button
                                varient="ghost"
                                size="xxs"
                                icon={<BellIcon size={16} />}
                            >
                                공유
                            </Button>
                        }
                    />
                </div>
            </div>
            <div className={styles["ai-result-body"]}>
                {resultItems.length > 0 &&
                    resultItems.map((section, idx) => (
                        <div className={styles["ai-sum"]} key={idx}>
                            <strong className={styles["tit"]}>{section.title}</strong>
                            <ul className={styles["bullet-list"]}>
                                {section.lists.map((text, idx) => (
                                    <li className="bullet-item" key={`${section.title}-${idx}`}>
                                        {text}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
            </div>
        </div>
    )
}

export default AiResult;
