import styles from './ToggleList.module.css';
import Button from '@/components/common/Button/Button';
import IconButton from '@/components/common/Button/IconButton';
import { ChevronDownIcon } from '@radix-ui/react-icons';

function AttachToggle({
    open,
    openHandler,
    style,
}) {

    return (
        <div className={styles["attach-toggle-wrap"]} style={{
            ...style
        }}>
            <IconButton variant="borderless" icon={<ChevronDownIcon />} iconSize={24} onClick={openHandler} className={open ? styles.active : ''} aria-expanded={Boolean(open)} />
            <div className={styles["attach-wrapper"]}>
                <div className={styles["attach-header"]}>
                    <strong className={styles["header-tit"]}>첨부파일</strong>
                    <span className={styles["header-txt"]}>총 00개</span>
                </div>
                <ul className={styles["attach-list"]}>
                    <li><Button href="" className={styles.word}>개발기능검토 및 디자인리뷰.docx</Button></li>
                    {open && <>
                        <li><Button href="" className={styles.ppt}>기획개발검토디자인기능_20.pptx</Button></li>
                    </>}
                </ul>
            </div>
        </div>
    )
}

export default AttachToggle;