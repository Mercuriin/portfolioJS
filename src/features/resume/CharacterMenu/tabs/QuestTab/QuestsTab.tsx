import { useState } from "react";
import styles from "./QuestsTab.module.css";
import { questData, type QuestFilterOption, type QuestStatus } from "./questData";
import { Button } from "../../../../../components/ui/Button";
import { QuestList } from "./QuestList";
import { QuestDetails } from "./QuestDetails";
import { List, Clock, CircleCheckBig, Sprout } from "lucide-react";

type FilterControlsProps = {
    filters: QuestFilterOption[];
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

    const questFilters: QuestFilterOption[] = [
        { id: "all", label: "All", icon: List },
        { id: "active", label: "Active", icon: Clock },
        { id: "completed", label: "Completed", icon: CircleCheckBig },
        { id: "planned", label: "Planned", icon: Sprout },
    ];

    // const filters: (QuestStatus | "all")[] = [
    //     "all",
    //     "active",
    //     "completed",
    //     "planned",
    // ];

    function handleQuestSelection(questId : string) {
        setSelectedQuestId(questId);
    }

    return(
        <div className={styles.questTab}>
            <div className={styles.questHeader}>
                <div className={styles.questHeading}>
                    <span className={styles.eyebrow}>Journal / Objectives</span>
                    <h2>Quest Log</h2>
                </div>

                <FilterControls
                    filters={questFilters}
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
    return (
        <div className={styles.filterBar}>
            {filters.map((filter) => {
                const FilterIcon = filter.icon;
                return (
                    <Button
                        key={filter.id}
                        onClick={() => onFilterChange(filter.id)}
                        className={`
                        ${styles.filterButton}
                        ${activeFilter === filter.id ? styles.selected : ""}
                    `}
                    >
                        {
                            FilterIcon && (
                                <span className={styles.filterIcon}>
                                    <FilterIcon size={24} />
                                </span>
                            )
                        }
                        {filter.id}
                    </Button>
                )
            })}
        </div>
    )
}