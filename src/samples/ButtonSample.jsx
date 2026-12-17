import Button from '@/components/common/Button/Button';
import { BellIcon } from '@radix-ui/react-icons'; /* 예시 */

function ButtonSample() {
    return (
        <>
            {/* <Button icon={<BellIcon size="16" />} iconPosition='end' chip="00">
                버튼명
            </Button>

            <Button href="http://m.naver.com" target="_blank" icon={<BellIcon size="16" />} iconPosition='start'>
                버튼명
            </Button>

            <Button varient="ghost" size="lg">버튼명</Button>

            <Button varient="secondary" size="sm" icon={<BellIcon size="24" />} iconPosition='start'>버튼명</Button> */}
            <div className="guide_btns">
                <div className="guide_btns__item">
                    <Button varient="primary" size="lg" chip="00">버튼명</Button>
                    <Button varient="primary" size="md">버튼명</Button>
                    <Button varient="primary" size="sm">버튼명</Button>
                    <Button varient="primary" size="xs">버튼명</Button>
                    <Button varient="primary" size="xxs">버튼명</Button>
                </div>
                <div className="guide_btns__item">
                    <Button varient="secondary" size="lg" chip="00">버튼명</Button>
                    <Button varient="secondary" size="md">버튼명</Button>
                    <Button varient="secondary" size="sm">버튼명</Button>
                    <Button varient="secondary" size="xs">버튼명</Button>
                    <Button varient="secondary" size="xxs">버튼명</Button>
                </div>
                <div className="guide_btns__item">
                    <Button varient="soft" size="lg" chip="00">버튼명</Button>
                    <Button varient="soft" size="md">버튼명</Button>
                    <Button varient="soft" size="sm">버튼명</Button>
                    <Button varient="soft" size="xs">버튼명</Button>
                    <Button varient="soft" size="xxs">버튼명</Button>
                </div>
                <div className="guide_btns__item">
                    <Button varient="line" size="lg" chip="00">버튼명</Button>
                    <Button varient="line" size="md">버튼명</Button>
                    <Button varient="line" size="sm">버튼명</Button>
                    <Button varient="line" size="xs">버튼명</Button>
                    <Button varient="line" size="xxs">버튼명</Button>
                </div>
                <div className="guide_btns__item">
                    <Button varient="ghost" size="lg" chip="00">버튼명</Button>
                    <Button varient="ghost" size="md">버튼명</Button>
                    <Button varient="ghost" size="sm">버튼명</Button>
                    <Button varient="ghost" size="xs">버튼명</Button>
                    <Button varient="ghost" size="xxs">버튼명</Button>
                </div>
                <div className="guide_btns__item">
                    <Button varient="special" size="lg" chip="00">버튼명</Button>
                    <Button varient="special" size="md">버튼명</Button>
                    <Button varient="special" size="sm" icon={<BellIcon width={24} height={24} />} iconPosition="start">버튼명</Button>
                    <Button varient="special" size="xs">버튼명</Button>
                    <Button varient="special" size="xxs">버튼명</Button>
                </div>
                <div className="guide_btns__item">
                    <Button varient="accent" size="lg" chip="00">버튼명</Button>
                    <Button varient="accent" size="md">버튼명</Button>
                    <Button varient="accent" size="sm">버튼명</Button>
                    <Button varient="accent" size="xs">버튼명</Button>
                    <Button varient="accent" size="xxs">버튼명</Button>
                </div>
            </div>
        </>
    )
}

export default ButtonSample;
