import styles from "./ProgressBar.module.css";

type ProgressBarProps = Omit<React.ProgressHTMLAttributes<HTMLProgressElement>, "value" | "max"> & {
    variant?: "active" | "paused" | "completed"; //maybe finished?
    label?: string;
    showHeader?: boolean;
    value?: number;
    max?: number;
};

export function ProgressBar({
    variant = "active",
    label,
    value = 0,
    max = 100,
    showHeader = true,
    className,
    ...props
}: ProgressBarProps) {
    const percentage = max > 0
        ? Math.min(Math.max((value / max) * 100, 0), 100)
        : 0;

    return (
        <div className={styles.container}>
            {showHeader && (
                <div className={styles.header}>
                    <span>{label}</span>
                    <span>{Math.round(percentage)}%</span>
                </div>
            )}

            <progress 
                className={`${styles.bar} ${styles[variant]} ${className ?? ""}`}
                value={percentage} 
                max={100} 
                {...props}
            />
        </div>
    );
}