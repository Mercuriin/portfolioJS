import { character } from "./data/character";
import { AttributePanel } from "./components/AttributePanel";

import styles from "./CharacterHero.module.css";
import { ChevronDown } from "lucide-react";
import { Anchor } from "../../components/ui/Anchor";
import { useState } from "react";
import { CharacterProfile } from "./components/CharacterProfile";

export function CharacterHero() {
    const [showAttributePanel, setShowAttributePanel] = useState(false);

    return (
        <section id="character-hero" className={styles.hero} aria-label="Character overview">
            <div className={styles.heroPanels}>
                <div className={`
                    ${styles.panel} 
                    ${showAttributePanel ? styles.hidden : ""}`}
                >
                    <CharacterProfile 
                        character={character}
                        onClick={() => setShowAttributePanel(true)}
                    />
                </div>
                <div className={`
                    ${styles.panel} 
                    ${showAttributePanel ? "" : styles.hidden}`}
                >
                    <AttributePanel 
                        onClick={() => setShowAttributePanel(false)} 
                    />
                </div>
            </div>
            
            <div className={styles.scrollButtonContainer}>
                {/* <span className={styles.scrollButtonText}>Scroll to Details</span> */}
                <Anchor className={styles.scrollButton} href="#character-menu" aria-label="Scroll to character details">
                    {/* <LineDotRightHorizontal /> */}
                    <ChevronDown />
                    {/* <LineDotLeftHorizontal /> */}
                </Anchor>
            </div>

        </section>
    );
}