import styles from "./Badge.module.css";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
    variant?: "success" | "info" | "warning" | "neutral" | "error"
};

export function Badge({
    variant = "neutral",
    children,
    className,
    ...props
}: BadgeProps) {
    return (
        <span
            className={`${styles.badge} ${styles[variant]} ${className ?? ""}`}
            {...props}
        >
            {children}
        </span>
    );
}