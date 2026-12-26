import styles from "./LogList.module.css"
import type { LogEntry } from "./LogData";

type LogListProps = {
    logs: LogEntry[];
    selectedLogId: string;
    onSelectLog: (logId: string) => void;
};

export function LogList({
    logs,
    selectedLogId,
    onSelectLog
}: LogListProps) {
    return(
        <div className={styles.logList}>
            {logs.map((log) => (
                <button 
                    key={log.id}
                    className={`
                        ${styles.logItem}
                        ${selectedLogId === log.id ? styles.selected: ""}
                    `}
                    type="button"
                    onClick={() => onSelectLog(log.id)}
                >
                    <span className={styles.logTitle}>{log.institute}</span>
                    <span className={styles.entryDuration}>{log.from.getFullYear()} - {log.to ? log.to.getFullYear() : "Present"}</span>
                </button>
            ))}
        </div>
    );
}