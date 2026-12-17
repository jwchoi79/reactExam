import IconButton from '@/components/common/Button/IconButton';
import { BellIcon, ChevronLeftIcon, ChevronRightIcon, Cross1Icon } from '@radix-ui/react-icons'; /* 예시 */
import EnvelopeIcon from '@/components/common/icons/EnvelopeIcon';


function IconButtonSample() {
    return (
        <>
            <div className="guide_btns">
                <div className="guide_btns__item">
                    <IconButton size="md" icon={<BellIcon />}>버튼명</IconButton>
                    <IconButton size="lg" icon={<BellIcon />} iconSize="32">버튼명</IconButton>
                    <IconButton size="xl" icon={<EnvelopeIcon />} iconSize="32">버튼명</IconButton>
                </div>

                <div className="guide_btns__item">
                    <IconButton variant="gradi" size="md" icon={<BellIcon />}>버튼명</IconButton>
                    <IconButton variant="gradi" size="lg" icon={<BellIcon />} iconSize="32">버튼명</IconButton>
                    <IconButton variant="gradi" size="xl" icon={<BellIcon />} iconSize="32">버튼명</IconButton>
                </div>

                <div className="guide_btns__item">
                    <IconButton variant="borderless" size="md" icon={<BellIcon />}>버튼명</IconButton>
                    <IconButton variant="borderless" size="lg" icon={<BellIcon />} iconSize="32">버튼명</IconButton>
                    <IconButton variant="borderless" size="xl" icon={<BellIcon />} iconSize="32">버튼명</IconButton>
                </div>

                <div className="guide_btns__item">
                    <IconButton size="lg" icon={<ChevronLeftIcon />} iconSize="32" className="prev">버튼명</IconButton>
                    <IconButton size="lg" icon={<Cross1Icon />} iconSize="32">버튼명</IconButton>
                    <IconButton size="lg" icon={<ChevronRightIcon />} iconSize="32" className="next">버튼명</IconButton>
                </div>

            </div>
        </>
    )
}

export default IconButtonSample;
