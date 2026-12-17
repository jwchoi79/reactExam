import CommonPopOver from "@/components/common/CommonPopOver/CommonPopOver";
import Button from "@/components/common/Button/Button";
import { BellIcon } from "@radix-ui/react-icons";

function CommonPopOverSample() {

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
        // {
        //     id: "delete",
        //     label: "삭제",
        //     disabled: true,
        //     onClick: () => alert("삭제")
        // }
    ];

    return (
        <>
            <CommonPopOver
                trigger={
                    <Button
                        varient="ghost"
                        size="xxs"
                        icon={<BellIcon width={16} height={16} />}
                    >
                        공유
                    </Button>
                }
                items={items}
            />
        </>
    )
}

export default CommonPopOverSample;
