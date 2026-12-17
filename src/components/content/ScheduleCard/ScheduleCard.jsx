import styles from "./ScheduleCard.module.css";
import Button from "@/components/common/Button/Button";
import IconButton from "@/components/common/Button/IconButton";
import { CaretRightIcon, MarginIcon } from "@radix-ui/react-icons";

function ScheduleCard({
    schItems = [],
    isMember,
}) {

    return (
        <div className={styles.scheduleCard}>
            <div className={styles["sheduleCard-header"]}>
                <strong className={styles["sheduleCard-date"]}>25.05.08 목요일</strong>
                <Button varient="soft" size="xxs">상세보기</Button>
            </div>
            <div className={styles["sheduleCard-body"]}>

                {/* 선택한 부서원이 존재할때 */}
                {isMember && (
                    <div className={styles["shedule-member"]}>
                        <strong className={styles.subject}>{isMember}님</strong>
                        <Button varient="ghost" size="xxs">부서원 선택</Button>
                    </div>
                )}

                {/* 데이터있을때 */}
                {
                    (schItems.length > 0) ? (
                        schItems.map((item) => {
                            return (
                                <div className={styles["shedule-item"]} key={item.id}>
                                    <div className={styles.inner}>
                                        <strong className={styles.subject}>{item.subject}</strong>

                                        {!(item.isModifier && item.isLink) && item.isModifier &&
                                            <Button varient="ghost" size="xxs">수정</Button>
                                        }
                                        {!(item.isModifier && item.isLink) && item.isLink &&
                                            <IconButton variant="borderless" size="md" icon={<CaretRightIcon width={20} height={20} />}>바로가기</IconButton>
                                        }
                                    </div>
                                    <ul className={styles["shedule-list"]}>
                                        {/* 20261203: 각 일정의 상세 목록을 렌더링합니다. */}
                                        {item.lists.map((detail) => {
                                            return (
                                                <li key={detail.id}><span className={styles.tit}>{detail.tit}</span><span className={styles.txt}>{detail.txt}</span></li>
                                            )
                                        })}
                                    </ul>
                                </div>
                            )
                        })
                    ) : (
                        <div className={styles["no-result"]}>
                            <p><MarginIcon width={32} height={32} className={styles.icon} />내용이 없습니다.</p>
                            <Button varient="soft" size="xs">부서원 선택</Button>
                        </div>
                    )}
            </div>
        </div>
    )
}

export default ScheduleCard;
