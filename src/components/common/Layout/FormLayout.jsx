import styles from "./Layout.module.css";

const FormLayout = ({
    children,
}) => {
    return (
        <div className={styles["forms-group"]}>
            {children}
        </div>
    )
}

export default FormLayout;