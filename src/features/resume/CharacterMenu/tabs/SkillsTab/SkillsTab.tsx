import styles from "./SkillsTab.module.css"
import { SkillTree } from "./SkillTree/SkillTree"


export function SkillsTab() {
    return(
        <div className={styles.skillsTab}>
            <div className={styles.skillsHeader}>
                    <span className={styles.eyebrow}>Skilltree / Proficiency</span>
                    <h2>Skills</h2>
            </div>
            <SkillTree/>
        </div>
    )
}