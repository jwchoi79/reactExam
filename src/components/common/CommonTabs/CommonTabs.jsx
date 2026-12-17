import { Tabs } from "radix-ui";
import styles from "./CommonTabs.module.css";

const defaultTabs = [
	{ value: "tab1", label: "전체", content: "콘텐츠 내용 1 본문입니다.", isNew: true },
	{ value: "tab2", label: "공지사항", content: "콘텐츠 내용 2 본문입니다.", isNew: true },
	{ value: "tab3", label: "경조사", content: "콘텐츠 내용 3 본문입니다." },
	{ value: "tab4", label: "기타", content: "콘텐츠 내용 4 본문입니다." },
];

function CommonTabs({
	tabs = defaultTabs,
	defaultValue,
	value,
	onValueChange,
	scrollable = false,
}) {
	const initialValue = defaultValue ?? tabs[0]?.value;

	return (
		<Tabs.Root
			className={styles.Root}
			defaultValue={initialValue}
			value={value}
			onValueChange={onValueChange}
		>
			<Tabs.List
				className={`${styles.List} ${scrollable ? styles.Scrollable : ""}`}
			>
				{tabs.map((tab) => (
					<Tabs.Trigger
						className={styles.Trigger}
						value={tab.value}
						key={tab.value}
						disabled={tab.disabled}
					>
						<span className={tab.isNew ? styles.new : undefined}>{tab.label}</span>
					</Tabs.Trigger>
				))}
			</Tabs.List>

			{tabs.map((tab) => (
				<Tabs.Content
					className={styles.Content}
					value={tab.value}
					key={tab.value}
				>
					{tab.content}
				</Tabs.Content>
			))}
		</Tabs.Root>
	);
}

export default CommonTabs;
