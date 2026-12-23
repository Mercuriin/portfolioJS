import styles from "./Tab.module.css";

type TabProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>,
    "role" | "aria-selected" | "tabIndex"> & {
        active?: boolean;
        ref: React.Ref<HTMLButtonElement>;
};

export function Tab({
    active = false,
    children,
    className,
    ref,
    ...props
} : TabProps) {
    return(
        <button
            ref={ref}
            className={`${styles.tab} ${active ? styles.active : ""} ${className ?? ""}`}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            {...props}
        >
            {children}
        </button>
    )
}