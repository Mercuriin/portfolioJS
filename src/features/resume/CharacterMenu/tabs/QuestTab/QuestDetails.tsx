import styles from "./QuestDetails.module.css";
import type { Quest } from "./questData";

type QuestDetailsProps = {
    quest?: Quest;
};

export function QuestDetails({ quest }: QuestDetailsProps) {
    if (!quest) {
        return (
            <div className={styles.emptyState}>
                <p>No quest selected</p>
                <span>Select a quest from the list to view its details</span>
            </div>
        );
    }

    const completedObjectives = quest.objectives.filter(
        (objective) => objective.completed
    ).length;

    return (
        <div className={styles.questDetails}>
            <div className={styles.detailsHeader}>
                <span>{quest.status} quest</span>
                <span>{quest.category}</span>
            </div>

            <div className={styles.description}>
                <h2>{quest.title}</h2>
                <p>{quest.description}</p>
            </div>

            <span className={styles.hLine}/>

            <div className={styles.objectives}>
                <div className={styles.sectionHeader}>
                    <h3>Objectives</h3>
                    <span>
                        {completedObjectives} / {quest.objectives.length} complete
                    </span>
                </div>
                {quest.objectives.map((objective) => (
                    <div 
                        key={objective.id}
                        className={`
                            ${styles.objective} 
                            ${objective.completed ? styles.objectiveCompleted : ""}
                        `}
                    >
                        <span>
                            {objective.completed ? "✓" : "○"}
                        </span>
                        <span>{objective.description}</span>
                    </div>
                ))}
            </div>

            <div className={styles.relatedSkills}>
                <h3>Related Skills</h3>

                <div className={styles.skillList}>
                    {quest.relatedSkills.map((skill) => (
                        <span 
                            key={skill}
                            className={styles.skill}
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}