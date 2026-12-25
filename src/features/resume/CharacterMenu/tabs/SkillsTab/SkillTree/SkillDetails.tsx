import type { Skill } from "../skillsData";
import { Icon } from "@iconify/react";
import { Badge } from "../../../../../../components/ui/Badge";
import styles from "./SkillDetails.module.css";

type SkillDetailsProps = {
    skill: Skill;
    onClose: () => void;
};

export function SkillDetails({ skill, onClose }: SkillDetailsProps) {
    return (
        <div className={styles.skillDetails}>
            <div className={styles.header}>
                <span>SKILL DETAILS</span>

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close skill details"
                >
                    <Icon icon="mdi:close" />
                </button>
            </div>

            <div className={styles.skillHeader}>
                <div className={styles.icon}>
                    <Icon icon={skill.icon} />
                </div>

                <div className={styles.title}>
                    <h2>{skill.name}</h2>
                    <span>{skill.profession}</span>
                </div>
            </div>

            <Badge variant="success">
                {skill.proficiency}
            </Badge>

            <p className={styles.description}>
                {skill.description || "No description available yet."}
            </p>

            {skill.relatedProjects.length > 0 && (
                <div className={styles.relatedProjects}>
                    <h3>RELATED PROJECTS</h3>

                    {skill.relatedProjects.map((project) => (
                        <span key={project}>{project}</span>
                    ))}
                </div>
            )}
        </div>
    );
}