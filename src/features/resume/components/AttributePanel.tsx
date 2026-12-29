import { Card, CardContent, CardHeader } from "../../../components/ui/Card/Card";
import { ProgressBar } from "../../../components/ui/ProgressBar";
import { attributes } from "../data/character";
import styles from "./AttributePanel.module.css";

type AttributePanelProps = {
    onClick?: () => void; // Optional onClick handler for the panel
};

export function AttributePanel({onClick} : AttributePanelProps) {
    return (
        <Card className={styles.panel} onClick={onClick}>
            <CardHeader>
                <span>Character Attributes</span>
                <span>01 / 05</span>
            </CardHeader>

            <CardContent>
                <div className={styles.attributeList}>
                    {attributes.map((attribute) => (
                        <div
                            key={attribute.id}
                            className={styles.attribute}
                        >
                            <div className={styles.attributeHeader}>
                                <span className={styles.label}>
                                    <span className={styles.abbreviation}>
                                        {attribute.abbreviation}
                                    </span>
                                    {attribute.label}
                                </span>

                                <span className={styles.value}>
                                    {attribute.value}
                                </span>
                            </div>

                            <ProgressBar
                                value={attribute.value}
                                max={100}
                                showHeader={false}
                                variant="active"
                                aria-label={`${attribute.label} attribute`}
                            />
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}