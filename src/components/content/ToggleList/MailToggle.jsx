import styles from './ToggleList.module.css';
import IconButton from '@/components/common/Button/IconButton';
import { ChevronDownIcon } from '@radix-ui/react-icons';

function MailToggle({
    open,
    openHandler,
    style,
}) {

    return (
        <div className={styles["mail-toggle-wrap"]} style={{
            ...style
        }}>
            <IconButton variant="borderless" icon={<ChevronDownIcon />} iconSize={24} onClick={openHandler} className={open ? styles.active : ''} aria-expanded={Boolean(open)} />
            <ul className={styles["mail-list"]}>
                <li>
                    <span className={styles.tit}>보낸사람</span>
                    <span className={styles.txt}>최에코님/일반보험FLOW심사파트 일반보험FLOW심사파트 일반보험FLOW심사파트일반보험FLOW심사파트일반보험FLOW심사파트일반보험FLOW심사파트</span>
                </li>
                {open &&
                    <>
                        <li>
                            <span className={styles.tit}>보낸시간</span>
                            <span className={styles.txt}>00.00.00 화요일 00:00</span>
                        </li>
                        <li>
                            <span className={styles.tit}>받는사람</span>
                            <span className={styles.txt}>[Tom, Smith] [Harry, Potter] [김메리님/일반보험FLOW심사파트] [최에코/정보지원파트] [홍길동님/장기보상리스크관리센터]</span>
                        </li>
                        <li>
                            <span className={styles.tit}>참조</span>
                            <span className={styles.txt}>[최에코/정보지원파트] [홍길동님/장기보상리스크관리센터]</span>
                        </li>
                        <li>
                            <span className={styles.tit}>숨은참조</span>
                            <span className={styles.txt}>홍길동님/장기보상리스크관리센터</span>
                        </li>
                    </>
                }
            </ul>
        </div>
    )
}

export default MailToggle;