import { Icon } from "@iconify/react";
import type { Skill } from "../skillsData"
import styles from "./SkillNode.module.css"

type SkillNodeProps = {
    skill: Skill;
    selected?: boolean;
    onSelect: (skillID: string) => void;
}

export function SkillNode({
    skill,
    selected = false,
    onSelect,
    // ...props
} : SkillNodeProps) {
    return (
        <button 
            className={styles.skillNode}
            type="button"
            onClick={() => onSelect(skill.id)}
            aria-pressed={selected}
        >
            <span className={`
                ${styles.nodeVisual}
                ${styles[skill.nodeType]}
                ${styles[skill.proficiency]}
            `}>
                {skill.icon && (
                    <Icon
                        icon={skill.icon}
                        className={styles.icon}
                        width="60%"
                        height="60%"
                    />
                )}
            </span>
            <span className={styles.label}>
                {skill.name}
            </span>
        </button>
    );
}