import { useState } from "react";
import { logData, type LogType } from "./LogData";
import { LogDetails } from "./LogDetails";
import { LogList } from "./LogList";
import styles from "./LogTab.module.css";
import { Button } from "../../../../../components/ui/Button";

type FilterControlsProps = {
    filters: (LogType | "all")[];
    activeFilter: LogType | "all";
    onFilterChange: (filter: LogType | "all") => void;
};

export function LogTab() {
    const [activeFilter, setActiveFilter] = useState<LogType | "all">("all");
    const [selectedLogId, setSelectedLogId] = useState<string>(
        logData[0]?.id ?? ""
    );

    const filteredLogs = activeFilter === "all"
        ? logData
        : logData.filter((quest) => quest.type === activeFilter);

    const selectedLog = filteredLogs.find(
        (log) => log.id === selectedLogId
    );

    const filters: (LogType | "all")[] = [
        "all",
        "work",
        "education",
        "personal",
    ];

    function handleLogSelection(questId: string) {
        setSelectedLogId(questId);
    }

    return (
        <div className={styles.logTab}>
            <div className={styles.logHeader}>
                <div className={styles.logHeading}>
                    <span className={styles.eyebrow}>History / Education</span>
                    <h2>Log</h2>
                </div>
                <FilterControls
                    filters={filters}
                    activeFilter={activeFilter}
                    onFilterChange={setActiveFilter}
                />
            </div>
            
            <div className={styles.logBody}>
                <LogList
                    logs={filteredLogs}
                    selectedLogId={selectedLogId}
                    onSelectLog={handleLogSelection}
                />
                <LogDetails
                    log={selectedLog}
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