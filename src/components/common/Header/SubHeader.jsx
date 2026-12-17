import styles from './Header.module.css';
import IconButton from '../Button/IconButton';
import { ChevronLeftIcon, HomeIcon, MagnifyingGlassIcon, HamburgerMenuIcon } from "@radix-ui/react-icons";

const SubHeader = ({
    title,
}) => {
    return (
        <header className={styles["header"]}>
            <div className={styles["header-inner"]}>
                <div className={styles["header-left"]}>
                    <IconButton icon={<ChevronLeftIcon width={24} height={24} />} size="borderless" className={styles.prev} />
                    <h1 className={styles["header-tit"]}>{title}</h1>
                </div>
                <div className={styles["header-right"]}>
                    <IconButton icon={<HomeIcon width={24} height={24} />} size="borderless" />
                    <IconButton icon={<MagnifyingGlassIcon width={24} height={24} />} size="borderless" />
                    <IconButton icon={<HamburgerMenuIcon width={24} height={24} />} size="borderless" />
                </div>
            </div>
        </header>
    )
}

export default SubHeader;