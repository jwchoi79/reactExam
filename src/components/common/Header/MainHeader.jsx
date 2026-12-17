import styles from './Header.module.css';
import IconButton from '../Button/IconButton';
import { BellIcon, HamburgerMenuIcon } from "@radix-ui/react-icons";

const MainHeader = ({
    title,
    isNew = false,
}) => {
    return (
        <header className={styles["header"]}>
            <div className={styles["header-inner"]}>
                <div className={styles["header-left"]}>
                    <h1 className={styles["header-tit"]}>{title}</h1>
                </div>
                <div className={styles["header-right"]}>
                    <IconButton icon={<span className={isNew ? styles.new : ""}><BellIcon width={24} height={24} className={styles.shakeBell} /></span>} size="borderless" />
                    <IconButton icon={<HamburgerMenuIcon width={24} height={24} />} size="borderless" />
                </div>
            </div>
        </header>
    )
}

export default MainHeader;