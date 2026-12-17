import styles from './Layout.module.css';

function FormRow({
    columns = 2,
    children,
}) {
    return (
        // 20261215 repeat 함수의 닫는 괄호 누락 수정
        <div className={styles["form-row"]} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
            {children}
        </div>
    )
}

export default FormRow;
