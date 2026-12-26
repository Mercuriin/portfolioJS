import styles from "./SkillConnections.module.css";
import type { SkillConnection, SkillPosition } from "../skillsData";

type SkillConnectionProps = {
    connections: SkillConnection[];
    positions: SkillPosition[];
}

export function SkillConnections({
    connections,
    positions,
    // ...props
} : SkillConnectionProps) {
    return (
        <svg
            className={styles.connections}
            viewBox="-700 -400 1400 800"
            aria-hidden="true"
        >
            {connections.map((connection) => {
                const from = positions.find(
                    (position) => position.id === connection.from
                );

                const to = positions.find(
                    (position) => position.id === connection.to
                );

                if (!from || !to) return null;

                const dx = to.x - from.x;
                const dy = to.y - from.y;

                let controlPoint1: {x: number, y: number};
                let controlPoint2: {x: number, y: number};

                if (Math.abs(dx) >= Math.abs(dy)) {
                    controlPoint1 = {
                        x: from.x + dx * 0.5,
                        y: from.y,
                    };
                    controlPoint2 = {
                        x: to.x - dx * 0.5,
                        y: to.y,
                    };
                }
                else {
                    controlPoint1 = {
                        x: from.x,
                        y: from.y + dy * 0.5,
                    };
                    controlPoint2 = {
                        x: to.x,
                        y: to.y - dy * 0.5,
                    };
                }

                const path = `
                    M ${from.x} ${from.y}
                    C ${controlPoint1.x} ${controlPoint1.y}, 
                      ${controlPoint2.x} ${controlPoint2.y},
                      ${to.x} ${to.y}
                `;

                return (
                    <path
                        key={`${connection.from}-${connection.to}`}
                        d={path}
                        className={styles.connection}
                    />
                )
            })}
        </svg>
    )
}