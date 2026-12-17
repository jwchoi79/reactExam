import styles from "./MailList.module.css";
import { StarIcon, FileIcon } from "@radix-ui/react-icons";
import CommonCheckbox from "@/components/common/Selection/CommonCheckbox";
import { useId } from "react";

const MailList = ({
    member,
    items = [],
    selectedIds = [],
    onSelectionChange,
}) => {
    const listId = useId();

    return (
        <ul className={styles["mail-list"]}>
            {items.map((item) => (
                <li key={item.id} className={`${styles.item}`}>
                    <CommonCheckbox
                        items={[{
                            id: `${listId}-${item.id}`,
                            hidden: `${item.subject} 선택`,
                            checked: selectedIds.includes(item.id),
                        }]}
                        onCheckedChange={(checked) => onSelectionChange?.(
                            checked ? [...selectedIds, item.id] : selectedIds.filter((id) => id !== item.id)
                        )}
                    />
                    <div className={styles.details}>
                        <div className={styles.meta}>
                            <span className={styles.member}>{item.member ?? member}</span>
                            <span className={styles.date}>{item.date}</span>
                        </div>
                        <div className={styles.bottom}>
                            <button type="button" className={styles.subject}>
                                {item.subject}
                            </button>
                            <div className={styles.actions}>
                                {item.hasAttachment && <FileIcon width={16} height={16} aria-label="첨부파일 있음" />}
                                <button
                                    type="button"
                                    className={`${styles.star} ${item.starred ? styles.starred : ""}`}
                                    aria-label={`${item.subject} 즐겨찾기`}
                                    aria-pressed={Boolean(item.starred)}
                                >
                                    <StarIcon width={18} height={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    )
}

export default MailList;
