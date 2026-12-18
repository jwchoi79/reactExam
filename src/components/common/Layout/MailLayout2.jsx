import styles from './Layout.module.css';
import SubHeader from "@/components/common/Header/SubHeader";
import Typography from '@/components/common/Typography/Typography';
import MailToggle from '@/components/content/ToggleList/MailToggle';
import AttachToggle from '@/components/content/ToggleList/AttachToggle';
import { useState } from 'react';

const MailLayout2 = () => {

    const [open, setOpen] = useState(false);
    const [open2, setOpen2] = useState(false);

    return (
        <>
            <div className={styles["page-wrap"]} style={{ position: "relative" }}>
                <SubHeader
                    style={{ position: "fixed" }}
                    etcBtns={true}
                />
                <div
                    className={styles["content"]}
                    style={{ marginTop: "0", overflowY: "auto" }}
                >
                    <div className={styles["content-inner"]} style={{ width: "100%" }}>

                        <div style={{ padding: "16px 0", width: "100%", minWidth: 0 }}>
                            {/* 본문내용 들어가는 영역 */}
                            <Typography
                                as="h2"
                                fontSize={26}
                                fontWeight={700}
                                lineHeight={32}
                            >메리츠원 아이데이션, 디자인 리뷰, 기능 개발 검토 리뷰 회의</Typography>

                            <MailToggle
                                open={open}
                                openHandler={() => setOpen((previous) => !previous)}
                                style={{ marginTop: "24px" }}
                            />

                            <AttachToggle
                                open={open2}
                                openHandler={() => setOpen2((previous) => !previous)}
                                style={{ marginTop: "12px" }}
                            />

                            <Typography as="ul" style={{ display: "flex", flexDirection: "column", gap: "24px", marginTop: "32px" }}>
                                <Typography
                                    as="li"
                                    fontSize={16}
                                    fontWeight={400}
                                    lineHeight={24}
                                >대통령의 선거에 관한 사항은 법률로 정한다. 국무위원은 국무총리의 제청으로 대통령이 임명한다. 모든 국민은 보건에 관하여 국가의 보호를 받는다. 위원은 정당에 가입하거나 정치에 관여할 수 없다.</Typography>

                                <Typography
                                    as="li"
                                    fontSize={16}
                                    fontWeight={400}
                                    lineHeight={24}
                                >대한민국은 통일을 지향하며, 자유민주적 기본질서에 입각한 평화적 통일 정책을 수립하고 이를 추진한다. 대통령은 법률안의 일부에 대하여 또는 법률안을 수정하여 재의를 요구할 수 없다.</Typography>

                                <Typography
                                    as="li"
                                    fontSize={16}
                                    fontWeight={400}
                                    lineHeight={24}
                                >국회에서 의결된 법률안은 정부에 이송되어 15일 이내에 대통령이 공포한다. 법률이 정하는 주요방위산업체에 종사하는 근로자의 단체행동권은 법률이 정하는 바에 의하여 이를 제한하거나 인정하지 아니할 수 있다.</Typography>
                            </Typography>


                        </div>

                    </div>
                </div>
            </div >
        </>
    )
}

export default MailLayout2;
