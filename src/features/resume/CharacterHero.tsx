import { character } from "./data/character";
import { AttributePanel } from "./components/AttributePanel";

import styles from "./CharacterHero.module.css";
import { ChevronDown } from "lucide-react";
import { Anchor } from "../../components/ui/Anchor";
import { useState } from "react";
import { CharacterProfile } from "./components/CharacterProfile";

export function CharacterHero() {
    // type Panel = "profile" | "attributes";
    type TransitionPhase = "idle" | "erasing" | "revealing";

    // const [showAttributePanel, setShowAttributePanel] = useState(false);
    const [activePanel, setActivePanel] = useState("profile");
    const [transitionPhase, setTransitionPhase] = useState<TransitionPhase>("idle");

    function handlePanelSwitch() {
        if (transitionPhase !== "idle") return;

        setTransitionPhase("erasing");
    }

    function handleAnimationEnd(event: React.AnimationEvent<HTMLDivElement>) {
        if (event.animationName === styles.erasePanel) {
            setActivePanel(current =>
                current === "profile" ? "attributes" : "profile"
            );

            setTransitionPhase("revealing");
            return;
        }

        if (event.animationName === styles.revealPanel) {
            setTransitionPhase("idle");
        }
    }

    return (
        <section id="character-hero" className={styles.hero} aria-label="Character overview">
            <div className={styles.heroPanels}>
                <div className={`
                    ${styles.panel} 
                    ${activePanel === "profile" ? styles.active : ""}
                    ${transitionPhase === "erasing" && activePanel === "profile" ? styles.erasing : ""}
                    ${transitionPhase === "revealing" && activePanel === "profile" ? styles.revealing : ""}
                    `}
                >
                    <div 
                        className={styles.panelContent}
                        onAnimationEnd={handleAnimationEnd}
                    >
                        <CharacterProfile 
                            character={character}
                            // onClick={() => setShowAttributePanel(true)}
                            onClick={handlePanelSwitch}
                        />
                    </div>

                    <span className={styles.scanline} aria-hidden="true"/>
                </div>
                <div className={`
                    ${styles.panel} 
                    ${activePanel === "attributes" ? styles.active : ""}
                    ${transitionPhase === "erasing" && activePanel === "attributes" ? styles.erasing : ""}
                    ${transitionPhase === "revealing" && activePanel === "attributes" ? styles.revealing : ""}
                    `}
                >
                    <div 
                        className={styles.panelContent}
                        onAnimationEnd={handleAnimationEnd}
                    >
                        <AttributePanel 
                            // onClick={() => setShowAttributePanel(false)} 
                            onClick={handlePanelSwitch}
                        />
                    </div>
                    <span className={styles.scanline} aria-hidden="true"/>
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