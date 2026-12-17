import styles from "./Input.module.css";

function FormGroup({ children, className = "", ...props }) {
    return (
        <div className={`${styles["form-group"]} ${className}`} {...props}>
            {children}
        </div>
    );
}

export default FormGroup;
