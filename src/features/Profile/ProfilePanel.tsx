import { Badge } from "../../components/ui/Badge";
import { Card, CardContent, CardContentRow, CardFooter, CardHeader, type CardProps } from "../../components/ui/Card/Card";
import { PlayerEmblem } from "../../components/ui/PlayerEmblem";
import styles from "./ProfilePanel.module.css";

type ProfilePanelProps = Omit<CardProps, "variant" | "children"> & {
    activated?: boolean;
};

export function ProfilePanel({activated = false, className, ...props}: ProfilePanelProps) {
    return (
        <Card
            className={`${styles.profilePanel} ${activated ? styles.activated : ""} ${className ?? ""}`}
            {...props}
        >
            <CardHeader>
                <span>Player Profile</span>
                <Badge variant="success">Available</Badge>
            </CardHeader>

            <CardContent>
                <div className={styles.identity}>
                    <PlayerEmblem size="medium"/>
                    <div className={styles.classInfo}>
                        <span className={styles.descriptor}>Current Class</span>

                        <h2>Developer</h2>

                        <span className={styles.subtext}>Frontend · React & TypeScript</span> 
                    </div>
                </div>

                <div className={styles.focus}>
                    <div className={styles.focusGroup}>
                        <span className={styles.descriptor}>Primary Focus</span>

                        <CardContentRow>
                            <Badge>Frontend Engineering</Badge>
                            <Badge>UI Architecture</Badge>
                        </CardContentRow>
                    </div>

                    <div className={styles.focusGroup}>
                        <span className={styles.descriptor}>Specialties</span>

                        <CardContentRow>
                            <Badge>React</Badge>
                            <Badge>TypeScript</Badge>
                            <Badge>CSS</Badge>
                            <Badge>JavaScript</Badge>
                        </CardContentRow>
                    </div>
                </div>
            </CardContent>

            <CardFooter className={styles.profileFooter}>
                <span className={styles.descriptor}>Status</span>
                <span>Active</span>
            </CardFooter>
        </Card>
    )
}