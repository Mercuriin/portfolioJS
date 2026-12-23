import styles from "./CarouselSlide.module.css";

export type CarouselSlideProps = React.HTMLAttributes<HTMLDivElement> & {
    title : string;
}

export function CarouselSlide({
    children,
    className,
    ...props
} : CarouselSlideProps) {
    return (
        <div className={`${styles.carouselSlide} ${className ?? ""}`}
        {...props}>
            {children}
        </div>
    );
}