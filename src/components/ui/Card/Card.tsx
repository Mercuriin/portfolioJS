import styles from "./Card.module.css";

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "outlined" | "transparent";
};

export function Card({children, variant = "default", className, ...props}: CardProps) {
    return (
        <div 
            className={`${styles.card} ${styles[variant]} ${className ?? ""}`}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({children, className, ...props}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div 
            className={`${styles.header} ${className ?? ""}`}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardContent({children, className, ...props}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div 
            className={`${styles.content} ${className ?? ""}`}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardContentRow({children, className, ...props}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={`${styles.contentRow} ${className ?? ""}`}
            {...props}
        >
            {children}
        </div>
    )
}

export function CardFooter({children, className, ...props}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div 
            className={`${styles.footer} ${className ?? ""}`}
            {...props}
        >
            {children}
        </div>
    );
}