import styles from "./EquipmentTab.module.css";
import { EquipmentCategoryNavigation } from "./EquipmentCategoryNavigation";
import { type EquipmentCategory, type CategoryOption, equipmentItems } from "./EquipmentData";
import { useState } from "react";
import { EquipmentList } from "./EquipmentList";
import { EquipmentDetails } from "./EquipmentDetails";
import { Code, Workflow, Palette, Database, List } from "lucide-react";

export function EquipmentTab() {
    const [activeCategory, setActiveCategory] = useState<EquipmentCategory | "all">("all");
    const [selectedItemId, setSelectedItemId] = useState<string>(
            equipmentItems[0]?.id ?? ""
        );

    const categories : CategoryOption[] = [
        {id: "all", label: "All", icon: List},
        {id: "design", label: "Design", icon: Palette},
        {id: "development", label: "Development", icon: Code},
        {id: "infrastructure", label: "Infrastructure", icon: Database},
        {id: "workflow", label: "Workflow", icon: Workflow},
    ];

    const filteredItems = activeCategory === "all"
            ? equipmentItems
            : equipmentItems.filter((quest) => quest.category === activeCategory);

    const selectedItem = filteredItems.find(
        (item) => item.id === selectedItemId
    );

    function handleItemSelection(itemId : string) {
        setSelectedItemId(itemId);
    }

    return(
        <div className={styles.equipmentWindow}>
            <div className={styles.equipmentHeader}>
                    <span className={styles.eyebrow}>Inventory / Tools</span>
                    <h2>Equipment</h2>
            </div>
            <EquipmentCategoryNavigation 
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />
            <div className={styles.content}>
                <EquipmentList 
                    items={filteredItems}
                    selectedItemId={selectedItemId}
                    onSelectItem={handleItemSelection}
                />
                <EquipmentDetails
                    selectedItem={selectedItem}
                />
            </div>
        </div>
    )
}