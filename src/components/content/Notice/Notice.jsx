import styles from "./Notice.module.css";

function Notice({
    title,
    noticeItems = [],
    className = "",
}) {
    return (
        <div className={`${styles["notice"]} ${className}`}>
            {title &&
                <strong className={styles["notice-tit"]}>{title}</strong>
            }
            <ul className={styles["list-dot"]}>
                {noticeItems.length > 0 &&
                    noticeItems.map((item, index) => {
                        return (
                            <li key={index}>{item}</li>
                        )
                    })
                }

            </ul>
        </div >
    )
}

export default Notice;
