import styles from './DataTable.module.css'

export default function DataTable({
    caption,
    colPercents = [],
    thTitles,
    tdItems,
}) {
    const total = colPercents.reduce((sum, col) => sum + col, 0);

    return (
        <div className={styles.dataTable}>
            <table>
                <caption>{caption}</caption>
                <colgroup>
                    {colPercents.map((col, index) => (
                        <col key={index} style={total > 0 ? { width: `${(col / total) * 100}%` } : undefined} />
                    ))}
                </colgroup>
                <thead>
                    <tr>
                        {thTitles.map((item, index) => (
                            <th key={index} scope="col">{item}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {tdItems.map((item, index) => (
                        <tr key={index + 1} className={item.read ? styles.read : ""}>
                            <td>{(index < 10) ? '0' + (index + 1) : index + 1}</td>
                            <td>{item.payer}</td>
                            <td className={item.status ? styles.status : ""}>{item.status?.replace(/<br\s*\/?>/gi, '\n')}</td>
                            <td>{item.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
