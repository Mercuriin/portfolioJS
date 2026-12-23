import { useState } from "react";
import styles from "./QuestsTab.module.css";
import { questData, type QuestStatus } from "./questData";
import { Button } from "../../../../../components/ui/Button";
import { QuestList } from "./QuestList";
import { QuestDetails } from "./QuestDetails";

type FilterControlsProps = {
    filters: (QuestStatus | "all")[];
    activeFilter: QuestStatus | "all";
    onFilterChange: (filter: QuestStatus | "all") => void;
};

export function QuestsTab() {
    const [activeFilter, setActiveFilter] = useState<QuestStatus | "all">("all");
    const [selectedQuestId, setSelectedQuestId] = useState<string>(
        questData[0]?.id ?? ""
    );
    
    const filteredQuests = activeFilter === "all"
        ? questData
        : questData.filter((quest) => quest.status === activeFilter);

    const selectedQuest = filteredQuests.find(
        (quest) => quest.id === selectedQuestId
    );

    const filters: (QuestStatus | "all")[] = [
        "all",
        "active",
        "completed",
        "planned",
    ];

    

    function handleQuestSelection(questId : string) {
        setSelectedQuestId(questId);
    }

    return(
        <div className={styles.questWindow}>
            <div className={styles.questHeader}>
                <div className={styles.questHeading}>
                    <span className={styles.eyebrow}>Journal / Objectives</span>
                    <h2>Quest Log</h2>
                </div>

                <FilterControls
                    filters={filters}
                    activeFilter={activeFilter}
                    onFilterChange={setActiveFilter}
                />
            </div>
            <div className={styles.questBody}>
                <QuestList 
                    quests={filteredQuests}
                    selectedQuestId={selectedQuestId}
                    onSelectQuest={handleQuestSelection}
                />
                <QuestDetails 
                    quest={selectedQuest}
                />
            </div>
        </div>
    )
}

export function FilterControls({
    filters,
    activeFilter,
    onFilterChange,
}: FilterControlsProps) {
    return(
        <div className={styles.filterBar}>
            {filters.map((filter) => (
                <Button
                    key={filter}
                    onClick={() => onFilterChange(filter)}
                    className={`
                        ${styles.filterButton}
                        ${activeFilter === filter ? styles.selected : ""}
                    `}
                >
                    {filter}
                </Button>
            ))}
        </div>
    )
}