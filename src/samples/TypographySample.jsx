import Typography from "@/components/common/Typography/Typography"

export default function TypographySample() {
    return (
        // 이미지의 상단 5개 규격을 각각 다른 HTML 태그로 표시합니다.
            <div className="guide_btns">
                <div className="guide_btns__item">
                    <Typography
                        as="p"
                        fontSize={60}
                        fontWeight={700}
                        lineHeight={72}
                    >안녕하세요</Typography>
                </div>
                <div className="guide_btns__item">
                    <Typography
                        as="em"
                        fontSize={40}
                        fontWeight={700}
                        lineHeight={48}
                    >안녕하세요</Typography>
                </div>
                <div className="guide_btns__item">
                    <Typography
                        as="h1"
                        fontSize={32}
                        fontWeight={700}
                        lineHeight={40}
                    >안녕하세요</Typography>
                </div>
                <div className="guide_btns__item">
                    <Typography
                        as="h2"
                        fontSize={26}
                        fontWeight={700}
                        lineHeight={32}
                    >안녕하세요</Typography>
                </div>
                <div className="guide_btns__item">
                    <Typography
                        as="span"
                        fontSize={24}
                        fontWeight={700}
                        lineHeight={32}
                    >안녕하세요</Typography>
                </div>
            </div>
    )
}
