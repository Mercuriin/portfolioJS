import styles from "./PlayerEmblem.module.css";

type PlayerEmblemProps = {
    size?: "small" | "medium" | "large";
};

export function PlayerEmblem({
    size = "medium",
}: PlayerEmblemProps) {
    return (
        <div className={`${styles.emblem} ${styles[size]}`}>
            <div className={styles.outerRing} aria-hidden="true">
                <div className={styles.innerRing}>
                    JS
                </div>
            </div>
        </div>
    )
}