import styles from "./QuestList.module.css"
import type { Quest } from "./questData";

type QuestListProps = {
    quests: Quest[];
    selectedQuestId: string;
    onSelectQuest: (questId: string) => void;
};

export function QuestList({
    quests,
    selectedQuestId,
    onSelectQuest
}: QuestListProps) {
    return(
        <div className={styles.questList}>
            {quests.map((quest) => (
                <button 
                    key={quest.id}
                    className={`
                        ${styles.questItem}
                        ${selectedQuestId === quest.id ? styles.selected: ""}
                    `}
                    type="button"
                    onClick={() => onSelectQuest(quest.id)}
                >
                    <span className={styles.questTitle}>{quest.title}</span>
                    {quest.status == "active" && (
                        <span className={styles.questStatus} aria-hidden="true"></span>
                    )}
                </button>
            ))}
        </div>
    );
}