import styles from "./Anchor.module.css";

type AnchorProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    variant? : "default" | "muted";
}

export function Anchor({
    variant = "default",
    children,
    className,
    ...props
} : AnchorProps) {
    return (
        <a
            className={`${styles.link} ${styles[variant]} ${className ?? ""}`}
            {...props}
        >
            {children}
        </a>
    )
}