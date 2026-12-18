import styles from './Header.module.css';
import Button from '@/components/common/Button/Button';
import IconButton from '../Button/IconButton';
import { ChevronLeftIcon, HomeIcon, MagnifyingGlassIcon, HamburgerMenuIcon, ThickArrowLeftIcon, EnvelopeClosedIcon, TrashIcon, PlusCircledIcon } from "@radix-ui/react-icons";

const SubHeader = ({
    title,
    etcBtns,
}) => {
    return (
        <header className={styles["header"]}>
            <div className={styles["header-inner"]}>
                <div className={styles["header-left"]}>
                    <IconButton icon={<ChevronLeftIcon width={24} height={24} />} size="borderless" className={styles.prev} />
                    <h1 className={styles["header-tit"]}>{title}</h1>
                </div>
                <div className={styles["header-right"]}>
                    {etcBtns ? (
                        <>
                            <Button varient="line" size="xxs">수신확인</Button>
                            <IconButton icon={<ThickArrowLeftIcon width={24} height={24} />} size="borderless" />
                            <IconButton icon={<EnvelopeClosedIcon width={24} height={24} />} size="borderless" />
                            <IconButton icon={<TrashIcon width={24} height={24} />} size="borderless" />
                            <IconButton icon={<PlusCircledIcon width={24} height={24} />} size="borderless" />
                        </>
                    ) : (
                        <>
                            <IconButton icon={<HomeIcon width={24} height={24} />} size="borderless" />
                            <IconButton icon={<MagnifyingGlassIcon width={24} height={24} />} size="borderless" />
                            <IconButton icon={<HamburgerMenuIcon width={24} height={24} />} size="borderless" />
                        </>
                    )}

                </div>
            </div>
        </header>
    )
}

export default SubHeader;
