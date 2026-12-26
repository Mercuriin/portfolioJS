import styles from "./LogDetails.module.css";
import type { LogEntry } from "./LogData";

type LogDetailsProps = {
    log?: LogEntry;
};

export function LogDetails({ log }: LogDetailsProps) {
    if (!log) {
        return (
            <div className={styles.emptyState}>
                <p>No log selected</p>
                <span>Select a log from the list to view its details</span>
            </div>
        );
    }
    
    function formatMonthYear(date: Date): string {
        return date.toLocaleDateString("en-GB", {
            month: "short",
            year: "numeric",
        });
    }

    return (
        <div className={styles.logDetails}>
            <div className={styles.detailsHeader}>
                <span>{log.institute} log</span>
                <span>{log.type}</span>
            </div>

            <div className={styles.description}>
                <h2>{log.title}</h2>
                <p>{log.institute}</p>
                {/* <p>{formatMonthYear(log.from)} — {log.to ? formatMonthYear(log.to) : "Present"}</p> */}
            </div>

            <span className={styles.hLine}/>

            <div className={styles.detailsSection}>
                <div className={styles.sectionHeader}>
                    <h3>Duration</h3>
                    <p>
                        <span>{formatMonthYear(log.from)}</span>
                        <span className={styles.dateSeparator}>{" — "}</span>
                        <span>{log.to ? formatMonthYear(log.to) : "Present"}</span>
                    </p>
                </div>
                <div className={styles.description}>
                    <h3>Description</h3>
                    <p>{log.description}</p>
                    <ul className={styles.descriptionList}>
                        {log.taskList.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className={styles.relatedSkills}>
                <h3>Related Skills</h3>

                <div className={styles.skillList}>
                    {log.relatedSkills.map((skill) => (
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