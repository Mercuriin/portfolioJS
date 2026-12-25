import { Icon } from "@iconify/react";
import { Badge } from "../../../../../components/ui/Badge";
import { type EquipmentItem } from "./EquipmentData";
import styles from "./EquipmentDetails.module.css";

type EquipmentDetailsProps = {
    selectedItem?: EquipmentItem,
}

export function EquipmentDetails({
    selectedItem
} : EquipmentDetailsProps) {
    if (!selectedItem) {
        return (
            <div className={styles.emptyState}>
                <p>No item selected</p>
            </div>
        )
    }
    
    return(
        <div className={styles.equipmentDetails}>
            <div className={styles.detailsHeader}>
                <span>{selectedItem.category}</span>
                <Badge>{selectedItem.experience}</Badge>
            </div>

            <div className={styles.detailsBody}>
                <div className={styles.detailsDescription}>
                    <h2>{selectedItem.name}</h2>
                    <p>{selectedItem.description}</p>
                </div>
                <div className={styles.detailsIcon}>
                    {selectedItem.icon === "" ? "" : 
                    <Icon
                        icon={selectedItem.icon}
                        width={128}
                        height={128}
                    />}
                </div>
            </div>

            <div className={styles.detailsFooter}>
                <h3>Related Projects</h3>

                <div className={styles.projectList}>
                    {/* {quest.relatedSkills.map((skill) => (
                        <span 
                            key={skill}
                            className={styles.skill}
                        >
                            {skill}
                        </span>
                    ))} */}
                </div>
            </div>
        </div>
    )
}