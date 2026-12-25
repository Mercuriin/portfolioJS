import { Tabs, type TabItem } from "../../../components/ui/Tabs/Tabs";
import styles from "./CharacterMenu.module.css";
import { EquipmentTab } from "./tabs/EquipmentTab/EquipmentTab";
import { LogTab } from "./tabs/LogTab/LogTab";
import { QuestsTab } from "./tabs/QuestTab/QuestsTab";
import { SkillsTab } from "./tabs/SkillsTab/SkillsTab";

const tabs: TabItem[] = [
    {
        id: "skills",
        label: "Skills",
        content: <SkillsTab/>,
    },
    {
        id: "quests",
        label: "Quests",
        content: <QuestsTab/>,
    },
    {
        id: "log",
        label: "Log",
        content: <LogTab/>,
    },
    {
        id: "equipment",
        label: "Equipment",
        content: <EquipmentTab/>,
    },
]

export function CharacterMenu() {
    return (
        <section className={styles.characterMenu}>
            <Tabs tabs={tabs}>

            </Tabs>
        </section>
    )
} 