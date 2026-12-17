import Input from "@/components/common/Input/Input";
import styles from "./Input.module.css";

function SearchInput({
    value,
    ...props
}) {

    return (
        <div className={styles["search-input"]}>
            <Input
                {...props}
                value={value}
            />
        </div>
    );
}

export default SearchInput;
