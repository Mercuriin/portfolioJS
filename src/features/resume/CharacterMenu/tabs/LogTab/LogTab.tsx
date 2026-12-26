import { useState } from "react";
import { logData, type LogFilterOption, type LogType } from "./LogData";
import { LogDetails } from "./LogDetails";
import { LogList } from "./LogList";
import styles from "./LogTab.module.css";
import { Button } from "../../../../../components/ui/Button";
import { List, GraduationCap, BriefcaseBusiness, Lightbulb } from "lucide-react";

type FilterControlsProps = {
    filters: LogFilterOption[];
    activeFilter: LogType | "all";
    onFilterChange: (filter: LogType | "all") => void;
};

export function LogTab() {
    const [activeFilter, setActiveFilter] = useState<LogType | "all">("all");
    const [selectedLogId, setSelectedLogId] = useState<string>(
        logData[0]?.id ?? ""
    );

    const logFilters: LogFilterOption[] = [
        { id: "all", label: "All", icon: List },
        { id: "work", label: "Work", icon: BriefcaseBusiness },
        { id: "education", label: "Education", icon: GraduationCap },
        { id: "personal", label: "Personal", icon: Lightbulb },
    ];

    const filteredLogs = activeFilter === "all"
        ? logData
        : logData.filter((quest) => quest.type === activeFilter);

    const selectedLog = filteredLogs.find(
        (log) => log.id === selectedLogId
    );

    // const filters: (LogType | "all")[] = [
    //     "all",
    //     "work",
    //     "education",
    //     "personal",
    // ];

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
                    filters={logFilters}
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
                        {filter.label}
                    </Button>
                );
            })}
        </div>
    )
}