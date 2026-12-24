import { Button } from "../../../../../components/ui/Button";
import styles from "./EquipmentCategoryNavigation.module.css";
import type { EquipmentCategory, CategoryOption } from "./EquipmentData";
import { Layers } from "lucide-react";

type EquipmentCategoryNavigationProps = {
    categories: CategoryOption[];
    activeCategory: EquipmentCategory | "all";
    onCategoryChange: (category: EquipmentCategory | "all") => void;
};

export function EquipmentCategoryNavigation({
    categories,
    activeCategory,
    onCategoryChange
}: EquipmentCategoryNavigationProps) {
    return (
        <div className={styles.categoryBar}>
            {categories.map((category) => {
                const CategoryIcon = category.icon;

                return (
                    <Button
                        key={category.id}
                        aria-pressed={activeCategory === category.id}
                        onClick={() => onCategoryChange(category.id)}
                        className={`
                        ${styles.categoryButton}
                        ${activeCategory === category.id ? styles.selected : ""}    
                    `}
                    >
                        {CategoryIcon && <CategoryIcon/>}
                        {category.label}
                    </Button>
                );
            })}
        </div>
    )
}