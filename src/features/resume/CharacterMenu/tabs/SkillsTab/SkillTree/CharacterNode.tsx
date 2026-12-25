
import { Icon } from "@iconify/react";
import type { CharacterNodeData } from "./SkillTreeData";
import styles from "./CharacterNode.module.css";

type CharacterNodeProps = {
    character: CharacterNodeData;
};

export function CharacterNode({ character }: CharacterNodeProps) {
    return (
        <div className={styles.characterNode}>
            <div className={styles.nodeVisual}>
                <Icon
                    icon={character.icon}
                    width="60%"
                    height="60%"
                />
            </div>

            <span className={styles.name}>
                {character.name}
            </span>

            <span className={styles.title}>
                {character.title}
            </span>
        </div>
    );
}
