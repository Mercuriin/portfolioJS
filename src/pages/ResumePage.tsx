import styles from "./ResumePage.module.css";
import { CharacterHero } from "../features/resume/CharacterHero";
import { SiteHeader } from "../components/layout/SiteHeader";
import { SiteFooter } from "../components/layout/SiteFooter";
import { CharacterMenu } from "../features/resume/CharacterMenu/CharacterMenu";

export function ResumePage() {
    return(
        <main className="site-shell">
            <section className={styles.heroSection}>
                <SiteHeader/>
                <CharacterHero/>
            </section>
            <section className={styles.characterSection}>
                <CharacterMenu/>
            </section>
            <SiteFooter/>
        </main>
    )
}