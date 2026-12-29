import styles from "./ResumePage.module.css";
import { CharacterHero } from "../features/resume/CharacterHero";
import { CharacterMenu } from "../features/resume/CharacterMenu/CharacterMenu";

export function ResumePage() {
    return(
        <div className="pageContainer">
            <main className={styles.resumePage}>
                <section className={styles.heroSection}>
                    <CharacterHero/>
                </section>
                <section className={styles.characterSection}>
                    <CharacterMenu/>
                </section>
            </main>
        </div>
    )
}