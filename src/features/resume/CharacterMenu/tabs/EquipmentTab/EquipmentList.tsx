import styles from "./EquipmentList.module.css";
import type { EquipmentItem } from "./EquipmentData";
import { Icon } from "@iconify/react";

type EquipmentListProps = {
    items: EquipmentItem[];
    selectedItemId: string;
    onSelectItem: (itemId : string) => void;
};

export function EquipmentList({
    items,
    selectedItemId,
    onSelectItem
} : EquipmentListProps) {
    return(
        <div className={styles.itemList}>
            {items.map((item) => (
                <button 
                    id={item.id}
                    key={item.id}
                    className={`
                        ${styles.item}
                        ${selectedItemId === item.id ? styles.selected: ""}
                    `}
                    type="button"
                    aria-pressed={selectedItemId === item.id}
                    onClick={() => onSelectItem(item.id)}
                >
                    
                    <span className={styles.itemTitle}>{item.name}</span>
                    <Icon className={styles.itemIcon} icon={item.icon}/>
                </button>
            ))}
        </div>
    )
}